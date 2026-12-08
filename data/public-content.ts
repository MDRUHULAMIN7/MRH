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
    id: "district-council-road-works",
    slug: "district-council-road-works",
    title: "District Council Road Works",
    category: "Infrastructure Development",
    status: "completed",
    statusLabel: "Completed",
    location: "Bangladesh",
    summary:
      "Carried out road works for district councils, coordinating site activities, labour, materials, and equipment within the agreed scope.",
    image: "/media/infrastructure-demo.avif",
    imageAlt: "Bridge and approach road crossing a river landscape",
    serviceSlug: "infrastructure",
    scope: [
      "Site preparation and road works",
      "Labour and equipment coordination",
      "Material sourcing and haulage",
      "Handover within agreed scope",
    ],
    isVerifiedProject: true,
  },
  {
    id: "public-sector-uniform-furniture-supply",
    slug: "public-sector-uniform-and-furniture-supply",
    title: "Public-Sector Uniform and Furniture Supply",
    category: "Supply & Procurement",
    status: "completed",
    statusLabel: "Completed",
    location: "Bangladesh",
    summary:
      "Supplied uniforms for village police personnel and furniture for educational institutions according to the relevant specifications and quantities.",
    image: "/media/procurement-demo.avif",
    imageAlt: "Procurement professionals inspecting materials in a warehouse",
    serviceSlug: "supply-procurement",
    scope: [
      "Village police uniform supply",
      "Educational institution furniture",
      "Specification and quantity checks",
      "Coordinated institutional delivery",
    ],
    isVerifiedProject: true,
  },
  {
    id: "industrial-power-sector-site-clearance",
    slug: "industrial-and-power-sector-site-clearance",
    title: "Industrial and Power-Sector Site Clearance",
    category: "Industrial Scrap Removal & Site Clearance",
    status: "completed",
    statusLabel: "Completed",
    location: "Bangladesh",
    summary:
      "Completed assignments involving the removal of old structures and scrap materials from facilities under the Ministry of Industries and the Ministry of Power, Energy and Mineral Resources.",
    image: "/media/construction-demo.avif",
    imageAlt: "Engineers coordinating work at a concrete construction site",
    serviceSlug: "industrial-scrap-removal",
    scope: [
      "Old building and structure removal",
      "Industrial scrap clearance",
      "Ministry of Industries & power-sector facilities",
      "Orderly site close-out",
    ],
    isVerifiedProject: true,
  },
] as const;

export type GalleryItem = {
  readonly id: string;
  readonly slug?: string;
  readonly type: "photo" | "video";
  readonly category?: string;
  readonly title: string;
  readonly photoCount?: number;
  readonly images?: readonly string[];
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
    title: "Civil works and on-site coordination",
    src: "/media/construction-demo.avif",
    alt: "Engineers coordinating at an active concrete construction site",
    isPresentationAsset: true,
  },
  {
    id: "gallery-infrastructure",
    type: "photo",
    category: "Infrastructure",
    title: "Road works for local authorities",
    src: "/media/infrastructure-demo.avif",
    alt: "Bridge and approach road crossing a river landscape",
    isPresentationAsset: true,
  },
  {
    id: "gallery-procurement",
    type: "photo",
    category: "Supply & Procurement",
    title: "Sourcing, inspection, and delivery of institutional goods",
    src: "/media/procurement-demo.avif",
    alt: "Procurement professionals inspecting warehouse materials",
    isPresentationAsset: true,
  },
  {
    id: "gallery-auction",
    type: "photo",
    category: "Auctions & Asset Removal",
    title: "Equipment handling, scrap removal, and site clearance",
    src: "/media/auction-demo.avif",
    alt: "Industrial assets organized for inspection",
    isPresentationAsset: true,
  },
  {
    id: "gallery-construction-site",
    type: "photo",
    category: "Construction",
    title: "Site delivery and supervision",
    src: "/media/construction-site-hero-v2.avif",
    alt: "Construction site delivery presentation",
    isPresentationAsset: true,
  },
  {
    id: "gallery-warehouse",
    type: "photo",
    category: "Supply & Procurement",
    title: "Institutional supply coordination",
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
  readonly imageAlt: string;
  readonly type: "news" | "event";
  readonly body: readonly string[];
};
export const publications: readonly Publication[] = [
  {
    id: "capability-construction-coordination",
    slug: "strengthening-construction-coordination",
    title: "Strengthening Construction Coordination from Brief to Handover",
    summary:
      "MRH is sharpening a structured delivery workflow that connects planning, site coordination, quality checks and handover documentation.",
    date: "20 August 2026",
    image: "/media/construction-site-hero-v2.avif",
    imageAlt: "Site team reviewing plans during construction coordination",
    type: "news",
    body: [
      "Successful construction delivery depends on more than activity on site. It requires a clear brief, defined responsibilities, coordinated sequencing and practical records that keep every party aligned.",
      "The MRH workflow brings these elements together from mobilization through handover. Early reviews focus on scope, access, materials and interfaces; delivery reviews then track quality, progress and the decisions needed to keep work moving.",
      "This structured approach supports clearer communication and a more orderly close-out, helping clients review what was delivered and what comes next.",
    ],
  },
  {
    id: "vendor-coordination-desk",
    slug: "vendor-coordination-desk",
    title: "Vendor Coordination Desk for Supply Requirements",
    summary:
      "A focused coordination channel helps vendors and project teams align specifications, inspection needs and delivery timing before dispatch.",
    date: "12 August 2026",
    image: "/media/procurement-warehouse-hero-v2.avif",
    imageAlt: "Procurement professionals coordinating materials in a warehouse",
    type: "event",
    body: [
      "MRH is organizing a dedicated coordination workflow for suppliers supporting institutional and commercial requirements. The focus is on getting the specification, quantity, inspection point and delivery plan aligned before materials move.",
      "Prospective vendors can prepare product information, lead times, compliance documents and commercial terms for an initial review. Project teams can use the same channel to clarify delivery constraints and acceptance requirements.",
      "The objective is a smoother sourcing process with fewer avoidable mismatches between the approved requirement and the delivered item.",
    ],
  },
  {
    id: "document-ready-quotation",
    slug: "document-ready-quotation-process",
    title: "A More Document-Ready Quotation Process",
    summary:
      "The updated quotation route captures scope, service, location and timing in one concise brief so requirements can be reviewed more efficiently.",
    date: "04 August 2026",
    image: "/media/procurement-demo.avif",
    imageAlt: "Team reviewing procurement and quotation documents",
    type: "news",
    body: [
      "A useful quotation begins with a useful brief. MRH has structured its request process around the details that most often shape an initial response: service type, project location, expected timing and a clear description of the requirement.",
      "Clients can use the form for construction, infrastructure, supply, auction and general support enquiries. Attachments and final commercial documentation can then be coordinated directly with the team.",
      "This first-step structure helps reduce back-and-forth and gives both sides a clearer basis for the next conversation.",
    ],
  },
  {
    id: "responsible-delivery-review",
    slug: "responsible-delivery-review-session",
    title: "Responsible Delivery Review Session",
    summary:
      "An internal review framework brings safety awareness, resource use, community impact and documentation into routine project discussions.",
    date: "28 July 2026",
    image: "/media/infrastructure-demo.avif",
    imageAlt: "Infrastructure project crossing a river landscape",
    type: "event",
    body: [
      "Responsible delivery works best when it is discussed as part of everyday planning. MRH's review framework gives teams a practical set of prompts covering site conduct, material handling, local coordination and record keeping.",
      "The session format is designed to be used before work begins and at key delivery points. Teams identify the people affected, the controls that matter and the evidence needed to close the activity responsibly.",
      "Lessons from each review can be carried into future assignments, supporting a consistent and steadily improving way of working.",
    ],
  },
] as const;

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
export const blogPosts: readonly BlogPost[] = [
  {
    id: "road-works-confirmation",
    slug: "what-to-confirm-before-road-works-begin",
    title: "What to Confirm Before Road Works Begin",
    summary:
      "Site access, material availability, and the sequence of work all affect the project schedule. Here’s what to settle before mobilization.",
    author: "MRH Editorial Team",
    publishedDate: "2026",
    category: "Infrastructure",
    image: "/media/construction-site-hero-v2.avif",
    metaTitle: "What to Confirm Before Road Works Begin",
    metaDescription:
      "Key checks covering site access, material requirements, sequencing, and coordination before mobilizing for local road works.",
    body: [
      "Road works for district councils and local authorities rely on clear preparation before equipment and crews arrive on site. Confirming physical access, utility boundaries, and traffic diversion needs early helps prevent avoidable delays once work begins.",
      "Material requirements—including aggregates, bitumen or concrete supplies, and haulage routes—should be matched to the agreed specifications and delivery schedule before mobilization. Aligning supplier dispatch with site readiness keeps daily work moving smoothly.",
      "Finally, agreeing on work sequencing, inspection checkpoints, and progress communication gives both the client and field team a shared baseline from mobilization through completion.",
    ],
  },
  {
    id: "supply-quotation-request",
    slug: "how-to-prepare-a-supply-quotation-request",
    title: "How to Prepare a Supply Quotation Request",
    summary:
      "A clear item list, quantities, specifications, and delivery dates help suppliers quote accurately and make submissions easier to compare.",
    author: "MRH Editorial Team",
    publishedDate: "2026",
    category: "Supply & Procurement",
    image: "/media/procurement-warehouse-hero-v2.avif",
    metaTitle: "How to Prepare a Supply Quotation Request",
    metaDescription:
      "Practical guidance on item specifications, quantities, delivery points, and target dates when requesting institutional supply quotations.",
    body: [
      "Whether sourcing uniforms, institutional furniture, machinery, computers, or IT equipment, a complete item list is the foundation of an accurate quotation. State exact sizes, material grades, technical specifications, and unit quantities clearly.",
      "Specify the delivery location, receiving schedule, and any inspection or sample-approval requirements up front. Packaging, transport, and phased delivery expectations directly affect lead times and pricing.",
      "When tender or quotation documents define clear evaluation criteria and submission deadlines, suppliers can prepare comparable, dependable offers without unnecessary back-and-forth.",
    ],
  },
  {
    id: "industrial-scrap-removal",
    slug: "planning-industrial-scrap-removal",
    title: "Planning Industrial Scrap Removal",
    summary:
      "An asset inventory, clear site access, and a defined removal scope help clients and contractors agree on what needs to be cleared.",
    author: "MRH Editorial Team",
    publishedDate: "2026",
    category: "Industrial Clearance",
    image: "/media/auction-demo.avif",
    metaTitle: "Planning Industrial Scrap Removal",
    metaDescription:
      "How asset inventories, site access rules, and defined removal scopes support safe and orderly industrial scrap clearance.",
    body: [
      "Removing old buildings, machinery, and scrap materials from industrial or power-sector facilities starts with an accurate inventory. Clearly identifying which structures, equipment lots, or scrap items are included prevents confusion during dismantling.",
      "Site safety and access planning are equally important. Confirming heavy-vehicle entry, cutting or dismantling zones, utility isolation, and working hours ensures clearance activities proceed safely and without disrupting surrounding operations.",
      "A defined removal scope, scheduled haulage plan, and formal site handover verification give asset owners and contractors a transparent path from inspection to final clearance.",
    ],
  },
  {
    id: "auction-preparation",
    slug: "preparing-assets-for-an-orderly-auction",
    title: "Preparing Assets for an Orderly Auction",
    summary:
      "Good asset records, inspection access and clear sale conditions help create a transparent disposal process.",
    author: "MRH Editorial Team",
    publishedDate: "24 July 2026",
    category: "Auction",
    image: "/media/auction-demo.avif",
    metaTitle: "Preparing Assets for an Orderly Auction",
    metaDescription:
      "A practical guide to asset listing, condition records, inspection access and auction sale conditions.",
    body: [
      "An orderly auction starts with an orderly asset list. Give each item or lot a unique reference and record its location, broad condition and any information bidders need to understand what is being offered.",
      "Photographs should help bidders identify the lot and inspect visible condition; they should not replace an in-person review where that is necessary. Define inspection dates, access rules and the questions that can be answered before bidding.",
      "Sale conditions should explain deposits, payment timing, taxes, collection responsibility and the deadline for removing purchased assets. Clear conditions reduce uncertainty for both the seller and the bidder.",
      "After the sale, reconcile bidder records, payments, release approvals and collection status against the same lot list. This creates a traceable close-out and supports responsible asset handling.",
    ],
  },
  {
    id: "project-coordination",
    slug: "keeping-multi-party-projects-aligned",
    title: "Keeping Multi-Party Projects Aligned",
    summary:
      "Simple ownership, decision and progress routines can prevent coordination gaps across clients, vendors and site teams.",
    author: "MRH Editorial Team",
    publishedDate: "15 July 2026",
    category: "Project Delivery",
    image: "/media/construction-site-hero-v2.avif",
    metaTitle: "Keeping Multi-Party Projects Aligned",
    metaDescription:
      "Practical project coordination routines for responsibilities, decisions, interfaces and progress reporting.",
    body: [
      "Projects become difficult when responsibility is assumed rather than stated. At the start of a work package, identify who provides information, who approves it, who executes the work and who needs to be informed.",
      "Maintain a short decision log for issues that affect cost, time, scope or quality. Recording the decision, owner and date avoids repeated discussions and makes later reviews more reliable.",
      "Interfaces deserve special attention. A delivery can be complete from one team's perspective but unusable because access, power, approvals or another trade are not ready. Review these dependencies in each progress discussion.",
      "Coordination does not need to create heavy administration. A consistent agenda, a visible action list and timely escalation often provide enough structure to keep multiple parties moving together.",
    ],
  },
  {
    id: "responsible-material-use",
    slug: "responsible-material-use-on-site",
    title: "Responsible Material Use on Site",
    summary:
      "Better storage, issue control and sequencing can reduce avoidable damage and waste during delivery.",
    author: "MRH Editorial Team",
    publishedDate: "06 July 2026",
    category: "Responsible Delivery",
    image: "/media/infrastructure-demo.avif",
    metaTitle: "Responsible Material Use on Construction Sites",
    metaDescription:
      "MRH outlines practical ways to improve material storage, issue control, sequencing and waste reduction on site.",
    body: [
      "Material efficiency begins before items arrive on site. Order quantities against current drawings and a realistic sequence, then confirm there is a suitable place to receive and protect each delivery.",
      "Store sensitive products according to manufacturer guidance and separate damaged or non-conforming items so they are not used by mistake. Simple labels and issue records can improve control without slowing the work.",
      "Coordinate cutting, installation and rework risks with the responsible trades. Many avoidable losses come from poor sequencing or late changes rather than from the original quantity calculation.",
      "Review unused and reusable materials at the end of each work area. Responsible return, transfer or disposal decisions reduce clutter and create better information for future planning.",
    ],
  },
] as const;
