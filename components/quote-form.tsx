"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { siteConfig } from "@/config/site";

export function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <div className="rounded-lg border border-line bg-surface p-5 shadow-card sm:p-7">
      <form className="grid gap-4" onSubmit={handleSubmit}>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-bold text-navy-900">
            Full Name
            <input className="field" name="fullName" type="text" placeholder="Your full name" required />
          </label>
          <label className="grid gap-2 text-sm font-bold text-navy-900">
            Phone Number
            <input className="field" name="phone" type="tel" placeholder="+1 234 567 890" required />
          </label>
        </div>

        <label className="grid gap-2 text-sm font-bold text-navy-900">
          Email Address
          <input className="field" name="email" type="email" placeholder="you@example.com" required />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-bold text-navy-900">
            Property Type
            <select className="field" name="propertyType" defaultValue="" required>
              <option value="" disabled>
                Select property type
              </option>
              {siteConfig.quoteOptions.propertyTypes.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
          <label className="grid gap-2 text-sm font-bold text-navy-900">
            Monthly Electricity Bill
            <select className="field" name="monthlyBill" defaultValue="" required>
              <option value="" disabled>
                Select monthly bill
              </option>
              {siteConfig.quoteOptions.monthlyBills.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
        </div>

        <label className="grid gap-2 text-sm font-bold text-navy-900">
          Interested In
          <select className="field" name="interest" defaultValue="" required>
            <option value="" disabled>
              Select an option
            </option>
            {siteConfig.quoteOptions.interests.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>

        <label className="grid gap-2 text-sm font-bold text-navy-900">
          Message
          <textarea
            className="field min-h-32 resize-y"
            name="message"
            placeholder="Tell us about your property, roof, power outages, or energy goals."
          />
        </label>

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-md bg-navy-950 px-6 py-4 text-sm font-black text-surface transition hover:bg-navy-800 focus:outline-none focus:ring-4 focus:ring-solar-300/45"
        >
          Request My Free Quote
          <Send className="size-4" aria-hidden="true" />
        </button>

        {submitted ? (
          <div className="flex items-start gap-3 rounded-md border border-mint-500/30 bg-mint-100 p-4 text-sm font-semibold text-navy-900">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-mint-600" aria-hidden="true" />
            <span>Thank you. Our solar team will contact you shortly.</span>
          </div>
        ) : null}
      </form>

      <div className="mt-5 border-t border-line pt-5">
        <a
          href={siteConfig.company.whatsappHref}
          className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-mint-500/45 bg-mint-100 px-5 py-3 text-sm font-black text-navy-900 transition hover:border-mint-600 hover:bg-surface sm:w-auto"
        >
          <MessageCircle className="size-4" aria-hidden="true" />
          Prefer WhatsApp? Chat with us now
        </a>
      </div>
    </div>
  );
}
