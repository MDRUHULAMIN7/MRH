import type { Metadata } from "next";
import { HomeHero } from "@/components/sections/home-hero";
import { ProofStrip } from "@/components/sections/proof-strip";
import { CompanyIntroduction } from "@/components/sections/company-introduction";
import { ServicesShowcase } from "@/components/sections/services-showcase";
import { WhyMrh } from "@/components/sections/why-mrh";
import { CapabilityStories } from "@/components/sections/capability-stories";
import { LeadershipNote } from "@/components/sections/leadership-note";
import { CredentialsBand } from "@/components/sections/credentials-band";
import { FinalCta } from "@/components/ui/final-cta";
import { HowWeWork } from "@/components/sections/how-we-work";
import { ContactLauncher } from "@/components/ui/contact-launcher";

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
      <ProofStrip />
      <CompanyIntroduction />
      <ServicesShowcase />
      <CapabilityStories />
      <WhyMrh />
      <HowWeWork />
      <CredentialsBand />
      <LeadershipNote />
      <FinalCta />
      <ContactLauncher />
    </>
  );
}
