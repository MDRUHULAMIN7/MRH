import Image from "next/image";
import { cn } from "@/lib/utils";

type MediaFrameProps = {
  readonly src: string;
  readonly alt: string;
  readonly label?: string;
  readonly className?: string;
  readonly imageClassName?: string;
  readonly priority?: boolean;
  readonly sizes?: string;
};

export function MediaFrame({
  src,
  alt,
  label,
  className,
  imageClassName,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: MediaFrameProps) {
  return (
    <figure className={cn("relative overflow-hidden bg-brand-deep", className)}>
      <Image
        alt={alt}
        className={cn("object-cover", imageClassName)}
        fill
        priority={priority}
        sizes={sizes}
        src={src}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-brand-deep/55 via-transparent to-transparent"
      />
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 size-8 border-l border-t border-amber"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-0 right-0 size-8 border-b border-r border-amber"
      />
      {label ? (
        <figcaption className="label-mono absolute bottom-4 left-4 border-l border-amber pl-3 text-paper/90">
          {label}
        </figcaption>
      ) : null}
    </figure>
  );
}
