export type HeroSlide = {
  readonly id: string;
  readonly eyebrow: string;
  readonly headline: string;
  readonly highlight: string;
  readonly description: string;
  readonly image: {
    readonly desktop: string;
    readonly mobile: string;
    readonly alt: string;
    readonly position: {
      readonly mobile: string;
      readonly tablet: string;
      readonly desktop: string;
    };
  };
  readonly primaryCta: { readonly label: string; readonly href: string };
  readonly secondaryCta: { readonly label: string; readonly href: string };
};

export const heroSlides = [
  {
    id: "construction-civil",
    eyebrow: "Construction & Civil Works",
    headline: "Building with Responsibility. Delivering with Confidence.",
    highlight: "Responsibility.",
    description:
      "Reliable construction and civil works delivered through careful planning, responsible site management and quality-focused execution.",
    image: {
      desktop: "/media/construction-site-hero-v2.avif",
      mobile: "/media/construction-site-hero-mobile-v2.avif",
      alt: "Site engineers reviewing building plans at an active civil construction project",
      position: {
        mobile: "60% center",
        tablet: "70% center",
        desktop: "center center",
      },
    },
    primaryCta: {
      label: "Request a Quotation",
      href: "/quotation?service=construction",
    },
    secondaryCta: {
      label: "View Our Services",
      href: "/services#construction",
    },
  },
  {
    id: "supply-procurement",
    eyebrow: "Supply & Procurement",
    headline: "The Right Materials. Delivered at the Right Time.",
    highlight: "Right Time.",
    description:
      "Specification-conscious sourcing, dependable vendor coordination and timely delivery for government, institutional and commercial requirements.",
    image: {
      desktop: "/media/procurement-warehouse-hero-v2.avif",
      mobile: "/media/procurement-warehouse-hero-mobile-v2.avif",
      alt: "Procurement professionals inspecting construction materials in an organized warehouse",
      position: {
        mobile: "52% center",
        tablet: "68% center",
        desktop: "center center",
      },
    },
    primaryCta: {
      label: "Discuss Your Requirement",
      href: "/quotation?service=supply-procurement",
    },
    secondaryCta: {
      label: "Explore Supply Services",
      href: "/services#supply-procurement",
    },
  },
  {
    id: "auctioneering-assets",
    eyebrow: "Auctioneering & Asset Solutions",
    headline: "Transparent Auctions. Trusted Execution.",
    highlight: "Trusted Execution.",
    description:
      "Professional auction and asset-disposal support built around clear coordination, responsible handling and an orderly process.",
    image: {
      desktop: "/media/auction-demo.avif",
      mobile: "/media/hero-auction-mobile.avif",
      alt: "Organized industrial equipment prepared for professional asset inspection",
      position: {
        mobile: "64% center",
        tablet: "62% center",
        desktop: "center center",
      },
    },
    primaryCta: {
      label: "Start a Conversation",
      href: "/quotation?service=auctioneering",
    },
    secondaryCta: {
      label: "Learn About Auction Services",
      href: "/services#auctioneering",
    },
  },
] as const satisfies readonly HeroSlide[];
