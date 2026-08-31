import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  readonly eyebrow: string;
  readonly title: string;
  readonly description?: string;
  readonly theme?: "light" | "dark";
  readonly align?: "left" | "split";
  readonly className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  theme = "light",
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        align === "split" &&
          description &&
          "grid items-end gap-6 md:grid-cols-[minmax(0,1.25fr)_minmax(18rem,0.75fr)]",
        className,
      )}
    >
      <div>
        <p
          className={cn(
            "label-mono mb-5 flex items-center gap-3",
            theme === "dark" ? "text-amber" : "text-amber-deep",
          )}
        >
          <span aria-hidden="true" className="h-px w-8 bg-current" />
          {eyebrow}
        </p>
        <h2
          className={cn(
            "display-heading max-w-4xl text-[clamp(2.15rem,5vw,4.8rem)] leading-[0.98]",
            theme === "dark" ? "text-paper" : "text-carbon",
          )}
        >
          {title}
        </h2>
      </div>
      {description ? (
        <p
          className={cn(
            "max-w-2xl text-pretty text-base leading-7 md:text-lg",
            theme === "dark" ? "text-steel" : "text-graphite/75",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
