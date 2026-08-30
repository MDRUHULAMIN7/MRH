export type ProjectStatus = "upcoming" | "ongoing" | "completed" | "capability";

export type ProjectShowcase = {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly category: string;
  readonly status: ProjectStatus;
  readonly statusLabel: string;
  readonly location: string | null;
  readonly summary: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly serviceSlug: string;
  readonly scope: readonly string[];
  readonly isVerifiedProject: boolean;
};

// These are capability presentations using supplied demo imagery. They are not
// represented as completed MRH projects until the client supplies a verified portfolio.
export const projectShowcases: readonly ProjectShowcase[] = [
  {
    id: "capability-construction",
    slug: "civil-construction-capability",
    title: "Civil Construction Delivery",
    category: "Construction & Civil Works",
    status: "capability",
    statusLabel: "Capability Preview",
    location: null,
    summary:
      "A presentation of MRH planning, site coordination, quality monitoring and handover support capabilities.",
    image: "/media/construction-demo.avif",
    imageAlt: "Engineers coordinating work at a concrete construction site",
    serviceSlug: "construction",
    scope: [
      "Site mobilization",
      "Civil and structural works",
      "Trade coordination",
      "Handover support",
    ],
    isVerifiedProject: false,
  },
  {
    id: "capability-infrastructure",
    slug: "infrastructure-development-capability",
    title: "Infrastructure Coordination",
    category: "Infrastructure Development",
    status: "capability",
    statusLabel: "Capability Preview",
    location: null,
    summary:
      "A presentation of field coordination for road, access, drainage, utility and site-development requirements.",
    image: "/media/infrastructure-demo.avif",
    imageAlt: "Bridge and approach road crossing a river landscape",
    serviceSlug: "infrastructure",
    scope: [
      "Road and access works",
      "Drainage and utilities",
      "Structural packages",
      "Site development",
    ],
    isVerifiedProject: false,
  },
  {
    id: "capability-procurement",
    slug: "supply-procurement-capability",
    title: "Supply & Procurement Workflow",
    category: "Supply & Procurement",
    status: "capability",
    statusLabel: "Capability Preview",
    location: null,
    summary:
      "A presentation of specification matching, sourcing, inspection and delivery coordination capabilities.",
    image: "/media/procurement-demo.avif",
    imageAlt: "Procurement professionals inspecting materials in a warehouse",
    serviceSlug: "supply-procurement",
    scope: [
      "Vendor sourcing",
      "Specification matching",
      "Inspection coordination",
      "Logistics support",
    ],
    isVerifiedProject: false,
  },
] as const;

export type GalleryItem = {
  readonly id: string;
  readonly type: "photo" | "video";
  readonly category: string;
  readonly title: string;
  readonly src: string;
  readonly alt: string;
  readonly poster?: string;
  readonly isPresentationAsset: boolean;
};

export const galleryItems: readonly GalleryItem[] = [
  {
    id: "gallery-construction",
    type: "photo",
    category: "Construction",
    title: "Construction capability",
    src: "/media/construction-demo.avif",
    alt: "Engineers coordinating at an active concrete construction site",
    isPresentationAsset: true,
  },
  {
    id: "gallery-infrastructure",
    type: "photo",
    category: "Infrastructure",
    title: "Infrastructure capability",
    src: "/media/infrastructure-demo.avif",
    alt: "Bridge and approach road crossing a river landscape",
    isPresentationAsset: true,
  },
  {
    id: "gallery-procurement",
    type: "photo",
    category: "Procurement",
    title: "Procurement capability",
    src: "/media/procurement-demo.avif",
    alt: "Procurement professionals inspecting warehouse materials",
    isPresentationAsset: true,
  },
  {
    id: "gallery-auction",
    type: "photo",
    category: "Auction",
    title: "Auction support capability",
    src: "/media/auction-demo.avif",
    alt: "Industrial assets organized for inspection",
    isPresentationAsset: true,
  },
  {
    id: "gallery-construction-site",
    type: "photo",
    category: "Construction",
    title: "Site delivery",
    src: "/media/construction-site-hero-v2.avif",
    alt: "Construction site delivery presentation",
    isPresentationAsset: true,
  },
  {
    id: "gallery-warehouse",
    type: "photo",
    category: "Procurement",
    title: "Supply coordination",
    src: "/media/procurement-warehouse-hero-v2.avif",
    alt: "Supply and warehouse coordination presentation",
    isPresentationAsset: true,
  },
] as const;

export type ClientLogo = {
  readonly id: string;
  readonly name: string;
  readonly src: string;
};
export const clientLogos: readonly ClientLogo[] = [
  {
    id: "government-canada",
    name: "Government of Canada",
    src: "/media/client-logos/government-canada.svg",
  },
  {
    id: "cowater-international",
    name: "Cowater International",
    src: "/media/client-logos/cowater.svg",
  },
  {
    id: "dhl",
    name: "DHL",
    src: "/media/client-logos/dhl.svg",
  },
  {
    id: "huawei",
    name: "Huawei",
    src: "/media/client-logos/huawei.png",
  },
  {
    id: "gildan",
    name: "Gildan",
    src: "/media/client-logos/gildan.svg",
  },
  {
    id: "honda",
    name: "Honda",
    src: "/media/client-logos/honda.svg",
  },
  {
    id: "swissotel",
    name: "Swissôtel Hotels & Resorts",
    src: "/media/client-logos/swissotel.svg",
  },
  {
    id: "sika",
    name: "Sika",
    src: "/media/client-logos/sika.png",
  },
  {
    id: "nestle",
    name: "Nestlé",
    src: "/media/client-logos/nestle.png",
  },
];

export type Certificate = {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly issuer?: string;
  readonly date?: string;
  readonly src: string;
  readonly kind: "image" | "pdf";
};
export const certificates: readonly Certificate[] = [];

export type Publication = {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
  readonly date: string;
  readonly image: string;
  readonly type: "news" | "event";
};
export const publications: readonly Publication[] = [];

export type BlogPost = {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
  readonly author: string;
  readonly publishedDate: string;
  readonly category: string;
  readonly image: string;
  readonly metaTitle: string;
  readonly metaDescription: string;
  readonly body: readonly string[];
};
export const blogPosts: readonly BlogPost[] = [];
