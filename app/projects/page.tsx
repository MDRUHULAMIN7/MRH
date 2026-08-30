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
        coordinate="Portfolio / Client approval controlled"
        description="Browse MRH capability presentations and filter future client-approved portfolio entries by Upcoming, Ongoing and Completed status."
        eyebrow="Projects & Portfolio"
        image="/media/construction-site-hero-v2.avif"
        imageAlt="Construction team reviewing work on an active site"
        title="Work presented with context."
      />
      <section className="relative overflow-hidden bg-carbon py-16 text-paper md:py-24">
        <div
          aria-hidden="true"
          className="blueprint-grid-dark absolute inset-0 opacity-70"
        />
        <Container className="relative">
          <div className="mb-10 grid gap-5 border-l-2 border-amber pl-5 lg:grid-cols-[1fr_1fr] lg:items-end">
            <div>
              <p className="section-label text-amber">Project Showcase</p>
              <h2 className="display-heading mt-4 text-[clamp(2.4rem,5vw,5rem)] leading-[0.97]">
                Modern, readable project presentation.
              </h2>
            </div>
            <p className="max-w-2xl text-sm leading-7 text-steel">
              The cards below are clearly labelled capability previews using
              supplied presentation imagery. They are not claims of completed
              MRH projects. Verified project names, locations and statuses will
              appear only after client approval.
            </p>
          </div>
          <ProjectFilter projects={projectShowcases} />
        </Container>
      </section>
    </>
  );
}
