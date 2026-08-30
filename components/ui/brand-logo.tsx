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
            ? "h-9 w-[7.6rem] sm:h-10 sm:w-[8.45rem]"
            : "h-8 w-[6.75rem]",
        )}
      >
        <Image
          alt={siteConfig.logo.alt}
          className="object-contain"
          fill
          priority
          sizes={prominent ? "136px" : "108px"}
          src={siteConfig.logo.src}
        />
      </span>
      {showName ? (
        <span
          className={cn(
            "max-w-[8.25rem] whitespace-normal font-heading font-extrabold leading-[1.08] tracking-[-0.04em] text-paper transition-[font-size] duration-300 sm:max-w-none sm:whitespace-nowrap",
            prominent
              ? "text-base sm:text-[clamp(1.15rem,1.9vw,1.7rem)]"
              : "text-sm sm:text-lg",
          )}
        >
          {siteConfig.name}
        </span>
      ) : null}
    </Link>
  );
}
