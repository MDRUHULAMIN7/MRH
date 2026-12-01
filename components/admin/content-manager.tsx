"use client";

import { upload } from "@vercel/blob/client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Award, Building2, FileText, Image as ImageIcon, Loader2, Mail, Newspaper, Package, Pencil, Plus, Trash2, Upload, X } from "lucide-react";
import { type ContentType } from "@/models/ContentEntry";
import { Button } from "@/components/ui/button";

type Entry = {
  _id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  images: string[];
  mediaUrl: string;
  productType: string;
  category: string;
  subcategory: string;
  companyName: string;
  author: string;
  status: string;
  publishedAt?: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  readStatus: string;
  createdAt: string;
  updatedAt: string;
};

type FormValues = Omit<Entry, "_id" | "createdAt" | "updatedAt" | "publishedAt"> & { publishedAt: string };

const SECTION: Record<ContentType, { title: string; subtitle: string; icon: typeof Award }> = {
  certificate: { title: "Certificates", subtitle: "Manage certificate titles and image files.", icon: Award },
  project: { title: "Projects", subtitle: "Manage project descriptions, features, and photos.", icon: Building2 },
  product: { title: "Products", subtitle: "Manage product details, categories, and photos.", icon: Package },
  gallery: { title: "Gallery", subtitle: "Manage photos and YouTube videos by category.", icon: ImageIcon },
  client: { title: "Our Clients", subtitle: "Manage client names and brand logos.", icon: Building2 },
  tender: { title: "Notice / Tender", subtitle: "Manage notices, tender details, and attachments up to 10 MB.", icon: FileText },
  blog: { title: "Blog", subtitle: "Write, edit, and publish blog posts.", icon: Newspaper },
  contact: { title: "Contact Messages", subtitle: "Review messages sent through the contact form.", icon: Mail },
};

const EMPTY: FormValues = {
  title: "", subtitle: "", description: "", features: [], images: [], mediaUrl: "", productType: "other",
  category: "Photos", subcategory: "Construction", companyName: "", author: "", status: "draft", publishedAt: "",
  name: "", email: "", phone: "", subject: "", message: "", readStatus: "unread",
};

const SUBCATEGORIES = ["All categories", "Construction", "Infrastructure", "Supply & Procurement", "Auctions & Asset Removal"];
const PRODUCT_TYPES = ["equipment", "materials", "safety", "electrical", "other"];
const IMAGE_TYPES = new Set<ContentType>(["certificate", "project", "product", "gallery", "client", "blog"]);

function TextField({ label, value, onChange, placeholder, type = "text" }: { label: string; value: string; onChange: (value: string) => void; placeholder?: string; type?: string }) {
  return <label className="block space-y-1.5"><span className="text-xs font-semibold text-carbon">{label}</span><input type={type} value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} className="w-full border border-graphite/20 bg-white px-3 py-2.5 text-sm outline-none focus:border-amber" /></label>;
}

function RichTextField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const editorId = "content-rich-editor";
  const format = (command: string) => {
    document.execCommand(command, false);
    document.getElementById(editorId)?.focus();
    const html = document.getElementById(editorId)?.innerHTML ?? "";
    onChange(html);
  };
  return <div className="space-y-1.5"><span className="text-xs font-semibold text-carbon">Description</span><div className="flex gap-1 border border-graphite/20 border-b-0 bg-canvas p-1"><button type="button" onClick={() => format("bold")} className="px-2 py-1 text-sm font-bold hover:bg-white">B</button><button type="button" onClick={() => format("italic")} className="px-2 py-1 text-sm italic hover:bg-white">I</button><button type="button" onClick={() => format("insertUnorderedList")} className="px-2 py-1 text-xs hover:bg-white">• List</button><button type="button" onClick={() => format("insertOrderedList")} className="px-2 py-1 text-xs hover:bg-white">1. List</button></div><div id={editorId} contentEditable suppressContentEditableWarning onInput={(event) => onChange(event.currentTarget.innerHTML)} dangerouslySetInnerHTML={{ __html: value }} className="min-h-32 border border-graphite/20 bg-white px-3 py-2.5 text-sm outline-none focus:border-amber" /></div>;
}

export default function ContentManager({ type }: { type: ContentType }) {
  const section = SECTION[type];
  const Icon = section.icon;
  const isContact = type === "contact";
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [editing, setEditing] = useState<Entry | null>(null);
  const [values, setValues] = useState<FormValues>(EMPTY);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [formError, setFormError] = useState("");
  const [featureText, setFeatureText] = useState("");

  const loadEntries = useCallback(async (showLoading = true) => {
    if (showLoading) {
      setLoading(true);
      setLoadError("");
    }
    try {
      const response = await fetch(`/api/content/${type}`, { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not load entries.");
      setEntries(data.entries ?? []);
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : "Could not load entries.");
    } finally {
      setLoading(false);
    }
  }, [type]);

  useEffect(() => {
    let ignore = false;
    async function loadInitialEntries() {
      try {
        const response = await fetch(`/api/content/${type}`, { cache: "no-store" });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Could not load entries.");
        if (!ignore) setEntries(data.entries ?? []);
      } catch (error) {
        if (!ignore) setLoadError(error instanceof Error ? error.message : "Could not load entries.");
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    void loadInitialEntries();
    return () => { ignore = true; };
  }, [type]);

  const itemLimit = type === "blog" ? 4 : type === "certificate" || type === "client" ? 1 : 5;
  const imageFieldLabel = useMemo(() => type === "client" ? "Brand logo" : type === "certificate" ? "Certificate image" : "Photos", [type]);

  function openCreate() {
    setEditing(null);
    setValues({ ...EMPTY, publishedAt: new Date().toISOString().slice(0, 10) });
    setFeatureText("");
    setFormError("");
    setDialogOpen(true);
  }

  function openEdit(entry: Entry) {
    setEditing(entry);
    setValues({ ...EMPTY, ...entry, publishedAt: entry.publishedAt ? entry.publishedAt.slice(0, 10) : "" });
    setFeatureText(entry.features.join("\n"));
    setFormError("");
    setDialogOpen(true);
  }

  async function uploadFile(file: File, onUploaded: (url: string) => void) {
    if (file.size > 10 * 1024 * 1024) { setFormError("File size must be 10 MB or less."); return; }
    const isPdf = type === "tender" && file.type === "application/pdf";
    if (!isPdf && !["image/png", "image/jpeg"].includes(file.type)) { setFormError("Upload a PNG or JPEG image, or a PDF for notices and tenders."); return; }
    setUploading(true);
    setFormError("");
    try {
      const safeName = file.name.replace(/[^a-zA-Z0-9.-]/g, "_");
      const blob = await upload(`${type}/${Date.now()}-${safeName}`, file, {
        access: "public", handleUploadUrl: "/api/upload/client", contentType: file.type, multipart: file.size > 5 * 1024 * 1024,
      });
      onUploaded(blob.url);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "File upload failed.");
    } finally {
      setUploading(false);
    }
  }

  function update(key: keyof FormValues, value: FormValues[keyof FormValues]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setFormError("");
    const payload = {
      ...values,
      features: type === "project" || type === "product" ? featureText.split("\n").map((line) => line.trim()).filter(Boolean) : values.features,
      publishedAt: values.publishedAt || undefined,
    };
    try {
      const response = await fetch(editing ? `/api/content/${type}/${editing._id}` : `/api/content/${type}`, {
        method: editing ? "PATCH" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not save entry.");
      setDialogOpen(false);
      await loadEntries();
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Could not save entry.");
    } finally {
      setSaving(false);
    }
  }

  async function remove(entry: Entry) {
    if (!window.confirm(`Delete ${isContact ? "this message" : `“${entry.title || entry.companyName}”`}?`)) return;
    const response = await fetch(`/api/content/${type}/${entry._id}`, { method: "DELETE" });
    const data = await response.json();
    if (!response.ok) { window.alert(data.error || "Could not delete entry."); return; }
    setEntries((current) => current.filter((item) => item._id !== entry._id));
  }

  async function toggleRead(entry: Entry) {
    const readStatus = entry.readStatus === "read" ? "unread" : "read";
    const response = await fetch(`/api/content/${type}/${entry._id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ readStatus }) });
    if (!response.ok) return;
    setEntries((current) => current.map((item) => item._id === entry._id ? { ...item, readStatus } : item));
  }

  const canUploadImages = IMAGE_TYPES.has(type);

  return <div className="space-y-6">
    <header className="flex flex-col gap-4 border-b border-graphite/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3"><span className="mt-1 flex size-10 items-center justify-center bg-carbon text-amber"><Icon className="size-5" /></span><div><h1 className="font-heading text-2xl font-bold uppercase tracking-tight text-carbon">{section.title}</h1><p className="mt-1 text-xs text-carbon/60">{section.subtitle}</p></div></div>
      {!isContact && <Button variant="primary" size="sm" onClick={openCreate}><Plus className="size-4" /> Add {type === "tender" ? "Notice" : type}</Button>}
    </header>

    {loadError && <div className="border border-red-200 bg-red-50 p-3 text-sm text-red-700">{loadError}</div>}
    {loading ? <div className="py-16 text-center text-xs uppercase tracking-widest text-carbon/50">Loading {section.title.toLowerCase()}…</div> : entries.length === 0 ? <div className="border border-graphite/15 bg-paper p-12 text-center"><Icon className="mx-auto mb-2 size-8 text-carbon/30" /><p className="text-sm font-semibold text-carbon">No {section.title.toLowerCase()} yet</p></div> :
      <div className="grid gap-3">{entries.map((entry) => <article key={entry._id} className="flex flex-col gap-4 border border-graphite/15 bg-paper p-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2"><h2 className="font-semibold text-carbon">{isContact ? entry.subject : entry.title || entry.companyName || "Untitled"}</h2><span className={`px-2 py-1 text-[10px] font-bold uppercase ${isContact ? entry.readStatus === "unread" ? "bg-amber/20 text-carbon" : "bg-graphite/10 text-carbon/60" : entry.status === "published" ? "bg-green-100 text-green-800" : "bg-graphite/10 text-carbon/60"}`}>{isContact ? entry.readStatus : entry.status}</span></div>
          {isContact ? <div className="mt-2 space-y-1 text-sm text-carbon/75"><p>{entry.name} · {entry.email} · {entry.phone}</p><p className="whitespace-pre-wrap">{entry.message}</p><p className="text-xs text-carbon/45">Received {new Date(entry.createdAt).toLocaleString()}</p></div> : <><p className="mt-1 line-clamp-2 text-sm text-carbon/65">{entry.subtitle || entry.description?.replace(/<[^>]*>/g, " ").slice(0, 220) || entry.subcategory || entry.mediaUrl}</p><p className="mt-2 text-[10px] text-carbon/45">Created {new Date(entry.createdAt).toLocaleDateString()} · Updated {new Date(entry.updatedAt).toLocaleDateString()}</p></>}
        </div>
        <div className="flex shrink-0 items-center gap-1">{isContact && <Button variant="outline" size="sm" onClick={() => void toggleRead(entry)}>{entry.readStatus === "read" ? "Mark unread" : "Mark read"}</Button>}{!isContact && <Button variant="outline" size="sm" onClick={() => openEdit(entry)}><Pencil className="size-3.5" /> Edit</Button>}<Button variant="ghost" size="sm" onClick={() => void remove(entry)} className="text-red-600 hover:bg-red-50"><Trash2 className="size-3.5" /><span className="sr-only">Delete</span></Button></div>
      </article>)}</div>}

    {dialogOpen && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setDialogOpen(false); }}><section role="dialog" aria-modal="true" aria-labelledby="content-dialog-title" className="max-h-[92vh] w-full max-w-3xl overflow-y-auto bg-paper p-5 shadow-xl sm:p-7">
      <div className="mb-5 flex items-start justify-between"><div><h2 id="content-dialog-title" className="font-heading text-lg font-bold uppercase text-carbon">{editing ? `Edit ${type}` : `Add ${type}`}</h2><p className="mt-1 text-xs text-carbon/60">Created and updated times are tracked automatically.</p></div><button type="button" onClick={() => setDialogOpen(false)} aria-label="Close" className="p-1 text-carbon/60 hover:text-carbon"><X className="size-5" /></button></div>
      {formError && <div className="mb-4 border border-red-200 bg-red-50 p-3 text-sm text-red-700">{formError}</div>}
      <form onSubmit={save} className="space-y-4">
        {(type === "certificate" || type === "project" || type === "product" || type === "gallery" || type === "tender" || type === "blog") && <TextField label="Title *" value={values.title} onChange={(value) => update("title", value)} />}
        {["certificate", "product", "gallery"].includes(type) && <TextField label="Subtitle" value={values.subtitle} onChange={(value) => update("subtitle", value)} />}
        {(type === "project" || type === "product" || type === "tender" || type === "blog") && <RichTextField value={values.description} onChange={(value) => update("description", value)} />}
        {(type === "project" || type === "product") && <div className="space-y-1.5"><label className="block text-xs font-semibold text-carbon">Features (one per line)</label><textarea rows={5} value={featureText} onChange={(event) => setFeatureText(event.target.value)} placeholder="Durable construction\nReliable delivery" className="w-full border border-graphite/20 bg-white px-3 py-2.5 text-sm outline-none focus:border-amber" /></div>}
        {type === "product" && <label className="block space-y-1.5"><span className="text-xs font-semibold">Product type</span><select value={values.productType} onChange={(event) => update("productType", event.target.value)} className="w-full border border-graphite/20 bg-white px-3 py-2.5 text-sm">{PRODUCT_TYPES.map((item) => <option key={item} value={item}>{item[0].toUpperCase() + item.slice(1)}</option>)}</select></label>}
        {type === "gallery" && <div className="grid gap-4 sm:grid-cols-2"><label className="block space-y-1.5"><span className="text-xs font-semibold">Media type</span><select value={values.category} onChange={(event) => update("category", event.target.value)} className="w-full border border-graphite/20 bg-white px-3 py-2.5 text-sm"><option>Photos</option><option>Video</option></select></label><label className="block space-y-1.5"><span className="text-xs font-semibold">Subcategory</span><select value={values.subcategory} onChange={(event) => update("subcategory", event.target.value)} className="w-full border border-graphite/20 bg-white px-3 py-2.5 text-sm">{SUBCATEGORIES.map((item) => <option key={item}>{item}</option>)}</select></label></div>}
        {type === "gallery" && values.category === "Video" && <TextField label="YouTube link" value={values.mediaUrl} onChange={(value) => update("mediaUrl", value)} placeholder="https://www.youtube.com/watch?v=..." />}
        {type === "client" && <TextField label="Client company name *" value={values.companyName} onChange={(value) => update("companyName", value)} />}
        {type === "blog" && <div className="grid gap-4 sm:grid-cols-2"><TextField label="Author name" value={values.author} onChange={(value) => update("author", value)} /><TextField label="Published date" type="date" value={values.publishedAt} onChange={(value) => update("publishedAt", value)} /></div>}
        {type === "blog" && <div className="space-y-2"><TextField label="Featured image URL" value={values.mediaUrl} onChange={(value) => update("mediaUrl", value)} placeholder="Upload the 1200 × 600 card image" /><label className="inline-flex cursor-pointer items-center gap-2 border border-graphite/20 bg-white px-3 py-2 text-xs font-semibold hover:border-amber"><Upload className="size-3.5" />{uploading ? "Uploading…" : "Upload featured image"}<input type="file" accept="image/png,image/jpeg" className="hidden" disabled={uploading} onChange={(event) => { const file = event.target.files?.[0]; if (file) void uploadFile(file, (url) => update("mediaUrl", url)); event.currentTarget.value = ""; }} /></label></div>}
        {(type === "project" || type === "blog") && <label className="block space-y-1.5"><span className="text-xs font-semibold">Status</span><select value={values.status} onChange={(event) => update("status", event.target.value)} className="w-full border border-graphite/20 bg-white px-3 py-2.5 text-sm"><option value="draft">Draft</option><option value="published">Published</option></select></label>}
        {type === "product" && <label className="block space-y-1.5"><span className="text-xs font-semibold">Status</span><select value={values.status} onChange={(event) => update("status", event.target.value)} className="w-full border border-graphite/20 bg-white px-3 py-2.5 text-sm"><option value="draft">Draft</option><option value="published">Published</option></select></label>}
        {type === "tender" && <TextField label="Attachment (PDF, PNG, JPEG)" value={values.mediaUrl} onChange={(value) => update("mediaUrl", value)} placeholder="Upload a file or paste a URL" />}
        {(canUploadImages || type === "tender") && !(type === "gallery" && values.category === "Video") && <div className="space-y-2"><div className="flex items-center justify-between"><span className="text-xs font-semibold text-carbon">{imageFieldLabel} ({values.images.length}/{itemLimit})</span><label className="inline-flex cursor-pointer items-center gap-2 border border-graphite/20 bg-white px-3 py-2 text-xs font-semibold hover:border-amber"><Upload className="size-3.5" />{uploading ? "Uploading…" : "Upload file"}<input type="file" accept={type === "tender" ? ".pdf,image/png,image/jpeg" : "image/png,image/jpeg"} className="hidden" disabled={uploading || values.images.length >= itemLimit} onChange={(event) => { const file = event.target.files?.[0]; if (file) void uploadFile(file, (url) => { if (type === "tender") update("mediaUrl", url); else update("images", [...values.images, url]); }); event.currentTarget.value = ""; }} /></label></div><div className="flex flex-wrap gap-2">{values.images.map((url, index) => <div key={url} className="flex max-w-full items-center gap-2 border border-graphite/15 bg-white px-2 py-1 text-xs"><span className="max-w-56 truncate">{url.split("/").pop()}</span><button type="button" onClick={() => update("images", values.images.filter((_, itemIndex) => itemIndex !== index))} aria-label="Remove file"><X className="size-3.5" /></button></div>)}</div>{type === "blog" && <p className="text-xs text-carbon/50">Add up to 4 additional photos. The featured image should be 1200 × 600.</p>}{type === "tender" && <p className="text-xs text-carbon/50">Maximum file size: 10 MB.</p>}</div>}
        <div className="flex justify-end gap-2 border-t border-graphite/10 pt-4"><Button type="button" variant="outline" size="sm" onClick={() => setDialogOpen(false)} disabled={saving}>Cancel</Button><Button type="submit" variant="primary" size="sm" disabled={saving || uploading}>{saving ? <><Loader2 className="size-4 animate-spin" /> Saving…</> : editing ? "Save changes" : "Create entry"}</Button></div>
      </form>
    </section></div>}
  </div>;
}
