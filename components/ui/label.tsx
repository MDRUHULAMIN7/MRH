import * as React from "react";
import { cn } from "@/lib/utils";

export type LabelProps = React.LabelHTMLAttributes<HTMLLabelElement>;

export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, ...props }, ref) => {
    return (
      <label
        ref={ref}
        className={cn(
          "text-xs font-bold uppercase tracking-wider text-carbon/80 select-none block mb-1.5",
          className,
        )}
        {...props}
      />
    );
  },
);

Label.displayName = "Label";
