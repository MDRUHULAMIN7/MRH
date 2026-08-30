import type { Metadata } from "next";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ContentEmptyState } from "@/components/ui/content-empty-state";
import { PageHero } from "@/components/ui/page-hero";
import { certificates } from "@/data/public-content";

export const metadata: Metadata = {
  title: "Certificates",
  description: "Verified MRH certificates and credential documents.",
  alternates: { canonical: "/certificates" },
};

export default function CertificatesPage() {
  return (
    <>
      <PageHero
        coordinate="Verified documents only"
        description="A dedicated location for readable, client-approved certificate images and PDF documents."
        eyebrow="Certificates"
        image="/media/procurement-demo.avif"
        imageAlt="Organized document-conscious procurement workflow"
        title="Credentials presented clearly."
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
            <ContentEmptyState
              ctaLabel="Request credential information"
              description="No certificate images or PDF documents are present in the supplied assets. The page is ready to list titles, issuers and dates once verified files are provided."
              title="Verified certificates have not been supplied yet."
            />
          )}
        </Container>
      </section>
    </>
  );
}
