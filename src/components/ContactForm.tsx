"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, LoaderCircle, Send } from "lucide-react";
import { profile } from "@/lib/portfolio-data";

type FormStatus =
  | { type: "success" | "error" | "not-configured"; message: string }
  | null;

type ContactResponse = {
  ok: boolean;
  code?: string;
  message: string;
};

function formValue(data: FormData, name: string) {
  const value = data.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export default function ContactForm() {
  const submissionInFlight = useRef(false);
  const [status, setStatus] = useState<FormStatus>(null);
  const [fallbackHref, setFallbackHref] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submissionInFlight.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = formValue(data, "name");
    const email = formValue(data, "email");
    const subject = formValue(data, "subject");
    const message = formValue(data, "message");
    const mailtoSubject = encodeURIComponent(subject);
    const mailtoBody = encodeURIComponent(
      `From: ${name}\nReply to: ${email}\n\n${message}`,
    );

    setFallbackHref(
      `mailto:${profile.email}?subject=${mailtoSubject}&body=${mailtoBody}`,
    );
    setStatus(null);
    submissionInFlight.current = true;
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          website: formValue(data, "website"),
        }),
      });
      const result = (await response.json()) as ContactResponse;

      if (response.ok && result.ok) {
        setStatus({ type: "success", message: result.message });
        setFallbackHref(null);
        form.reset();
      } else if (result.code === "email_not_configured") {
        setStatus({ type: "not-configured", message: result.message });
      } else {
        setStatus({
          type: "error",
          message: result.message || "The message could not be sent.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        message:
          "The contact service could not be reached. Your message is still available as a direct email draft.",
      });
    } finally {
      submissionInFlight.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="contact-form glass-panel">
      <div aria-hidden="true" className="sr-only">
        <label>
          Leave this field empty
          <input
            autoComplete="off"
            name="website"
            tabIndex={-1}
            type="text"
          />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="field-label">
          Name
          <input
            autoComplete="name"
            className="field-input"
            maxLength={100}
            name="name"
            required
          />
        </label>
        <label className="field-label">
          Email
          <input
            autoComplete="email"
            className="field-input"
            maxLength={254}
            name="email"
            required
            type="email"
          />
        </label>
      </div>
      <label className="field-label mt-5 block">
        Subject
        <input
          className="field-input"
          maxLength={160}
          name="subject"
          required
        />
      </label>
      <label className="field-label mt-5 block">
        Message
        <textarea
          className="field-input min-h-36 resize-y py-3"
          maxLength={4000}
          name="message"
          required
          rows={5}
        />
      </label>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          className="action-button"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? (
            <>
              <LoaderCircle className="animate-spin" size={16} /> Sending
            </>
          ) : (
            <>
              <Send size={15} /> Send message
            </>
          )}
        </button>
        {fallbackHref && (
          <a className="inline-link text-sm" href={fallbackHref}>
            Open direct email draft <ArrowUpRight size={14} />
          </a>
        )}
      </div>
      {status && (
        <p
          aria-live="polite"
          className={`form-status form-status-${status.type}`}
          role="status"
        >
          {status.message}
        </p>
      )}
    </form>
  );
}
