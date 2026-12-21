"use client";

import HumanVerification from "./HumanVerification";
import { ROBOTICS_WORKSHOP_FOCUS, ROBOTICS_WORKSHOP_TOPIC } from "@/lib/booking-topics";
import { consultancySessions } from "@/lib/consultancy";
import { FormEvent, useEffect, useMemo, useState } from "react";
import styles from "./BookingGate.module.css";

type BookingSlot = {
  start: string;
  end: string;
};

type BookingConfig = {
  durationMinutes: number;
  stepMinutes: number;
  timeZone: string;
  timeZoneLabel: string;
  dayStart: string;
  dayEnd: string;
  horizonDays: number;
};

type Confirmation = {
  start: string;
  end: string;
  email: string;
  meetLink?: string | null;
  manageUrl?: string | null;
};

type Step = "details" | "schedule" | "confirmed";

type FormState = {
  name: string;
  email: string;
  company: string;
  jobTitle: string;
  phone: string;
  focus: string;
  companyWebsite: string;
  segment: string;
};

declare global {
  interface Window {
    omnexaRecaptchaSuccess?: (token: string) => void;
    omnexaRecaptchaExpired?: () => void;
    grecaptcha?: { enterprise?: { reset: (widgetId?: number) => void; ready?: (callback: () => void) => void; render?: (element: HTMLElement, options: Record<string, unknown>) => number } };
  }
}

const initialForm: FormState = {
  name: "",
  email: "",
  company: "",
  jobTitle: "",
  phone: "",
  focus: "",
  companyWebsite: "",
  segment: ""
};

function singaporeTodayParts(): { year: number; month: number; day: number } {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Singapore",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());
  const map = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return {
    year: Number(map.year),
    month: Number(map.month),
    day: Number(map.day)
  };
}

function isoDateFromUtcDate(date: Date): string {
  return [
    date.getUTCFullYear(),
    String(date.getUTCMonth() + 1).padStart(2, "0"),
    String(date.getUTCDate()).padStart(2, "0")
  ].join("-");
}

function upcomingDates(count = 10): string[] {
  const today = singaporeTodayParts();
  const cursor = new Date(Date.UTC(today.year, today.month - 1, today.day));
  const result: string[] = [];

  for (let index = 0; result.length < count && index < 45; index += 1) {
    const candidate = new Date(cursor.getTime() + index * 24 * 60 * 60 * 1000);
    const day = candidate.getUTCDay();
    if (day !== 0 && day !== 6) result.push(isoDateFromUtcDate(candidate));
  }

  return result;
}

function formatDate(date: string, compact = false): string {
  return new Intl.DateTimeFormat("en-SG", {
    timeZone: "Asia/Singapore",
    weekday: compact ? "short" : "long",
    day: "numeric",
    month: compact ? "short" : "long",
    year: compact ? undefined : "numeric"
  }).format(new Date(`${date}T00:00:00+08:00`));
}

function formatWeekday(date: string): string {
  return new Intl.DateTimeFormat("en-SG", {
    timeZone: "Asia/Singapore",
    weekday: "short"
  }).format(new Date(`${date}T00:00:00+08:00`));
}

function formatMonthDay(date: string): string {
  return new Intl.DateTimeFormat("en-SG", {
    timeZone: "Asia/Singapore",
    day: "numeric",
    month: "short"
  }).format(new Date(`${date}T00:00:00+08:00`));
}

function formatTime(iso: string): string {
  return new Intl.DateTimeFormat("en-SG", {
    timeZone: "Asia/Singapore",
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  }).format(new Date(iso));
}

function formatConfirmation(iso: string): string {
  return new Intl.DateTimeFormat("en-SG", {
    timeZone: "Asia/Singapore",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  }).format(new Date(iso));
}

export default function BookingGate({
  recaptchaSiteKey,
  consultancyDiscovery = false,
  roboticsWorkshop = false
}: {
  recaptchaSiteKey: string;
  consultancyDiscovery?: boolean;
  roboticsWorkshop?: boolean;
}) {
  const duration = consultancyDiscovery ? 15 : 30;
  const dates = useMemo(() => upcomingDates(10), []);
  const [step, setStep] = useState<Step>("details");
  const [form, setForm] = useState<FormState>(() => ({ ...initialForm, focus: roboticsWorkshop ? ROBOTICS_WORKSHOP_FOCUS : "" }));
  const [captchaToken, setCaptchaToken] = useState("");
  const [verificationReset, setVerificationReset] = useState(0);
  const [sessionToken, setSessionToken] = useState("");
  const [bookingConfig, setBookingConfig] = useState<BookingConfig | null>(null);
  const [selectedDate, setSelectedDate] = useState(dates[0] || "");
  const [slots, setSlots] = useState<BookingSlot[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<BookingSlot | null>(null);
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [error, setError] = useState("");
  const [datePage, setDatePage] = useState(0);
  const datesPerPage = 5;
  const pageCount = Math.ceil(dates.length / datesPerPage);
  const visibleDates = dates.slice(
    datePage * datesPerPage,
    datePage * datesPerPage + datesPerPage
  );

  useEffect(() => {
    window.omnexaRecaptchaSuccess = (token: string) => {
      setCaptchaToken(token);
      setError("");
    };
    window.omnexaRecaptchaExpired = () => setCaptchaToken("");

    return () => {
      delete window.omnexaRecaptchaSuccess;
      delete window.omnexaRecaptchaExpired;
    };
  }, []);

  useEffect(() => {
    if (step !== "schedule" || !sessionToken || !selectedDate) return;

    let cancelled = false;
    async function loadAvailability() {
      setLoadingSlots(true);
      setSelectedSlot(null);
      setError("");

      try {
        const response = await fetch(
          `/api/booking/availability?date=${encodeURIComponent(selectedDate)}`,
          {
            headers: { authorization: `Bearer ${sessionToken}` },
            cache: "no-store"
          }
        );
        const data = (await response.json()) as {
          error?: string;
          slots?: BookingSlot[];
          booking?: BookingConfig;
        };

        if (!response.ok) throw new Error(data.error || "Unable to load available times.");
        if (cancelled) return;

        setSlots(data.slots || []);
        if (data.booking) setBookingConfig(data.booking);
      } catch (loadError) {
        if (!cancelled) {
          setSlots([]);
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Unable to load available times."
          );
        }
      } finally {
        if (!cancelled) setLoadingSlots(false);
      }
    }

    void loadAvailability();
    return () => {
      cancelled = true;
    };
  }, [step, sessionToken, selectedDate]);

  function updateField(field: keyof FormState, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function resetCaptcha() {
    setCaptchaToken("");
    setVerificationReset(value => value + 1);
  }

  async function startScheduling(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!captchaToken) {
      setError("Please tick ‘I’m not a robot’ below, then continue to available times.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/booking/session", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...form, focus: consultancyDiscovery ? `${form.segment}: ${form.focus}` : form.focus, captchaToken, ...(consultancyDiscovery ? { consultancyService: "discovery" } : {}), ...(roboticsWorkshop ? { bookingTopic: ROBOTICS_WORKSHOP_TOPIC } : {}) })
      });
      const data = (await response.json()) as {
        error?: string;
        token?: string;
        booking?: BookingConfig;
      };

      if (!response.ok || !data.token) {
        throw new Error(data.error || "Unable to continue to scheduling.");
      }

      setSessionToken(data.token);
      setBookingConfig(data.booking || null);
      setStep("schedule");
      setSelectedDate(dates[0] || "");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Unable to continue to scheduling."
      );
      resetCaptcha();
    } finally {
      setLoading(false);
    }
  }

  async function confirmBooking() {
    if (!selectedSlot || !sessionToken) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/booking/create", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          authorization: `Bearer ${sessionToken}`
        },
        body: JSON.stringify({ start: selectedSlot.start })
      });
      const data = (await response.json()) as {
        error?: string;
        booking?: Confirmation;
      };

      if (!response.ok || !data.booking) {
        throw new Error(data.error || "Unable to confirm the meeting.");
      }

      setConfirmation(data.booking);
      setStep("confirmed");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (bookingError) {
      setError(
        bookingError instanceof Error
          ? bookingError.message
          : "Unable to confirm the meeting."
      );
      setSelectedSlot(null);

      if (selectedDate) {
        try {
          const response = await fetch(
            `/api/booking/availability?date=${encodeURIComponent(selectedDate)}`,
            {
              headers: { authorization: `Bearer ${sessionToken}` },
              cache: "no-store"
            }
          );
          const data = (await response.json()) as { slots?: BookingSlot[] };
          if (response.ok) setSlots(data.slots || []);
        } catch {
          // Keep the original booking error visible.
        }
      }
    } finally {
      setLoading(false);
    }
  }

  if (step === "confirmed" && confirmation) {
    return (
      <div className={styles.card} aria-live="polite">
        <div className={styles.successMark} aria-hidden="true">✓</div>
        <p className={styles.kicker}>Step 3 of 3 · Booking confirmed</p>
        <h2>Your conversation is on the calendar.</h2>
        <p className={styles.copy}>
          A calendar invitation has been sent to <strong>{confirmation.email}</strong>.
        </p>

        <div className={styles.confirmationPanel}>
          <span>{duration}-minute {consultancyDiscovery ? "free discovery call" : roboticsWorkshop ? "Robotics & AI workshop planning call" : "introductory conversation"}</span>
          <strong>{formatConfirmation(confirmation.start)}</strong>
          <small>Singapore Time · Google Meet</small>
        </div>

        {confirmation.meetLink ? (
          <a
            className={styles.secondaryAction}
            href={confirmation.meetLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Meet link
          </a>
        ) : null}

        {confirmation.manageUrl ? <a className={styles.secondaryAction} href={confirmation.manageUrl}>Manage or reschedule this appointment →</a> : null}
        <p className={styles.privacyNote}>
          Need to change the meeting? Reply to the calendar invitation or email{" "}
          <a href="mailto:dhiraj.kumar@omnexagoc.com">dhiraj.kumar@omnexagoc.com</a>.
        </p>
      </div>
    );
  }

  if (step === "schedule") {
    return (
      <div className={styles.card} aria-labelledby="booking-schedule-title">
        <div className={styles.scheduleTop}>
          <div>
            <div className={styles.verifiedLine}>
              <span aria-hidden="true">✓</span>
              Step 2 of 3 · Verification complete
            </div>
            <h2 id="booking-schedule-title">Choose a time.</h2>
            <p className={styles.scheduleIntro}>
              Select a {duration}-minute slot that works for you.
            </p>
          </div>
          <button
            className={styles.textButton}
            type="button"
            onClick={() => {
              setStep("details");
              setSessionToken("");
              setSlots([]);
              setSelectedSlot(null);
              setError("");
              resetCaptcha();
            }}
          >
            Edit details
          </button>
        </div>

        <div className={styles.meetingMeta} aria-label="Meeting details">
          <span>Google Meet</span>
          <span aria-hidden="true">•</span>
          <span>{bookingConfig?.durationMinutes || duration} min</span>
          <span aria-hidden="true">•</span>
          <span>Singapore time (UTC+8)</span>
        </div>

        <div className={styles.calendarSection}>
          <div className={styles.calendarHeader}>
            <div>
              <p className={styles.sectionLabel}>Choose a date</p>
              <strong>{formatDate(selectedDate)}</strong>
            </div>
            <div className={styles.pageControls} aria-label="Browse dates">
              <button
                type="button"
                aria-label="Earlier dates"
                disabled={datePage === 0}
                onClick={() => setDatePage((page) => Math.max(0, page - 1))}
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Later dates"
                disabled={datePage >= pageCount - 1}
                onClick={() =>
                  setDatePage((page) => Math.min(pageCount - 1, page + 1))
                }
              >
                →
              </button>
            </div>
          </div>

          <div className={styles.dateRail} aria-label="Choose a date">
            {visibleDates.map((date) => (
              <button
                key={date}
                type="button"
                className={date === selectedDate ? styles.dateActive : styles.dateButton}
                onClick={() => {
                  setSelectedDate(date);
                  setSelectedSlot(null);
                  setError("");
                }}
              >
                <span className={styles.dateDay}>{formatWeekday(date)}</span>
                <span className={styles.dateNumber}>{formatMonthDay(date)}</span>
              </button>
            ))}
          </div>

          <div className={styles.timesHeader}>
            <div>
              <p className={styles.sectionLabel}>Available times</p>
              <strong>{formatDate(selectedDate)}</strong>
            </div>
            <span>{bookingConfig?.durationMinutes || duration}-minute meeting</span>
          </div>

          {error ? <div className={styles.errorBox} role="alert">{error}<br /><a href="mailto:dhiraj.kumar@omnexagoc.com">Need help? Contact Dhiraj</a></div> : null}

          {loadingSlots ? (
            <div className={styles.loadingState}>Checking availability…</div>
          ) : error && !slots.length ? null : slots.length ? (
            <div className={styles.slotGrid}>
              {slots.map((slot) => (
                <button
                  key={slot.start}
                  type="button"
                  className={
                    selectedSlot?.start === slot.start ? styles.slotSelected : styles.slotButton
                  }
                  onClick={() => {
                    setSelectedSlot(slot);
                    setError("");
                  }}
                >
                  {formatTime(slot.start)}
                </button>
              ))}
            </div>
          ) : (
            <div className={styles.emptyState}>
              No times are available on this date. Please choose another day.
            </div>
          )}

          {selectedSlot ? (
            <div className={styles.reviewPanel}>
              <div>
                <span>Selected</span>
                <strong>
                  {formatDate(selectedDate)} · {formatTime(selectedSlot.start)}
                </strong>
                <small>Google Meet · Singapore time</small>
              </div>
              <button
                className={styles.confirmButton}
                type="button"
                disabled={loading}
                onClick={() => void confirmBooking()}
              >
                {loading ? "Confirming…" : "Confirm meeting"}
              </button>
            </div>
          ) : null}
        </div>

        <p className={styles.privacyNote}>
          Your calendar invitation will include the Google Meet link.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.card} aria-labelledby="booking-gate-title">


      <div className={styles.journeySteps} aria-label="Booking progress"><span aria-current="step">1 · Your details</span><span>2 · Choose a time</span><span>3 · Confirmation</span></div>
      <p className={styles.kicker}>{duration}-minute {consultancyDiscovery ? "free discovery call" : "conversation"}</p>
      <h2 id="booking-gate-title">{consultancyDiscovery ? "Start with a free introduction." : "Book a conversation."}</h2>
      <p className={styles.copy}>
        Share your details and choose a live calendar slot. Your invitation includes Google Meet and a private link to change your time.
      </p>

      {consultancyDiscovery ? <p className={styles.privacyNote}>For every service segment. Clarify your goal and fit in 15 minutes. One complimentary introduction per person across all segments. No payment, obligation or automatic paid follow-up. Detailed advice and demos are separately scoped.</p> : null}
      <form className={styles.form} onSubmit={startScheduling}>
        {consultancyDiscovery ? <label>Your focus<select required value={form.segment} onChange={event => updateField("segment", event.target.value)}><option value="">Choose a consultancy segment</option>{consultancySessions.map(service => <option value={service.title} key={service.id}>{service.title}</option>)}</select></label> : null}
        <div className={styles.fieldGrid}>
          <label>
            Full name
            <input
              value={form.name}
              onChange={(event) => updateField("name", event.target.value)}
              autoComplete="name"
              maxLength={100}
              required
            />
          </label>
          <label>
            Email address
            <input
              type="email"
              value={form.email}
              onChange={(event) => updateField("email", event.target.value)}
              autoComplete="email"
              maxLength={254}
              required
            />
          </label>
          <label>
            Company / organisation {consultancyDiscovery || roboticsWorkshop ? "(optional)" : ""}
            <input
              value={form.company}
              onChange={(event) => updateField("company", event.target.value)}
              autoComplete="organization"
              maxLength={160}
              required={!consultancyDiscovery && !roboticsWorkshop}
            />
          </label>
          {!consultancyDiscovery ? <>
          <label>
            Role / job title {roboticsWorkshop ? "(optional)" : ""}
            <input
              value={form.jobTitle}
              onChange={(event) => updateField("jobTitle", event.target.value)}
              autoComplete="organization-title"
              maxLength={120}
              required={!consultancyDiscovery && !roboticsWorkshop}
            />
          </label>
          </> : null}
        </div>

        <label>
          <span className={styles.labelText}>Phone number <span className={styles.optional}>{consultancyDiscovery ? "With country code · Required" : "Optional"}</span></span>
          <input
            type="tel"
            required={consultancyDiscovery}
            placeholder={consultancyDiscovery ? "+65 8123 4567" : undefined}
            value={form.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            autoComplete="tel"
            maxLength={40}
          />
        </label>

        <label>
          <span className={styles.labelText}>What would you like to discuss? <span className={styles.optional}>{consultancyDiscovery ? "Required" : "Optional"}</span></span>
          <textarea
            value={form.focus}
            onChange={(event) => updateField("focus", event.target.value)}
            required={consultancyDiscovery}
            minLength={consultancyDiscovery ? 10 : undefined}
            rows={3}
            maxLength={1200}
            placeholder={consultancyDiscovery ? "Choose your segment and share one question: AI workflows, products, governance, career, NeXaAML / AML / KYC, HMS wellbeing, or sustainability." : "Partnership, product pilot, responsible AI, education or transformation."}
          />
        </label>

        <label className={styles.honeypot} aria-hidden="true">
          Website
          <input
            tabIndex={-1}
            autoComplete="off"
            value={form.companyWebsite}
            onChange={(event) => updateField("companyWebsite", event.target.value)}
          />
        </label>

        <p className={styles.privacyNote}>Complete “I’m not a robot” below to unlock live availability. If verification does not load, reload this page or contact <a href="mailto:dhiraj.kumar@omnexagoc.com">Dhiraj</a>.</p>
        <div className={styles.recaptchaWrap}>
          {recaptchaSiteKey ? (
            <HumanVerification key={verificationReset} siteKey={recaptchaSiteKey} onToken={setCaptchaToken} />
          ) : (
            <div className={styles.verificationUnavailable}>
              Human verification is temporarily unavailable. Please try again shortly.
            </div>
          )}
        </div>

        {error ? <div className={styles.errorBox} role="alert">{error}<br /><a href="mailto:dhiraj.kumar@omnexagoc.com">Need help? Contact Dhiraj</a></div> : null}

        <p className={styles.consent}>
          By continuing, you agree to OMNeXa&apos;s <a href="/privacy">privacy policy</a>. We use
          these details to arrange and follow up on this conversation.
        </p>

        <button
          className={styles.continueButton}
          type="submit"
          disabled={loading || !recaptchaSiteKey}
        >
          {loading ? "Checking…" : "Continue to available times"}
        </button>
      </form>

    </div>
  );
}
