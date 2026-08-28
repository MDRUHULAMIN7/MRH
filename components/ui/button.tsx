import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "light" | "outline" | "ghost";

const base =
  "group inline-flex min-h-12 items-center justify-center gap-3 border px-5 py-3 text-sm font-bold tracking-[-0.01em] transition-[background-color,color,border-color,transform] duration-200 hover:-translate-y-0.5";

const variants: Record<Variant, string> = {
  primary:
    "border-amber bg-amber text-carbon hover:border-white hover:bg-white",
  light: "border-paper bg-paper text-carbon hover:border-amber hover:bg-amber",
  outline:
    "border-current bg-transparent text-current hover:border-amber hover:bg-amber hover:text-carbon",
  ghost: "border-transparent bg-transparent px-0 text-current hover:text-amber",
};

type LinkButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  readonly href: string;
  readonly children: ReactNode;
  readonly variant?: Variant;
  readonly showArrow?: boolean;
};

export function LinkButton({
  href,
  children,
  variant = "primary",
  showArrow = true,
  className,
  ...props
}: LinkButtonProps) {
  const external =
    href.startsWith("http") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:");
  const classes = cn(base, variants[variant], className);
  const content = (
    <>
      <span>{children}</span>
      {showArrow ? (
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      ) : null}
    </>
  );

  if (external) {
    return (
      <a className={classes} href={href} {...props}>
        {content}
      </a>
    );
  }

  return (
    <Link className={classes} href={href} {...props}>
      {content}
    </Link>
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  readonly variant?: Variant;
  readonly showArrow?: boolean;
};

export function Button({
  children,
  variant = "primary",
  showArrow = false,
  className,
  ...props
}: ButtonProps) {
  return (
    <button className={cn(base, variants[variant], className)} {...props}>
      <span>{children}</span>
      {showArrow ? (
        <ArrowUpRight aria-hidden="true" className="size-4" />
      ) : null}
    </button>
  );
}
