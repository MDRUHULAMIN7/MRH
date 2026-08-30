import { services } from "@/data/services";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { MediaFrame } from "@/components/ui/media-frame";
import { LinkButton } from "@/components/ui/button";

const stories = [
  {
    key: "built",
    index: "01",
    category: "Civil Construction",
    title: "Civil work planned around a clear handover target.",
    text: "Construction requirements are coordinated across mobilization, materials, site teams and quality checks so owners have a clear view of progress.",
    service: services[0],
  },
  {
    key: "connected",
    index: "02",
    category: "Infrastructure Coordination",
    title: "Infrastructure delivery with practical field control.",
    text: "Access, civil and infrastructure work is sequenced carefully, with attention to resources, safety, site conditions and long-term function.",
    service: services[1],
  },
  {
    key: "sourced",
    index: "03",
    category: "Supply & Procurement",
    title: "Materials sourced to specification and schedule.",
    text: "Vendor coordination, inspection and delivery planning help procurement teams reduce uncertainty and keep required materials moving to site.",
    service: services[2],
  },
] as const;

export function CapabilityStories() {
  return (
    <section className="bg-canvas py-16 md:py-20 lg:py-24">
      <Container>
        <SectionHeading
          align="split"
          description="Our experience covers the core work clients depend on: civil construction, infrastructure coordination and reliable supply support."
          eyebrow="Selected Experience"
          title="Our Projects & Experience"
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
                label={story.category}
                sizes="(max-width: 1024px) 100vw, 58vw"
                src={story.service.image}
              />
              <div className={`lg:col-span-5 ${index % 2 ? "lg:order-1" : ""}`}>
                <p className="label-mono text-amber-deep">
                  {story.index} / {story.category}
                </p>
                <h3 className="display-heading mt-5 text-[clamp(2.1rem,4vw,4rem)] leading-[0.98]">
                  {story.title}
                </h3>
                <p className="mt-6 max-w-lg text-base leading-7 text-graphite/70">
                  {story.text}
                </p>
                <LinkButton
                  className="mt-8"
                  href={`/quotation?service=${story.service.id}`}
                  variant="outline"
                >
                  Discuss This Service
                </LinkButton>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
