"use client";

import { useCallback, useEffect, useState } from "react";
import { Mail, Phone } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { TableControls, TablePagination } from "@/components/admin/table-controls";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useTableQuery } from "@/lib/use-table-query";
import { Button } from "@/components/ui/button";
import { adminFetch } from "@/lib/admin-fetch";

type Quote = { _id: string; name: string; organization: string; email: string; phone: string; service: string; location: string; requirements: string; budget: string; timeline: string; consent: boolean; createdAt: string; };
type Page = { page: number; pageSize: number; total: number; totalPages: number };

export default function QuotationsPage() {
  const [entries, setEntries] = useState<Quote[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<Quote | null>(null);
  const [pagination, setPagination] = useState<Page>({ page: 1, pageSize: 10, total: 0, totalPages: 0 });
  const { search, page, pageSize, setSearch, setPage, setPageSize } = useTableQuery(10);
  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const response = await adminFetch(`/api/admin/quotations?${new URLSearchParams({ search, page: String(page), pageSize: String(pageSize) })}`, { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not load quotation requests.");
      setEntries(data.entries); setPagination(data.pagination);
    } catch (loadError) { setError(loadError instanceof Error ? loadError.message : "Could not load quotation requests."); setEntries([]); }
    finally { setLoading(false); }
  }, [page, pageSize, search]);
  useEffect(() => { const timer = window.setTimeout(() => void load(), 180); return () => window.clearTimeout(timer); }, [load]);

  return <section className="space-y-6"><header><p className="section-label text-amber-deep">Lead management</p><h1 className="mt-2 font-heading text-3xl font-bold">Quotation Requests</h1><p className="mt-2 text-sm text-carbon/60">Review submitted quotation briefs and contact details.</p></header>
    <TableControls search={search} onSearch={setSearch} sortBy="createdAt" onSortBy={() => {}} sortOptions={[{ value: "createdAt", label: "Submitted date" }]} direction="desc" onDirection={() => {}} filter="" onFilter={() => {}} filterOptions={[]} />
    {error ? <div role="alert" className="border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}<Button className="ml-3" size="sm" variant="outline" onClick={() => void load()}>Retry</Button></div> : loading ? <p aria-live="polite" className="py-12 text-center text-sm text-carbon/60">Loading quotation requests…</p> : entries.length ? <><Table><TableHeader><TableRow><TableHead>Sender</TableHead><TableHead>Service</TableHead><TableHead>Location</TableHead><TableHead>Submitted</TableHead><TableHead className="text-right">Details</TableHead></TableRow></TableHeader><TableBody>{entries.map((entry) => <TableRow key={entry._id}><TableCell><strong className="block">{entry.name}</strong>{entry.organization && <span className="block text-xs text-carbon/60">{entry.organization}</span>}<span className="block text-xs text-carbon/55">{entry.phone}</span></TableCell><TableCell>{entry.service}</TableCell><TableCell>{entry.location}</TableCell><TableCell>{new Date(entry.createdAt).toLocaleDateString()}</TableCell><TableCell className="text-right"><Button size="sm" variant="outline" onClick={() => setSelected(entry)}>View details</Button></TableCell></TableRow>)}</TableBody></Table><TablePagination page={page} totalPages={pagination.totalPages} total={pagination.total} onPage={setPage} pageSize={pageSize} onPageSize={setPageSize}/></> : <div className="border border-carbon/12 bg-surface/60 p-10 text-center"><h2 className="font-heading text-xl font-bold">No quotation requests found</h2><p className="mt-2 text-sm text-carbon/60">Submitted requests will appear here.</p></div>}
    <Dialog open={!!selected} onOpenChange={(open) => { if (!open) setSelected(null); }}><DialogContent className="max-w-2xl" titleId="quotation-details-title"><DialogHeader><DialogTitle id="quotation-details-title">Quotation request details</DialogTitle><DialogDescription>{selected ? `Submitted ${new Date(selected.createdAt).toLocaleString()}` : ""}</DialogDescription></DialogHeader>{selected ? <><p className="flex flex-wrap gap-x-5 gap-y-2 text-sm"><span><Phone className="mr-1 inline size-4"/>{selected.phone}</span><a href={`mailto:${selected.email}`}><Mail className="mr-1 inline size-4"/>{selected.email}</a></p><dl className="grid gap-3 sm:grid-cols-2">{[["Name", selected.name], ["Organization", selected.organization], ["Service", selected.service], ["Location", selected.location], ["Budget", selected.budget], ["Timeline", selected.timeline], ["Requirements", selected.requirements], ["Consent to respond", selected.consent ? "Yes" : "No"]].map(([label, value]) => <div className="border border-carbon/10 bg-surface/70 p-3" key={label}><dt className="text-xs font-bold uppercase tracking-wide text-carbon/55">{label}</dt><dd className="mt-1 whitespace-pre-wrap break-words text-sm">{value || "—"}</dd></div>)}</dl></> : null}</DialogContent></Dialog>
  </section>;
}
