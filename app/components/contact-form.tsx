"use client";

import type { FormEvent } from "react";

const contactEmail = "hamzajaffer231006@gmail.com";

export default function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const senderEmail = String(formData.get("email"));
    const subject = String(formData.get("subject"));
    const message = String(formData.get("message"));
    const body = `From: ${senderEmail}\n\n${message}`;
    const query = new URLSearchParams({ subject, body });

    window.location.href = `mailto:${contactEmail}?${query.toString()}`;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label htmlFor="contact-email">Email Address</label>
      <input
        id="contact-email"
        name="email"
        type="email"
        autoComplete="email"
        required
      />

      <label htmlFor="contact-subject">Subject</label>
      <input id="contact-subject" name="subject" required />

      <label htmlFor="contact-message">Message</label>
      <textarea id="contact-message" name="message" rows={5} required />

      <div className="contact-form-footer">
        <p>Your email app will open with your message ready to send.</p>
        <button className="contact-submit" type="submit">
          Submit
        </button>
      </div>
    </form>
  );
}
