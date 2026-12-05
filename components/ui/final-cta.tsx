import { ExternalLink } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/button";

type FinalCtaProps = {
  readonly eyebrow?: string;
  readonly title?: string;
  readonly description?: string;
  readonly primaryCtaLabel?: string;
};

export function FinalCta({
  eyebrow = "Request a Quotation",
  title = "Get a Quotation for Your Next Project",
  description = "Send us your scope of work, item list, or tender documents along with your preferred timeframe. Our team will review the details and confirm any information needed to prepare a quotation.",
  primaryCtaLabel = "Submit Your Requirement",
}: FinalCtaProps) {
  return (
    <section className="relative overflow-hidden bg-amber py-14 md:py-20">
      <div
        aria-hidden="true"
        className="blueprint-grid absolute inset-0 opacity-50"
      />
      <Container className="relative grid items-end gap-10 lg:grid-cols-[1fr_auto]">
        <div>
          <p
            className="section-label mb-6 flex items-center gap-3 text-carbon/70"
            style={{ fontSize: "clamp(1.05rem, 1.35vw, 1.15rem)" }}
          >
            <span className="h-px w-8 bg-current" /> {eyebrow}
          </p>
          <h2 className="display-heading max-w-4xl text-[clamp(2.7rem,7vw,6.6rem)] leading-[0.9] text-carbon">
            {title}
          </h2>
          <p className="mt-7 max-w-2xl text-base leading-7 text-carbon/70 md:text-lg">
            {description}
          </p>
        </div>
        <div className="flex flex-col items-stretch gap-3 sm:flex-row lg:flex-col">
          <LinkButton className="min-w-48" href="/quotation" variant="light">
            {primaryCtaLabel}
          </LinkButton>
          <a
            className="inline-flex min-h-12 items-center justify-center gap-3 border border-carbon/30 px-5 py-3 text-sm font-bold transition-colors hover:border-carbon hover:bg-brand-dark hover:text-paper"
            href={siteConfig.companyProfile.href}
            rel="noreferrer"
            target="_blank"
          >
            <ExternalLink aria-hidden="true" className="size-4" />
            View Company Profile
          </a>
        </div>
      </Container>
    </section>
  );
}
