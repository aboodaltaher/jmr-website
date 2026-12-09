"use client";

import { useEffect, useState } from "react";
import { FormSendError } from "@/components/FormSendError";
import { useForm } from "react-hook-form";
import { useSpamGuard } from "@/components/useSpamGuard";
import { Check, MessageCircle } from "lucide-react";
import { submitAmcRequest } from "@/app/actions";
import { AMC_PREFILL_EVENT, type AmcPrefill } from "@/lib/amc-estimate";
import { trackFormSubmit } from "@/lib/gtag";
import { FormAssurance } from "@/components/FormAssurance";
import { type FormOf, defineSchema, resolver, required, optionalText, optionalEmail } from "@/lib/form-schema";

const schema = defineSchema({
  name: required("Full name is required"),
  phone: required("Phone number is required"),
  propertyType: required("Please select a property type"),
  email: optionalEmail("Please enter a valid email"),
  location: optionalText(),
  units: optionalText(),
  currentContractor: optionalText(),
  notes: optionalText(),
});

type FormData = FormOf<typeof schema>;

const inputClass = (hasError: boolean) =>
  `w-full rounded-md border ${hasError ? "border-red-500" : "border-border"} bg-white px-4 py-3 text-sm transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary`;

export function AmcForm({
  whatsappHref,
  responsePromise = false,
}: {
  whatsappHref: string;
  responsePromise?: boolean;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [sendFailed, setSendFailed] = useState(false);
  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: resolver(schema) });

  // "Request this AMC" in the estimator fills in the machines and the plan.
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const { machines, plan, visits } = (e as CustomEvent<AmcPrefill>).detail;
      setValue("units", String(machines));
      const line = `Estimator: ${plan} plan (${visits} visits a year), ${machines} machine${machines === 1 ? "" : "s"}.`;
      const notes = (getValues("notes") ?? "").replace(/^Estimator: .*$/m, "").trim();
      setValue("notes", notes ? `${line}\n${notes}` : line);
    };
    window.addEventListener(AMC_PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(AMC_PREFILL_EVENT, onPrefill);
  }, [setValue, getValues]);
  const spam = useSpamGuard();

  const onSubmit = async (data: FormData) => {
    const result = await submitAmcRequest({ ...data, ...spam.values() });
    if (result.success) {
      setSendFailed(false);
      setSubmitted(true);
      trackFormSubmit("amc", "amc", "amc_page", { ref: "ref" in result ? result.ref : undefined, phone: data.phone, email: data.email });
    } else {
      setSendFailed(true);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-lg border border-border bg-bg-soft p-10 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
          <Check className="h-8 w-8 text-primary" />
        </div>
        <h2 className="mt-4 font-heading text-2xl font-bold">
          Thanks — your AMC enquiry is in
        </h2>
        <p className="mt-2 text-text-muted">
          Our team will review your units and send a written proposal.
        </p>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#25D366] px-6 py-3 text-sm font-semibold text-[#062e14] hover:bg-[#1fad52] transition-colors"
        >
          <MessageCircle className="h-4 w-4" /> Message us on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {spam.field}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="amc-name" className="mb-1.5 block text-sm font-medium">
            Full name <span className="text-red-500">*</span>
          </label>
          <input
            id="amc-name"
            type="text"
            autoComplete="name"
            {...register("name")}
            className={inputClass(!!errors.name)}
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="amc-phone" className="mb-1.5 block text-sm font-medium">
            Phone <span className="text-red-500">*</span>
          </label>
          <input
            id="amc-phone"
            type="tel"
            autoComplete="tel"
            {...register("phone")}
            className={inputClass(!!errors.phone)}
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="amc-email" className="mb-1.5 block text-sm font-medium">
            Email <span className="text-text-muted">(optional)</span>
          </label>
          <input
            id="amc-email"
            type="email"
            autoComplete="email"
            {...register("email")}
            className={inputClass(!!errors.email)}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="amc-propertyType" className="mb-1.5 block text-sm font-medium">
            Property type <span className="text-red-500">*</span>
          </label>
          <select
            id="amc-propertyType"
            {...register("propertyType")}
            className={inputClass(!!errors.propertyType)}
          >
            <option value="">Select property type</option>
            {["Villa", "Apartment", "Office", "Shop", "Other"].map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {errors.propertyType && (
            <p className="mt-1 text-sm text-red-600">
              {errors.propertyType.message}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="amc-location" className="mb-1.5 block text-sm font-medium">
            Area / emirate <span className="text-text-muted">(optional)</span>
          </label>
          <input
            id="amc-location"
            type="text"
            autoComplete="address-level2"
            placeholder="e.g. Al Barsha, Dubai"
            {...register("location")}
            className={inputClass(!!errors.location)}
          />
        </div>
        <div>
          <label htmlFor="amc-units" className="mb-1.5 block text-sm font-medium">
            Number of AC units <span className="text-text-muted">(optional)</span>
          </label>
          <input
            id="amc-units"
            type="text"
            inputMode="numeric"
            {...register("units")}
            className={inputClass(!!errors.units)}
          />
        </div>
        <div>
          <label htmlFor="amc-contractor" className="mb-1.5 block text-sm font-medium">
            Current AC contractor
          </label>
          <input
            id="amc-contractor"
            type="text"
            {...register("currentContractor")}
            className={inputClass(false)}
          />
        </div>
      </div>
      <div>
        <label htmlFor="amc-notes" className="mb-1.5 block text-sm font-medium">
          Notes
        </label>
        <textarea
          id="amc-notes"
          rows={4}
          {...register("notes")}
          className={inputClass(false)}
        />
      </div>

      {sendFailed && <FormSendError />}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-md bg-primary px-8 py-4 font-medium text-white hover:bg-primary-dark transition-colors disabled:opacity-50"
      >
        {isSubmitting ? "Submitting..." : "Get a Quote"}
      </button>
      {responsePromise && (
        <p className="text-center text-sm text-text-muted">
          Written quote within 24 hours.
        </p>
      )}
      <FormAssurance />
    </form>
  );
}
