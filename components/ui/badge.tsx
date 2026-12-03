import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "published" | "draft" | "super_admin" | "admin" | "outline";
}

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  const variantStyles = {
    default: "bg-brand-deep/10 text-carbon border-transparent",
    published: "bg-emerald-100 text-emerald-800 border-emerald-300",
    draft: "bg-amber-50 text-amber-800 border-amber-300",
    super_admin: "bg-amber text-carbon border-amber font-bold",
    admin: "bg-brand-deep/10 text-graphite border-graphite/30",
    outline: "border-carbon/30 text-carbon bg-transparent",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider border",
        variantStyles[variant],
        className,
      )}
      {...props}
    />
  );
}
