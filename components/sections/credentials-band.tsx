import { Building2, CalendarCheck2, MapPin, PackageCheck } from "lucide-react";
import { Container } from "@/components/ui/container";

const credentials = [
  {
    Icon: Building2,
    title: "Established",
    text: "2016",
  },
  {
    Icon: CalendarCheck2,
    title: "Business Started In",
    text: "Jashore, 2015",
  },
  {
    Icon: MapPin,
    title: "Head Office",
    text: "Mohakhali DOHS, Dhaka",
  },
  {
    Icon: PackageCheck,
    title: "Services",
    text: "Construction, Supply & Auctions",
  },
] as const;

export function CredentialsBand() {
  return (
    <section className="border-y border-carbon/15 bg-canvas py-10 md:py-12">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.8fr_2.2fr] lg:items-center">
          <div>
            <p className="label-mono text-amber-deep">Quick Information</p>
            <h2 className="mt-3 font-heading text-2xl font-bold tracking-[-0.04em]">
              Need a quotation for an upcoming requirement?
            </h2>
            <p className="mt-3 max-w-md text-sm leading-6 text-graphite/72">
              Share your item list, tender documents, or scope of work. Include
              the project location and target date so we can review what the
              assignment requires.
            </p>
          </div>
          <ul className="grid gap-px bg-brand-dark/15 sm:grid-cols-2 xl:grid-cols-4">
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
