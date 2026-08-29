import { Container } from "@/components/ui/container";

const proof = [
  {
    key: "01",
    value: "Government & Institutional Focus",
    detail: "Requirements handled with care",
  },
  {
    key: "02",
    value: "Reliable Local Sourcing",
    detail: "Materials coordinated responsibly",
  },
  {
    key: "03",
    value: "Transparent Coordination",
    detail: "Clear updates and responsibilities",
  },
  {
    key: "04",
    value: "Quality-Focused Delivery",
    detail: "Inspection-minded execution",
  },
] as const;

export function ProofStrip() {
  return (
    <section className="border-b border-carbon/15 bg-canvas" id="capabilities">
      <Container>
        <h2 className="sr-only">Our service commitments</h2>
        <dl className="grid md:grid-cols-2 xl:grid-cols-4">
          {proof.map((item) => (
            <div
              className="group border-carbon/15 py-8 md:odd:border-r md:px-7 md:first:pl-0 xl:border-r xl:last:border-r-0"
              key={item.key}
            >
              <dt className="label-mono text-amber-deep">{item.key}</dt>
              <dd className="mt-3 max-w-[17rem] font-heading text-xl font-bold leading-tight tracking-[-0.035em] transition-transform group-hover:translate-x-1">
                {item.value}
              </dd>
              <dd className="mt-1 text-sm text-graphite/72">{item.detail}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
