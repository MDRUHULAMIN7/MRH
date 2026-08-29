import Link from "next/link";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { services } from "@/data/services";
import { Container } from "@/components/ui/container";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-carbon pb-8 pt-16 text-paper md:pt-24">
      <div
        aria-hidden="true"
        className="blueprint-grid-dark absolute inset-0 opacity-60"
      />
      <Container className="relative">
        <div className="grid gap-12 border-b border-white/12 pb-14 lg:grid-cols-[1.25fr_0.65fr_0.85fr_1.1fr]">
          <div>
            <Link className="inline-flex items-center gap-3" href="/">
              <span className="grid size-12 place-items-center bg-amber font-heading text-sm font-black text-carbon">
                MRH
              </span>
              <span className="font-heading text-lg font-bold">
                {siteConfig.name}
              </span>
            </Link>
            <p className="mt-7 max-w-md text-sm leading-7 text-steel">
              {siteConfig.summary}
            </p>
            <p className="label-mono mt-7 text-amber">
              {siteConfig.descriptor}
            </p>
          </div>

          <div>
            <h2 className="label-mono mb-6 text-paper">Navigation</h2>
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
            <h2 className="label-mono mb-6 text-paper">Core Services</h2>
            <ul className="space-y-3 text-sm text-steel">
              {services.slice(0, 4).map((service) => (
                <li key={service.id}>
                  <Link
                    className="transition-colors hover:text-amber"
                    href={`/services#${service.id}`}
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="label-mono mb-6 text-paper">Contact</h2>
            <address className="space-y-4 text-sm not-italic leading-6 text-steel">
              <a
                className="flex gap-3 transition-colors hover:text-amber"
                href={siteConfig.contact.phone.href}
              >
                <Phone aria-hidden="true" className="mt-1 size-4 shrink-0" />{" "}
                {siteConfig.contact.phone.display}
              </a>
              <a
                className="flex gap-3 break-all transition-colors hover:text-amber"
                href={siteConfig.contact.email.href}
              >
                <Mail aria-hidden="true" className="mt-1 size-4 shrink-0" />{" "}
                {siteConfig.contact.email.display}
              </a>
              <a
                className="flex gap-3 transition-colors hover:text-amber"
                href={siteConfig.contact.address.href}
                rel="noreferrer"
                target="_blank"
              >
                <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0" />{" "}
                {siteConfig.contact.address.display}
              </a>
              <p className="flex gap-3">
                <Clock3 aria-hidden="true" className="mt-1 size-4 shrink-0" />{" "}
                {siteConfig.contact.hours}
              </p>
            </address>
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
