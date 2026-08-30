import Image from "next/image";
import { Container } from "@/components/ui/container";
import type { ClientLogo } from "@/data/public-content";

export function ClientLogoSlider({
  logos,
}: {
  readonly logos: readonly ClientLogo[];
}) {
  if (logos.length === 0) return null;

  const staticLayout = logos.length < 4;
  const items = staticLayout ? logos : [...logos, ...logos];
  return (
    <section
      aria-label="Client brands"
      className="border-y border-carbon/14 bg-paper py-8 md:py-10"
    >
      <Container>
        <div className="client-logo-slider overflow-hidden">
          <ul
            className={
              staticLayout
                ? "grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
                : "client-logo-track flex w-max"
            }
          >
            {items.map((logo, index) => {
              const duplicate = !staticLayout && index >= logos.length;
              return (
                <li
                  aria-hidden={duplicate || undefined}
                  className="grid h-28 w-64 shrink-0 place-items-center border border-carbon/12 bg-white px-8 md:h-32"
                  key={`${logo.id}-${index}`}
                >
                  <Image
                    alt={duplicate ? "" : logo.name}
                    className="max-h-16 w-auto object-contain"
                    height={80}
                    loading="lazy"
                    src={logo.src}
                    width={210}
                  />
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
