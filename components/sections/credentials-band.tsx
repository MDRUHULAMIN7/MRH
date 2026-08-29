import { BadgeCheck, ClipboardCheck, Handshake, HardHat } from "lucide-react";
import { Container } from "@/components/ui/container";

const credentials = [
  {
    Icon: ClipboardCheck,
    title: "Compliance-minded",
    text: "Documentation-ready approach",
  },
  {
    Icon: HardHat,
    title: "Safety-conscious",
    text: "Responsible field practices",
  },
  {
    Icon: BadgeCheck,
    title: "Quality-led",
    text: "Inspection and close-out focus",
  },
  {
    Icon: Handshake,
    title: "Partner-ready",
    text: "Clear, practical coordination",
  },
] as const;

export function CredentialsBand() {
  return (
    <section className="border-y border-carbon/15 bg-canvas py-10 md:py-12">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.8fr_2.2fr] lg:items-center">
          <div>
            <p className="label-mono text-amber-deep">
              Government & Corporate Readiness
            </p>
            <h2 className="mt-3 font-heading text-2xl font-bold tracking-[-0.04em]">
              Ready for formal requirements and responsible delivery.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-6 text-graphite/72">
              We support structured documentation, clear coordination and
              quality-conscious execution for government, institutional and
              corporate assignments.
            </p>
          </div>
          <ul className="grid gap-px bg-carbon/15 sm:grid-cols-2 xl:grid-cols-4">
            {credentials.map(({ Icon, title, text }) => (
              <li className="bg-canvas p-5" key={title}>
                <Icon aria-hidden="true" className="size-5 text-amber-deep" />
                <p className="mt-4 font-heading font-bold">{title}</p>
                <p className="mt-1 text-xs text-graphite/72">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
