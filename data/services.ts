import type { LucideIcon } from "lucide-react";
import {
  Building2,
  CalendarCheck2,
  Gavel,
  HandHeart,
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
    outcome: "Responsible site coordination and durable civil work.",
    description:
      "We manage civil and construction requirements from site preparation to handover, with clear planning, responsible supervision and attention to quality.",
    capabilities: [
      "Site mobilization",
      "Civil and structural works",
      "Trade coordination",
      "Quality monitoring",
    ],
    deliverables: [
      "Work plans",
      "Site execution",
      "Progress coordination",
      "Handover support",
    ],
    sectors: ["Government", "Institutional", "Commercial"],
    image: "/media/construction-demo.avif",
    imageAlt: "Engineers coordinating work at a concrete construction site",
    Icon: Building2,
  },
  {
    id: "infrastructure",
    number: "02",
    title: "Infrastructure Development",
    shortTitle: "Infrastructure",
    outcome: "Practical infrastructure planned for reliable long-term use.",
    description:
      "We support infrastructure work through careful field coordination, resource planning and attention to safety, quality and agreed schedules.",
    capabilities: [
      "Road and access works",
      "Drainage and utilities",
      "Structural packages",
      "Site development",
    ],
    deliverables: [
      "Mobilization plans",
      "Civil works",
      "Resource coordination",
      "Completion documentation",
    ],
    sectors: ["Government", "Infrastructure", "Local Development"],
    image: "/media/infrastructure-demo.avif",
    imageAlt: "Bridge and approach road crossing a river landscape",
    Icon: Route,
  },
  {
    id: "supply-procurement",
    number: "03",
    title: "Supply & Procurement",
    shortTitle: "Supply",
    outcome: "Specification-conscious goods delivered where and when needed.",
    description:
      "We coordinate sourcing, vendors, inspection and delivery so procurement teams receive the right materials with better visibility and fewer delays.",
    capabilities: [
      "Vendor sourcing",
      "Specification matching",
      "Inspection coordination",
      "Logistics support",
    ],
    deliverables: [
      "Supply schedules",
      "Material submissions",
      "Delivery coordination",
      "Receiving records",
    ],
    sectors: ["Government", "Institutional", "Commercial"],
    image: "/media/procurement-demo.avif",
    imageAlt: "Procurement professionals inspecting materials in a warehouse",
    Icon: PackageCheck,
  },
  {
    id: "auctioneering",
    number: "04",
    title: "Auctioneering & Asset Disposal",
    shortTitle: "Auctioneering & Asset Disposal",
    outcome: "Transparent, orderly support for auction and asset disposal.",
    description:
      "We support professional auction and asset disposal activity through organized lots, clear communication, site coordination and responsible close-out.",
    capabilities: [
      "Asset lot coordination",
      "Bidder communication",
      "Site logistics",
      "Process documentation",
    ],
    deliverables: [
      "Lot schedules",
      "Viewing coordination",
      "Auction-day support",
      "Close-out records",
    ],
    sectors: ["Institutional", "Industrial", "Commercial"],
    image: "/media/auction-demo.avif",
    imageAlt:
      "Organized industrial assets prepared for inspection and disposal",
    Icon: Gavel,
  },
  {
    id: "event-project-support",
    number: "05",
    title: "Event & Project Support",
    shortTitle: "Project Support",
    outcome: "Dependable logistics for time-sensitive events and projects.",
    description:
      "We coordinate vendors, materials, temporary facilities and field support for institutional events and project-critical requirements.",
    capabilities: [
      "Event logistics",
      "Temporary infrastructure",
      "Vendor coordination",
      "On-site support",
    ],
    deliverables: [
      "Run sheets",
      "Resource schedules",
      "Site setup",
      "Close-out support",
    ],
    sectors: ["Government", "Institutional", "Commercial"],
    image: "/media/construction-demo.avif",
    imageAlt: "Coordinated field team reviewing a delivery plan",
    Icon: CalendarCheck2,
  },
  {
    id: "csr-community",
    number: "06",
    title: "CSR & Community Initiatives",
    shortTitle: "CSR",
    outcome: "Responsible support for practical community needs.",
    description:
      "We help organize community initiatives through careful planning, responsible sourcing and respectful coordination with local stakeholders.",
    capabilities: [
      "Needs coordination",
      "Relief logistics",
      "Community programs",
      "Responsible sourcing",
    ],
    deliverables: [
      "Activity plans",
      "Supply coordination",
      "Field support",
      "Completion summaries",
    ],
    sectors: ["Local Development", "Institutional", "CSR Programs"],
    image: "/media/infrastructure-demo.avif",
    imageAlt: "Connected transport infrastructure serving a river community",
    Icon: HandHeart,
  },
] as const;

export const serviceOptions = services.map(({ id, title }) => ({
  value: id,
  label: title,
}));
