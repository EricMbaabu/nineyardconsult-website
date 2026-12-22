"use client";

import { useState } from "react";
import {
  CONTACT_INFO,
  FORMSPREE_ID,
  REFERRAL_OPTIONS,
  SERVICE_INTEREST_OPTIONS,
} from "@/lib/constants";

type Status = "idle" | "submitting" | "success" | "error";

const LABELS: Record<string, string> = {
  name: "Name",
  email: "Email",
  company: "Company",
  phone: "Phone",
  service: "Service Interest",
  message: "Message",
  referral: "How did you hear about us?",
};

export function ContactForm({ defaultService = "" }: { defaultService?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // No Formspree ID configured: fall back to a pre-filled email.
    if (!FORMSPREE_ID) {
      const body = Object.keys(LABELS)
        .map((key) => `${LABELS[key]}: ${String(data.get(key) ?? "")}`)
        .join("\n");
      const subject = `Website inquiry from ${String(data.get("name") ?? "")}`;
      window.location.href = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus("submitting");
    setError("");
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
      setError(`Something went wrong. Please try again or email us at ${CONTACT_INFO.email}.`);
    }
  }

  if (status === "success") {
    return (
      <div className="form-success" role="status">
        <h3>Thank you.</h3>
        <p>Your message has been received. A member of our team will be in touch within two business days.</p>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label className="form-field">
          <span>Name *</span>
          <input type="text" name="name" required autoComplete="name" />
        </label>
        <label className="form-field">
          <span>Email *</span>
          <input type="email" name="email" required autoComplete="email" />
        </label>
      </div>
      <div className="form-row">
        <label className="form-field">
          <span>Company</span>
          <input type="text" name="company" autoComplete="organization" />
        </label>
        <label className="form-field">
          <span>Phone</span>
          <input type="tel" name="phone" autoComplete="tel" />
        </label>
      </div>
      <label className="form-field">
        <span>Service Interest *</span>
        <select name="service" required defaultValue={defaultService}>
          <option value="" disabled>
            Select a service
          </option>
          {SERVICE_INTEREST_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </label>
      <label className="form-field">
        <span>Message *</span>
        <textarea name="message" rows={5} required placeholder="Tell us about your market, objectives and timeline." />
      </label>
      <label className="form-field">
        <span>How did you hear about us?</span>
        <select name="referral" defaultValue="">
          <option value="">Select an option</option>
          {REFERRAL_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </label>
      {/* Honeypot field for Formspree spam filtering */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="form-honeypot" aria-hidden="true" />
      {status === "error" && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="glow-btn" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending…" : "Send Inquiry"}
      </button>
    </form>
  );
}
