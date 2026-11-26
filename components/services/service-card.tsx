import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/data/services";
import { cn } from "@/lib/utils";

export function ServiceCard({
  service,
  compact = false,
}: {
  readonly service: Service;
  readonly compact?: boolean;
}) {
  return (
    <article
      className={cn(
        "group relative h-full overflow-hidden border border-carbon/14 bg-white/55 p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-amber-deep/45 hover:shadow-[0_20px_50px_rgb(11_13_15/.1)]",
        !compact && "md:p-8",
      )}
    >
      <div
        aria-hidden="true"
        className="absolute -right-16 -top-16 size-44 rounded-full bg-amber/14 blur-3xl transition-transform duration-500 group-hover:scale-125"
      />
      <div className="relative flex items-start justify-between gap-5">
        <span className="relative grid size-16 shrink-0 place-items-center overflow-hidden border border-amber-deep/25 bg-carbon text-amber shadow-[6px_6px_0_rgb(231_165_43/.2)]">
          <span
            aria-hidden="true"
            className="blueprint-grid-dark absolute inset-0 opacity-70"
          />
          <service.Icon
            aria-hidden="true"
            className="relative size-8 stroke-[1.45] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
          />
        </span>
        <span className="section-label text-amber-deep">{service.number}</span>
      </div>
      <h3 className="relative mt-8 font-heading text-2xl font-bold leading-tight tracking-[-0.045em]">
        {service.title}
      </h3>
      <p className="relative mt-4 text-sm leading-6 text-graphite/70">
        {service.outcome}
      </p>
      <div className="relative mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-carbon/12 pt-5 text-sm font-bold">
        <Link
          className="inline-flex items-center gap-2 text-carbon transition-colors hover:text-amber-deep"
          href={`/services/${service.id}`}
        >
          View Service <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
        <Link
          className="text-amber-deep underline decoration-amber/50 underline-offset-4"
          href={`/quotation?service=${service.id}`}
        >
          Request a Quotation
        </Link>
      </div>
    </article>
  );
}
