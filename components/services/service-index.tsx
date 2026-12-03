import { services } from "@/data/services";
import { Container } from "@/components/ui/container";

export function ServiceIndex() {
  return (
    <nav
      aria-label="Services on this page"
      className="sticky top-[var(--header-height)] z-30 border-y border-white/10 bg-brand-dark/95 text-paper backdrop-blur-lg"
    >
      <Container className="flex snap-x gap-7 overflow-x-auto py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <span className="label-mono hidden shrink-0 text-amber md:inline">
          Service index
        </span>
        {services.map((service) => (
          <a
            className="label-mono shrink-0 snap-start border-b border-transparent pb-1 text-paper/65 transition-colors hover:border-amber hover:text-paper"
            href={`#${service.id}`}
            key={service.id}
          >
            {service.number} {service.shortTitle}
          </a>
        ))}
      </Container>
    </nav>
  );
}
