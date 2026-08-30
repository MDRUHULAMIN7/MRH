import type { Metadata } from "next";
import { ProjectFilter } from "@/components/projects/project-filter";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { projectShowcases } from "@/data/public-content";

export const metadata: Metadata = {
  title: "Projects & Portfolio",
  description:
    "Explore MRH delivery capabilities and, when approved, verified upcoming, ongoing and completed project information.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        breadcrumbSize="large"
        eyebrow="Projects"
        image="/media/construction-site-hero-v2.avif"
        imageAlt="Construction team reviewing work on an active site"
        imageTreatment="light"
        showDetails={false}
        showEyebrow={false}
        spacing="roomy"
        title="Work presented with context."
        titleSize="compact"
      />
      <section className="relative overflow-hidden bg-carbon py-12 text-paper md:py-16">
        <div
          aria-hidden="true"
          className="blueprint-grid-dark absolute inset-0 opacity-70"
        />
        <Container className="relative">
          <ProjectFilter projects={projectShowcases} />
        </Container>
      </section>
    </>
  );
}
