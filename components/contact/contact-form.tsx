"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, LoaderCircle } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { serviceOptions } from "@/data/services";
import { Button } from "@/components/ui/button";
import { submitContactDemo } from "@/lib/contact-submission";
import { cn } from "@/lib/utils";
import {
  contactFormSchema,
  type ContactFormValues,
} from "./contact-form-schema";

function FieldError({
  id,
  message,
}: {
  readonly id: string;
  readonly message?: string;
}) {
  if (!message) return null;
  return (
    <p className="mt-2 text-sm font-medium text-[#9d3429]" id={id} role="alert">
      {message}
    </p>
  );
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const [reference, setReference] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      organization: "",
      phone: "",
      email: "",
      service: "",
      location: "",
      summary: "",
      preferredContact: "phone",
      consent: false,
      website: "",
    },
  });

  useEffect(() => {
    const requested = searchParams.get("service");
    if (
      requested &&
      serviceOptions.some((option) => option.value === requested)
    ) {
      setValue("service", requested, { shouldValidate: false });
    }
  }, [searchParams, setValue]);

  const onSubmit = async (values: ContactFormValues) => {
    const result = await submitContactDemo(values);
    setReference(result.reference);
  };

  if (reference) {
    return (
      <div
        aria-live="polite"
        className="grid min-h-[34rem] place-items-center border border-carbon/18 bg-white/50 p-8 text-center"
      >
        <div className="max-w-lg">
          <span className="mx-auto grid size-16 place-items-center bg-amber">
            <CheckCircle2 aria-hidden="true" className="size-8 text-carbon" />
          </span>
          <p className="label-mono mt-8 text-amber-deep">
            Demo inquiry recorded
          </p>
          <h2 className="display-heading mt-4 text-4xl leading-none md:text-5xl">
            Thank you. Your brief is ready for review.
          </h2>
          <p className="mt-6 text-base leading-7 text-graphite/68">
            This is a frontend demonstration, so no message was sent. A live
            submission endpoint can be connected without changing the form
            experience.
          </p>
          <p className="label-mono mt-5 text-graphite/50">
            Reference / {reference}
          </p>
          <Button
            className="mt-8"
            onClick={() => {
              reset();
              setReference(null);
            }}
            type="button"
            variant="outline"
          >
            Start another inquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      className="border border-carbon/18 bg-white/45 p-5 sm:p-8 lg:p-10"
      noValidate
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="mb-9 flex flex-col gap-3 border-b border-carbon/15 pb-7 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="label-mono text-amber-deep">Project inquiry / Demo</p>
          <h2 className="mt-3 font-heading text-2xl font-bold tracking-[-0.04em] md:text-3xl">
            Tell us what needs to move.
          </h2>
        </div>
        <p className="text-xs text-graphite/52">
          Fields marked * are required.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="name">
            Full name *
          </label>
          <input
            {...register("name")}
            aria-describedby={errors.name ? "name-error" : undefined}
            aria-invalid={Boolean(errors.name)}
            autoComplete="name"
            className="field-control"
            id="name"
            placeholder="Your full name"
          />
          <FieldError id="name-error" message={errors.name?.message} />
        </div>
        <div>
          <label className="field-label" htmlFor="organization">
            Company / organization
          </label>
          <input
            {...register("organization")}
            aria-describedby={
              errors.organization ? "organization-error" : undefined
            }
            aria-invalid={Boolean(errors.organization)}
            autoComplete="organization"
            className="field-control"
            id="organization"
            placeholder="Organization name"
          />
          <FieldError
            id="organization-error"
            message={errors.organization?.message}
          />
        </div>
        <div>
          <label className="field-label" htmlFor="phone">
            Phone *
          </label>
          <input
            {...register("phone")}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            aria-invalid={Boolean(errors.phone)}
            autoComplete="tel"
            className="field-control"
            id="phone"
            inputMode="tel"
            placeholder="+880 1XXX-XXXXXX"
            type="tel"
          />
          <FieldError id="phone-error" message={errors.phone?.message} />
        </div>
        <div>
          <label className="field-label" htmlFor="email">
            Email *
          </label>
          <input
            {...register("email")}
            aria-describedby={errors.email ? "email-error" : undefined}
            aria-invalid={Boolean(errors.email)}
            autoComplete="email"
            className="field-control"
            id="email"
            inputMode="email"
            placeholder="name@organization.com"
            type="email"
          />
          <FieldError id="email-error" message={errors.email?.message} />
        </div>
        <div>
          <label className="field-label" htmlFor="service">
            Required service *
          </label>
          <select
            {...register("service")}
            aria-describedby={errors.service ? "service-error" : undefined}
            aria-invalid={Boolean(errors.service)}
            className="field-control"
            id="service"
          >
            <option value="">Select a service</option>
            {serviceOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <FieldError id="service-error" message={errors.service?.message} />
        </div>
        <div>
          <label className="field-label" htmlFor="location">
            Project / delivery location *
          </label>
          <input
            {...register("location")}
            aria-describedby={errors.location ? "location-error" : undefined}
            aria-invalid={Boolean(errors.location)}
            autoComplete="address-level2"
            className="field-control"
            id="location"
            placeholder="City, district or site"
          />
          <FieldError id="location-error" message={errors.location?.message} />
        </div>
      </div>

      <div className="mt-6">
        <label className="field-label" htmlFor="summary">
          Project summary *
        </label>
        <textarea
          {...register("summary")}
          aria-describedby={`summary-hint${errors.summary ? " summary-error" : ""}`}
          aria-invalid={Boolean(errors.summary)}
          className="field-control min-h-36 resize-y"
          id="summary"
          placeholder="Briefly describe the requirement, timeline and any useful specifications."
          rows={6}
        />
        <p className="mt-2 text-xs text-graphite/50" id="summary-hint">
          Please do not include confidential or sensitive information.
        </p>
        <FieldError id="summary-error" message={errors.summary?.message} />
      </div>

      <fieldset className="mt-7">
        <legend className="field-label">Preferred contact method *</legend>
        <div className="flex flex-wrap gap-3">
          {[
            { value: "phone", label: "Phone" },
            { value: "email", label: "Email" },
          ].map((option) => (
            <label
              className="flex min-h-12 cursor-pointer items-center gap-3 border border-carbon/20 px-5 text-sm font-semibold transition-colors has-[:checked]:border-amber-deep has-[:checked]:bg-amber/15"
              key={option.value}
            >
              <input
                className="size-4 accent-amber-deep"
                type="radio"
                value={option.value}
                {...register("preferredContact")}
              />
              {option.label}
            </label>
          ))}
        </div>
        <FieldError
          id="preferred-contact-error"
          message={errors.preferredContact?.message}
        />
      </fieldset>

      <div
        aria-hidden="true"
        className="absolute -left-[10000px] top-auto size-px overflow-hidden"
      >
        <label htmlFor="website">Leave this field empty</label>
        <input
          {...register("website")}
          autoComplete="off"
          id="website"
          tabIndex={-1}
        />
      </div>

      <div className="mt-8 border-t border-carbon/15 pt-7">
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-graphite/70">
          <input
            {...register("consent")}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            aria-invalid={Boolean(errors.consent)}
            className="mt-1 size-4 shrink-0 accent-amber-deep"
            type="checkbox"
          />
          <span>
            I agree that MRH may use these details to respond to this inquiry.
            This consent is not pre-checked.
          </span>
        </label>
        <FieldError id="consent-error" message={errors.consent?.message} />

        <Button
          className="mt-7 w-full sm:w-auto"
          disabled={isSubmitting}
          showArrow={!isSubmitting}
          type="submit"
        >
          {isSubmitting ? (
            <span className="inline-flex items-center gap-2">
              <LoaderCircle
                aria-hidden="true"
                className="size-4 animate-spin"
              />{" "}
              Preparing inquiry…
            </span>
          ) : (
            "Send inquiry"
          )}
        </Button>
        <p
          className={cn(
            "mt-4 text-xs text-graphite/50",
            isSubmitting && "sr-only",
          )}
          aria-live="polite"
        >
          Demo only—submitting will not send data over the network.
        </p>
      </div>
    </form>
  );
}
