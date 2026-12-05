"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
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
import { getConfirmedLocalities } from "@/lib/locations";
import {
  BUSINESS_CONFIG,
  getPhoneHref,
  getWhatsAppHref,
} from "@/lib/constants";
import { trackConversionEvent } from "@/lib/analytics";
import type { BookingEnquiryResponse } from "@/types";

interface BookingFormProps {
  defaultAppliance?: (typeof APPLIANCE_OPTIONS)[number];
  sourcePage?: string;
  compactHeader?: boolean;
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
  sourcePage = "website",
  compactHeader = false,
}: BookingFormProps) {
  const confirmedLocalities = getConfirmedLocalities();
  const todayIso = useSyncExternalStore(
    subscribeToNoop,
    getClientTodayIso,
    getServerTodayIso
  );
  const [customAreaMode, setCustomAreaMode] = useState(false);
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
      area: confirmedLocalities[0]?.name || "",
      preferredDate: "",
      additionalDetails: "",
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
    const prefilledWaText = [
      `Hello, I just submitted a service enquiry (Ref: ${response.referenceId ?? "WEB"}).`,
      `Name: ${data.customerName}`,
      `Phone: ${data.phoneNumber}`,
      `Appliance: ${data.appliance}`,
      `Issue: ${data.problem}`,
      `Area: ${data.area}, Hyderabad`,
      `Preferred Date: ${data.preferredDate}`,
      data.additionalDetails ? `Notes: ${data.additionalDetails}` : "",
    ]
      .filter(Boolean)
      .join("\n");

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
                area: confirmedLocalities[0]?.name || "",
                preferredDate: todayIso,
                additionalDetails: "",
                companyWebsite: "",
              });
              setCustomAreaMode(false);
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
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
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
        <div>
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
        <div>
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
        <div>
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
        <div>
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
        <div>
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
              defaultValue={confirmedLocalities[0]?.name || ""}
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
                  setValue("area", confirmedLocalities[0]?.name || "Hyderabad", {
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
        <div>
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
            className={`mt-1.5 block w-full rounded-xl border px-3.5 py-2.5 text-base text-slate-900 ${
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

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-[#C2410C] px-6 py-3 text-base font-bold text-white shadow-sm transition-colors hover:bg-[#9A3412] disabled:opacity-65 cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              <span>Sending Request...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Request Service Visit</span>
            </>
          )}
        </button>
        <p className="text-xs text-slate-500">
          Booking confirmation is provided once our coordinator contacts you.
        </p>
      </div>
    </form>
  );
}
