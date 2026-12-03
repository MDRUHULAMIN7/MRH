import type { Metadata } from "next";
import {
  CheckCircle2,
  ClipboardList,
  PhoneCall,
  SearchCheck,
} from "lucide-react";
import { Suspense } from "react";
import { QuotationForm } from "@/components/quotation/quotation-form";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Request a Quotation",
  description:
    "Prepare a quotation brief for MRH construction, infrastructure, procurement, auction or project support services.",
  alternates: { canonical: "/quotation" },
};

const steps = [
  {
    Icon: ClipboardList,
    title: "Share the requirement",
    text: "Add the service, location, scope and useful timing details.",
  },
  {
    Icon: SearchCheck,
    title: "Initial review",
    text: "MRH reviews the brief and identifies any missing information.",
  },
  {
    Icon: PhoneCall,
    title: "Clarification",
    text: "The team contacts you using the details provided.",
  },
  {
    Icon: CheckCircle2,
    title: "Quotation basis",
    text: "Scope, assumptions and next actions can then be agreed.",
  },
] as const;

export default function QuotationPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Request a Quotation" }]}
        coordinate="Dedicated project inquiry"
        description="Share the practical information needed for an initial scope review. This quotation flow is separate from general contact inquiries."
        eyebrow="Request a Quotation"
        image="/media/procurement-warehouse-hero-v2.avif"
        imageAlt="Organized procurement warehouse and inspection workflow"
        title="Start with a clear brief."
      />
      <section className="bg-surface py-16 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16 xl:gap-24">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="section-label text-amber-deep">What Happens Next</p>
            <h2 className="display-heading mt-5 text-[clamp(2.4rem,4.5vw,4.6rem)] leading-[0.98]">
              A practical start to the conversation.
            </h2>
            <ol className="mt-8 divide-y divide-carbon/15 border-y border-carbon/15">
              {steps.map(({ Icon, title, text }, index) => (
                <li className="flex gap-4 py-5" key={title}>
                  <span className="grid size-10 shrink-0 place-items-center bg-amber/18 text-amber-deep">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <div>
                    <p className="font-heading font-bold">
                      {String(index + 1).padStart(2, "0")} / {title}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-graphite/68">
                      {text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm leading-6 text-graphite/68">
              Prefer to speak directly? Call{" "}
              <a
                className="font-bold text-amber-deep underline underline-offset-4"
                href={siteConfig.contact.phone.href}
              >
                {siteConfig.contact.phone.display}
              </a>
              .
            </p>
          </aside>
          <Suspense
            fallback={
              <div
                className="min-h-[56rem] animate-pulse border border-carbon/15 bg-canvas"
                aria-label="Loading quotation form"
              />
            }
          >
            <QuotationForm />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
