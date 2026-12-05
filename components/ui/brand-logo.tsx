import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  readonly prominent?: boolean;
  readonly showName?: boolean;
  readonly className?: string;
  readonly onClick?: () => void;
};

export function BrandLogo({
  prominent = false,
  showName = true,
  className,
  onClick,
}: BrandLogoProps) {
  return (
    <Link
      aria-label={`${siteConfig.name} home`}
      className={cn("group flex min-w-0 items-center gap-3", className)}
      href="/"
      onClick={onClick}
    >
      <span
        className={cn(
          "relative shrink-0 overflow-hidden rounded-sm bg-[#f4f2ee] ring-1 ring-white/25 transition-[width,height] duration-300",
          prominent
            ? "h-10 w-[3.75rem] sm:h-12 sm:w-[4.5rem]"
            : "h-9 w-[3.4rem] sm:h-10 sm:w-[3.75rem]",
        )}
      >
        <Image
          alt={siteConfig.logo.alt}
          className="object-contain"
          fill
          priority
          sizes={prominent ? "72px" : "60px"}
          src={siteConfig.logo.src}
        />
      </span>
      {showName ? (
        <span
          className={cn(
            "max-w-[10rem] whitespace-normal font-medium leading-none tracking-[-0.035em] text-paper transition-[font-size] duration-300 sm:max-w-none sm:whitespace-nowrap",
            prominent
              ? "text-[1.35rem] sm:text-[clamp(1.65rem,2vw,2rem)]"
              : "text-[1.2rem] sm:text-[clamp(1.35rem,1.6vw,1.65rem)]",
          )}
          style={{ fontFamily: '"Arial Narrow", "Roboto Condensed", sans-serif' }}
        >
          {siteConfig.brandName}
        </span>
      ) : null}
    </Link>
  );
}
