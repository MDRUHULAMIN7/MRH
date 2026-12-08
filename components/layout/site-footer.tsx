import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/data/site-config";

function SocialIcon({ label }: { readonly label: string }) {
  if (label === "Facebook") {
    return (
      <svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" />
        <path d="M13.6 20v-7h2.8l.4-3h-3.2V8.1c0-.9.3-1.5 1.6-1.5H17V4.4a23 23 0 0 0-2.4-.1c-2.4 0-4.1 1.5-4.1 4.2V10H8v3h2.5v7h3.1Z" fill="#103a2a" />
      </svg>
    );
  }
  if (label === "LinkedIn") {
    return (
      <svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
        <path d="M6.4 8.1H3.3V21h3.1V8.1ZM4.8 3a1.8 1.8 0 1 0 0 3.6A1.8 1.8 0 0 0 4.8 3Zm8.1 5.1H9.8V21h3.1v-6.4c0-1.7.3-3.3 2.4-3.3 2 0 2.1 1.9 2.1 3.4V21h3.1v-7.1c0-3.5-.8-6.1-4.8-6.1-1.9 0-3.2 1.1-3.7 2.1h-.1V8.1Z" />
      </svg>
    );
  }
  if (label === "Instagram") {
    return (
      <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
        <rect
          height="16"
          rx="4"
          stroke="currentColor"
          strokeWidth="2"
          width="16"
          x="4"
          y="4"
        />
        <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.4" cy="6.8" fill="currentColor" r="1" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
      <path d="m5 4 14 16M19 4 5 20" stroke="currentColor" strokeWidth="2.1" />
    </svg>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-brand-dark pb-8 pt-16 text-paper md:pt-20">
      <div
        aria-hidden="true"
        className="blueprint-grid-dark absolute inset-0 opacity-60"
      />
      <Image
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[28rem] w-[25rem] -translate-x-1/2 -translate-y-1/2 object-contain opacity-[0.12] mix-blend-screen"
        height={1365}
        src="/media/bangladesh-outline-ivory.png"
        width={1200}
      />
      <Container className="relative z-10">
        <div className="grid gap-12 border-b border-white/12 pb-14 lg:grid-cols-[1.2fr_0.7fr_0.75fr_1.1fr]">
          <div>
            <Link
              className="inline-block font-heading text-2xl font-bold leading-tight tracking-[0.06em] text-paper transition-colors hover:text-amber"
              href="/"
            >
              {siteConfig.brandName}
            </Link>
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
                rel="noreferrer"
                target="_blank"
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
                href={siteConfig.contact.address.href}
                rel="noreferrer"
                target="_blank"
              >
                <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0" />
                {siteConfig.contact.address.display}
              </a>
            </address>
            {siteConfig.socials.length > 0 ? (
              <ul className="mt-7 flex flex-wrap items-center gap-1">
                {siteConfig.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      aria-label={`Visit MRH on ${social.label}`}
                      className="grid size-10 place-items-center text-white transition-[opacity,transform] hover:-translate-y-0.5 hover:opacity-70"
                      href={social.href}
                      rel="noreferrer"
                      target="_blank"
                      title={social.label}
                    >
                      <span className="size-7">
                        <SocialIcon label={social.label} />
                      </span>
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
