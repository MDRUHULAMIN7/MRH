import type { Metadata } from "next";
import { PublicationFilter } from "@/components/news/publication-filter";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { publications } from "@/data/public-content";

export const metadata: Metadata = {
  title: "News & Events",
  description: "Official MRH news, events and company updates.",
  alternates: { canonical: "/news-events" },
};

export default function NewsEventsPage() {
  return (
    <>
      <PageHero
        breadcrumbSize="large"
        eyebrow="News & Events"
        image="/media/construction-demo.avif"
        imageAlt="MRH company capability presentation"
        imageTreatment="light"
        showDetails={false}
        showEyebrow={false}
        spacing="roomy"
        title="Company updates, in one place."
        titleSize="compact"
      />
      <section className="bg-paper py-16 md:py-24">
        <Container>
          <SectionHeading
            eyebrow="Latest Updates"
            title="Progress worth sharing."
          />
          <div className="mt-10">
            <PublicationFilter items={publications} />
          </div>
        </Container>
      </section>
    </>
  );
}
