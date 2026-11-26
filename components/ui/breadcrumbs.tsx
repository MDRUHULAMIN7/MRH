import Link from "next/link";
import { cn } from "@/lib/utils";

export type BreadcrumbItem = {
  readonly label: string;
  readonly href?: string;
};

export type BreadcrumbSize = "default" | "large";

export function Breadcrumbs({
  items,
  size = "default",
}: {
  readonly items: readonly BreadcrumbItem[];
  readonly size?: BreadcrumbSize;
}) {
  return (
    <nav aria-label="Breadcrumb">
      <ol
        className={cn(
          "flex flex-wrap items-center gap-x-2 gap-y-1 font-semibold text-paper/78",
          size === "large"
            ? "text-sm uppercase tracking-[0.06em]"
            : "text-sm",
        )}
      >
        <li>
          <Link className="transition-colors hover:text-amber" href="/">
            Home
          </Link>
        </li>
        {items.map((item, index) => {
          const current = index === items.length - 1;
          return (
            <li
              className="flex items-center gap-2"
              key={`${item.label}-${index}`}
            >
              <span aria-hidden="true" className="text-amber">
                /
              </span>
              {item.href && !current ? (
                <Link
                  className="transition-colors hover:text-amber"
                  href={item.href}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    current && "font-medium text-paper/58",
                    current && (size === "large" ? "text-sm" : "text-xs"),
                  )}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
