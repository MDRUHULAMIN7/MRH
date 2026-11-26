import type { LucideIcon } from "lucide-react";
import {
  Building2,
  ClipboardCheck,
  Gavel,
  HardHat,
  PackageCheck,
  Route,
} from "lucide-react";

export type Service = {
  readonly id: string;
  readonly number: string;
  readonly title: string;
  readonly shortTitle: string;
  readonly outcome: string;
  readonly description: string;
  readonly capabilities: readonly string[];
  readonly deliverables: readonly string[];
  readonly sectors: readonly string[];
  readonly image: string;
  readonly imageAlt: string;
  readonly Icon: LucideIcon;
};

export const services: readonly Service[] = [
  {
    id: "construction",
    number: "01",
    title: "Construction & Civil Works",
    shortTitle: "Construction & Civil Works",
    outcome:
      "We carry out civil works for public and private projects, coordinating labour, materials, equipment, and on-site activities around the agreed scope.",
    description:
      "We carry out civil works for public and private projects across Bangladesh, coordinating site preparation, labour, materials, equipment, and handover records around the agreed contract scope.",
    capabilities: [
      "Site mobilization",
      "Civil and structural works",
      "Labour and equipment coordination",
      "On-site quality monitoring",
    ],
    deliverables: [
      "Work plans",
      "Site execution",
      "Progress coordination",
      "Handover records",
    ],
    sectors: ["Government", "Institutional", "Private Sector"],
    image: "/media/construction-demo.avif",
    imageAlt: "Engineers coordinating work at a concrete construction site",
    Icon: Building2,
  },
  {
    id: "infrastructure",
    number: "02",
    title: "Infrastructure Development",
    shortTitle: "Infrastructure",
    outcome:
      "Our experience includes road works for district councils. We coordinate site preparation, material requirements, and scheduled work for local infrastructure projects.",
    description:
      "Our experience includes road works for district councils and local infrastructure assignments. We coordinate site preparation, material requirements, equipment mobilization, and scheduled execution.",
    capabilities: [
      "District council road works",
      "Site preparation and earthwork",
      "Material and transport coordination",
      "Scheduled field execution",
    ],
    deliverables: [
      "Mobilization plans",
      "Civil and road works",
      "Resource coordination",
      "Completion records",
    ],
    sectors: ["District Councils", "Government", "Local Infrastructure"],
    image: "/media/infrastructure-demo.avif",
    imageAlt: "Bridge and approach road crossing a river landscape",
    Icon: Route,
  },
  {
    id: "supply-procurement",
    number: "03",
    title: "Supply & Procurement",
    shortTitle: "Supply & Procurement",
    outcome:
      "We source and deliver garments, uniforms, furniture, machinery, computers, IT equipment, and other goods according to client specifications and delivery requirements.",
    description:
      "We source and deliver garments, village police uniforms, furniture for educational institutions, machinery, computers, IT equipment, and other essential goods to government and private organizations according to client specifications and delivery schedules.",
    capabilities: [
      "Garments and institutional uniforms",
      "Educational and office furniture",
      "Machinery, computers, and IT equipment",
      "Inspection and delivery coordination",
    ],
    deliverables: [
      "Supply schedules",
      "Specification verification",
      "Delivery coordination",
      "Receiving records",
    ],
    sectors: ["Government", "Educational Institutions", "Private Organizations"],
    image: "/media/procurement-demo.avif",
    imageAlt: "Procurement professionals inspecting materials in a warehouse",
    Icon: PackageCheck,
  },
  {
    id: "auctioneering",
    number: "04",
    title: "Auction Participation & Asset Disposal",
    shortTitle: "Auctions & Asset Disposal",
    outcome:
      "We participate in auctions involving timber, industrial scrap, and obsolete assets. Our experience includes tree auctions conducted by district councils and the Forest Department.",
    description:
      "We participate in public and institutional auctions involving timber, industrial scrap, and obsolete assets—including tree auctions conducted by district councils and the Forest Department—handling lot clearance and transport responsibly.",
    capabilities: [
      "District council and Forest Department tree auctions",
      "Timber and obsolete asset lots",
      "Field clearance and transport",
      "Orderly close-out documentation",
    ],
    deliverables: [
      "Lot assessment",
      "Auction participation",
      "Scheduled asset collection",
      "Clearance records",
    ],
    sectors: ["District Councils", "Forest Department", "Industrial"],
    image: "/media/auction-demo.avif",
    imageAlt:
      "Organized industrial assets prepared for inspection and disposal",
    Icon: Gavel,
  },
  {
    id: "industrial-scrap-removal",
    number: "05",
    title: "Industrial Scrap Removal & Site Clearance",
    shortTitle: "Scrap Removal",
    outcome:
      "We undertake the removal of old structures, scrap materials, and obsolete assets from closed or distressed industrial establishments and power-sector facilities.",
    description:
      "We undertake the procurement, removal, and management of old structures, scrap materials, and obsolete assets from closed or distressed industrial establishments, including facilities under the Ministry of Industries and the Ministry of Power, Energy and Mineral Resources.",
    capabilities: [
      "Old building and structure removal",
      "Industrial scrap procurement and clearance",
      "Power-sector facility dismantling",
      "Site safety and haulage coordination",
    ],
    deliverables: [
      "Asset removal plan",
      "Safe dismantling and hauling",
      "Scrap management",
      "Cleared site handover",
    ],
    sectors: ["Ministry of Industries", "Power Sector", "Industrial"],
    image: "/media/construction-demo.avif",
    imageAlt: "Coordinated field team reviewing a delivery and clearance plan",
    Icon: HardHat,
  },
  {
    id: "tender-project-coordination",
    number: "06",
    title: "Tender & Project Coordination",
    shortTitle: "Project Coordination",
    outcome:
      "We coordinate the work agreed under each contract, from confirming quantities and mobilizing resources to arranging deliveries and preparing handover records.",
    description:
      "We coordinate the work agreed under each contract, from reviewing tender documents, specifications, and quantities to mobilizing resources, managing deliveries or site operations, and preparing handover records.",
    capabilities: [
      "Scope and specification review",
      "Resource and supplier mobilization",
      "Schedule and progress tracking",
      "Handover documentation",
    ],
    deliverables: [
      "Quotation and scope confirmation",
      "Mobilization schedule",
      "Progress updates",
      "Handover pack",
    ],
    sectors: ["Government", "Public Authorities", "Private Sector"],
    image: "/media/infrastructure-demo.avif",
    imageAlt: "Connected transport infrastructure serving a river community",
    Icon: ClipboardCheck,
  },
] as const;

export const serviceOptions = services.map(({ id, title }) => ({
  value: id,
  label: title,
}));
