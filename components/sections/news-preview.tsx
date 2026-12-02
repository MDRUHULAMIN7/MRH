import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { PublicContentEntry } from "@/lib/public-content";
import { PublicContentGrid } from "@/components/content/public-content-grid";

export function NewsPreview({ entries = [] }: { entries?: PublicContentEntry[] }) {
  if (!entries.length) return null;
  return <section className="bg-canvas py-16 md:py-20"><Container><SectionHeading eyebrow="News & Insights" title="Insights from Our Work"/><div className="mt-10"><PublicContentGrid items={entries} kind="blog"/></div></Container></section>;
}
