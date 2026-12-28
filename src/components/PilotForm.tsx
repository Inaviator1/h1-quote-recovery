"use client";

import { FormEvent, useState } from "react";
import {
  TRADES,
  validatePilotRequest,
  type FieldErrors,
  type PilotRequestFields,
} from "@/lib/pilot-request";

const CONTACT_EMAIL = "london@h1quoterecovery.com";
const WEB3FORMS_URL = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY = "dd6b8aeb-f386-47a4-89cd-a02a6ae235f3";
const SUBMIT_TIMEOUT_MS = 15_000;

const EMPTY = {
  name: "",
  companyName: "",
  trade: "",
  phone: "",
  email: "",
  monthlyOpenQuotes: "",
  website: "",
};

function isWeb3FormsSuccess(payload: unknown): boolean {
  if (!payload || typeof payload !== "object") return false;
  return (payload as { success?: unknown }).success === true;
}

function buildMailto(data: PilotRequestFields): string {
  const subject = `H1 pilot request: ${data.companyName}`;
  const body = [
    `Name: ${data.name}`,
    `Company: ${data.companyName}`,
    `Trade: ${data.trade}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    `Estimated monthly open quotes: ${data.monthlyOpenQuotes}`,
  ].join("\n");
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function PilotForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [fallbackMailto, setFallbackMailto] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  function update(field: keyof typeof EMPTY, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    setFormError("");
    setFallbackMailto("");

    if (values.website.trim()) {
      setSubmitted(true);
      return;
    }

    const local = validatePilotRequest(values);
    if (!local.ok) {
      setErrors(local.errors);
      return;
    }
    setErrors({});

    setSending(true);
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), SUBMIT_TIMEOUT_MS);
    try {
      const response = await fetch(WEB3FORMS_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New H1 pilot request: ${local.data.companyName}`,
          from_name: "H1 Quote Recovery",
          email: local.data.email,
          replyto: local.data.email,
          Name: local.data.name,
          "Company Name": local.data.companyName,
          Trade: local.data.trade,
          Phone: local.data.phone,
          Email: local.data.email,
          "Estimated Monthly Open Quotes": local.data.monthlyOpenQuotes,
        }),
        signal: controller.signal,
      });
      const payload: unknown = await response.json().catch(() => null);
      if (isWeb3FormsSuccess(payload)) {
        setSubmitted(true);
        return;
      }
      setFormError("We could not send your pilot request. Email London with the details below.");
      setFallbackMailto(buildMailto(local.data));
    } catch {
      setFormError("We could not send your pilot request. Email London with the details below.");
      setFallbackMailto(buildMailto(local.data));
    } finally {
      window.clearTimeout(timeoutId);
      setSending(false);
    }
  }

  if (submitted) {
    return (
      <div className="confirm" role="status">
        <p className="eyebrow">Request received</p>
        <h3>We have your pilot request.</h3>
        <p>
          London Harrah will follow up to review your open estimates and confirm whether a
          30-day pilot is a fit. If you want to reach him now, email directly.
        </p>
        <div className="confirm-actions">
          <a className="btn btn-brass" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
        </div>
      </div>
    );
  }

  return (
    <form className="pilot-form" onSubmit={onSubmit} noValidate aria-busy={sending}>
      <div className="form-grid">
        <Field
          id="name"
          label="Name"
          value={values.name}
          error={errors.name}
          autoComplete="name"
          disabled={sending}
          onChange={(value) => update("name", value)}
        />
        <Field
          id="companyName"
          label="Company Name"
          value={values.companyName}
          error={errors.companyName}
          autoComplete="organization"
          disabled={sending}
          onChange={(value) => update("companyName", value)}
        />
        <label className="field" htmlFor="trade">
          <span>Trade</span>
          <select
            id="trade"
            value={values.trade}
            aria-invalid={Boolean(errors.trade)}
            disabled={sending}
            onChange={(event) => update("trade", event.target.value)}
          >
            <option value="">Select a trade</option>
            {TRADES.map((trade) => (
              <option key={trade} value={trade}>
                {trade}
              </option>
            ))}
          </select>
          {errors.trade ? <em>{errors.trade}</em> : null}
        </label>
        <Field
          id="phone"
          label="Phone"
          value={values.phone}
          error={errors.phone}
          autoComplete="tel"
          inputMode="tel"
          disabled={sending}
          onChange={(value) => update("phone", value)}
        />
        <Field
          id="email"
          label="Email"
          type="email"
          value={values.email}
          error={errors.email}
          autoComplete="email"
          disabled={sending}
          onChange={(value) => update("email", value)}
        />
        <Field
          id="monthlyOpenQuotes"
          label="Estimated Monthly Open Quotes"
          value={values.monthlyOpenQuotes}
          error={errors.monthlyOpenQuotes}
          inputMode="decimal"
          hint="Dollar volume of unsold estimates in a typical month."
          disabled={sending}
          onChange={(value) => update("monthlyOpenQuotes", value)}
        />
      </div>

      <div className="hp" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          disabled={sending}
          onChange={(event) => update("website", event.target.value)}
        />
      </div>

      {formError ? (
        <p className="form-error" role="alert">
          {formError}{" "}
          {fallbackMailto ? (
            <a href={fallbackMailto}>Email {CONTACT_EMAIL}</a>
          ) : null}
        </p>
      ) : null}

      <button className="btn btn-brass btn-wide" type="submit" disabled={sending}>
        {sending ? "Sending…" : "Request a 30-Day Pilot"}
      </button>
      <p className="form-fine">
        Or email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </form>
  );
}

function Field({
  id,
  label,
  value,
  error,
  onChange,
  type = "text",
  autoComplete,
  inputMode,
  hint,
  disabled,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
  inputMode?: "tel" | "decimal" | "email";
  hint?: string;
  disabled?: boolean;
}) {
  return (
    <label className="field" htmlFor={id}>
      <span>{label}</span>
      <input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-invalid={Boolean(error)}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
      />
      {hint ? <small>{hint}</small> : null}
      {error ? <em>{error}</em> : null}
    </label>
  );
}
