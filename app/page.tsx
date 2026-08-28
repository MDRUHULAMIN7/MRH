import type { Metadata } from "next";
import { HomeHero } from "@/components/sections/home-hero";
import { ProofStrip } from "@/components/sections/proof-strip";
import { ServicesShowcase } from "@/components/sections/services-showcase";
import { WhyMrh } from "@/components/sections/why-mrh";
import { CapabilityStories } from "@/components/sections/capability-stories";
import { LeadershipNote } from "@/components/sections/leadership-note";
import { CredentialsBand } from "@/components/sections/credentials-band";
import { FinalCta } from "@/components/ui/final-cta";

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
      <ServicesShowcase />
      <WhyMrh />
      <CapabilityStories />
      <LeadershipNote />
      <CredentialsBand />
      <FinalCta />
    </>
  );
}
