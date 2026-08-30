import type { Metadata } from "next";
import Image from "next/image";
import { Clock3, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Suspense } from "react";
import { ContactForm } from "@/components/contact/contact-form";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact M/s Md. Rakib Hasan in Mohakhali, Dhaka by phone, email, WhatsApp or general inquiry form.",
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
    Icon: MessageCircle,
    label: "WhatsApp",
    value: siteConfig.contact.whatsapp.display,
    href: siteConfig.contact.whatsapp.href,
  },
] as const;

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-carbon pb-12 pt-[calc(var(--header-height)+2.5rem)] text-paper md:pb-16 md:pt-[calc(var(--header-height)+3.5rem)]">
        <div
          aria-hidden="true"
          className="blueprint-grid-dark absolute inset-0"
        />
        <Container className="relative">
          <Breadcrumbs items={[{ label: "Contact" }]} />
          <div className="mt-8 grid overflow-hidden border border-white/12 bg-graphite lg:grid-cols-[1.05fr_0.95fr]">
            <div className="p-7 sm:p-10 lg:p-12 xl:p-14">
              <p className="section-label flex items-center gap-3 text-amber">
                <span className="h-px w-9 bg-current" />
                Contact MRH
              </p>
              <h1 className="display-heading mt-5 max-w-3xl text-[clamp(2.8rem,6vw,6.2rem)] leading-[0.92]">
                Let&apos;s discuss the right next step.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-steel md:text-lg md:leading-8">
                Use this page for general questions, company information and
                meeting inquiries. For scope and pricing, use the separate
                quotation page.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <LinkButton href="/quotation">Request a Quotation</LinkButton>
                <LinkButton
                  href="/contact?subject=meeting#inquiry"
                  variant="outline"
                >
                  Book a Meeting Inquiry
                </LinkButton>
              </div>
            </div>
            <div className="relative min-h-72 lg:min-h-full">
              <Image
                alt="Infrastructure connection across a Bangladesh river landscape"
                className="object-cover saturate-[.75]"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                src="/media/infrastructure-demo.avif"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-carbon/70 via-transparent to-transparent"
              />
              <p className="section-label absolute bottom-6 left-6 border-l-2 border-amber pl-3 text-paper">
                Mohakhali, Dhaka
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-paper py-16 md:py-24" id="inquiry">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16 xl:gap-24">
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <p className="section-label text-amber-deep">Direct Contact</p>
              <h2 className="display-heading mt-5 text-[clamp(2.4rem,4.5vw,4.6rem)] leading-[0.98]">
                Speak with the MRH team.
              </h2>
              <p className="mt-5 text-base leading-7 text-graphite/70">
                {siteConfig.contact.responseTime}
              </p>
              <div className="mt-8 divide-y divide-carbon/16 border-y border-carbon/16">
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
                    <span>
                      <span className="section-label block text-graphite/60">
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
                    <p className="section-label text-graphite/60">
                      Business hours
                    </p>
                    <p className="mt-1 text-sm font-semibold leading-6">
                      {siteConfig.contact.hours}
                    </p>
                  </div>
                </div>
              </div>
              {siteConfig.companyProfile ? (
                <a
                  className="mt-6 inline-flex font-bold text-amber-deep underline underline-offset-4"
                  href={siteConfig.companyProfile.href}
                >
                  {siteConfig.companyProfile.label}
                </a>
              ) : null}
              {siteConfig.socials.length > 0 ? (
                <ul className="mt-6 flex flex-wrap gap-4">
                  {siteConfig.socials.map((social) => (
                    <li key={social.href}>
                      <a href={social.href} rel="noreferrer" target="_blank">
                        {social.label}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </aside>
            <Suspense
              fallback={
                <div
                  className="min-h-[40rem] animate-pulse border border-carbon/15 bg-canvas"
                  aria-label="Loading inquiry form"
                />
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </Container>
      </section>

      <section className="bg-canvas py-16 md:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-stretch">
            <div className="bg-carbon p-7 text-paper sm:p-10">
              <MapPin aria-hidden="true" className="size-8 text-amber" />
              <p className="section-label mt-10 text-amber">Office Location</p>
              <h2 className="display-heading mt-4 text-[clamp(2.3rem,4vw,4.5rem)] leading-[0.98]">
                Visit us in Mohakhali, Dhaka.
              </h2>
              <p className="mt-6 text-base leading-7 text-steel">
                {siteConfig.contact.address.display}
              </p>
              <LinkButton
                className="mt-8"
                href={siteConfig.contact.address.href}
                rel="noreferrer"
                target="_blank"
              >
                Open in Google Maps
              </LinkButton>
            </div>
            <div className="min-h-[24rem] overflow-hidden border border-carbon/15 bg-white">
              <iframe
                className="h-full min-h-[24rem] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={siteConfig.contact.mapEmbedUrl}
                title="MRH office location on Google Maps"
              />
            </div>
          </div>
          {!siteConfig.contact.address.confirmed ? (
            <p className="mt-4 text-xs leading-5 text-graphite/60">
              Office address is shown from the current site configuration and
              requires final client confirmation before production launch.
            </p>
          ) : null}
        </Container>
      </section>
    </>
  );
}
