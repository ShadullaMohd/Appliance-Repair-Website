"use client";

import { Suspense, useEffect, useState, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Loader2,
  LocateFixed,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import {
  APPLIANCE_OPTIONS,
  PROBLEMS_BY_APPLIANCE,
  bookingFormSchema,
  type BookingFormValues,
  type BookingParsedValues,
} from "@/lib/validations";
import {
  findLocalityBySlugOrQuery,
  getConfirmedLocalities,
} from "@/lib/locations";
import {
  BUSINESS_CONFIG,
  getPhoneHref,
  getWhatsAppHref,
} from "@/lib/constants";
import { trackConversionEvent } from "@/lib/analytics";
import type { BookingEnquiryResponse } from "@/types";

interface BookingFormProps {
  defaultAppliance?: (typeof APPLIANCE_OPTIONS)[number];
  defaultArea?: string;
  sourcePage?: string;
  compactHeader?: boolean;
}

function BookingAreaQuerySync({
  onAreaSync,
}: {
  onAreaSync: (areaName: string) => void;
}) {
  const searchParams = useSearchParams();
  const areaQuery = searchParams.get("area") || "";

  useEffect(() => {
    if (!areaQuery) return;
    const matched = findLocalityBySlugOrQuery(areaQuery);
    if (matched) {
      onAreaSync(matched.name);
    }
  }, [areaQuery, onAreaSync]);

  return null;
}

function subscribeToNoop() {
  return () => {};
}

function getClientTodayIso(): string {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000)
    .toISOString()
    .split("T")[0];
}

function getServerTodayIso(): string {
  return "";
}

export function BookingForm({
  defaultAppliance = "Washing Machine",
  defaultArea,
  sourcePage = "website",
  compactHeader = false,
}: BookingFormProps) {
  const confirmedLocalities = getConfirmedLocalities();
  const initialArea =
    (defaultArea &&
      confirmedLocalities.find(
        (loc) => loc.name.toLowerCase() === defaultArea.toLowerCase()
      )?.name) ||
    confirmedLocalities[0]?.name ||
    "";
  const todayIso = useSyncExternalStore(
    subscribeToNoop,
    getClientTodayIso,
    getServerTodayIso
  );
  const [customAreaMode, setCustomAreaMode] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [locationFeedback, setLocationFeedback] = useState<{
    type: "success" | "info";
    text: string;
  } | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedResult, setSubmittedResult] = useState<{
    response: BookingEnquiryResponse;
    data: BookingParsedValues;
  } | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues, unknown, BookingParsedValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      customerName: "",
      phoneNumber: "",
      appliance: defaultAppliance,
      problem: PROBLEMS_BY_APPLIANCE[defaultAppliance][0],
      area: initialArea,
      preferredDate: "",
      additionalDetails: "",
      exactLocationUrl: "",
      companyWebsite: "",
    },
  });

  useEffect(() => {
    if (todayIso) {
      setValue("preferredDate", todayIso);
    }
    setValue("formLoadedAt", Date.now());
  }, [todayIso, setValue]);

  const selectedAppliance = useWatch({
    control,
    name: "appliance",
  });

  const selectedArea = useWatch({
    control,
    name: "area",
  });

  const liveFormValues = useWatch({
    control,
  });

  function handleDetectLocation() {
    if (typeof window === "undefined" || !("geolocation" in navigator)) {
      setLocationFeedback({
        type: "info",
        text: "GPS detection is not supported in this browser. You can leave this blank or paste a Google Maps link.",
      });
      return;
    }

    setIsLocating(true);
    setLocationFeedback(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude.toFixed(6);
        const lng = position.coords.longitude.toFixed(6);
        const mapsPinUrl = `https://maps.google.com/?q=${lat},${lng}`;
        setValue("exactLocationUrl", mapsPinUrl, { shouldValidate: true });
        setIsLocating(false);
        setLocationFeedback({
          type: "success",
          text: `Exact location pin captured (~${Math.round(position.coords.accuracy)}m accuracy).`,
        });
      },
      () => {
        setIsLocating(false);
        setLocationFeedback({
          type: "info",
          text: "Location permission was skipped or unavailable. This field is optional—you can leave it empty or paste a Google Maps link.",
        });
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      }
    );
  }

  function buildWhatsAppSummaryText(fields: {
    referenceId?: string;
    customerName?: string;
    phoneNumber?: string;
    appliance?: string;
    problem?: string;
    area?: string;
    preferredDate?: string;
    exactLocationUrl?: string;
    additionalDetails?: string;
  }): string {
    const headerLine = fields.referenceId
      ? `Hello ${BUSINESS_CONFIG.name}, I submitted a service enquiry (Ref: ${fields.referenceId}).`
      : `Hello ${BUSINESS_CONFIG.name}, I need appliance repair service in Hyderabad.`;

    const detailRows: Array<[string, string | undefined]> = [
      ["Name", fields.customerName],
      ["Phone", fields.phoneNumber],
      ["Appliance", fields.appliance],
      ["Issue", fields.problem],
      ["Area", fields.area ? `${fields.area}, Hyderabad` : undefined],
      ["Preferred Date", fields.preferredDate],
      ["Exact Location", fields.exactLocationUrl],
      ["Notes", fields.additionalDetails],
    ];

    const formattedDetails = detailRows
      .filter(([, value]) => Boolean(value?.trim()))
      .map(([label, value]) => `*${label}:* ${value?.trim()}`);

    return [headerLine, ...formattedDetails].join("\n");
  }

  const problemOptions =
    PROBLEMS_BY_APPLIANCE[selectedAppliance || defaultAppliance] ||
    PROBLEMS_BY_APPLIANCE["Washing Machine"];

  useEffect(() => {
    if (selectedAppliance) {
      const nextProblems = PROBLEMS_BY_APPLIANCE[selectedAppliance];
      if (nextProblems?.length) {
        setValue("problem", nextProblems[0]);
      }
    }
  }, [selectedAppliance, setValue]);

  async function onSubmit(values: BookingParsedValues) {
    setSubmitError(null);

    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...values,
          sourcePage,
        }),
      });

      const payload: BookingEnquiryResponse = await response.json();

      if (!response.ok || !payload.success) {
        setSubmitError(
          payload.message ||
            "Unable to submit your request right now. Please try calling or WhatsApp directly."
        );
        return;
      }

      trackConversionEvent("booking_form_submit", {
        event_category: "lead",
        appliance: values.appliance,
        location: values.area,
        source: sourcePage,
      });

      setSubmittedResult({ response: payload, data: values });
    } catch {
      setSubmitError(
        "A network error occurred while submitting your enquiry. Please check your connection or use Call Now / WhatsApp."
      );
    }
  }

  if (submittedResult) {
    const { response, data } = submittedResult;
    const prefilledWaText = buildWhatsAppSummaryText({
      referenceId: response.referenceId ?? "WEB",
      customerName: data.customerName,
      phoneNumber: data.phoneNumber,
      appliance: data.appliance,
      problem: data.problem,
      area: data.area,
      preferredDate: data.preferredDate,
      exactLocationUrl: data.exactLocationUrl,
      additionalDetails: data.additionalDetails,
    });

    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-7 w-7 shrink-0 text-emerald-700"
            aria-hidden="true"
          />
          <div>
            <h3 className="text-xl font-bold text-slate-900">
              Service Enquiry Request Received
            </h3>
            {response.referenceId ? (
              <p className="mt-1 text-sm font-semibold text-emerald-800">
                Reference ID: {response.referenceId}
              </p>
            ) : null}
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {response.message}
            </p>
            <p className="mt-2 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs font-medium text-amber-900">
              Please note: Submitting this form logs your service request. Your
              appointment slot is confirmed only when our coordinator speaks or
              messages you to verify technician availability.
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
          <p className="font-semibold text-slate-900">Submitted Summary</p>
          <dl className="mt-2 grid grid-cols-1 gap-x-4 gap-y-1.5 sm:grid-cols-2">
            <div>
              <dt className="inline font-medium text-slate-500">Appliance: </dt>
              <dd className="inline font-semibold text-slate-900">
                {data.appliance}
              </dd>
            </div>
            <div>
              <dt className="inline font-medium text-slate-500">Area: </dt>
              <dd className="inline font-semibold text-slate-900">
                {data.area}
              </dd>
            </div>
            <div>
              <dt className="inline font-medium text-slate-500">Issue: </dt>
              <dd className="inline text-slate-800">{data.problem}</dd>
            </div>
            <div>
              <dt className="inline font-medium text-slate-500">Date: </dt>
              <dd className="inline text-slate-800">{data.preferredDate}</dd>
            </div>
            {data.exactLocationUrl ? (
              <div className="sm:col-span-2">
                <dt className="inline font-medium text-slate-500">
                  Exact Location:{" "}
                </dt>
                <dd className="inline break-all text-[#1E40AF] underline">
                  <a
                    href={data.exactLocationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {data.exactLocationUrl}
                  </a>
                </dd>
              </div>
            ) : null}
          </dl>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={getWhatsAppHref(prefilledWaText)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackConversionEvent("whatsapp_click", {
                event_category: "lead",
                appliance: data.appliance,
                location: data.area,
                source: "booking_confirmation",
              })
            }
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#15803D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#166534] transition-colors"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Send Details on WhatsApp for Faster Follow-up</span>
          </a>
          <a
            href={getPhoneHref()}
            onClick={() =>
              trackConversionEvent("phone_click", {
                event_category: "lead",
                source: "booking_confirmation",
              })
            }
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#0F2A4A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#163A63] transition-colors"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Call {BUSINESS_CONFIG.phone}</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedResult(null);
              reset({
                customerName: "",
                phoneNumber: "",
                appliance: defaultAppliance,
                problem: PROBLEMS_BY_APPLIANCE[defaultAppliance][0],
                area: initialArea,
                preferredDate: todayIso,
                additionalDetails: "",
                exactLocationUrl: "",
                companyWebsite: "",
              });
              setCustomAreaMode(false);
              setLocationFeedback(null);
            }}
            className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-8"
    >
      <Suspense fallback={null}>
        <BookingAreaQuerySync
          onAreaSync={(areaName) => {
            setCustomAreaMode(false);
            setValue("area", areaName, { shouldValidate: false });
          }}
        />
      </Suspense>
      {!compactHeader ? (
        <div className="mb-6">
          <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">
            Request Doorstep Appliance Repair in Hyderabad
          </h3>
          <p className="mt-1.5 text-sm text-slate-600">
            Share your appliance fault and locality below. Our team will reach
            out to confirm scheduling and inspection availability.
          </p>
        </div>
      ) : null}

      {/* Honeypot anti-spam field - hidden from real users & assistive tools */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`hp-${sourcePage}`}>Company Website</label>
        <input
          id={`hp-${sourcePage}`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("companyWebsite")}
        />
      </div>

      {submitError ? (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Customer Name */}
        <div className="min-w-0">
          <label
            htmlFor={`customerName-${sourcePage}`}
            className="block text-sm font-semibold text-slate-800"
          >
            Customer Name <span className="text-red-600">*</span>
          </label>
          <input
            id={`customerName-${sourcePage}`}
            type="text"
            autoComplete="name"
            placeholder="Enter your full name"
            aria-invalid={Boolean(errors.customerName)}
            className={`mt-1.5 block w-full rounded-xl border px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 ${
              errors.customerName
                ? "border-red-500 bg-red-50/40"
                : "border-slate-300 bg-white focus:border-[#1D4ED8]"
            }`}
            {...register("customerName")}
          />
          {errors.customerName ? (
            <p className="mt-1.5 text-xs font-medium text-red-600">
              {errors.customerName.message}
            </p>
          ) : null}
        </div>

        {/* Phone Number */}
        <div className="min-w-0">
          <label
            htmlFor={`phoneNumber-${sourcePage}`}
            className="block text-sm font-semibold text-slate-800"
          >
            Indian Mobile Number <span className="text-red-600">*</span>
          </label>
          <input
            id={`phoneNumber-${sourcePage}`}
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            placeholder="e.g. 9876543210"
            aria-invalid={Boolean(errors.phoneNumber)}
            className={`mt-1.5 block w-full rounded-xl border px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 ${
              errors.phoneNumber
                ? "border-red-500 bg-red-50/40"
                : "border-slate-300 bg-white focus:border-[#1D4ED8]"
            }`}
            {...register("phoneNumber")}
          />
          {errors.phoneNumber ? (
            <p className="mt-1.5 text-xs font-medium text-red-600">
              {errors.phoneNumber.message}
            </p>
          ) : null}
        </div>

        {/* Select Appliance */}
        <div className="min-w-0">
          <label
            htmlFor={`appliance-${sourcePage}`}
            className="block text-sm font-semibold text-slate-800"
          >
            Select Appliance <span className="text-red-600">*</span>
          </label>
          <select
            id={`appliance-${sourcePage}`}
            aria-invalid={Boolean(errors.appliance)}
            className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 focus:border-[#1D4ED8]"
            {...register("appliance")}
          >
            {APPLIANCE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.appliance ? (
            <p className="mt-1.5 text-xs font-medium text-red-600">
              {errors.appliance.message}
            </p>
          ) : null}
        </div>

        {/* Select Problem */}
        <div className="min-w-0">
          <label
            htmlFor={`problem-${sourcePage}`}
            className="block text-sm font-semibold text-slate-800"
          >
            Select Problem <span className="text-red-600">*</span>
          </label>
          <select
            id={`problem-${sourcePage}`}
            aria-invalid={Boolean(errors.problem)}
            className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 focus:border-[#1D4ED8]"
            {...register("problem")}
          >
            {problemOptions.map((problem) => (
              <option key={problem} value={problem}>
                {problem}
              </option>
            ))}
          </select>
          {errors.problem ? (
            <p className="mt-1.5 text-xs font-medium text-red-600">
              {errors.problem.message}
            </p>
          ) : null}
        </div>

        {/* Hyderabad Area / Location */}
        <div className="min-w-0">
          <label
            htmlFor={`area-select-${sourcePage}`}
            className="block text-sm font-semibold text-slate-800"
          >
            Hyderabad Area / Locality <span className="text-red-600">*</span>
          </label>
          {!customAreaMode ? (
            <select
              id={`area-select-${sourcePage}`}
              aria-invalid={Boolean(errors.area)}
              value={selectedArea || initialArea}
              onChange={(e) => {
                if (e.target.value === "__other__") {
                  setCustomAreaMode(true);
                  setValue("area", "", { shouldValidate: true });
                } else {
                  setValue("area", e.target.value, { shouldValidate: true });
                }
              }}
              className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 focus:border-[#1D4ED8]"
            >
              {confirmedLocalities.map((loc) => (
                <option key={loc.slug} value={loc.name}>
                  {loc.name}
                </option>
              ))}
              <option value="__other__">Other Hyderabad Locality...</option>
            </select>
          ) : (
            <div className="mt-1.5 flex gap-2">
              <input
                id={`area-select-${sourcePage}`}
                type="text"
                placeholder="Type your Hyderabad locality"
                aria-invalid={Boolean(errors.area)}
                className="block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900"
                {...register("area")}
              />
              <button
                type="button"
                onClick={() => {
                  setCustomAreaMode(false);
                  setValue("area", initialArea || "Hyderabad", {
                    shouldValidate: true,
                  });
                }}
                className="shrink-0 rounded-xl border border-slate-300 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                List
              </button>
            </div>
          )}
          {errors.area ? (
            <p className="mt-1.5 text-xs font-medium text-red-600">
              {errors.area.message}
            </p>
          ) : null}
        </div>

        {/* Preferred Service Date */}
        <div className="min-w-0">
          <label
            htmlFor={`preferredDate-${sourcePage}`}
            className="block text-sm font-semibold text-slate-800"
          >
            Preferred Service Date <span className="text-red-600">*</span>
          </label>
          <input
            id={`preferredDate-${sourcePage}`}
            type="date"
            min={todayIso}
            aria-invalid={Boolean(errors.preferredDate)}
            className={`mt-1.5 block w-full min-w-0 max-w-full rounded-xl border px-3.5 py-2.5 text-base text-slate-900 ${
              errors.preferredDate
                ? "border-red-500 bg-red-50/40"
                : "border-slate-300 bg-white focus:border-[#1D4ED8]"
            }`}
            {...register("preferredDate")}
          />
          {errors.preferredDate ? (
            <p className="mt-1.5 text-xs font-medium text-red-600">
              {errors.preferredDate.message}
            </p>
          ) : null}
        </div>
      </div>

      {/* Exact Location Pin / Map Link (Optional) */}
      <div className="mt-5">
        <label
          htmlFor={`exactLocation-${sourcePage}`}
          className="block text-sm font-semibold text-slate-800"
        >
          Exact Location Pin / Maps Link (Optional)
        </label>
        <p className="mt-0.5 text-xs text-slate-500">
          Tap below to attach your current GPS Google Maps pin so our technician
          can locate your home easily (also included in WhatsApp enquiries).
        </p>

        <div className="mt-2 flex flex-col gap-2.5 sm:flex-row">
          <input
            id={`exactLocation-${sourcePage}`}
            type="text"
            placeholder="Optional: Tap Get Exact Location or paste Maps link"
            aria-invalid={Boolean(errors.exactLocationUrl)}
            className={`block w-full min-w-0 flex-1 rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 ${
              errors.exactLocationUrl
                ? "border-red-500 bg-red-50/40"
                : "border-slate-300 bg-white focus:border-[#1D4ED8]"
            }`}
            {...register("exactLocationUrl")}
          />
          <button
            type="button"
            onClick={handleDetectLocation}
            disabled={isLocating}
            className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-blue-200 bg-[#EFF6FF] px-4 py-2.5 text-sm font-semibold text-[#1E40AF] transition-colors hover:bg-blue-100 disabled:opacity-60 sm:w-auto cursor-pointer"
          >
            {isLocating ? (
              <>
                <Loader2
                  className="h-4 w-4 animate-spin shrink-0"
                  aria-hidden="true"
                />
                <span>Detecting...</span>
              </>
            ) : (
              <>
                <LocateFixed className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Get Exact Location</span>
              </>
            )}
          </button>
        </div>

        {errors.exactLocationUrl ? (
          <p className="mt-1.5 text-xs font-medium text-red-600">
            {errors.exactLocationUrl.message}
          </p>
        ) : null}

        {locationFeedback ? (
          <p
            className={`mt-1.5 text-xs font-medium ${
              locationFeedback.type === "success"
                ? "text-emerald-700"
                : "text-slate-600"
            }`}
          >
            {locationFeedback.text}
          </p>
        ) : null}

        {liveFormValues.exactLocationUrl &&
        /^https?:\/\/.+/.test(liveFormValues.exactLocationUrl) ? (
          <div className="mt-2 flex flex-wrap items-center gap-3 text-xs">
            <a
              href={liveFormValues.exactLocationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#1E40AF] hover:underline"
            >
              <span>Preview Location on Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => {
                setValue("exactLocationUrl", "", { shouldValidate: true });
                setLocationFeedback(null);
              }}
              className="font-medium text-slate-500 hover:text-slate-800 underline cursor-pointer"
            >
              Clear Location
            </button>
          </div>
        ) : null}
      </div>

      {/* Additional Details */}
      <div className="mt-5">
        <label
          htmlFor={`additionalDetails-${sourcePage}`}
          className="block text-sm font-semibold text-slate-800"
        >
          Additional Details (Optional)
        </label>
        <textarea
          id={`additionalDetails-${sourcePage}`}
          rows={3}
          placeholder="Mention apartment block, appliance type (e.g., front-load washer or split AC), or error code if visible"
          className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8]"
          {...register("additionalDetails")}
        />
        {errors.additionalDetails ? (
          <p className="mt-1.5 text-xs font-medium text-red-600">
            {errors.additionalDetails.message}
          </p>
        ) : null}
      </div>

      <div className="mt-6 space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex min-h-[50px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#C2410C] px-6 py-3 text-base font-bold text-white shadow-sm transition-colors hover:bg-[#9A3412] disabled:opacity-65 sm:w-auto cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                <span>Sending Request...</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Request Service Visit</span>
              </>
            )}
          </button>

          <a
            href={getWhatsAppHref(
              buildWhatsAppSummaryText({
                customerName: liveFormValues.customerName,
                phoneNumber: liveFormValues.phoneNumber,
                appliance: liveFormValues.appliance || defaultAppliance,
                problem: liveFormValues.problem,
                area: liveFormValues.area || initialArea,
                preferredDate: liveFormValues.preferredDate,
                exactLocationUrl: liveFormValues.exactLocationUrl,
                additionalDetails: liveFormValues.additionalDetails,
              })
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackConversionEvent("whatsapp_click", {
                event_category: "lead",
                appliance: liveFormValues.appliance || defaultAppliance,
                location: liveFormValues.area || initialArea,
                source: `${sourcePage}_form_whatsapp`,
              })
            }
            className="inline-flex min-h-[50px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#15803D] px-5 py-3 text-sm sm:text-base font-bold text-white shadow-sm transition-colors hover:bg-[#166534] sm:w-auto"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Send via WhatsApp</span>
          </a>
        </div>
        <p className="text-xs leading-relaxed text-slate-500">
          Booking confirmation is provided once our coordinator contacts you.
        </p>
      </div>
    </form>
  );
}
