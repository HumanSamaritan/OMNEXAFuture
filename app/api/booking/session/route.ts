import { assertDiscoveryEligible, normalisePhone, discoveryError } from "@/lib/discovery";
import { NextResponse } from "next/server";
import { ROBOTICS_WORKSHOP_TOPIC, ROBOTICS_WORKSHOP_FOCUS } from "@/lib/booking-topics";
import {
  bookingPublicConfig,
  createBookingSession,
  getClientKey,
  isPersonalEmail,
  rateLimited,
  requireWorkEmail,
  sameOriginRequest,
  sanitizeBookingIdentity,
  validateBookingIdentity,
  verifyRecaptcha
} from "@/lib/booking";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 12_288;

export async function POST(request: Request) {
  try {
    if (!sameOriginRequest(request)) {
      return NextResponse.json({ error: "Cross-origin request blocked." }, { status: 403 });
    }

    const contentType = request.headers.get("content-type") || "";
    if (!contentType.toLowerCase().includes("application/json")) {
      return NextResponse.json({ error: "Unsupported request format." }, { status: 415 });
    }

    const length = Number(request.headers.get("content-length") || 0);
    if (Number.isFinite(length) && length > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "Request is too large." }, { status: 413 });
    }

    const raw = await request.text();
    if (Buffer.byteLength(raw, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "Request is too large." }, { status: 413 });
    }

    let body: Record<string, unknown>;
    try {
      body = JSON.parse(raw) as Record<string, unknown>;
    } catch {
      return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }

    // Honeypot: bots often fill hidden fields.
    if (String(body.companyWebsite || "").trim()) {
      return NextResponse.json({ error: "Unable to continue." }, { status: 400 });
    }

    const clientKey = getClientKey(request);
    if (rateLimited("booking-session", clientKey, 6, 10 * 60 * 1000)) {
      return NextResponse.json(
        { error: "Too many booking attempts. Please try again later." },
        { status: 429, headers: { "Retry-After": "600" } }
      );
    }

    const consultancyService = body.consultancyService ? String(body.consultancyService) : undefined;
    if (consultancyService && consultancyService !== "discovery") {
      return NextResponse.json({ error: "Paid sessions require verified payment before scheduling." }, { status: 403 });
    }
    const identity = sanitizeBookingIdentity(body);
    if (consultancyService === "discovery") {
      identity.phone = normalisePhone(identity.phone);
      if (!/^\+[1-9]\d{7,14}$/.test(identity.phone)) return NextResponse.json({ error: "Enter your phone number with country code, for example +65 8123 4567." }, { status: 400 });
      identity.company ||= "Individual";
      identity.jobTitle ||= "Discovery call participant";
      if (identity.focus.length < 10) return NextResponse.json({ error: "Please share your service segment and main question." }, { status: 400 });
    }
    const roboticsWorkshop = !consultancyService && body.bookingTopic === ROBOTICS_WORKSHOP_TOPIC;
    if (roboticsWorkshop) {
      identity.bookingTopic = ROBOTICS_WORKSHOP_TOPIC;
      identity.company ||= "Individual";
      identity.jobTitle ||= "Workshop enquiry";
      identity.focus ||= ROBOTICS_WORKSHOP_FOCUS;
    }
    const validationError = validateBookingIdentity(identity);
    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 });
    }

    if (!consultancyService && !roboticsWorkshop && requireWorkEmail() && isPersonalEmail(identity.email)) {
      return NextResponse.json(
        { error: "Please use your work email address for partnership and business bookings." },
        { status: 400 }
      );
    }

    const captchaToken = String(body.captchaToken || "").trim();
    if (
      !process.env.RECAPTCHA_ENTERPRISE_API_KEY ||
      !process.env.RECAPTCHA_PROJECT_ID ||
      !process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY
    ) {
      return NextResponse.json(
        { error: "Booking verification is temporarily unavailable." },
        { status: 503 }
      );
    }

    const captchaOk = await verifyRecaptcha(
      captchaToken,
      clientKey,
      request.headers.get("user-agent") || undefined
    );
    if (!captchaOk) {
      return NextResponse.json(
        { error: "Please complete the reCAPTCHA verification again." },
        { status: 400 }
      );
    }

    if (consultancyService === "discovery") await assertDiscoveryEligible(identity);
    const token = createBookingSession(identity, consultancyService);
    return NextResponse.json({
      ok: true,
      token,
      booking: bookingPublicConfig(consultancyService === "discovery" ? 15 : undefined)
    });
  } catch (error) {
    const known = discoveryError(error);
    if (known) return NextResponse.json({ error: known.error }, { status: known.status });
    console.error(
      "Booking session error",
      error instanceof Error ? error.message : "Unknown booking session error"
    );
    return NextResponse.json(
      { error: "Unable to start scheduling right now. Please try again shortly." },
      { status: 500 }
    );
  }
}
