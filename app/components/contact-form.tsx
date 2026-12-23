"use client";

import type { FormEvent } from "react";
import { useState } from "react";

export default function ContactForm() {
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<{
    kind: "success" | "error";
    message: string;
  } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSending) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    setIsSending(true);
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: String(formData.get("email") ?? ""),
          subject: String(formData.get("subject") ?? ""),
          message: String(formData.get("message") ?? ""),
        }),
      });
      const result: unknown = await response.json();

      if (!response.ok) {
        const errorMessage =
          typeof result === "object" &&
          result !== null &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error
            : "Unable to send your message. Please try again.";
        throw new Error(errorMessage);
      }

      form.reset();
      setStatus({
        kind: "success",
        message: "Your message has been sent. Thanks for getting in touch.",
      });
    } catch (error) {
      setStatus({
        kind: "error",
        message:
          error instanceof Error
            ? error.message
            : "Unable to send your message. Please try again.",
      });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <form
      className="contact-form"
      onSubmit={handleSubmit}
      aria-busy={isSending}
    >
      <label htmlFor="contact-email">Email Address</label>
      <input
        id="contact-email"
        name="email"
        type="email"
        autoComplete="email"
        maxLength={254}
        required
      />

      <label htmlFor="contact-subject">Subject</label>
      <input id="contact-subject" name="subject" maxLength={150} required />

      <label htmlFor="contact-message">Message</label>
      <textarea
        id="contact-message"
        name="message"
        rows={5}
        maxLength={10000}
        required
      />

      <div className="contact-form-footer">
        <p
          className={`contact-form-message${status ? ` contact-form-message--${status.kind}` : ""}`}
          role="status"
          aria-live="polite"
        >
          {status?.message ?? "Your message will be sent directly to my inbox."}
        </p>
        <button className="contact-submit" type="submit" disabled={isSending}>
          {isSending ? "Sending..." : "Send Message"}
        </button>
      </div>
    </form>
  );
}
