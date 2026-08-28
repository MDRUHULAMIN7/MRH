import { MediaFrame } from "@/components/ui/media-frame";
import { Container } from "@/components/ui/container";

type PageHeroProps = {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly coordinate: string;
};

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  coordinate,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-carbon pb-12 pt-32 text-paper md:pb-20 md:pt-40">
      <div
        aria-hidden="true"
        className="blueprint-grid-dark absolute inset-0"
      />
      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <div className="pb-2">
            <p className="label-mono mb-6 flex items-center gap-3 text-amber">
              <span className="h-px w-8 bg-current" /> {eyebrow}
            </p>
            <h1 className="display-heading max-w-5xl text-[clamp(3.25rem,8vw,8.4rem)] leading-[0.84]">
              {title}
            </h1>
            <p className="mt-8 max-w-2xl text-pretty text-lg leading-8 text-steel md:text-xl">
              {description}
            </p>
          </div>
          <MediaFrame
            alt={imageAlt}
            className="clip-angle aspect-[4/3] md:min-h-[20rem] lg:aspect-[5/6] lg:max-h-[40rem]"
            imageClassName="saturate-[.72]"
            label={coordinate}
            priority
            sizes="(max-width: 1024px) 100vw, 42vw"
            src={image}
          />
        </div>
        <div className="section-rule mt-12 opacity-60 md:mt-16" />
      </Container>
    </section>
  );
}
