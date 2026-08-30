import type { Metadata } from "next";
import Image from "next/image";
import {
  BadgeCheck,
  ExternalLink,
  FileCheck2,
  ShieldCheck,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { certificates } from "@/data/public-content";

export const metadata: Metadata = {
  title: "Certificates",
  description: "Verified MRH certificates and credential documents.",
  alternates: { canonical: "/certificates" },
};

const certificateDemos = [
  {
    Icon: FileCheck2,
    title: "Business Credential",
    text: "Reserved for an approved company registration or business document.",
  },
  {
    Icon: BadgeCheck,
    title: "Contractor Credential",
    text: "Reserved for an approved contractor enlistment or qualification file.",
  },
  {
    Icon: ShieldCheck,
    title: "Compliance Document",
    text: "Reserved for an approved tax, VAT or compliance certificate.",
  },
] as const;

export default function CertificatesPage() {
  return (
    <>
      <PageHero
        breadcrumbSize="large"
        eyebrow="Certificates"
        image="/media/procurement-demo.avif"
        imageAlt="Organized document-conscious procurement workflow"
        imageTreatment="light"
        showDetails={false}
        showEyebrow={false}
        spacing="roomy"
        title="Credentials presented clearly."
        titleSize="compact"
      />
      <section className="bg-paper py-16 md:py-24">
        <Container>
          {certificates.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {certificates.map((certificate) => (
                <article
                  className="border border-carbon/14 bg-white/60 p-5"
                  key={certificate.id}
                >
                  {certificate.kind === "image" ? (
                    <div className="relative aspect-[4/3] overflow-hidden bg-canvas">
                      <Image
                        alt={certificate.title}
                        className="object-contain p-3"
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        src={certificate.src}
                      />
                    </div>
                  ) : (
                    <div className="grid aspect-[4/3] place-items-center bg-canvas font-heading text-3xl font-bold text-graphite/50">
                      PDF
                    </div>
                  )}
                  <h2 className="mt-5 font-heading text-xl font-bold">
                    {certificate.title}
                  </h2>
                  {certificate.issuer ? (
                    <p className="mt-2 text-sm text-graphite/68">
                      {certificate.issuer}
                      {certificate.date ? ` / ${certificate.date}` : ""}
                    </p>
                  ) : null}
                  <a
                    className="mt-5 inline-flex items-center gap-2 font-bold text-amber-deep"
                    href={certificate.src}
                    rel="noreferrer"
                    target="_blank"
                  >
                    Open document{" "}
                    <ExternalLink aria-hidden="true" className="size-4" />
                  </a>
                </article>
              ))}
            </div>
          ) : (
            <>
              <div className="mb-8 border-l-2 border-amber bg-canvas px-5 py-4">
                <p className="font-heading text-lg font-bold">
                  Demo certificate layout
                </p>
                <p className="mt-1 text-sm leading-6 text-graphite/68">
                  These cards are design placeholders only. Verified certificate
                  images or PDFs have not yet been supplied.
                </p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {certificateDemos.map(({ Icon, title, text }, index) => (
                  <article
                    className="border border-carbon/14 bg-white/60"
                    key={title}
                  >
                    <div className="aspect-[4/3] bg-canvas p-5">
                      <div className="relative grid h-full place-items-center border border-carbon/20 bg-paper text-center">
                        <span className="section-label absolute left-4 top-4 text-amber-deep">
                          Demo Preview / 0{index + 1}
                        </span>
                        <div>
                          <Icon
                            aria-hidden="true"
                            className="mx-auto size-12 stroke-[1.15] text-amber-deep"
                          />
                          <p className="mt-5 font-heading text-3xl font-black tracking-[-0.06em] text-carbon/75">
                            MRH
                          </p>
                          <span
                            aria-hidden="true"
                            className="mx-auto mt-4 block h-px w-20 bg-amber-deep/45"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="border-t border-carbon/14 p-6">
                      <h2 className="font-heading text-2xl font-bold tracking-[-0.04em]">
                        {title}
                      </h2>
                      <p className="mt-3 text-sm leading-6 text-graphite/68">
                        {text}
                      </p>
                      <p className="section-label mt-6 text-amber-deep">
                        Verified file pending
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </Container>
      </section>
    </>
  );
}
