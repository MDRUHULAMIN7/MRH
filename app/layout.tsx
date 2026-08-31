import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ContactLauncher } from "@/components/ui/contact-launcher";
import { siteConfig } from "@/data/site-config";
import "./globals.css";

const headingFont = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
  weight: ["600", "700", "800"],
});

const bodyFont = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const metadataBase = new URL(siteConfig.url);

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: `${siteConfig.name} | Contractor, Supplier & Auctioneer`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description:
    "Construction, infrastructure, procurement, auction and project support delivered with disciplined coordination in Bangladesh.",
  applicationName: siteConfig.name,
  category: "Construction and procurement",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: "/",
    siteName: siteConfig.name,
    title: `${siteConfig.name} | Engineered Momentum`,
    description: siteConfig.summary,
    images: [
      {
        url: "/media/construction-demo.avif",
        width: 1536,
        height: 1024,
        alt: "MRH construction and infrastructure capability",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Contractor, Supplier & Auctioneer`,
    description: siteConfig.summary,
    images: ["/media/construction-demo.avif"],
  },
  robots: { index: true, follow: true },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#0B0D0F",
  width: "device-width",
  initialScale: 1,
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.summary,
  slogan: siteConfig.descriptor,
  logo: `${siteConfig.url}${siteConfig.logo.src}`,
  email: siteConfig.contact.email.display,
  telephone: siteConfig.contact.phone.display,
  address: {
    "@type": "PostalAddress",
    streetAddress: "House 320, Road 21, DOHS, Mohakhali",
    addressLocality: "Dhaka",
    addressCountry: "BD",
  },
  areaServed: { "@type": "Country", name: "Bangladesh" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning
        className={`${headingFont.variable} ${bodyFont.variable}`}
      >
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <ContactLauncher />
        <script
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
          type="application/ld+json"
        />
      </body>
    </html>
  );
}
