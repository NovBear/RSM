import { useId, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ImagePlus,
  Loader2,
  Lock,
  Mail,
  Phone,
  Send,
  Trash2,
} from "lucide-react";
import { site } from "../../data/site";
import { Button } from "../ui/Button";
import { WhatsAppIcon } from "../ui/icons";

/* ------------------------------------------------------------------ config */

/**
 * Where submissions go.
 *
 * 1. VITE_FORMSPREE_ID  — set this in .env and every enquiry (including the
 *    photo, when Formspree's plan allows attachments) is emailed to you.
 * 2. VITE_FORM_ENDPOINT — any endpoint that accepts multipart/form-data.
 * 3. Neither set         — the form composes a fully-populated email in the
 *    visitor's mail client and hands it to R.S.M. directly. Nothing is ever
 *    faked: we never show a success state unless a submission really left the
 *    browser.
 */
const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID;
const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT;
const ENDPOINT = FORMSPREE_ID
  ? `https://formspree.io/f/${FORMSPREE_ID}`
  : FORM_ENDPOINT || null;

export const BACKEND_CONFIGURED = Boolean(ENDPOINT);

/* ------------------------------------------------------------------- types */

type Field = "name" | "phone" | "email" | "message" | "consent";
type Errors = Partial<Record<Field, string>>;

interface Values {
  name: string;
  phone: string;
  email: string;
  message: string;
  consent: boolean;
  company: string; // honeypot
}

const initial: Values = {
  name: "",
  phone: "",
  email: "",
  message: "",
  consent: false,
  company: "",
};

const PHONE_UK = /^(\+44|0)\s?\d[\d\s()-]{7,14}\d$/;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.name.trim() || v.name.trim().length < 2) e.name = "Please tell us your full name.";
  if (!v.phone.trim()) e.phone = "A contact number helps us arrange the survey.";
  else if (!PHONE_UK.test(v.phone.trim())) e.phone = "Please enter a valid UK phone number.";
  if (!v.email.trim()) e.email = "Please add an email address so we can send your quote.";
  else if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v.email.trim())) e.email = "That email doesn't look right.";
  if (!v.message.trim() || v.message.trim().length < 12)
    e.message = "A sentence or two about the roof helps us quote accurately.";
  if (!v.consent) e.consent = "Please confirm we can contact you about this enquiry.";
  return e;
}

/* ------------------------------------------------------------------- field */

function FieldWrap({
  id,
  label,
  error,
  hint,
  required,
  children,
  className = "",
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="flex items-baseline justify-between gap-2 text-[0.78rem] font-semibold text-navy">
        <span>
          {label} {required && <span className="text-burnt">*</span>}
        </span>
        {hint && <span className="text-[0.68rem] font-normal text-navy/40">{hint}</span>}
      </label>
      <div className="mt-1.5">{children}</div>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 flex items-start gap-1.5 text-[0.72rem] font-medium text-[#b3411f]">
          <AlertCircle className="mt-px size-3 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

const inputCls = (hasError?: boolean) =>
  `w-full rounded-sm border bg-white px-3.5 py-3 text-[0.875rem] text-navy placeholder:text-navy/30 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-burnt/25 ${
    hasError ? "border-[#c4552d]" : "border-navy/15 focus:border-burnt"
  }`;

/* -------------------------------------------------------------------- form */

export function QuoteForm({ compact = false }: { compact?: boolean }) {
  const uid = useId();
  const [values, setValues] = useState<Values>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "submitting" | "success" | "fallback" | "error">("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const startedAt = useRef(Date.now());

  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (touched[key as Field]) {
      const next = validate({ ...values, [key]: value });
      setErrors((e) => ({ ...e, [key]: next[key as Field] }));
    }
  };

  const blur = (key: Field) => {
    setTouched((t) => ({ ...t, [key]: true }));
    const next = validate(values);
    setErrors((e) => ({ ...e, [key]: next[key] }));
  };

  const onFile = (f: File | null) => {
    setFileError(null);
    if (!f) return setFile(null);
    if (!/^image\/(jpeg|png|heic|webp)$/.test(f.type)) {
      setFileError("Please upload a JPG, PNG, WEBP or HEIC image.");
      return;
    }
    if (f.size > 8 * 1024 * 1024) {
      setFileError("That image is over 8MB — please choose a smaller file.");
      return;
    }
    setFile(f);
  };

  /** Human-readable summary used for the mailto fallback. */
  const summary = useMemo(
    () =>
      [
        `Name: ${values.name}`,
        `Phone: ${values.phone}`,
        `Email: ${values.email}`,
        "",
        "Details:",
        values.message,
        "",
        file ? `(I have a photo to attach: ${file.name})` : "",
      ]
        .filter(Boolean)
        .join("\n"),
    [values, file],
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Spam protection: the honeypot field is invisible to people but bots fill
    // it in. Submissions that touch it are silently discarded. A submission
    // timestamp is also sent so the form provider can filter automated posts.
    if (values.company.trim() !== "") return;

    const nextErrors = validate(values);
    setErrors(nextErrors);
    setTouched({
      name: true,
      phone: true,
      email: true,
      message: true,
      consent: true,
    });

    if (Object.keys(nextErrors).length > 0) {
      const first = Object.keys(nextErrors)[0];
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }

    setState("submitting");
    setServerError(null);

    if (!ENDPOINT) {
      // No backend connected: hand off to the visitor's email client.
      const href = `${site.emailHref}?subject=${encodeURIComponent(
        `Free quote request — ${values.name}`,
      )}&body=${encodeURIComponent(summary)}`;
      window.location.href = href;
      setState("fallback");
      return;
    }

    try {
      const body = new FormData();
      body.append("name", values.name);
      body.append("phone", values.phone);
      body.append("email", values.email);
      body.append("message", values.message);
      body.append("consent", "yes");
      body.append("_subject", `Free quote request — ${values.name}`);
      body.append("page", window.location.href);
      body.append("elapsed_ms", String(Date.now() - startedAt.current));
      if (file) body.append("photo", file);

      const res = await fetch(ENDPOINT, {
        method: "POST",
        body,
        headers: { Accept: "application/json" },
      });

      if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
      setState("success");
      setValues(initial);
      setFile(null);
    } catch (err) {
      setState("error");
      setServerError(
        err instanceof Error && err.message
          ? "We couldn't send that just now. Please call or WhatsApp us instead — your details have not been lost."
          : "Something went wrong sending the form.",
      );
    }
  };

  /* ------------------------------------------------------------- success */
  if (state === "success") {
    return (
      <div className="border border-navy/10 bg-white p-8 text-center md:p-12">
        <span className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-teal/10 text-teal">
          <CheckCircle2 className="size-7" strokeWidth={1.8} aria-hidden="true" />
        </span>
        <h3 className="mt-5 font-display text-[1.35rem] font-bold text-navy">Thank you — your request is with us.</h3>
        <p className="mx-auto mt-3 max-w-md text-[0.875rem] leading-relaxed text-navy/60">
          We have received your enquiry and will get back to you to arrange a time to look at the roof and
          prepare your free quotation. If it is urgent, call{" "}
          <a href={site.phoneHref} className="font-semibold text-burnt underline underline-offset-2">
            {site.phoneDisplay}
          </a>
          .
        </p>
        <div className="mt-7 flex flex-col justify-center gap-2.5 sm:flex-row">
          <a
            href={site.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-sm bg-navy px-5 py-3 text-[0.82rem] font-semibold text-white hover:bg-slate-blue"
          >
            <Phone className="size-4" aria-hidden="true" /> Call now
          </a>
          <a
            href={site.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-sm border border-navy/20 px-5 py-3 text-[0.82rem] font-semibold text-navy hover:bg-navy/[0.04]"
          >
            <WhatsAppIcon className="size-4" /> WhatsApp us
          </a>
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------ fallback */
  if (state === "fallback") {
    return (
      <div className="border border-navy/10 bg-white p-8 md:p-10">
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-burnt/10 text-burnt">
          <Mail className="size-6" strokeWidth={1.8} aria-hidden="true" />
        </span>
        <h3 className="mt-5 font-display text-[1.25rem] font-bold text-navy">Almost there — send the email</h3>
        <p className="mt-3 max-w-lg text-[0.875rem] leading-relaxed text-navy/65">
          Your email app should have opened with your enquiry filled in. Press send and it comes straight to
          R.S.M. Roofing. If nothing opened, use one of the buttons below — your details are shown here so you
          can copy them across.
        </p>
        <pre className="mt-5 max-h-52 overflow-auto whitespace-pre-wrap border border-navy/10 bg-ivory p-4 text-[0.75rem] leading-relaxed text-navy/70">
          {summary}
        </pre>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <a
            href={`${site.emailHref}?subject=${encodeURIComponent(`Free quote request — ${values.name || "Roofing"}`)}&body=${encodeURIComponent(summary)}`}
            className="inline-flex items-center gap-2 rounded-sm bg-navy px-5 py-3 text-[0.82rem] font-semibold text-white hover:bg-slate-blue"
          >
            <Mail className="size-4" aria-hidden="true" /> Open email again
          </a>
          <a
            href={site.phoneHref}
            className="inline-flex items-center gap-2 rounded-sm border border-navy/20 px-5 py-3 text-[0.82rem] font-semibold text-navy hover:bg-navy/[0.04]"
          >
            <Phone className="size-4" aria-hidden="true" /> Call {site.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={() => setState("idle")}
            className="inline-flex items-center gap-2 px-2 py-3 text-[0.8rem] font-semibold text-navy/55 underline underline-offset-4 hover:text-navy"
          >
            Back to the form
          </button>
        </div>
      </div>
    );
  }

  /* ---------------------------------------------------------------- form */
  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="border border-navy/10 bg-white p-5 md:p-7 lg:p-8">
      <div className="flex items-start justify-between gap-4 border-b border-navy/10 pb-5">
        <div>
          <h2 className="font-display text-[1.15rem] font-bold text-navy md:text-[1.3rem]">Request your free quote</h2>
          <p className="mt-1 text-[0.8rem] text-navy/55">
            No obligation, no deposit and no pressure — just honest advice.
          </p>
        </div>
        <span className="hidden shrink-0 items-center gap-1.5 rounded-full bg-teal/[0.08] px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.12em] text-teal sm:flex">
          <Lock className="size-3" aria-hidden="true" /> Secure
        </span>
      </div>

      <div className={`mt-5 grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        <FieldWrap id={`${uid}-name`} label="Full name" required error={errors.name}>
          <input
            id={`${uid}-name`}
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Jane Smith"
            value={values.name}
            onChange={(e) => set("name", e.target.value)}
            onBlur={() => blur("name")}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? `${uid}-name-error` : undefined}
            className={inputCls(!!errors.name)}
          />
        </FieldWrap>

        <FieldWrap id={`${uid}-phone`} label="Telephone" required error={errors.phone}>
          <input
            id={`${uid}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="07700 900123"
            value={values.phone}
            onChange={(e) => set("phone", e.target.value)}
            onBlur={() => blur("phone")}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? `${uid}-phone-error` : undefined}
            className={inputCls(!!errors.phone)}
          />
        </FieldWrap>

        <FieldWrap id={`${uid}-email`} label="Email address" required error={errors.email} className="sm:col-span-2">
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="jane@example.co.uk"
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            onBlur={() => blur("email")}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? `${uid}-email-error` : undefined}
            className={inputCls(!!errors.email)}
          />
        </FieldWrap>

        <FieldWrap
          id={`${uid}-message`}
          label="Describe the issue or project"
          required
          error={errors.message}
          hint="min. 12 characters"
          className="sm:col-span-2"
        >
          <textarea
            id={`${uid}-message`}
            name="message"
            rows={compact ? 4 : 5}
            placeholder="Tell us what's happening — a leak, missing tiles, a flat roof that needs replacing, or the full scope of a project."
            value={values.message}
            onChange={(e) => set("message", e.target.value)}
            onBlur={() => blur("message")}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? `${uid}-message-error` : undefined}
            className={`${inputCls(!!errors.message)} resize-y`}
          />
        </FieldWrap>

        {/* photo upload */}
        <div className="sm:col-span-2">
          <span className="block text-[0.78rem] font-semibold text-navy">
            Photo of the roof <span className="font-normal text-navy/40">(optional)</span>
          </span>
          <div className="mt-1.5">
            {file ? (
              <div className="flex items-center justify-between gap-3 rounded-sm border border-teal/30 bg-teal/[0.04] px-3.5 py-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <ImagePlus className="size-4 shrink-0 text-teal" aria-hidden="true" />
                  <span className="truncate text-[0.8rem] font-medium text-navy">{file.name}</span>
                  <span className="shrink-0 text-[0.7rem] text-navy/40">{(file.size / 1024 / 1024).toFixed(1)} MB</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setFile(null);
                    if (fileInput.current) fileInput.current.value = "";
                  }}
                  className="inline-flex size-7 shrink-0 items-center justify-center rounded-full text-navy/50 hover:bg-navy/10 hover:text-navy"
                  aria-label="Remove attached photo"
                >
                  <Trash2 className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <label
                htmlFor={`${uid}-photo`}
                className="flex cursor-pointer items-center gap-3 rounded-sm border border-dashed border-navy/25 bg-ivory/60 px-3.5 py-4 text-[0.8rem] text-navy/55 transition-colors hover:border-burnt/60 hover:bg-burnt/[0.03] hover:text-navy"
              >
                <ImagePlus className="size-4 shrink-0 text-burnt" aria-hidden="true" />
                <span>
                  <span className="font-semibold text-navy">Add a photo</span> — helps us quote faster (JPG, PNG,
                  WEBP or HEIC, max 8MB)
                </span>
                <input
                  id={`${uid}-photo`}
                  name="photo"
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/heic"
                  ref={fileInput}
                  className="sr-only"
                  onChange={(e) => onFile(e.target.files?.[0] ?? null)}
                />
              </label>
            )}
          </div>
          {fileError && (
            <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-[0.72rem] font-medium text-[#b3411f]">
              <AlertCircle className="size-3" aria-hidden="true" />
              {fileError}
            </p>
          )}
        </div>

        {/* honeypot */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor={`${uid}-company`}>Company</label>
          <input
            id={`${uid}-company`}
            name="company"
            tabIndex={-1}
            autoComplete="off"
            value={values.company}
            onChange={(e) => set("company", e.target.value)}
          />
        </div>

        {/* consent */}
        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-consent`} className="flex cursor-pointer items-start gap-2.5 text-[0.78rem] leading-relaxed text-navy/65">
            <input
              id={`${uid}-consent`}
              name="consent"
              type="checkbox"
              checked={values.consent}
              onChange={(e) => set("consent", e.target.checked)}
              onBlur={() => blur("consent")}
              aria-invalid={!!errors.consent}
              aria-describedby={errors.consent ? `${uid}-consent-error` : undefined}
              className="mt-0.5 size-4 shrink-0 rounded-sm border-navy/30 accent-burnt"
            />
            <span>
              I'm happy for R.S.M. Roofing to contact me about this enquiry. Details are used only to respond
              and are never sold or shared — see our{" "}
              <a href="/privacy" className="font-semibold text-navy underline decoration-burnt/50 underline-offset-2">
                privacy policy
              </a>
              .
            </span>
          </label>
          {errors.consent && (
            <p id={`${uid}-consent-error`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-[0.72rem] font-medium text-[#b3411f]">
              <AlertCircle className="size-3" aria-hidden="true" />
              {errors.consent}
            </p>
          )}
        </div>
      </div>

      {serverError && (
        <div role="alert" className="mt-5 flex items-start gap-2.5 border border-[#c4552d]/30 bg-[#c4552d]/[0.06] p-3.5 text-[0.78rem] leading-relaxed text-[#8f3a1c]">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>
            {serverError}{" "}
            <a href={site.phoneHref} className="font-semibold underline underline-offset-2">
              {site.phoneDisplay}
            </a>
          </span>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" size="lg" loading={state === "submitting"} className="w-full sm:w-auto">
          {state === "submitting" ? "Sending…" : "Request My Free Quote"}
        </Button>
        <p className="flex items-center gap-1.5 text-[0.7rem] text-navy/40">
          {state === "submitting" ? (
            <>
              <Loader2 className="size-3 animate-spin" aria-hidden="true" /> Sending securely…
            </>
          ) : (
            <>
              <Clock className="size-3" aria-hidden="true" /> We usually reply the same working day
            </>
          )}
        </p>
      </div>

      {!BACKEND_CONFIGURED && (
        <p className="mt-4 flex items-start gap-2 border-t border-navy/10 pt-4 text-[0.7rem] leading-relaxed text-navy/45">
          <Send className="mt-px size-3 shrink-0 text-burnt" aria-hidden="true" />
          <span>
            <span className="font-semibold text-navy/60">Developer note:</span> no form endpoint is configured
            yet, so submitting opens a pre-filled email to {site.email}. Add{" "}
            <code className="rounded bg-navy/[0.06] px-1 py-0.5 text-[0.68rem] text-navy/70">VITE_FORMSPREE_ID</code>{" "}
            (or{" "}
            <code className="rounded bg-navy/[0.06] px-1 py-0.5 text-[0.68rem] text-navy/70">VITE_FORM_ENDPOINT</code>
            ) in <code className="rounded bg-navy/[0.06] px-1 py-0.5 text-[0.68rem] text-navy/70">.env</code> to
            deliver submissions — and the photo — directly. This note is not shown once an endpoint is set.
          </span>
        </p>
      )}
    </form>
  );
}
