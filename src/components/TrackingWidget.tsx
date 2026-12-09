"use client";

import { useState } from "react";
import Icon from "./Icon";
import { site } from "@/content/site";
import type { IconName } from "@/content/types";

const steps: { title: string; meta: string; icon: IconName; state: "done" | "active" | "todo" }[] = [
  { title: "Booking confirmed", meta: "Consignment registered and documentation verified", icon: "check", state: "done" },
  { title: "Picked up", meta: "Collected from origin and handed to the network", icon: "check", state: "done" },
  { title: "In transit", meta: "Moving on the planned route — milestone updates active", icon: "truck", state: "active" },
  { title: "Out for delivery", meta: "Final leg to the consignee", icon: "package", state: "todo" },
  { title: "Delivered", meta: "Digital proof of delivery captured", icon: "check", state: "todo" },
];

const dotTone = {
  done: "bg-teal",
  active: "bg-orange ring-5 ring-orange/18",
  todo: "bg-line",
};

export default function TrackingWidget() {
  const [ref, setRef] = useState("");
  const [shown, setShown] = useState<string | null>(null);

  return (
    <div className="rounded-brand-lg shadow-lift mx-auto max-w-[720px] bg-white p-6 md:p-9">
      <h2 className="mb-1.5">Track your shipment</h2>
      <p className="text-[0.95rem]">Enter your AWB, consignment or docket number.</p>

      <form
        className="flex flex-wrap gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          const v = ref.trim();
          if (v) setShown(v.toUpperCase());
        }}
      >
        <input
          value={ref}
          onChange={(e) => setRef(e.target.value)}
          type="text"
          required
          aria-label="Consignment number"
          placeholder="e.g. ANT123456789"
          className="min-w-65 flex-1 rounded-[10px] border-[1.5px] border-line bg-white px-4 py-3 font-body text-[0.95rem] text-ink transition-all focus:border-orange focus:ring-4 focus:ring-orange/12 focus:outline-none"
        />
        <button type="submit" className="btn btn-primary">
          Track <Icon name="search" />
        </button>
      </form>

      {shown ? (
        <div className="mt-6 border-t border-line pt-5.5">
          <h3 className="mb-1 text-[1.05rem]">
            Consignment <span className="text-orange">{shown}</span>
          </h3>
          <p className="m-0 text-[0.9rem] text-muted">
            This is an illustrative status view. Live tracking runs off our operations system —
            for the current position of a live consignment, call{" "}
            <a href={`tel:${site.phoneHref}`}>{site.phone}</a> or email{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>

          <ul className="m-0 mt-5 list-none p-0">
            {steps.map((s, n) => (
              <li key={s.title} className="relative flex gap-4 pb-5.5">
                {n < steps.length - 1 ? (
                  <span aria-hidden className="absolute top-6.5 bottom-0 left-2.75 w-0.5 bg-line" />
                ) : null}
                <span className={`z-1 grid h-6 w-6 shrink-0 place-items-center rounded-full text-white ${dotTone[s.state]}`}>
                  <Icon name={s.icon} className="h-3 w-3" />
                </span>
                <span>
                  <span className="font-head block text-[0.96rem] font-semibold text-ink">{s.title}</span>
                  <span className="block text-[0.84rem] text-muted">{s.meta}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
