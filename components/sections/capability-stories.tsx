import { services } from "@/data/services";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { MediaFrame } from "@/components/ui/media-frame";
import { LinkButton } from "@/components/ui/button";

const stories = [
  {
    key: "built",
    index: "A / 01",
    title: "Built work, coordinated end to end.",
    text: "A capability story for civil and structural delivery—aligning mobilization, materials, site teams and quality checks around the handover target.",
    service: services[0],
  },
  {
    key: "connected",
    index: "A / 02",
    title: "Infrastructure that connects everyday progress.",
    text: "Field-focused coordination for access, civil and infrastructure packages where sequencing, safety and long-term function matter.",
    service: services[1],
  },
  {
    key: "sourced",
    index: "A / 03",
    title: "Sourcing with visibility and control.",
    text: "From vendor alignment to inspection and delivery, a procurement workflow designed to reduce ambiguity and protect the project program.",
    service: services[2],
  },
] as const;

export function CapabilityStories() {
  return (
    <section className="bg-canvas py-20 md:py-28 lg:py-36">
      <Container>
        <SectionHeading
          align="split"
          description="These presentation stories show how our core capabilities translate into useful project outcomes. Final project credentials will be added after client confirmation."
          eyebrow="Capability stories"
          title="The work behind dependable delivery."
        />

        <div className="mt-16 space-y-16 md:mt-20 md:space-y-24">
          {stories.map((story, index) => (
            <article
              className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12"
              key={story.key}
            >
              <MediaFrame
                alt={story.service.imageAlt}
                className={`aspect-[16/10] lg:col-span-7 ${index % 2 ? "lg:order-2" : ""}`}
                imageClassName="saturate-[.75]"
                label={`${story.index} / Demo capability visual`}
                sizes="(max-width: 1024px) 100vw, 58vw"
                src={story.service.image}
              />
              <div className={`lg:col-span-5 ${index % 2 ? "lg:order-1" : ""}`}>
                <p className="label-mono text-amber-deep">{story.index}</p>
                <h3 className="display-heading mt-5 text-[clamp(2.1rem,4vw,4rem)] leading-[0.98]">
                  {story.title}
                </h3>
                <p className="mt-6 max-w-lg text-base leading-7 text-graphite/70">
                  {story.text}
                </p>
                <LinkButton
                  className="mt-8"
                  href={`/contact?service=${story.service.id}`}
                  variant="outline"
                >
                  Discuss this capability
                </LinkButton>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
