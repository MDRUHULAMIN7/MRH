import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "light"
  | "outline"
  | "ghost"
  | "destructive"
  | "secondary";

export type ButtonSize = "default" | "sm" | "icon";

const base =
  "group inline-flex items-center justify-center gap-2 border font-bold tracking-[-0.01em] transition-[background-color,color,border-color,transform] duration-150 disabled:opacity-50 disabled:pointer-events-none cursor-pointer";

const sizes: Record<ButtonSize, string> = {
  default: "min-h-11 px-5 py-2.5 text-sm",
  sm: "min-h-8 px-3 py-1.5 text-xs font-semibold",
  icon: "size-9 p-0",
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "border-amber bg-amber text-carbon hover:border-white hover:bg-white hover:-translate-y-0.5",
  light: "border-paper bg-paper text-carbon hover:border-amber hover:bg-amber hover:-translate-y-0.5",
  outline:
    "border-current bg-transparent text-current hover:border-amber hover:bg-amber hover:text-carbon hover:-translate-y-0.5",
  ghost: "border-transparent bg-transparent text-current hover:text-amber",
  destructive:
    "border-red-600 bg-red-600 text-white hover:bg-red-700 hover:border-red-700 hover:-translate-y-0.5",
  secondary:
    "border-graphite/20 bg-graphite/5 text-carbon hover:bg-graphite/10 hover:border-graphite/30 hover:-translate-y-0.5",
};

type LinkButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  readonly href: string;
  readonly children: ReactNode;
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  readonly showArrow?: boolean;
};

export function LinkButton({
  href,
  children,
  variant = "primary",
  size = "default",
  showArrow = true,
  className,
  ...props
}: LinkButtonProps) {
  const external =
    href.startsWith("http") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:");
  const classes = cn(base, sizes[size], variants[variant], className);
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

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  readonly showArrow?: boolean;
};

export function Button({
  children,
  variant = "primary",
  size = "default",
  showArrow = false,
  className,
  ...props
}: ButtonProps) {
  return (
    <button className={cn(base, sizes[size], variants[variant], className)} {...props}>
      <span>{children}</span>
      {showArrow ? (
        <ArrowUpRight aria-hidden="true" className="size-4" />
      ) : null}
    </button>
  );
}
