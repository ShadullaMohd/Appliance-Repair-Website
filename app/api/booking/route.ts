import { NextResponse, type NextRequest } from "next/server";
import {
  bookingFormSchema,
  normalizeIndianPhone,
} from "@/lib/validations";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 8;
const rateLimitMap = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recentTimestamps = (rateLimitMap.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (recentTimestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitMap.set(ip, recentTimestamps);
    return true;
  }
  recentTimestamps.push(now);
  rateLimitMap.set(ip, recentTimestamps);
  return false;
}

function createReferenceId(): string {
  const randomPart = Math.floor(100000 + Math.random() * 900000);
  return `HYD-${randomPart}`;
}

export async function POST(request: NextRequest) {
  try {
    const clientIp =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Too many enquiry requests in a short period. Please wait a few minutes or call us directly.",
        },
        { status: 429 }
      );
    }

    const rawBody = await request.json();

    // Check honeypot or unrealistically fast bot submission (< 1200ms)
    if (
      typeof rawBody?.companyWebsite === "string" &&
      rawBody.companyWebsite.trim().length > 0
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Unable to verify form submission.",
        },
        { status: 400 }
      );
    }

    if (
      typeof rawBody?.formLoadedAt === "number" &&
      rawBody.formLoadedAt > 0 &&
      Date.now() - rawBody.formLoadedAt < 1200
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please review your details briefly before submitting.",
        },
        { status: 400 }
      );
    }

    const parsed = bookingFormSchema.safeParse(rawBody);
    if (!parsed.success) {
      const flattened = parsed.error.flatten();
      return NextResponse.json(
        {
          success: false,
          message: "Please check the highlighted form fields and try again.",
          errors: flattened.fieldErrors,
        },
        { status: 400 }
      );
    }

    const normalizedData = {
      ...parsed.data,
      phoneNumber: normalizeIndianPhone(parsed.data.phoneNumber),
      sourcePage:
        typeof rawBody?.sourcePage === "string"
          ? rawBody.sourcePage.slice(0, 80)
          : "website",
    };

    const referenceId = createReferenceId();
    const receivedAt = new Date().toISOString();

    // Optional server-side webhook integration for forwarding leads to CRM/Sheet/Email
    const webhookUrl = process.env.BOOKING_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            referenceId,
            receivedAt,
            ...normalizedData,
          }),
        });
      } catch (webhookError) {
        console.error("Optional booking webhook forward error:", webhookError);
      }
    }

    return NextResponse.json(
      {
        success: true,
        referenceId,
        status: "enquiry_received",
        receivedAt,
        message:
          "Thank you. Your appliance repair enquiry has been logged and our team will contact you to confirm technician availability.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message:
          "Invalid request payload. Please verify your details or reach us directly via phone or WhatsApp.",
      },
      { status: 400 }
    );
  }
}
