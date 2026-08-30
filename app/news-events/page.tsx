import type { Metadata } from "next";
import { PublicationFilter } from "@/components/news/publication-filter";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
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
        coordinate="News / Events / Updates"
        description="Official company announcements and event information, published only after content approval."
        eyebrow="News & Events"
        image="/media/construction-demo.avif"
        imageAlt="MRH company capability presentation"
        title="Company updates, in one place."
      />
      <section className="bg-paper py-16 md:py-24">
        <Container>
          <PublicationFilter items={publications} />
        </Container>
      </section>
    </>
  );
}
