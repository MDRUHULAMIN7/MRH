import Link from "next/link";
import { Clock3, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BrandLogo } from "@/components/ui/brand-logo";
import { Container } from "@/components/ui/container";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site-config";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-carbon pb-8 pt-16 text-paper md:pt-20">
      <div
        aria-hidden="true"
        className="blueprint-grid-dark absolute inset-0 opacity-60"
      />
      <Container className="relative">
        <div className="grid gap-12 border-b border-white/12 pb-14 lg:grid-cols-[1.2fr_0.7fr_0.75fr_1.1fr]">
          <div>
            <BrandLogo prominent />
            <p className="mt-6 max-w-md text-sm leading-7 text-steel">
              {siteConfig.summary}
            </p>
            <p className="section-label mt-6 text-amber">
              {siteConfig.descriptor}
            </p>
            {siteConfig.companyProfile ? (
              <a
                className="mt-6 inline-flex border-b border-amber pb-1 text-sm font-bold text-paper"
                href={siteConfig.companyProfile.href}
              >
                {siteConfig.companyProfile.label}
              </a>
            ) : null}
          </div>

          <div>
            <h2 className="section-label mb-6 text-paper">Explore</h2>
            <ul className="space-y-3 text-sm text-steel">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    className="transition-colors hover:text-amber"
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="section-label mb-6 text-paper">Resources</h2>
            <ul className="space-y-3 text-sm text-steel">
              {siteConfig.footerNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    className="transition-colors hover:text-amber"
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              {services.slice(0, 3).map((service) => (
                <li key={service.id}>
                  <Link
                    className="transition-colors hover:text-amber"
                    href={`/services/${service.id}`}
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="section-label mb-6 text-paper">Contact</h2>
            <address className="space-y-4 text-sm not-italic leading-6 text-steel">
              <a
                className="flex gap-3 transition-colors hover:text-amber"
                href={siteConfig.contact.phone.href}
              >
                <Phone aria-hidden="true" className="mt-1 size-4 shrink-0" />
                {siteConfig.contact.phone.display}
              </a>
              <a
                className="flex gap-3 break-all transition-colors hover:text-amber"
                href={siteConfig.contact.email.href}
              >
                <Mail aria-hidden="true" className="mt-1 size-4 shrink-0" />
                {siteConfig.contact.email.display}
              </a>
              <a
                className="flex gap-3 transition-colors hover:text-amber"
                href={siteConfig.contact.whatsapp.href}
                rel="noreferrer"
                target="_blank"
              >
                <MessageCircle
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0"
                />
                WhatsApp
              </a>
              <a
                className="flex gap-3 transition-colors hover:text-amber"
                href={siteConfig.contact.address.href}
                rel="noreferrer"
                target="_blank"
              >
                <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0" />
                {siteConfig.contact.address.display}
              </a>
              <p className="flex gap-3">
                <Clock3 aria-hidden="true" className="mt-1 size-4 shrink-0" />
                {siteConfig.contact.hours}
              </p>
            </address>
            {siteConfig.socials.length > 0 ? (
              <ul className="mt-6 flex flex-wrap gap-4 text-sm font-bold">
                {siteConfig.socials.map((social) => (
                  <li key={social.href}>
                    <a
                      className="hover:text-amber"
                      href={social.href}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-7 text-xs leading-5 text-steel/75 md:flex-row md:items-center md:justify-between">
          <p>
            ©{" "}
            {siteConfig.copyrightStartYear === year
              ? year
              : `${siteConfig.copyrightStartYear}–${year}`}{" "}
            {siteConfig.name}. All rights reserved.
          </p>
          <a
            className="transition-colors hover:text-amber"
            href="https://codeclubitsolutions.com"
            rel="noreferrer"
            target="_blank"
          >
            Developed By CodeClub IT Solutions
          </a>
        </div>
      </Container>
    </footer>
  );
}
