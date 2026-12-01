"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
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
  return message ? (
    <p className="mt-2 text-sm font-medium text-[#9d3429]" id={id} role="alert">
      {message}
    </p>
  ) : null;
}

const subjects = [
  { value: "general", label: "General inquiry" },
  { value: "meeting", label: "Book a meeting inquiry" },
  { value: "company-profile", label: "Company profile request" },
] as const;

export function ContactForm() {
  const searchParams = useSearchParams();
  const [reviewed, setReviewed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "general",
      message: "",
      consent: false,
      website: "",
    },
  });

  useEffect(() => {
    const subject = searchParams.get("subject");
    if (subjects.some((item) => item.value === subject))
      setValue("subject", subject as ContactFormValues["subject"]);
  }, [searchParams, setValue]);

  return (
    <form
      className="border border-carbon/18 bg-white/60 p-5 shadow-[12px_12px_0_rgb(11_13_15/.06)] sm:p-8 lg:p-10"
      noValidate
      onSubmit={handleSubmit(async (values) => {
        setSubmitting(true);
        setSubmitError("");
        try {
          const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
          const result = await response.json();
          if (!response.ok) throw new Error(result.error || "Could not send your inquiry.");
          setReviewed(true);
        } catch (error) {
          setSubmitError(error instanceof Error ? error.message : "Could not send your inquiry.");
        } finally { setSubmitting(false); }
      })}
    >
      <div className="mb-8 border-b border-carbon/15 pb-7">
        <p className="section-label text-amber-deep">General Inquiry</p>
        <h2 className="mt-3 font-heading text-2xl font-bold tracking-[-0.04em] md:text-3xl">
          How can we help?
        </h2>
        <p className="mt-3 text-sm leading-6 text-graphite/68">
          For pricing and project requirements, use the dedicated quotation
          form.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="contact-name">
            Full name *
          </label>
          <input
            {...register("name")}
            aria-invalid={Boolean(errors.name)}
            className="field-control"
            id="contact-name"
            autoComplete="name"
          />
          <FieldError id="contact-name-error" message={errors.name?.message} />
        </div>
        <div>
          <label className="field-label" htmlFor="contact-email">
            Email *
          </label>
          <input
            {...register("email")}
            aria-invalid={Boolean(errors.email)}
            className="field-control"
            id="contact-email"
            autoComplete="email"
            type="email"
          />
          <FieldError
            id="contact-email-error"
            message={errors.email?.message}
          />
        </div>
        <div>
          <label className="field-label" htmlFor="contact-phone">
            Phone *
          </label>
          <input
            {...register("phone")}
            aria-invalid={Boolean(errors.phone)}
            className="field-control"
            id="contact-phone"
            autoComplete="tel"
            inputMode="tel"
            type="tel"
          />
          <FieldError
            id="contact-phone-error"
            message={errors.phone?.message}
          />
        </div>
        <div>
          <label className="field-label" htmlFor="contact-subject">
            Subject *
          </label>
          <select
            {...register("subject")}
            aria-invalid={Boolean(errors.subject)}
            className="field-control"
            id="contact-subject"
          >
            {subjects.map((subject) => (
              <option key={subject.value} value={subject.value}>
                {subject.label}
              </option>
            ))}
          </select>
          <FieldError
            id="contact-subject-error"
            message={errors.subject?.message}
          />
        </div>
      </div>
      <div className="mt-6">
        <label className="field-label" htmlFor="contact-message">
          Message *
        </label>
        <textarea
          {...register("message")}
          aria-invalid={Boolean(errors.message)}
          className="field-control min-h-36 resize-y"
          id="contact-message"
          rows={6}
        />
        <FieldError
          id="contact-message-error"
          message={errors.message?.message}
        />
      </div>
      <div
        className="absolute -left-[10000px] size-px overflow-hidden"
        aria-hidden="true"
      >
        <label htmlFor="contact-website">Leave empty</label>
        <input {...register("website")} id="contact-website" tabIndex={-1} />
      </div>
      <label className="mt-7 flex cursor-pointer items-start gap-3 text-sm leading-6 text-graphite/72">
        <input
          {...register("consent")}
          className="mt-1 size-4 accent-amber-deep"
          type="checkbox"
        />
        <span>
          I agree that MRH may use these details to respond to this inquiry.
        </span>
      </label>
      <FieldError
        id="contact-consent-error"
        message={errors.consent?.message}
      />
      {reviewed ? (
        <div
          aria-live="polite"
          className="mt-6 flex gap-3 border border-amber-deep/25 bg-amber/12 p-4 text-sm leading-6"
        >
          <CheckCircle2
            aria-hidden="true"
            className="mt-0.5 size-5 shrink-0 text-amber-deep"
          />
          <p>
            <strong>Inquiry sent.</strong> The MRH team has received your message.
          </p>
        </div>
      ) : null}
      <Button className="mt-7 w-full sm:w-auto" showArrow type="submit" disabled={submitting}>{submitting ? "Sending…" : "Send inquiry"}</Button>

    {submitError ? <p className="mt-5 text-sm text-[#9d3429]" role="alert">{submitError}</p> : null}
    </form>
  );
}
