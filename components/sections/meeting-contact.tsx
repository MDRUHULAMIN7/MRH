import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/data/site-config";

export function MeetingContact() {
  return (
    <section className="bg-surface py-16 md:py-20 lg:py-24">
      <Container>
        <div className="grid overflow-hidden border border-carbon/15 lg:grid-cols-2">
          <div className="bg-brand-dark p-7 text-paper sm:p-10 lg:p-12">
            <p className="section-label text-amber">Get in Touch</p>
            <h2 className="display-heading mt-5 text-[clamp(2.5rem,5vw,5rem)] leading-[0.97]">
              Tell Us What Your Project Needs
            </h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-steel">
              Contact us about civil works, product supply, auction-related
              assignments, or industrial scrap removal. Share the project
              location, scope, and expected timeline so we can review your
              requirement.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton href="/contact?subject=meeting#inquiry">
                Send an Enquiry
              </LinkButton>
              <LinkButton href="/quotation" variant="outline">
                Request a Quotation
              </LinkButton>
            </div>
          </div>
          <div className="bg-canvas p-7 sm:p-10 lg:p-12">
            <p className="section-label text-amber-deep">Head Office</p>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-[-0.045em]">
              M/S Md. Rakib Hasan
            </h2>
            <div className="mt-8 divide-y divide-carbon/15 border-y border-carbon/15 text-sm font-semibold">
              <a
                className="flex gap-3 py-4 hover:text-amber-deep"
                href={siteConfig.contact.phone.href}
              >
                <Phone aria-hidden="true" className="size-5 text-amber-deep" />
                {siteConfig.contact.phone.display}
              </a>
              <a
                className="flex gap-3 break-all py-4 hover:text-amber-deep"
                href={siteConfig.contact.email.href}
              >
                <Mail aria-hidden="true" className="size-5 text-amber-deep" />
                {siteConfig.contact.email.display}
              </a>
              <a
                className="flex gap-3 py-4 hover:text-amber-deep"
                href={siteConfig.contact.whatsapp.href}
                rel="noreferrer"
                target="_blank"
              >
                <MessageCircle
                  aria-hidden="true"
                  className="size-5 text-amber-deep"
                />
                WhatsApp MRH
              </a>
              <a
                className="flex gap-3 py-4 hover:text-amber-deep"
                href={siteConfig.contact.address.href}
                rel="noreferrer"
                target="_blank"
              >
                <MapPin
                  aria-hidden="true"
                  className="size-5 shrink-0 text-amber-deep"
                />
                {siteConfig.contact.address.display}
              </a>
            </div>
            <div className="mt-6">
              <LinkButton
                href={siteConfig.contact.address.href}
                rel="noreferrer"
                target="_blank"
                variant="outline"
              >
                Get Directions
              </LinkButton>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
