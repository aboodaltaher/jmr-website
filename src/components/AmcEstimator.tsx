"use client";

import { useId, useState } from "react";
import { MessageCircle } from "lucide-react";
import { prices } from "@/data/prices";
import { WHATSAPP } from "@/lib/company";
import { estimateAmc, formatAed, MAX_MACHINES, AMC_PREFILL_EVENT, type AmcPrefill } from "@/lib/amc-estimate";

const plans = prices.amcPlans;
const defaultPlan = plans.find((p) => p.popular)?.name ?? plans[0].name;

export function AmcEstimator() {
  const id = useId();
  const [machinesText, setMachinesText] = useState("3");
  const [plan, setPlan] = useState(defaultPlan);
  const machines = Number(machinesText);
  const est = estimateAmc(plans, plan, machines);

  const waText = est
    ? `Hi AGEC, I'm on your AC AMC page. Please quote the ${est.plan} plan (${est.visits} visits a year) for ${est.machines} machine${est.machines === 1 ? "" : "s"}.`
    : "Hi AGEC, I'm on your AC AMC page. Please quote an AMC for my AC units.";
  const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(waText).replace(/'/g, "%27")}`;

  return (
    <div className="mt-12 rounded-xl border border-border bg-white p-6 md:p-8" data-track-location="amc_estimator">
      <h3 className="font-heading text-2xl font-bold">Estimate your AMC cost</h3>
      <p className="mt-2 text-text-muted">For split and ducted units. VRF systems and chillers are priced separately.</p>

      <div className="mt-6 grid gap-6 md:grid-cols-[200px_1fr]">
        <div>
          <label htmlFor={`${id}-machines`} className="mb-1.5 block text-sm font-medium">
            Number of machines
          </label>
          <input
            id={`${id}-machines`}
            type="number"
            inputMode="numeric"
            min={1}
            max={MAX_MACHINES}
            step={1}
            value={machinesText}
            onChange={(e) => setMachinesText(e.target.value)}
            aria-describedby={`${id}-result`}
            className="w-full rounded-md border border-border bg-white px-4 py-3 text-base focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <fieldset>
          <legend className="mb-1.5 block text-sm font-medium">Plan</legend>
          <div className="grid grid-cols-3 gap-2">
            {plans.map((p) => (
              <label
                key={p.name}
                className="flex cursor-pointer flex-col items-center rounded-md border border-border px-2 py-2.5 text-center text-sm has-[:checked]:border-primary has-[:checked]:bg-primary/10 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary"
              >
                <input
                  type="radio"
                  name={`${id}-plan`}
                  value={p.name}
                  checked={plan === p.name}
                  onChange={() => setPlan(p.name)}
                  className="sr-only"
                />
                <span className="font-semibold">{p.name}</span>
                <span className="text-xs text-text-muted">{p.visits} visits a year</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div id={`${id}-result`} aria-live="polite" className="mt-6 min-h-[13.5rem] rounded-lg md:min-h-[8.5rem] bg-bg-soft p-5">
        {est ? (
          <>
            <p className="font-heading text-2xl font-bold">
              From AED {formatAed(est.total)} per year, excl. VAT
            </p>
            <p className="mt-2 text-sm text-text-muted">
              {est.machines} machine{est.machines === 1 ? "" : "s"} × {est.visits} visits a year × AED {formatAed(est.perVisit)} per
              machine per visit ({est.plan}) = AED {formatAed(est.total)}
            </p>
            <p className="mt-1 text-sm text-text-muted">Final price confirmed after a site visit.</p>
          </>
        ) : (
          <>
            <p className="font-heading text-2xl font-bold text-text-muted">From AED — per year, excl. VAT</p>
            <p className="mt-2 text-sm text-text-muted">Enter a whole number of machines from 1 to {MAX_MACHINES}.</p>
            <p className="mt-1 text-sm text-text-muted">Final price confirmed after a site visit.</p>
          </>
        )}
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md bg-[#25D366] px-6 py-3 font-semibold text-[#062e14] transition-colors hover:bg-[#1fad52]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" /> Send this on WhatsApp
        </a>
        <a
          href="#amc-form"
          onClick={() => {
            if (est) {
              window.dispatchEvent(
                new CustomEvent<AmcPrefill>(AMC_PREFILL_EVENT, {
                  detail: { machines: est.machines, plan: est.plan, visits: est.visits },
                }),
              );
            }
          }}
          className="inline-flex items-center rounded-md bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-dark"
        >
          Request this AMC
        </a>
      </div>
    </div>
  );
}
