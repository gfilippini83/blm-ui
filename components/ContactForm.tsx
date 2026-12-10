"use client";

import { useState, type FormEvent } from "react";
import { contact, site } from "@/content/site";

// Static site: no server receives the form yet (SPEC §6). Submitting opens the
// visitor's email app with the message addressed and filled in. Phase 1b swaps
// this for a POST to a Lambda + SES endpoint.

const field = "mt-1.5 w-full border border-pale bg-white px-3 py-2.5 text-base text-body outline-none focus:border-royal";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const subject = `Consultation request: ${get("company") || get("name")}`;
    const body = [
      `Name: ${get("name")}`,
      `Company: ${get("company")}`,
      `Email: ${get("email")}`,
      `Phone: ${get("phone")}`,
      `Area of interest: ${get("interest")}`,
      "",
      get("message"),
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-base font-semibold text-navy">Name</span>
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block">
          <span className="text-base font-semibold text-navy">Company</span>
          <input name="company" autoComplete="organization" className={field} />
        </label>
        <label className="block">
          <span className="text-base font-semibold text-navy">Email</span>
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
        <label className="block">
          <span className="text-base font-semibold text-navy">Phone</span>
          <input name="phone" type="tel" autoComplete="tel" className={field} />
        </label>
      </div>
      <label className="block">
        <span className="text-base font-semibold text-navy">Area of interest</span>
        <select name="interest" required defaultValue="" className={field}>
          <option value="" disabled>
            Choose one
          </option>
          {contact.interests.map((i) => (
            <option key={i}>{i}</option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="text-base font-semibold text-navy">Message</span>
        <textarea name="message" required rows={6} className={field} />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="bg-navy px-5 py-2.5 text-base font-semibold text-white hover:bg-midnight">
          Request a consultation <span aria-hidden="true">›</span>
        </button>
        <p className="text-base text-muted italic">{contact.formNote}</p>
      </div>
      {sent && (
        <p role="status" className="border-l-2 border-positive pl-4 text-base">
          If your email app didn&apos;t open, write to us at{" "}
          <a href={`mailto:${site.email}`} className="text-royal underline">
            {site.email}
          </a>
          .
        </p>
      )}
    </form>
  );
}
