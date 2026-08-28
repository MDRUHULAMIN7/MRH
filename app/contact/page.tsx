import type { Metadata } from "next";
import { Clock3, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { Suspense } from "react";
import { siteConfig } from "@/data/site-config";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/button";
import { ContactForm } from "@/components/contact/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with M/s Md. Rakib Hasan about construction, procurement, auction or project-support requirements in Bangladesh.",
  alternates: { canonical: "/contact" },
};

const contactItems = [
  {
    Icon: Phone,
    label: "Call",
    value: siteConfig.contact.phone.display,
    href: siteConfig.contact.phone.href,
  },
  {
    Icon: Mail,
    label: "Email",
    value: siteConfig.contact.email.display,
    href: siteConfig.contact.email.href,
  },
  {
    Icon: MapPin,
    label: "Office",
    value: siteConfig.contact.address.display,
    href: siteConfig.contact.address.href,
  },
] as const;

export default function ContactPage() {
  return (
    <>
      <PageHero
        coordinate="Response target / 01 business day"
        description="Share the requirement, location and timing. We’ll begin with a direct conversation about scope, coordination and the practical next step."
        eyebrow="Contact MRH"
        image="/media/infrastructure-demo.avif"
        imageAlt="Infrastructure connection across a Bangladesh river landscape"
        title="Start a Conversation."
      />

      <section className="bg-paper py-20 md:py-28 lg:py-32">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16 xl:gap-24">
            <aside className="lg:sticky lg:top-32 lg:self-start">
              <p className="label-mono text-amber-deep">Direct contact</p>
              <h2 className="display-heading mt-5 text-[clamp(2.5rem,5vw,5rem)] leading-[0.97]">
                A dependable start begins with a clear brief.
              </h2>
              <p className="mt-6 max-w-lg text-base leading-7 text-graphite/68">
                {siteConfig.contact.responseTime}
              </p>

              <div className="mt-9 divide-y divide-carbon/16 border-y border-carbon/16">
                {contactItems.map(({ Icon, label, value, href }) => (
                  <a
                    className="group flex gap-4 py-5 transition-colors hover:text-amber-deep"
                    href={href}
                    key={label}
                    rel={href.startsWith("http") ? "noreferrer" : undefined}
                    target={href.startsWith("http") ? "_blank" : undefined}
                  >
                    <Icon
                      aria-hidden="true"
                      className="mt-0.5 size-5 shrink-0 text-amber-deep"
                    />
                    <span className="min-w-0">
                      <span className="label-mono block text-graphite/48">
                        {label}
                      </span>
                      <span className="mt-1 block break-words text-sm font-semibold leading-6">
                        {value}
                      </span>
                    </span>
                  </a>
                ))}
                <div className="flex gap-4 py-5">
                  <Clock3
                    aria-hidden="true"
                    className="mt-0.5 size-5 shrink-0 text-amber-deep"
                  />
                  <div>
                    <p className="label-mono text-graphite/48">Working hours</p>
                    <p className="mt-1 text-sm font-semibold leading-6">
                      {siteConfig.contact.hours}
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-6 border-l-2 border-amber bg-canvas p-4 text-xs leading-5 text-graphite/60">
                {siteConfig.contentStatus}
              </p>
            </aside>

            <Suspense
              fallback={
                <div
                  className="min-h-[42rem] animate-pulse border border-carbon/15 bg-canvas"
                  aria-label="Loading inquiry form"
                />
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-carbon py-16 text-paper md:py-20">
        <div
          aria-hidden="true"
          className="blueprint-grid-dark absolute inset-0"
        />
        <Container className="relative grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div>
            <p className="label-mono text-amber">Office location / Demo</p>
            <h2 className="display-heading mt-5 max-w-3xl text-[clamp(2.5rem,5vw,5.3rem)] leading-[0.95]">
              Meet us in Mohakhali, Dhaka.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-steel">
              {siteConfig.contact.address.display}
            </p>
            <LinkButton
              className="mt-8"
              href={siteConfig.contact.address.href}
              rel="noreferrer"
              target="_blank"
            >
              Open directions
            </LinkButton>
          </div>

          <div className="clip-angle relative min-h-80 overflow-hidden border border-white/15 bg-graphite p-8 md:p-10">
            <div
              aria-hidden="true"
              className="blueprint-grid-dark absolute inset-0"
            />
            <svg
              aria-hidden="true"
              className="absolute inset-0 size-full text-amber"
              fill="none"
              viewBox="0 0 600 420"
            >
              <path
                d="M-20 310 128 210l105 37 95-108 294 97M80 0l50 430M386 0l-32 430M0 96l600 76"
                stroke="currentColor"
                strokeOpacity=".28"
              />
              <circle
                cx="327"
                cy="140"
                r="55"
                stroke="currentColor"
                strokeDasharray="4 9"
              />
              <circle cx="327" cy="140" r="9" fill="currentColor" />
            </svg>
            <div className="relative flex h-full min-h-64 flex-col justify-between">
              <Navigation aria-hidden="true" className="size-8 text-amber" />
              <div>
                <p className="label-mono text-steel">Approximate coordinate</p>
                <p className="mt-2 font-heading text-2xl font-bold">
                  23.78286° N<br />
                  90.39544° E
                </p>
                <p className="mt-4 text-xs leading-5 text-steel">
                  Location shown from reference demo. Confirm exact office pin
                  before launch.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
