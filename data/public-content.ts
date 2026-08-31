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
    id: "procurement-brief",
    slug: "how-to-prepare-a-clear-procurement-brief",
    title: "How to Prepare a Clear Procurement Brief",
    summary:
      "Five practical details that help suppliers quote accurately and reduce delays before sourcing begins.",
    author: "MRH Editorial Team",
    publishedDate: "18 August 2026",
    category: "Procurement",
    image: "/media/procurement-demo.avif",
    metaTitle: "How to Prepare a Clear Procurement Brief",
    metaDescription:
      "A practical MRH guide to specifications, quantities, delivery points, inspection requirements and procurement timing.",
    body: [
      "A strong procurement process starts with a brief that different suppliers can interpret in the same way. At minimum, define the required item, specification, quantity, delivery point and expected date. Where a standard, approved brand or equivalent is relevant, state that clearly.",
      "Separate mandatory requirements from preferences. This helps vendors understand what affects acceptance and where an alternative may be proposed. Include the documents needed with the offer, such as technical data, samples, warranties or compliance records.",
      "Explain how the goods will be checked. Inspection at source, review on delivery and final acceptance can affect both lead time and price, so these points should be visible before quotations are prepared.",
      "Finally, identify one coordination contact and a deadline for clarification. A concise, complete brief saves time for the buyer and the supplier and creates a cleaner basis for comparing offers.",
    ],
  },
  {
    id: "site-handover",
    slug: "construction-site-handover-checklist",
    title: "A Practical Construction Site Handover Checklist",
    summary:
      "What clients and delivery teams should review before a completed work area is formally handed over.",
    author: "MRH Editorial Team",
    publishedDate: "10 August 2026",
    category: "Construction",
    image: "/media/construction-demo.avif",
    metaTitle: "Construction Site Handover Checklist",
    metaDescription:
      "A concise construction handover guide covering inspection, records, outstanding items and operating information.",
    body: [
      "Handover should be planned before the final day of work. Start by agreeing how completed areas will be inspected, who can accept them and how outstanding items will be recorded and closed.",
      "Bring together the documents that explain the work: approved drawings, test records, material information, warranties and any operating or maintenance guidance relevant to the scope. The exact set will vary, but it should match what the client needs to use and maintain the finished asset.",
      "Inspect access, finishes, fixtures, services and safety-critical items in a logical sequence. Record each observation with a clear owner and target date instead of relying on informal conversations.",
      "A final walk-through is most useful when the space is clean, accessible and supported by an organized document pack. That makes acceptance easier and gives the client a dependable starting point after completion.",
    ],
  },
  {
    id: "supplier-evaluation",
    slug: "evaluating-suppliers-beyond-price",
    title: "Evaluating Suppliers Beyond the Lowest Price",
    summary:
      "A balanced supplier review considers compliance, capacity, lead time and delivery risk alongside cost.",
    author: "MRH Editorial Team",
    publishedDate: "02 August 2026",
    category: "Supply Chain",
    image: "/media/procurement-warehouse-hero-v2.avif",
    metaTitle: "How to Evaluate Suppliers Beyond Price",
    metaDescription:
      "MRH explains a practical supplier evaluation approach for compliance, capacity, quality, lead time and delivery risk.",
    body: [
      "Price is important, but the lowest number does not always produce the lowest total cost. A useful supplier review also considers whether the offer meets the specification, whether the vendor can deliver the quantity and whether the promised timing is realistic.",
      "Check evidence that relates directly to the requirement. Product data, samples, previous delivery references, warranties and regulatory documents can provide more value than a large set of unrelated company materials.",
      "Capacity and communication matter when conditions change. A responsive supplier who flags a constraint early gives the project team more options than one who confirms every request but reports problems after the deadline.",
      "Use the same evaluation headings for each offer and document important assumptions. The result is a more transparent decision and a clearer basis for managing the selected supplier.",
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
