import { ProjectCard } from "@/components/projects/project-card";
import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { projectShowcases } from "@/data/public-content";

export function FeaturedProjects() {
  return (
    <section className="relative overflow-hidden bg-carbon py-16 text-paper md:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="blueprint-grid-dark absolute inset-0 opacity-70"
      />
      <Container className="relative">
        <SectionHeading
          align="split"
          description="Modern capability previews using the supplied presentation imagery. Verified client projects will be identified only after approval."
          eyebrow="Featured Work"
          theme="dark"
          title="Project capabilities, presented clearly."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16 xl:grid-cols-3">
          {projectShowcases.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        <div className="mt-10 flex justify-end">
          <LinkButton href="/projects" variant="outline">
            View Projects & Portfolio
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
