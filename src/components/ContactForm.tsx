"use client";

import { useState } from "react";
import Icon from "./Icon";
import { site } from "@/content/site";
import { services } from "@/content/services";

/**
 * The site is statically hosted, so there is no server to post to by default.
 *
 * Set NEXT_PUBLIC_FORM_ENDPOINT (Formspree, Getform, Basin, your own API —
 * anything that accepts a JSON POST) and the form submits there. With no
 * endpoint configured it falls back to opening the visitor's mail client with
 * the enquiry pre-filled, so the form is usable from day one.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

const labelCls = "mb-1.5 block font-head text-[0.86rem] font-semibold text-ink";
const inputCls =
  "w-full rounded-[10px] border-[1.5px] border-line bg-white px-4 py-3 font-body text-[0.95rem] text-ink transition-all focus:border-orange focus:ring-4 focus:ring-orange/12 focus:outline-none";

type Status = { kind: "idle" | "sending" | "sent" | "error"; message?: string };

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;

    if (ENDPOINT) {
      setStatus({ kind: "sending" });
      try {
        const res = await fetch(ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        setStatus({
          kind: "sent",
          message: "Thanks — your enquiry is with us. We reply within one working day.",
        });
      } catch {
        setStatus({
          kind: "error",
          message: `Sorry, that did not send. Please email us directly at ${site.email}.`,
        });
      }
      return;
    }

    const body = Object.entries(data)
      .filter(([, v]) => v.trim())
      .map(([k, v]) => `${k}: ${v}`)
      .join("\n");

    window.location.href =
      `mailto:${site.email}` +
      `?subject=${encodeURIComponent(`Website enquiry — ${data.Service || "General"}`)}` +
      `&body=${encodeURIComponent(body)}`;

    setStatus({
      kind: "sent",
      message: `Opening your email app with the enquiry ready to send. If nothing happens, write to us at ${site.email}.`,
    });
  }

  return (
    <div className="rounded-brand-lg shadow-card border border-line bg-white p-6 md:p-10">
      <h2 className="mb-1.5">Request a quote</h2>
      <p className="text-[0.95rem]">
        Tell us what you move, from where to where, and how often. We will come back with a
        written solution rather than a phone estimate.
      </p>

      <form onSubmit={onSubmit} noValidate={false}>
        <div className="grid gap-4.5 sm:grid-cols-2">
          <div>
            <label className={labelCls} htmlFor="f-name">
              Your name <span className="text-orange">*</span>
            </label>
            <input className={inputCls} id="f-name" name="Name" type="text" required autoComplete="name" />
          </div>
          <div>
            <label className={labelCls} htmlFor="f-company">Company</label>
            <input className={inputCls} id="f-company" name="Company" type="text" autoComplete="organization" />
          </div>
        </div>

        <div className="mt-4.5 grid gap-4.5 sm:grid-cols-2">
          <div>
            <label className={labelCls} htmlFor="f-email">
              Email <span className="text-orange">*</span>
            </label>
            <input className={inputCls} id="f-email" name="Email" type="email" required autoComplete="email" />
          </div>
          <div>
            <label className={labelCls} htmlFor="f-phone">
              Phone <span className="text-orange">*</span>
            </label>
            <input className={inputCls} id="f-phone" name="Phone" type="tel" required autoComplete="tel" />
          </div>
        </div>

        <div className="mt-4.5">
          <label className={labelCls} htmlFor="f-service">Service required</label>
          <select className={inputCls} id="f-service" name="Service" defaultValue="">
            <option value="">Not sure yet — advise me</option>
            {services.map((s) => (
              <option key={s.slug}>{s.title}</option>
            ))}
            <option>End-to-end supply chain</option>
          </select>
        </div>

        <div className="mt-4.5">
          <label className={labelCls} htmlFor="f-msg">
            What do you need moved? <span className="text-orange">*</span>
          </label>
          <textarea
            className={`${inputCls} min-h-33 resize-y`}
            id="f-msg"
            name="Message"
            required
            placeholder="Commodity, origin and destination, approximate volume and frequency, any temperature or compliance requirements."
          />
        </div>

        <button type="submit" className="btn btn-primary mt-5" disabled={status.kind === "sending"}>
          {status.kind === "sending" ? "Sending…" : "Send enquiry"}
          <Icon name="arrowRight" />
        </button>

        <p className="mt-3.5 text-[0.82rem] text-muted">
          We reply to enquiries within one working day. Your details are used only to respond to
          this enquiry.
        </p>

        {status.message ? (
          <div
            role="status"
            className={`mt-4 rounded-[10px] border px-4 py-3 text-[0.9rem] ${
              status.kind === "error"
                ? "border-orange/40 bg-orange-100 text-orange-600"
                : "border-[#BFD6D7] bg-teal-100 text-teal"
            }`}
          >
            {status.message}
          </div>
        ) : null}
      </form>
    </div>
  );
}
