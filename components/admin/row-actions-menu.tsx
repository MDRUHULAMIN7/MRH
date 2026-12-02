"use client";

import { MoreHorizontal } from "lucide-react";
import type { ReactNode } from "react";

export type RowAction = { label: string; icon?: ReactNode; onSelect: () => void; destructive?: boolean; disabled?: boolean };

export function RowActionsMenu({ actions }: { actions: RowAction[] }) {
  return <details className="relative inline-block text-left" onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) event.currentTarget.open = false; }} onKeyDown={(event) => { if (event.key === "Escape") { event.currentTarget.open = false; (event.currentTarget.querySelector("summary") as HTMLElement | null)?.focus(); } }}>
    <summary aria-label="Row actions" className="grid size-9 cursor-pointer list-none place-items-center border border-transparent text-carbon/65 transition-colors hover:border-carbon/15 hover:bg-carbon/5 hover:text-carbon [&::-webkit-details-marker]:hidden"><MoreHorizontal aria-hidden="true" className="size-5"/></summary>
    <div className="absolute right-0 z-30 mt-1 min-w-44 border border-carbon/15 bg-paper p-1 shadow-lg">
      {actions.map((action) => <button key={action.label} className={`flex min-h-10 w-full cursor-pointer items-center gap-2 px-3 text-left text-sm transition-colors hover:bg-carbon/5 disabled:cursor-not-allowed disabled:opacity-45 ${action.destructive ? "text-red-700 hover:bg-red-50" : "text-carbon"}`} disabled={action.disabled} onClick={(event) => { event.currentTarget.closest("details")?.removeAttribute("open"); action.onSelect(); }} type="button">{action.icon}<span>{action.label}</span></button>)}
    </div>
  </details>;
}
