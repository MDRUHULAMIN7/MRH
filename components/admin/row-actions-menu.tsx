"use client";

import { MoreHorizontal } from "lucide-react";
import { createPortal } from "react-dom";
import { useEffect, useRef, useState, type ReactNode } from "react";

export type RowAction = { label: string; icon?: ReactNode; onSelect: () => void; destructive?: boolean; disabled?: boolean };

export function RowActionsMenu({ actions }: { actions: RowAction[] }) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });

  useEffect(() => {
    if (!open) return;
    const closeOnOutside = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!triggerRef.current?.contains(target) && !menuRef.current?.contains(target)) setOpen(false);
    };
    const closeOnKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); triggerRef.current?.focus(); }
    };
    const closeOnScroll = () => setOpen(false);
    document.addEventListener("pointerdown", closeOnOutside);
    document.addEventListener("keydown", closeOnKey);
    document.addEventListener("scroll", closeOnScroll, true);
    window.addEventListener("resize", closeOnScroll);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutside);
      document.removeEventListener("keydown", closeOnKey);
      document.removeEventListener("scroll", closeOnScroll, true);
      window.removeEventListener("resize", closeOnScroll);
    };
  }, [open]);

  const showMenu = () => {
    const rect = triggerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const menuWidth = 192;
    const menuHeight = actions.length * 40 + 8;
    const below = rect.bottom + 4;
    const top = below + menuHeight > window.innerHeight - 8 ? Math.max(8, rect.top - menuHeight - 4) : below;
    setPosition({ top, left: Math.max(8, Math.min(rect.right - menuWidth, window.innerWidth - menuWidth - 8)) });
    setOpen((value) => !value);
  };

  return <>
    <button ref={triggerRef} aria-label="Row actions" aria-haspopup="menu" aria-expanded={open} className="grid size-9 cursor-pointer place-items-center border border-transparent text-carbon/65 transition-colors hover:border-carbon/15 hover:bg-brand-dark/5 hover:text-carbon" onClick={showMenu} type="button"><MoreHorizontal aria-hidden="true" className="size-5"/></button>
    {open && typeof document !== "undefined" ? createPortal(<div ref={menuRef} className="fixed z-[110] min-w-48 border border-carbon/15 bg-surface p-1 shadow-xl" role="menu" style={position}>{actions.map((action) => <button key={action.label} role="menuitem" className={`flex min-h-10 w-full cursor-pointer items-center gap-2 px-3 text-left text-sm transition-colors hover:bg-brand-dark/5 disabled:cursor-not-allowed disabled:opacity-45 ${action.destructive ? "text-red-700 hover:bg-red-50" : "text-carbon"}`} disabled={action.disabled} onClick={() => { setOpen(false); action.onSelect(); }} type="button">{action.icon}<span>{action.label}</span></button>)}</div>, document.body) : null}
  </>;
}
