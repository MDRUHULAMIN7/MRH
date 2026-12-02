import type { Metadata } from "next";
import { HomeHero } from "@/components/sections/home-hero";
import { CompanyIntroduction } from "@/components/sections/company-introduction";
import { ServicesShowcase } from "@/components/sections/services-showcase";
import { WhyMrh } from "@/components/sections/why-mrh";
import { CredentialsBand } from "@/components/sections/credentials-band";
import { HowWeWork } from "@/components/sections/how-we-work";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { GalleryPreview } from "@/components/sections/gallery-preview";
import { MeetingContact } from "@/components/sections/meeting-contact";
import { NewsPreview } from "@/components/sections/news-preview";
import { ClientLogoSlider } from "@/components/clients/client-logo-slider";
import { clientLogos } from "@/data/public-content";
import { listPublishedContent } from "@/lib/public-content";

export const metadata: Metadata = {
  title: "Construction, Supply & Auction Services in Bangladesh",
  description:
    "M/S Md. Rakib Hasan is a first-class contracting firm serving government and private organizations across civil works, institutional supply, auctions, and industrial scrap removal.",
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const [projects, blogs, gallery, clients] = await Promise.all([
    listPublishedContent("project", { pageSize: 3 }),
    listPublishedContent("blog", { pageSize: 3 }),
    listPublishedContent("gallery", { pageSize: 4 }),
    listPublishedContent("client", { pageSize: 12 }),
  ]);
  const managedLogos = clients.items.flatMap((client) => client.images[0] ? [{ id: client.id, name: client.companyName || client.title, src: client.images[0] }] : []);
  return (
    <div className="home-page">
      <HomeHero />
      <ClientLogoSlider logos={managedLogos.length ? managedLogos : clientLogos} />
      <CompanyIntroduction />
      <ServicesShowcase />
      <FeaturedProjects entries={projects.items} />
      <WhyMrh />
      <HowWeWork />
      <CredentialsBand />
      <NewsPreview entries={blogs.items} />
      <GalleryPreview entries={gallery.items} />
      <MeetingContact />
    </div>
  );
}
