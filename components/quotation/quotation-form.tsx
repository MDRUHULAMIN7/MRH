"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { serviceOptions } from "@/data/services";
import {
  quotationFormSchema,
  type QuotationFormValues,
} from "./quotation-form-schema";

function FieldError({ message }: { readonly message?: string }) {
  return message ? (
    <p className="mt-2 text-sm font-medium text-[#9d3429]" role="alert">
      {message}
    </p>
  ) : null;
}

export function QuotationForm() {
  const searchParams = useSearchParams();
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<QuotationFormValues>({
    resolver: zodResolver(quotationFormSchema),
    defaultValues: {
      name: "",
      organization: "",
      email: "",
      phone: "",
      service: "",
      location: "",
      requirements: "",
      budget: "",
      timeline: "",
      consent: false,
      website: "",
    },
  });

  useEffect(() => {
    const requested = searchParams.get("service");
    if (
      requested &&
      serviceOptions.some((option) => option.value === requested)
    )
      setValue("service", requested);
  }, [searchParams, setValue]);

  return (
    <form
      className="border border-carbon/18 bg-surface/65 p-5 shadow-[12px_12px_0_rgb(11_13_15/.07)] sm:p-8 lg:p-10"
      noValidate
      onSubmit={handleSubmit(async (values) => {
        setSubmitting(true);
        try {
          const response = await fetch("/api/quotation", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
          const result = await response.json();
          if (!response.ok) throw new Error(result.error || "Could not submit your quotation request.");
          reset();
          window.dispatchEvent(new CustomEvent("mrh-toast", { detail: { message: "Quotation request submitted successfully.", tone: "success" } }));
        } catch (error) {
          window.dispatchEvent(new CustomEvent("mrh-toast", { detail: { message: error instanceof Error ? error.message : "Could not submit your quotation request.", tone: "error" } }));
        } finally { setSubmitting(false); }
      })}
    >
      <div className="mb-8 border-b border-carbon/15 pb-7">
        <p className="section-label text-amber-deep">Quotation Brief</p>
        <h2 className="mt-3 font-heading text-2xl font-bold tracking-[-0.04em] md:text-3xl">
          Tell us what you require.
        </h2>
        <p className="mt-3 text-sm text-graphite/68">
          Fields marked * are required. Optional budget and timeline help the
          first review.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="quote-name">
            Full name *
          </label>
          <input
            {...register("name")}
            className="field-control"
            id="quote-name"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
          />
          <FieldError message={errors.name?.message} />
        </div>
        <div>
          <label className="field-label" htmlFor="quote-organization">
            Company / organization
          </label>
          <input
            {...register("organization")}
            className="field-control"
            id="quote-organization"
            autoComplete="organization"
            aria-invalid={Boolean(errors.organization)}
          />
          <FieldError message={errors.organization?.message} />
        </div>
        <div>
          <label className="field-label" htmlFor="quote-email">
            Email *
          </label>
          <input
            {...register("email")}
            className="field-control"
            id="quote-email"
            autoComplete="email"
            type="email"
            aria-invalid={Boolean(errors.email)}
          />
          <FieldError message={errors.email?.message} />
        </div>
        <div>
          <label className="field-label" htmlFor="quote-phone">
            Phone *
          </label>
          <input
            {...register("phone")}
            className="field-control"
            id="quote-phone"
            autoComplete="tel"
            inputMode="tel"
            type="tel"
            aria-invalid={Boolean(errors.phone)}
          />
          <FieldError message={errors.phone?.message} />
        </div>
        <div>
          <label className="field-label" htmlFor="service">
            Required service *
          </label>
          <select
            {...register("service")}
            className="field-control"
            id="service"
            aria-invalid={Boolean(errors.service)}
          >
            <option value="">Select a service</option>
            {serviceOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <FieldError message={errors.service?.message} />
        </div>
        <div>
          <label className="field-label" htmlFor="quote-location">
            Project / delivery location *
          </label>
          <input
            {...register("location")}
            className="field-control"
            id="quote-location"
            autoComplete="address-level2"
            aria-invalid={Boolean(errors.location)}
          />
          <FieldError message={errors.location?.message} />
        </div>
        <div>
          <label className="field-label" htmlFor="quote-budget">
            Estimated budget
          </label>
          <input
            {...register("budget")}
            className="field-control"
            id="quote-budget"
            placeholder="Optional"
            aria-invalid={Boolean(errors.budget)}
          />
          <FieldError message={errors.budget?.message} />
        </div>
        <div>
          <label className="field-label" htmlFor="quote-timeline">
            Desired timeline
          </label>
          <input
            {...register("timeline")}
            className="field-control"
            id="quote-timeline"
            placeholder="Optional"
            aria-invalid={Boolean(errors.timeline)}
          />
          <FieldError message={errors.timeline?.message} />
        </div>
      </div>
      <div className="mt-6">
        <label className="field-label" htmlFor="quote-requirements">
          Project requirements *
        </label>
        <textarea
          {...register("requirements")}
          className="field-control min-h-40 resize-y"
          id="quote-requirements"
          rows={7}
          aria-invalid={Boolean(errors.requirements)}
          placeholder="Describe the scope, quantities, specifications, expected outcome and useful timing details."
        />
        <FieldError message={errors.requirements?.message} />
        <p className="mt-2 text-xs text-graphite/68">
          Do not include confidential or sensitive information.
        </p>
      </div>
      <div
        className="absolute -left-[10000px] size-px overflow-hidden"
        aria-hidden="true"
      >
        <label htmlFor="quote-website">Leave empty</label>
        <input {...register("website")} id="quote-website" tabIndex={-1} />
      </div>
      <label className="mt-7 flex cursor-pointer items-start gap-3 text-sm leading-6 text-graphite/72">
        <input
          {...register("consent")}
          className="mt-1 size-4 accent-amber-deep"
          type="checkbox"
        />
        <span>
          I agree that MRH may use these details to respond to this quotation
          request.
        </span>
      </label>
      <FieldError message={errors.consent?.message} />
      <Button className="mt-7 w-full sm:w-auto" showArrow type="submit" disabled={submitting}>
        {submitting ? "Submitting…" : "Request a quotation"}
      </Button>
    </form>
  );
}
