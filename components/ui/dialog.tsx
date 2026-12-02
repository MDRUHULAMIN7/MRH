"use client";

import * as React from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface DialogContextType {
  open: boolean;
  setOpen: (open: boolean) => void;
  titleId: string;
}

const DialogContext = React.createContext<DialogContextType | undefined>(
  undefined,
);

export function useDialog() {
  const context = React.useContext(DialogContext);
  if (!context) {
    throw new Error("useDialog must be used within a Dialog");
  }
  return context;
}

export function Dialog({
  children,
  open: controlledOpen,
  onOpenChange,
}: {
  children: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const [internalOpen, setInternalOpen] = React.useState(false);
  const titleId = React.useId();
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : internalOpen;

  const setOpen = React.useCallback(
    (newOpen: boolean) => {
      if (!isControlled) {
        setInternalOpen(newOpen);
      }
      onOpenChange?.(newOpen);
    },
    [isControlled, onOpenChange],
  );

  return (
    <DialogContext.Provider value={{ open, setOpen, titleId }}>
      {children}
    </DialogContext.Provider>
  );
}

export function DialogTrigger({
  children,
  asChild,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { asChild?: boolean }) {
  const { setOpen } = useDialog();

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as React.ReactElement<{ onClick?: () => void }>, {
      onClick: () => setOpen(true),
    });
  }

  return (
    <button type="button" onClick={() => setOpen(true)} {...props}>
      {children}
    </button>
  );
}

export function DialogContent({
  children,
  className,
  titleId: requestedTitleId,
}: {
  children: React.ReactNode;
  className?: string;
  titleId?: string;
}) {
  const { open, setOpen, titleId: contextTitleId } = useDialog();
  const titleId = requestedTitleId ?? contextTitleId;

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };
    if (open) {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = previousOverflow;
        window.removeEventListener("keydown", handleKeyDown);
      };
    }
  }, [open, setOpen]);

  return (
    <div
      aria-hidden={!open}
      className={cn(
        "dialog-overlay fixed inset-0 z-50 flex items-end justify-center p-2 transition-[opacity,visibility] duration-300 motion-reduce:duration-[0.01ms] sm:items-center sm:p-4",
        open ? "visible opacity-100" : "invisible pointer-events-none opacity-0 delay-300 motion-reduce:delay-0",
      )}
      inert={!open}
    >
      {/* Backdrop */}
      <div
        className={cn("dialog-backdrop fixed inset-0 bg-carbon/70 backdrop-blur-xs transition-opacity duration-300 motion-reduce:duration-[0.01ms]", open ? "opacity-100" : "opacity-0")}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      {/* Dialog box */}
      <div
        role="dialog"
        aria-modal={open ? "true" : undefined}
        aria-labelledby={titleId}
        data-state={open ? "open" : "closed"}
        className={cn(
          "dialog-panel relative z-50 max-h-[calc(100dvh-1rem)] w-full max-w-lg touch-pan-y overscroll-contain overflow-y-auto border border-graphite/20 bg-paper p-5 shadow-2xl transition-[opacity,transform] duration-300 motion-reduce:duration-[0.01ms] sm:max-h-[90dvh] sm:p-6",
          open ? "translate-y-0 scale-100 opacity-100" : "translate-y-4 scale-[.985] opacity-0",
          className,
        )}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="absolute right-3 top-3 grid size-9 place-items-center text-carbon/60 transition-colors hover:bg-graphite/5 hover:text-carbon sm:right-4 sm:top-4"
          aria-label="Close"
        >
          <X className="size-5" />
        </button>
        {children}
      </div>
    </div>
  );
}

export function DialogHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex flex-col space-y-1.5 text-left mb-5", className)}
      {...props}
    />
  );
}

export function DialogTitle({
  className,
  id,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  const { titleId } = useDialog();
  return (
    <h2
      className={cn(
        "text-lg font-bold tracking-tight text-carbon font-heading",
        className,
      )}
      id={id ?? titleId}
      {...props}
    />
  );
}

export function DialogDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-sm text-carbon/65 font-normal", className)}
      {...props}
    />
  );
}

export function DialogFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 mt-6 pt-4 border-t border-graphite/10",
        className,
      )}
      {...props}
    />
  );
}

export function DialogClose({
  children,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { setOpen } = useDialog();
  return (
    <button
      type="button"
      className={cn(className)}
      onClick={() => setOpen(false)}
      {...props}
    >
      {children}
    </button>
  );
}
