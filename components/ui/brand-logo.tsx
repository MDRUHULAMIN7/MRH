import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  readonly prominent?: boolean;
  readonly showName?: boolean;
  readonly tone?: "light" | "dark";
  readonly className?: string;
  readonly onClick?: () => void;
};

export function BrandLogo({
  prominent = false,
  showName = true,
  tone = "dark",
  className,
  onClick,
}: BrandLogoProps) {
  const isLight = tone === "light";
  return (
    <Link
      aria-label={`${siteConfig.name} home`}
      className={cn("group flex min-w-0 items-center gap-3", className)}
      href="/"
      onClick={onClick}
    >
      <span
        className={cn(
          "relative shrink-0 overflow-hidden transition-[width,height] duration-300",
          isLight ? "bg-white" : "rounded-sm bg-white px-1 ring-1 ring-white/25",
          prominent
            ? "h-11 w-[4.75rem] sm:h-12 sm:w-[5.4rem]"
            : "h-10 w-[4.4rem] sm:h-12 sm:w-[5.4rem]",
        )}
      >
        <Image
          alt={siteConfig.logo.alt}
          className="object-contain"
          fill
          priority
          sizes="88px"
          src={siteConfig.logo.src}
        />
      </span>
      {showName ? (
        <span
          className={cn(
            "max-w-[10rem] whitespace-normal font-medium leading-none tracking-[-0.035em] transition-[font-size,color] duration-200 sm:max-w-none sm:whitespace-nowrap",
            isLight
              ? "text-[#174579] group-hover:text-[#15803d]"
              : "text-paper",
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
