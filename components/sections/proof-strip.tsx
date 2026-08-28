import { Container } from "@/components/ui/container";

const proof = [
  { key: "Delivery", value: "End-to-end", detail: "From brief to handover" },
  { key: "Focus", value: "Institutional", detail: "Government-ready mindset" },
  {
    key: "Execution",
    value: "Quality-led",
    detail: "Controlled field delivery",
  },
  { key: "Support", value: "Responsive", detail: "Clear communication" },
] as const;

export function ProofStrip() {
  return (
    <section className="border-b border-carbon/15 bg-canvas" id="capabilities">
      <Container>
        <h2 className="sr-only">Delivery capabilities</h2>
        <dl className="grid md:grid-cols-2 xl:grid-cols-4">
          {proof.map((item) => (
            <div
              className="group border-carbon/15 py-8 md:odd:border-r md:px-7 md:first:pl-0 xl:border-r xl:last:border-r-0"
              key={item.key}
            >
              <dt className="label-mono text-amber-deep">{item.key}</dt>
              <dd className="mt-3 font-heading text-2xl font-bold tracking-[-0.04em] transition-transform group-hover:translate-x-1">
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
