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
    eyebrow: "Construction · Supply · Auctions",
    headline: "Construction, Supply &\nAuction Services in Bangladesh",
    highlight: "Auction Services in Bangladesh",
    description:
      "M/S Md. Rakib Hasan is a first-class contracting firm serving government and private organizations. We carry out civil and infrastructure works, supply essential goods and equipment, and handle auction-related removal of industrial scrap and obsolete assets.",
    image: {
      desktop: "/media/hero-civil-works.avif",
      mobile: "/media/hero-civil-works.avif",
      alt: "Concrete frame of a multistory building under construction in Dhaka",
      position: {
        mobile: "60% center",
        tablet: "70% center",
        desktop: "center center",
      },
    },
    primaryCta: {
      label: "Request a Quotation",
      href: "/quotation",
    },
    secondaryCta: {
      label: "Explore Our Services",
      href: "/services",
    },
  },
  {
    id: "supply-procurement",
    eyebrow: "Supply & Procurement",
    headline: "Institutional Goods &\nEquipment Supply",
    highlight: "Equipment Supply",
    description:
      "We source and deliver garments, village police uniforms, furniture for educational institutions, machinery, computers, and IT equipment according to client specifications.",
    image: {
      desktop: "/media/hero-steel-construction.avif",
      mobile: "/media/hero-steel-construction.avif",
      alt: "Steel structure and construction crew at a building site",
      position: {
        mobile: "52% center",
        tablet: "68% center",
        desktop: "center center",
      },
    },
    primaryCta: {
      label: "Request a Quotation",
      href: "/quotation?service=supply-procurement",
    },
    secondaryCta: {
      label: "Explore Our Services",
      href: "/services#supply-procurement",
    },
  },
  {
    id: "auctioneering-assets",
    eyebrow: "Auctions & Industrial Clearance",
    headline: "Auction Participation &\nScrap Asset Removal",
    highlight: "Scrap Asset Removal",
    description:
      "We participate in district council and Forest Department timber auctions and handle the removal of old structures, scrap materials, and obsolete assets from industrial and power-sector facilities.",
    image: {
      desktop: "/media/hero-completed-building.avif",
      mobile: "/media/hero-completed-building.avif",
      alt: "Completed brick and glass office building along a tree-lined Dhaka street",
      position: {
        mobile: "64% center",
        tablet: "62% center",
        desktop: "center center",
      },
    },
    primaryCta: {
      label: "Request a Quotation",
      href: "/quotation?service=auctioneering",
    },
    secondaryCta: {
      label: "Explore Our Services",
      href: "/services#auctioneering",
    },
  },
] as const satisfies readonly HeroSlide[];
