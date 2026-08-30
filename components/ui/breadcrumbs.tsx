import Link from "next/link";

export type BreadcrumbItem = {
  readonly label: string;
  readonly href?: string;
};

export function Breadcrumbs({
  items,
}: {
  readonly items: readonly BreadcrumbItem[];
}) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold text-paper/78">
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
                  className={
                    current ? "text-xs font-medium text-paper/58" : undefined
                  }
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
