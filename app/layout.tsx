import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import { SiteChrome } from "@/components/layout/site-chrome";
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
    default: `${siteConfig.name} | Construction, Supply & Auctions`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description:
    "M/S Md. Rakib Hasan is a first-class contracting firm in Bangladesh delivering civil works, institutional supply, auctions, and industrial scrap removal.",
  applicationName: siteConfig.name,
  category: "Construction, supply and auctions",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: "/",
    siteName: siteConfig.name,
    title: `${siteConfig.name} | Building Trust, Creating Opportunities & Driving Progress`,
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
    title: `${siteConfig.name} | Construction, Supply & Auctions`,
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
    streetAddress: "House No. 320, Level 7, Road No. 21, Mohakhali DOHS",
    addressLocality: "Dhaka",
    addressCountry: "BD",
  },
  areaServed: { "@type": "Country", name: "Bangladesh" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        suppressHydrationWarning
        className={`${headingFont.variable} ${bodyFont.variable}`}
      >
        <SiteChrome>{children}</SiteChrome>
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
