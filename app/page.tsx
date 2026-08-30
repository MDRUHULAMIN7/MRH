import type { Metadata } from "next";
import { HomeHero } from "@/components/sections/home-hero";
import { CompanyIntroduction } from "@/components/sections/company-introduction";
import { ServicesShowcase } from "@/components/sections/services-showcase";
import { WhyMrh } from "@/components/sections/why-mrh";
import { CredentialsBand } from "@/components/sections/credentials-band";
import { FinalCta } from "@/components/ui/final-cta";
import { HowWeWork } from "@/components/sections/how-we-work";
import { ContactLauncher } from "@/components/ui/contact-launcher";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { GalleryPreview } from "@/components/sections/gallery-preview";
import { MeetingContact } from "@/components/sections/meeting-contact";
import { NewsPreview } from "@/components/sections/news-preview";
import { ClientLogoSlider } from "@/components/clients/client-logo-slider";
import { clientLogos } from "@/data/public-content";

export const metadata: Metadata = {
  title: "Contractor, Supplier & Auctioneer in Bangladesh",
  description:
    "MRH delivers construction, infrastructure, supply, procurement, auction and project support with disciplined coordination in Bangladesh.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <ClientLogoSlider logos={clientLogos} />
      <CompanyIntroduction />
      <ServicesShowcase />
      <FeaturedProjects />
      <WhyMrh />
      <HowWeWork />
      <CredentialsBand />
      <NewsPreview />
      <GalleryPreview />
      <MeetingContact />
      <FinalCta />
      <ContactLauncher />
    </>
  );
}
