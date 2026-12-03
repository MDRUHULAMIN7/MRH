import { FileSearch } from "lucide-react";
import { LinkButton } from "@/components/ui/button";

export function ContentEmptyState({
  title,
  description,
  ctaLabel = "Contact MRH",
  ctaHref = "/contact",
}: {
  readonly title: string;
  readonly description: string;
  readonly ctaLabel?: string;
  readonly ctaHref?: string;
}) {
  return (
    <div className="border border-carbon/16 bg-surface/55 p-7 sm:p-10">
      <span className="grid size-14 place-items-center bg-brand-dark text-amber">
        <FileSearch aria-hidden="true" className="size-7" />
      </span>
      <h2 className="mt-7 font-heading text-2xl font-bold tracking-[-0.04em] md:text-3xl">
        {title}
      </h2>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-graphite/70">
        {description}
      </p>
      <LinkButton className="mt-7" href={ctaHref} variant="outline">
        {ctaLabel}
      </LinkButton>
    </div>
  );
}
