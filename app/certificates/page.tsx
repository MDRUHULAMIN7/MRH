import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, FileCheck2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { certificates, type Certificate } from "@/data/public-content";

export const metadata: Metadata = {
  title: "Certificates",
  description: "MRH certificates, registrations and credential documents.",
  alternates: { canonical: "/certificates" },
};

const certificatePreviews: readonly Certificate[] = [
  {
    id: "preview-business-registration",
    slug: "business-registration-preview",
    title: "Business Registration Certificate",
    issuer: "Corporate & statutory records",
    date: "Credential preview",
    src: "/media/certificates/certificate-achievement-sample.png",
    kind: "image",
  },
  {
    id: "preview-tax-vat-compliance",
    slug: "tax-vat-compliance-preview",
    title: "Tax & VAT Compliance",
    issuer: "Revenue & compliance records",
    date: "Credential preview",
    src: "/media/certificates/certificate-participation-sample.jpg",
    kind: "image",
  },
  {
    id: "preview-contractor-enlistment",
    slug: "contractor-enlistment-preview",
    title: "Contractor Enlistment",
    issuer: "Procurement eligibility records",
    date: "Credential preview",
    src: "/media/certificates/certificate-recognition-sample.jpg",
    kind: "image",
  },
] as const;

export default function CertificatesPage() {
  const isPreview = certificates.length === 0;
  const displayedCertificates = isPreview ? certificatePreviews : certificates;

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
          <SectionHeading
            eyebrow="Company Credentials"
            title="Documentation built for confident review."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {displayedCertificates.map((certificate, index) => (
              <article
                className="group overflow-hidden border border-carbon/14 bg-white/70 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-amber-deep/50 hover:shadow-hard"
                key={certificate.id}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-canvas p-4">
                  <div className="relative h-full overflow-hidden border border-carbon/12 bg-white">
                    {certificate.kind === "image" ? (
                      <Image
                        alt={`${certificate.title} document preview`}
                        className="object-contain transition-transform duration-500 group-hover:scale-[1.025]"
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        src={certificate.src}
                      />
                    ) : (
                      <div className="grid h-full place-items-center">
                        <FileCheck2
                          aria-hidden="true"
                          className="size-14 stroke-[1.2] text-amber-deep"
                        />
                      </div>
                    )}
                    <span className="section-label absolute left-3 top-3 bg-carbon px-2.5 py-1 text-paper">
                      {String(index + 1).padStart(2, "0")} / Credential
                    </span>
                  </div>
                </div>

                <div className="border-t border-carbon/14 p-6">
                  <p className="section-label text-amber-deep">
                    {certificate.date ?? "Verified record"}
                  </p>
                  <h2 className="mt-3 font-heading text-2xl font-bold tracking-[-0.04em]">
                    {certificate.title}
                  </h2>
                  {certificate.issuer ? (
                    <p className="mt-3 text-sm leading-6 text-graphite/68">
                      {certificate.issuer}
                    </p>
                  ) : null}
                  <a
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-amber-deep"
                    href={certificate.src}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {isPreview ? "View preview" : "Open document"}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
