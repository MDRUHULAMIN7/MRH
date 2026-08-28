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
    title: "Construction",
    shortTitle: "Construction",
    outcome: "Well-coordinated sites and durable built outcomes.",
    description:
      "From pre-construction planning through handover, we coordinate people, materials and field activity around clear quality and delivery priorities.",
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
    outcome: "Practical infrastructure shaped for long-term use.",
    description:
      "We support civil infrastructure delivery with field coordination, resource planning and a disciplined approach to safety, quality and schedule.",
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
    sectors: ["Public works", "Transport", "Institutional"],
    image: "/media/infrastructure-demo.avif",
    imageAlt: "Bridge and approach road crossing a river landscape",
    Icon: Route,
  },
  {
    id: "supply-procurement",
    number: "03",
    title: "Supply & Procurement",
    shortTitle: "Supply",
    outcome: "The right goods, verified and delivered where needed.",
    description:
      "We organize sourcing, vendor coordination, inspection and delivery so procurement teams gain better visibility and dependable fulfilment.",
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
    sectors: ["Government", "Corporate", "Projects"],
    image: "/media/procurement-demo.avif",
    imageAlt: "Procurement professionals inspecting materials in a warehouse",
    Icon: PackageCheck,
  },
  {
    id: "auctioneering",
    number: "04",
    title: "Auctioneering",
    shortTitle: "Auctioneering",
    outcome: "Orderly disposal processes with transparent coordination.",
    description:
      "We support structured auction activity through asset organization, participant coordination and clear process communication.",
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
    image: "/media/procurement-demo.avif",
    imageAlt: "Organized industrial materials prepared for inspection",
    Icon: Gavel,
  },
  {
    id: "event-project-support",
    number: "05",
    title: "Event & Project Support",
    shortTitle: "Project Support",
    outcome: "Responsive coordination for time-sensitive programs.",
    description:
      "We align vendors, materials, logistics and field teams for institutional events and project-critical support requirements.",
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
    sectors: ["Events", "Institutions", "Public programs"],
    image: "/media/construction-demo.avif",
    imageAlt: "Coordinated field team reviewing a delivery plan",
    Icon: CalendarCheck2,
  },
  {
    id: "csr-community",
    number: "06",
    title: "CSR & Community Initiatives",
    shortTitle: "CSR",
    outcome: "Practical support directed toward community needs.",
    description:
      "We help organize community-focused initiatives with careful planning, responsible sourcing and respectful local coordination.",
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
    sectors: ["Communities", "Institutions", "CSR programs"],
    image: "/media/infrastructure-demo.avif",
    imageAlt: "Connected transport infrastructure serving a river community",
    Icon: HandHeart,
  },
] as const;

export const serviceOptions = services.map(({ id, title }) => ({
  value: id,
  label: title,
}));
