import { Award, HandHeart, ShieldCheck } from "lucide-react";
import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function CsrPreview() {
  return (
    <section className="border-y border-carbon/14 bg-canvas py-14 md:py-18">
      <Container className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <p className="section-label flex items-center gap-3 text-amber-deep">
            <span className="h-px w-9 bg-current" />
            CSR & Achievements
          </p>
          <h2 className="display-heading mt-5 max-w-4xl text-[clamp(2.5rem,5vw,5rem)] leading-[0.97]">
            Responsible support. Verified recognition.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-7 text-graphite/70">
            MRH can coordinate practical community initiatives. Awards,
            milestones and certificates are published only when verified files
            and facts are supplied.
          </p>
          <LinkButton
            className="mt-8"
            href="/csr-achievements"
            variant="outline"
          >
            Explore CSR & Achievements
          </LinkButton>
        </div>
        <div className="grid gap-px bg-brand-dark/15 sm:grid-cols-3 lg:grid-cols-1">
          {[
            { Icon: HandHeart, title: "Community coordination" },
            { Icon: ShieldCheck, title: "Responsible sourcing" },
            { Icon: Award, title: "Verified achievements only" },
          ].map(({ Icon, title }) => (
            <div className="flex items-center gap-4 bg-surface p-5" key={title}>
              <span className="grid size-11 place-items-center bg-brand-dark text-amber">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <p className="font-heading font-bold">{title}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
