import { ProjectCard } from "@/components/projects/project-card";
import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { projectShowcases } from "@/data/public-content";
import { PublishedProjectCard } from "@/components/content/public-content-grid";
import type { PublicContentEntry } from "@/lib/public-content";

export function FeaturedProjects({ entries = [] }: { entries?: PublicContentEntry[] }) {
  return (
    <section className="relative overflow-hidden bg-carbon py-16 text-paper md:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="blueprint-grid-dark absolute inset-0 opacity-70"
      />
      <Container className="relative">
        <div className="grid gap-7 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div>
            <p
              className="section-label mb-5 flex items-center gap-3 text-amber"
              style={{ fontSize: "clamp(1.05rem, 1.35vw, 1.15rem)" }}
            >
              <span aria-hidden="true" className="h-px w-8 bg-current" />
              Selected Work
            </p>
            <h2 className="display-heading max-w-4xl text-[clamp(2.15rem,5vw,4.8rem)] leading-[0.98] text-paper">
              Experience Across Public-Sector and Industrial Projects
            </h2>
          </div>
          <div className="md:justify-self-end">
            <LinkButton href="/projects" variant="outline">
              Explore Our Work
            </LinkButton>
          </div>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16 xl:grid-cols-3">
          {entries.length ? entries.map((entry) => <PublishedProjectCard entry={entry} key={entry.id} />) : projectShowcases.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Container>
    </section>
  );
}
