"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Award, Building2, FileText, Image as ImageIcon, Loader2, Mail, Newspaper, Package, Pencil, Plus, Trash2, Upload, X } from "lucide-react";
import { type ContentType } from "@/models/ContentEntry";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { TableControls, TablePagination } from "@/components/admin/table-controls";
import { useTableQuery } from "@/lib/use-table-query";
import { RowActionsMenu, type RowAction } from "@/components/admin/row-actions-menu";
import { RichTextEditor } from "@/components/admin/rich-text-editor";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { adminFetch } from "@/lib/admin-fetch";

type Entry = {
  _id: string;
  slug: string;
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
  projectStatus: "ONGOING" | "COMPLETED" | "UPCOMING";
  status: string;
  publishedAt?: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  consent: boolean;
  readStatus: string;
  createdAt: string;
  updatedAt: string;
};

type FormValues = Omit<Entry, "_id" | "createdAt" | "updatedAt" | "publishedAt"> & { publishedAt: string };
type Pagination = { page: number; pageSize: number; total: number; totalPages: number };

const SECTION: Record<ContentType, { title: string; subtitle: string; icon: typeof Award }> = {
  certificate: { title: "Certificates", subtitle: "Manage certificate titles and image files.", icon: Award },
  project: { title: "Projects", subtitle: "Manage project descriptions, features, and photos.", icon: Building2 },
  product: { title: "Products", subtitle: "Manage product details, categories, and photos.", icon: Package },
  gallery: { title: "Gallery", subtitle: "Manage project photo folders (unlimited photos) and video posts.", icon: ImageIcon },
  client: { title: "Our Clients", subtitle: "Manage client names and brand logos.", icon: Building2 },
  tender: { title: "Notice / Tender", subtitle: "Manage notices, tender details, and attachments up to 10 MB.", icon: FileText },
  blog: { title: "Blog", subtitle: "Write, edit, and publish blog posts.", icon: Newspaper },
  contact: { title: "Contact Messages", subtitle: "Review messages sent through the contact form.", icon: Mail },
};

const EMPTY: FormValues = {
  title: "", slug: "", subtitle: "", description: "", features: [], images: [], mediaUrl: "", productType: "other",
  category: "Photos", subcategory: "", companyName: "", author: "", projectStatus: "UPCOMING", status: "draft", publishedAt: "",
  name: "", email: "", phone: "", subject: "", message: "", readStatus: "unread", consent: false,
};

const PRODUCT_TYPES = ["equipment", "materials", "safety", "electrical", "other"];
const IMAGE_TYPES = new Set<ContentType>(["certificate", "project", "product", "gallery", "client", "blog"]);

function TextField({ label, value, onChange, placeholder, type = "text", list, maxLength }: { label: string; value: string; onChange: (value: string) => void; placeholder?: string; type?: string; list?: string; maxLength?: number }) {
  return <label className="block space-y-1.5"><span className="text-xs font-semibold text-carbon">{label}</span><input type={type} list={list} maxLength={maxLength} value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} className="w-full border border-graphite/20 bg-surface px-3 py-2.5 text-sm outline-none" /></label>;
}

export default function ContentManager({ type }: { type: ContentType }) {
  const section = SECTION[type];
  const Icon = section.icon;
  const isContact = type === "contact";
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const { search, filter: statusFilter, sortBy, direction, page, pageSize, setSearch, setFilter: setStatusFilter, setSortBy, setDirection, setPage, setPageSize } = useTableQuery(10);
  const { filter: projectStatusFilter, setFilter: setProjectStatusFilter } = useTableQuery(10, "projectStatus");
  const [pagination, setPagination] = useState<Pagination>({ page: 1, pageSize: 10, total: 0, totalPages: 0 });
  const [editing, setEditing] = useState<Entry | null>(null);
  const [values, setValues] = useState<FormValues>(EMPTY);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState("");
  const [uploadPreview, setUploadPreview] = useState("");
  const [projectFolders, setProjectFolders] = useState<string[]>([]);
  const [formError, setFormError] = useState("");
  const [featureText, setFeatureText] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<Entry | null>(null);
  const [contactDetails, setContactDetails] = useState<Entry | null>(null);
  const [entryDetails, setEntryDetails] = useState<Entry | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const loadEntries = useCallback(async (showLoading = true, requestedPage = page) => {
    if (showLoading) {
      setLoading(true);
      setLoadError("");
    }
    try {
      const params = new URLSearchParams({ page: String(requestedPage), pageSize: String(pageSize), search, sortBy, direction });
      if (statusFilter) params.set("status", statusFilter);
      if (type === "project" && projectStatusFilter) params.set("projectStatus", projectStatusFilter);
      const response = await adminFetch(`/api/content/${type}?${params}`, { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not load entries.");
      setEntries(data.entries ?? []);
      setPagination(data.pagination);
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : "Could not load entries.");
      setEntries([]);
    } finally {
      setLoading(false);
    }
  }, [direction, page, pageSize, projectStatusFilter, search, sortBy, statusFilter, type]);

  useEffect(() => {
    const timeout = window.setTimeout(() => void loadEntries(), 220);
    return () => window.clearTimeout(timeout);
  }, [loadEntries]);

  useEffect(() => {
    if (type !== "gallery") return;
    let ignore = false;
    async function loadProjectFolders() {
      try {
        const res = await adminFetch("/api/content/project?pageSize=100", { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        if (ignore) return;
        const titles = (Array.isArray(data.entries) ? data.entries : [])
          .map((item: { title?: string }) => (item.title ?? "").trim())
          .filter(Boolean);
        setProjectFolders(titles);
      } catch {
        // Folder autocomplete suggestions are optional
      }
    }
    void loadProjectFolders();
    return () => { ignore = true; };
  }, [type]);

  const folderSuggestions = useMemo(() => {
    const existing = entries.map((entry) => entry.subcategory.trim()).filter(Boolean);
    return Array.from(new Set([...projectFolders, ...existing])).sort((a, b) => a.localeCompare(b));
  }, [entries, projectFolders]);

  const itemLimit = type === "blog" ? 4 : type === "certificate" || type === "client" ? 1 : type === "gallery" ? Number.POSITIVE_INFINITY : 5;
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
    const legacyCertificatePdf = type === "certificate" && Boolean(entry.images?.[0]?.split("?")[0].toLowerCase().endsWith(".pdf"));
    setValues({
      ...EMPTY,
      ...entry,
      category: type === "gallery" ? (entry.category === "Video" ? "Video" : "Photos") : entry.category,
      images: legacyCertificatePdf ? [] : entry.images,
      mediaUrl: legacyCertificatePdf ? entry.images[0] : entry.mediaUrl,
      publishedAt: entry.publishedAt ? entry.publishedAt.slice(0, 10) : "",
    });
    setFeatureText(entry.features.join("\n"));
    setFormError("");
    setDialogOpen(true);
  }

  async function uploadSingleFile(file: File, allowVideo = false): Promise<string> {
    const isPdf = (type === "tender" || type === "certificate") && file.type === "application/pdf";
    const isVideo = allowVideo && ["video/mp4", "video/webm", "video/quicktime"].includes(file.type);
    const isImage = ["image/png", "image/jpeg", "image/webp", "image/avif"].includes(file.type);
    if (!isPdf && !isVideo && !isImage) {
      throw new Error(allowVideo ? "Upload an MP4, WebM, or MOV video file." : "Upload a PNG, JPEG, WebP, or AVIF image, or a PDF for notices and certificates.");
    }
    const maxBytes = isVideo ? 50 * 1024 * 1024 : 10 * 1024 * 1024;
    if (file.size > maxBytes) {
      throw new Error(isVideo ? "Video size must be 50 MB or less." : "File size must be 10 MB or less.");
    }
    const formData = new FormData();
    formData.set("file", file);
    formData.set("folder", type);
    const response = await adminFetch("/api/upload", { method: "POST", body: formData });
    const result = await response.json();
    if (!response.ok || typeof result.url !== "string") {
      throw new Error(result.error || "File upload failed.");
    }
    return result.url;
  }

  async function uploadFile(file: File, onUploaded: (url: string) => void, allowVideo = false) {
    const isPdf = (type === "tender" || type === "certificate") && file.type === "application/pdf";
    const isVideo = allowVideo && ["video/mp4", "video/webm", "video/quicktime"].includes(file.type);
    const localPreview = isPdf || isVideo ? "" : URL.createObjectURL(file);
    setUploadPreview(localPreview);
    setUploading(true);
    setUploadStatus(isVideo ? "Uploading video…" : "Uploading…");
    setFormError("");
    try {
      const url = await uploadSingleFile(file, allowVideo);
      onUploaded(url);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "File upload failed.");
    } finally {
      if (localPreview) URL.revokeObjectURL(localPreview);
      setUploadPreview("");
      setUploadStatus("");
      setUploading(false);
    }
  }

  async function uploadMultiplePhotos(fileList: FileList) {
    const files = Array.from(fileList);
    if (!files.length) return;
    const remaining = Number.isFinite(itemLimit) ? Math.max(0, itemLimit - values.images.length) : files.length;
    const queue = files.slice(0, remaining);
    if (!queue.length) return;

    setUploading(true);
    setFormError("");
    const uploadedUrls: string[] = [];
    try {
      for (let i = 0; i < queue.length; i += 1) {
        setUploadStatus(`Uploading ${i + 1} of ${queue.length}…`);
        const url = await uploadSingleFile(queue[i], false);
        uploadedUrls.push(url);
      }
      setValues((current) => ({ ...current, images: [...current.images, ...uploadedUrls] }));
    } catch (error) {
      if (uploadedUrls.length) {
        setValues((current) => ({ ...current, images: [...current.images, ...uploadedUrls] }));
      }
      setFormError(error instanceof Error ? error.message : "One or more photos failed to upload.");
    } finally {
      setUploadStatus("");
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
    if (type === "gallery") {
      const plainDescription = values.description.replace(/<[^>]*>/g, " ").replace(/&nbsp;|&#160;/gi, " ").replace(/\s+/g, " ").trim();
      if (values.title.length > 120 || values.subcategory.trim().length > 60 || values.subtitle.length > 160) {
        setFormError("Gallery title must be 120 characters, folder name 60, and subtitle 160 or fewer.");
        setSaving(false);
        return;
      }
      if (plainDescription.length > 500) {
        setFormError("Gallery description must be 500 characters or fewer.");
        setSaving(false);
        return;
      }
      if (values.category === "Photos" && (!values.images.length || values.mediaUrl.trim())) {
        setFormError("Photo folders need one or more photos and cannot include a video.");
        setSaving(false);
        return;
      }
      if (values.category === "Video" && (!values.mediaUrl.trim() || values.images.length)) {
        setFormError("Video posts need one video and cannot include photos.");
        setSaving(false);
        return;
      }
    }
    const payload = {
      ...values,
      ...(type === "gallery"
        ? {
            category: values.category || "Photos",
            subcategory: values.subcategory.trim() || values.title.trim(),
            mediaUrl: values.category === "Video" ? values.mediaUrl.trim() : "",
          }
        : {}),
      features: type === "project" || type === "product" ? featureText.split("\n").map((line) => line.trim()).filter(Boolean) : values.features,
      publishedAt: values.publishedAt || undefined,
    };
    try {
      const response = await adminFetch(editing ? `/api/content/${type}/${editing._id}` : `/api/content/${type}`, {
        method: editing ? "PATCH" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not save entry.");
      setDialogOpen(false);
      const nextPage = editing ? page : 1;
      setPage(nextPage);
      await loadEntries(true, nextPage);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Could not save entry.");
    } finally {
      setSaving(false);
    }
  }

  function remove(entry: Entry) {
    setDeleteTarget(entry);
  }

  async function confirmRemove() {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    try {
      const response = await adminFetch(`/api/content/${type}/${deleteTarget._id}`, { method: "DELETE" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not delete entry.");
      setDeleteTarget(null);
      await loadEntries();
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : "Could not delete entry. Try again.");
    } finally {
      setDeleteLoading(false);
    }
  }

  async function toggleRead(entry: Entry) {
    const readStatus = entry.readStatus === "read" ? "unread" : "read";
    try {
      const response = await adminFetch(`/api/content/${type}/${entry._id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ readStatus }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not update message status.");
      setEntries((current) => current.map((item) => item._id === entry._id ? { ...item, readStatus } : item));
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : "Could not update message status. Try again.");
    }
  }

  const canUploadImages = IMAGE_TYPES.has(type);
  const detailFields: Array<[string, string]> = entryDetails ? ([
    ["Title", entryDetails.title],
    ...(type === "certificate" ? [] : [["Slug", entryDetails.slug]]),
    ...(type === "certificate" ? [] : [["Subtitle", entryDetails.subtitle]]),
    ...(type === "gallery"
      ? [["Media type", entryDetails.category || "Photos"], ["Project folder", entryDetails.subcategory || entryDetails.title]]
      : [["Category", entryDetails.category], ["Subcategory", entryDetails.subcategory]]),
    ...(type === "product" ? [["Product type", entryDetails.productType]] : []),
    ...(type !== "gallery" ? [["Company", entryDetails.companyName], ["Author", entryDetails.author]] : []),
    ["Publication status", entryDetails.status],
    ["Published", entryDetails.publishedAt ? new Date(entryDetails.publishedAt).toLocaleString() : ""],
    ["Created", new Date(entryDetails.createdAt).toLocaleString()],
    ["Updated", new Date(entryDetails.updatedAt).toLocaleString()],
    ...(type === "gallery" && entryDetails.mediaUrl ? [["Video link", entryDetails.mediaUrl]] : []),
    ...(type !== "gallery" && type !== "certificate" && entryDetails.mediaUrl ? [["Attachment", "Available"]] : []),
    ...(type !== "gallery" && type !== "certificate" ? [["Features", entryDetails.features.join(" · ")]] : []),
  ] as Array<[string, string]>).filter(([, value]) => Boolean(value)) : [];
  const certificatePdf = type === "certificate" && entryDetails
    ? entryDetails.mediaUrl || entryDetails.images.find((url) => /\.pdf(?:$|\?|#)/i.test(url)) || ""
    : "";

  return <div className="space-y-6">
    <header className="flex flex-col gap-4 border-b border-graphite/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
      <div><h1 className="font-heading text-2xl font-bold uppercase tracking-tight text-carbon">{section.title}</h1><p className="mt-1 text-xs text-carbon/60">{section.subtitle}</p></div>
      {!isContact && <Button variant="primary" onClick={openCreate}><Plus className="size-4" /> Add {type === "tender" ? "Notice" : type}</Button>}
    </header>

    {!loadError && <TableControls search={search} onSearch={setSearch} sortBy={sortBy} onSortBy={setSortBy} sortOptions={[{ value: "createdAt", label: "Created date" }, { value: "title", label: "Title" }, ...(type === "project" ? [{ value: "projectStatus", label: "Project status" }] : []), { value: "status", label: isContact ? "Message status" : "Publication status" }]} direction={direction} onDirection={setDirection} filter={statusFilter} onFilter={setStatusFilter} filterOptions={isContact ? [{ value: "", label: "All messages" }, { value: "unread", label: "Unread" }, { value: "read", label: "Read" }] : [{ value: "", label: "All publication statuses" }, { value: "published", label: "Published" }, { value: "draft", label: "Draft" }]} extraFilter={projectStatusFilter} onExtraFilter={setProjectStatusFilter} extraFilterOptions={type === "project" ? [{ value: "", label: "All project statuses" }, { value: "ONGOING", label: "Ongoing" }, { value: "COMPLETED", label: "Completed" }, { value: "UPCOMING", label: "Upcoming" }] : undefined} />}
    {loadError && <div role="alert" className="flex flex-col gap-3 border border-red-200 bg-red-50 p-4 text-sm text-red-700 sm:flex-row sm:items-center sm:justify-between"><span>{loadError}</span><Button variant="outline" size="sm" onClick={() => void loadEntries()}>Retry</Button></div>}
    {loading ? <div aria-live="polite" className="flex min-h-40 items-center justify-center gap-3 border border-graphite/15 bg-surface text-sm text-carbon/65"><Loader2 aria-hidden="true" className="size-5 animate-spin text-amber-deep" /> Loading {section.title.toLowerCase()}…</div> : !loadError && entries.length === 0 ? <div className="border border-graphite/15 bg-surface px-5 py-12 text-center"><Icon className="mx-auto mb-3 size-8 text-carbon/30" /><p className="text-sm font-semibold text-carbon">{search || statusFilter || projectStatusFilter ? "No matching records" : `No ${section.title.toLowerCase()} yet`}</p><p className="mt-1 text-xs text-carbon/55">{search || statusFilter || projectStatusFilter ? "Adjust your search or filters and try again." : `New ${section.title.toLowerCase()} will appear here after you add them.`}</p></div> : !loadError && <Table>
      <TableHeader><TableRow><TableHead>{isContact ? "Subject / Sender" : "Record"}</TableHead><TableHead>Details</TableHead><TableHead>Status</TableHead><TableHead>Updated</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader>
      <TableBody>{entries.map((entry) => {
        const title = isContact ? entry.subject || "No subject" : entry.title || entry.companyName || "Untitled";
        const details = isContact ? `${entry.email}\n${entry.message}` : type === "gallery" ? `${entry.category || "Photos"} · Folder: ${entry.subcategory || entry.title} (${entry.category === "Video" ? (entry.mediaUrl ? "Video link attached" : "No video") : `${entry.images.length} photo${entry.images.length === 1 ? "" : "s"}`})` : type === "certificate" ? (entry.companyName || (entry.mediaUrl || entry.images.length ? "Credential attached" : "No certificate file")) : entry.subtitle || entry.description?.replace(/<[^>]*>/g, " ").trim().slice(0, 180) || entry.category || entry.subcategory || entry.mediaUrl || "No additional details";
        const status = isContact ? entry.readStatus : entry.status;
        const actions: RowAction[] = isContact ? [{ label: "View details", onSelect: () => setContactDetails(entry) }, { label: entry.readStatus === "read" ? "Mark unread" : "Mark read", onSelect: () => void toggleRead(entry) }] : [{ label: "View details", onSelect: () => setEntryDetails(entry) }, { label: "Edit", icon: <Pencil className="size-4"/>, onSelect: () => openEdit(entry) }];
        actions.push({ label: "Delete", icon: <Trash2 className="size-4"/>, onSelect: () => void remove(entry), destructive: true });
        return <TableRow key={entry._id}><TableCell className="min-w-44 max-w-64"><span className="block truncate font-semibold">{title}</span>{isContact && <><span className="mt-1 block text-xs text-carbon/65">{entry.name}</span><span className="block text-xs text-carbon/55">{entry.phone}</span></>}</TableCell><TableCell className="min-w-48 max-w-md"><span className="line-clamp-2 whitespace-pre-line text-xs text-carbon/65">{details}</span></TableCell><TableCell><span className={`inline-flex px-2 py-1 text-[10px] font-bold uppercase ${status === "published" || status === "read" ? "bg-green-100 text-green-800" : "bg-amber/20 text-carbon"}`}>{status || "draft"}</span>{type === "project" && <span className="mt-1 block text-[10px] font-semibold text-carbon/60">{entry.projectStatus}</span>}</TableCell><TableCell className="whitespace-nowrap text-xs text-carbon/60">{new Date(entry.updatedAt || entry.createdAt).toLocaleDateString()}</TableCell><TableCell className="text-right"><RowActionsMenu actions={actions}/></TableCell></TableRow>;
      })}</TableBody>
    </Table>}
    {!loading && !loadError && <TablePagination page={page} totalPages={pagination.totalPages} total={pagination.total} onPage={setPage} pageSize={pageSize} onPageSize={setPageSize}/>}

    <Dialog open={dialogOpen} onOpenChange={setDialogOpen}><DialogContent className="max-w-5xl" titleId="content-dialog-title">
      <DialogHeader><DialogTitle id="content-dialog-title" className="pr-10 uppercase">{editing ? `Edit ${type}` : `Add ${type}`}</DialogTitle><DialogDescription>Created and updated times are tracked automatically.</DialogDescription></DialogHeader>
      {formError && <div className="mb-4 border border-red-200 bg-red-50 p-3 text-sm text-red-700">{formError}</div>}
      <form onSubmit={save} className="space-y-4">
        {(type === "certificate" || type === "project" || type === "product" || type === "gallery" || type === "tender" || type === "blog") && <TextField label={type === "gallery" ? "Post / Folder title *" : "Title *"} value={values.title} maxLength={type === "gallery" ? 120 : undefined} onChange={(value) => update("title", value)} />}
        {(type === "project" || type === "product" || type === "blog") && <TextField label="Page URL slug" value={values.slug} onChange={(value) => update("slug", value)} placeholder="Auto-generated from the title when blank" />}
        {(type === "product" || type === "gallery") && <TextField label="Subtitle" value={values.subtitle} maxLength={type === "gallery" ? 160 : undefined} onChange={(value) => update("subtitle", value)} />}
        {type === "gallery" && (
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-carbon">Post type</span>
              <select value={values.category || "Photos"} onChange={(event) => { const category = event.target.value; setValues((current) => ({ ...current, category, images: [], mediaUrl: "" })); }} className="w-full border border-graphite/20 bg-surface px-3 py-2.5 text-sm">
                <option value="Photos">Photos (Project folder)</option>
                <option value="Video">Video</option>
              </select>
            </label>
            <div>
              <TextField
                label="Project folder name"
                list="gallery-project-folders"
                maxLength={60}
                placeholder="Select a project or type a folder name"
                value={values.subcategory}
                onChange={(value) => update("subcategory", value)}
              />
              <datalist id="gallery-project-folders">
                {folderSuggestions.map((folder) => (
                  <option key={folder} value={folder} />
                ))}
              </datalist>
            </div>
          </div>
        )}
        {type === "gallery" && values.category === "Video" && (
          <div className="space-y-2">
            <TextField
              label="YouTube link or video URL *"
              placeholder="https://www.youtube.com/watch?v=... or upload a video below"
              value={values.mediaUrl}
              onChange={(value) => update("mediaUrl", value)}
            />
            <label className="inline-flex min-h-10 cursor-pointer items-center gap-2 border border-graphite/20 bg-surface px-3 py-2 text-xs font-semibold transition-colors hover:border-amber">
              {uploading ? <Loader2 className="size-3.5 animate-spin" /> : <Upload className="size-3.5" />}
              {uploading ? uploadStatus || "Uploading…" : "Upload video file (MP4 / WebM / MOV, max 50 MB)"}
              <input
                type="file"
                accept="video/mp4,video/webm,video/quicktime"
                className="hidden"
                disabled={uploading}
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) void uploadFile(file, (url) => update("mediaUrl", url), true);
                  event.currentTarget.value = "";
                }}
              />
            </label>
          </div>
        )}
        {(type === "project" || type === "product" || type === "gallery" || type === "tender" || type === "blog") && <><RichTextEditor value={values.description} onChange={(value) => update("description", value)} disabled={saving} />{type === "gallery" && <p className="text-xs text-carbon/55">Gallery descriptions are limited to 500 characters.</p>}</>}
        {type === "project" && <label className="block space-y-1.5"><span className="text-xs font-semibold text-carbon">Project Status</span><select value={values.projectStatus} onChange={(event) => update("projectStatus", event.target.value as Entry["projectStatus"])} className="w-full border border-graphite/20 bg-surface px-3 py-2.5 text-sm"><option value="ONGOING">Ongoing</option><option value="COMPLETED">Completed</option><option value="UPCOMING">Upcoming</option></select></label>}
        {(type === "project" || type === "product") && <div className="space-y-1.5"><label className="block text-xs font-semibold text-carbon">Features (one per line)</label><textarea rows={5} value={featureText} onChange={(event) => setFeatureText(event.target.value)} placeholder="Durable construction\nReliable delivery" className="w-full border border-graphite/20 bg-surface px-3 py-2.5 text-sm" /></div>}
        {type === "product" && <label className="block space-y-1.5"><span className="text-xs font-semibold">Product type</span><select value={values.productType} onChange={(event) => update("productType", event.target.value)} className="w-full border border-graphite/20 bg-surface px-3 py-2.5 text-sm">{PRODUCT_TYPES.map((item) => <option key={item} value={item}>{item[0].toUpperCase() + item.slice(1)}</option>)}</select></label>}
        {type === "client" && <TextField label="Client company name *" value={values.companyName} onChange={(value) => update("companyName", value)} />}
        {type === "blog" && <div className="grid gap-4 sm:grid-cols-2"><TextField label="Author name" value={values.author} onChange={(value) => update("author", value)} /><TextField label="Published date" type="date" value={values.publishedAt} onChange={(value) => update("publishedAt", value)} /></div>}
        {type === "blog" && <div className="space-y-2"><span className="block text-xs font-semibold text-carbon">Featured image {values.mediaUrl ? "uploaded" : "(1200 × 630 recommended)"}</span>{uploadPreview && <Image alt="Selected featured image preview" className="aspect-[1200/630] h-20 w-40 border border-graphite/15 bg-surface object-contain" height={80} src={uploadPreview} unoptimized width={160}/>}{values.mediaUrl && <Image alt="Featured image preview" className="aspect-[1200/630] h-20 w-40 border border-graphite/15 bg-surface object-contain" height={80} src={values.mediaUrl} unoptimized width={160}/>}<label className="inline-flex min-h-10 cursor-pointer items-center gap-2 border border-graphite/20 bg-surface px-3 py-2 text-xs font-semibold transition-colors hover:border-amber"><Upload className="size-3.5 shrink-0" />{uploading ? "Uploading…" : values.mediaUrl ? "Replace featured image" : "Upload featured image"}<input type="file" accept="image/png,image/jpeg,image/webp,image/avif" className="hidden" disabled={uploading} onChange={(event) => { const file = event.target.files?.[0]; if (file) void uploadFile(file, (url) => update("mediaUrl", url)); event.currentTarget.value = ""; }} /></label></div>}
        {!isContact && <label className="block space-y-1.5"><span className="text-xs font-semibold text-carbon">Publication status</span><select value={values.status} onChange={(event) => update("status", event.target.value)} className="w-full border border-graphite/20 bg-surface px-3 py-2.5 text-sm"><option value="draft">Draft — hidden from the public website</option><option value="published">Published — visible on the website</option></select></label>}
        {type === "tender" && <div className="space-y-1"><p className="text-xs font-semibold text-carbon">Notice or tender attachment</p><p className="text-xs text-carbon/55">{values.mediaUrl ? "Attachment uploaded to Cloudinary. Upload another file to replace it." : "Upload a PDF, PNG, or JPEG file to Cloudinary."}</p></div>}
        {(canUploadImages && (type !== "gallery" || values.category !== "Video") || type === "tender") && <div className="space-y-2"><div className="flex flex-wrap items-center justify-between gap-2"><span className="text-xs font-semibold text-carbon">{type === "tender" ? "Attachment" : Number.isFinite(itemLimit) ? `${imageFieldLabel} (${values.images.length} of ${itemLimit})` : `${imageFieldLabel} (${values.images.length} uploaded · unlimited)`}</span><label className="inline-flex min-h-10 cursor-pointer items-center gap-2 border border-graphite/20 bg-surface px-3 py-2 text-xs font-semibold transition-colors hover:border-amber">{uploading ? <Loader2 className="size-3.5 animate-spin" /> : <Upload className="size-3.5" />}{uploading ? uploadStatus || "Uploading…" : type === "certificate" ? "Upload image or PDF" : type === "gallery" && values.category !== "Video" ? "Upload photos (select multiple)" : "Upload file"}<input type="file" multiple={type === "gallery" && values.category !== "Video"} accept={type === "tender" ? ".pdf,image/png,image/jpeg" : type === "certificate" ? ".pdf,image/png,image/jpeg,image/webp,image/avif" : "image/png,image/jpeg,image/webp,image/avif"} className="hidden" disabled={uploading || (type !== "tender" && type !== "gallery" && values.images.length >= itemLimit)} onChange={(event) => { if (type === "gallery" && values.category !== "Video" && event.target.files?.length) { void uploadMultiplePhotos(event.target.files); } else { const file = event.target.files?.[0]; if (file) void uploadFile(file, (url) => { if (type === "tender") update("mediaUrl", url); else if (type === "gallery") update("images", [url]); else if (type === "certificate" && file.type === "application/pdf") { update("mediaUrl", url); update("images", []); } else { if (type === "certificate") update("mediaUrl", ""); update("images", [...values.images, url]); } }); } event.currentTarget.value = ""; }} /></label></div>{uploadPreview && <Image alt="Selected image preview" className="h-20 w-28 border border-graphite/15 object-cover" height={80} src={uploadPreview} unoptimized width={112}/>}{type === "certificate" && values.mediaUrl && <a className="inline-flex min-h-10 items-center gap-2 border border-graphite/15 bg-surface px-3 text-xs font-semibold text-amber-deep underline" href={values.mediaUrl} rel="noreferrer" target="_blank">Open certificate PDF</a>}<div className="flex flex-wrap gap-2">{values.images.map((url, index) => <div key={`${url}-${index}`} className="flex max-w-full items-center gap-2 border border-graphite/15 bg-surface p-1 text-xs"><Image alt={`Uploaded ${imageFieldLabel.toLowerCase()} ${index + 1}`} className="size-14 object-cover" height={56} src={url} unoptimized width={56}/><span className="max-w-48 truncate">{url.split("/").pop()}</span><button className="cursor-pointer p-1" type="button" onClick={() => update("images", values.images.filter((_, itemIndex) => itemIndex !== index))} aria-label="Remove file"><X className="size-3.5" /></button></div>)}</div>{type === "blog" && <p className="text-xs text-carbon/50">Add up to 4 additional photos. The featured image should be 1200 × 630.</p>}{type === "tender" && <p className="text-xs text-carbon/50">Maximum file size: 10 MB.</p>}</div>}
        <div className="flex justify-end gap-2 border-t border-graphite/10 pt-4"><Button type="button" variant="outline" size="sm" onClick={() => setDialogOpen(false)} disabled={saving}>Cancel</Button><Button type="submit" variant="primary" size="sm" disabled={saving || uploading}>{saving ? <><Loader2 className="size-4 animate-spin" /> Saving…</> : editing ? "Save changes" : "Create entry"}</Button></div>
      </form>
    </DialogContent></Dialog>
    <Dialog open={!!contactDetails} onOpenChange={(open) => { if (!open) setContactDetails(null); }}><DialogContent className="max-w-xl" titleId="contact-details-title"><DialogHeader><DialogTitle id="contact-details-title">Contact message details</DialogTitle><DialogDescription>Submitted {contactDetails ? new Date(contactDetails.createdAt).toLocaleString() : ""}</DialogDescription></DialogHeader>{contactDetails ? <dl className="grid gap-4 sm:grid-cols-2">{[["Name", contactDetails.name], ["Mobile number", contactDetails.phone], ["Email", contactDetails.email], ["Subject", contactDetails.subject], ["Message", contactDetails.message], ["Consent to respond", contactDetails.consent ? "Yes" : "No"]].map(([label, value]) => <div className="border border-carbon/10 bg-surface/70 p-3" key={label}><dt className="text-xs font-bold uppercase tracking-wide text-carbon/55">{label}</dt><dd className="mt-1 whitespace-pre-wrap break-words text-sm">{value || "—"}</dd></div>)}</dl> : null}</DialogContent></Dialog>
    <Dialog open={!!entryDetails} onOpenChange={(open) => { if (!open) setEntryDetails(null); }}>
      <DialogContent className="max-w-5xl" titleId="entry-details-title">
        <DialogHeader>
          <DialogTitle id="entry-details-title">{entryDetails?.title || entryDetails?.subject || entryDetails?.companyName || section.title} details</DialogTitle>
          <DialogDescription>Complete content record, including publication and media information.</DialogDescription>
        </DialogHeader>
        {entryDetails ? <div className="space-y-4">
          <dl className="grid gap-3 sm:grid-cols-2">
            {detailFields.map(([label, value]) => <div className="border border-carbon/10 bg-surface/70 p-3" key={label}>
              <dt className="text-xs font-bold uppercase tracking-wide text-carbon/55">{label}</dt>
              <dd className="mt-1 whitespace-pre-wrap break-words text-sm">{value}</dd>
            </div>)}
          </dl>
          {entryDetails.images.some((url) => !/\.pdf(?:$|\?|#)/i.test(url)) ? <div>
            <p className="text-xs font-bold uppercase tracking-wide text-carbon/55">Images</p>
            <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {entryDetails.images.filter((url) => !/\.pdf(?:$|\?|#)/i.test(url)).map((url, index) => <div className="relative aspect-[4/3] overflow-hidden border border-carbon/10 bg-surface" key={url}>
                <Image alt={`${entryDetails.title || "Content"} image ${index + 1}`} className="object-contain" fill sizes="(max-width: 640px) 50vw, 240px" src={url} unoptimized />
              </div>)}
            </div>
          </div> : null}
          {certificatePdf ? <a className="inline-flex min-h-10 items-center border border-carbon/18 bg-surface px-4 text-sm font-semibold text-amber-deep underline" href={certificatePdf} rel="noreferrer" target="_blank">View certificate PDF</a> : null}
          {entryDetails.description && type !== "certificate" ? <div className="border border-carbon/10 bg-surface/70 p-4">
            <p className="mb-2 text-xs font-bold uppercase tracking-wide text-carbon/55">Description</p>
            <div className="prose max-w-none text-sm" dangerouslySetInnerHTML={{ __html: entryDetails.description }} />
          </div> : null}
        </div> : null}
      </DialogContent>
    </Dialog>
    <ConfirmDialog open={!!deleteTarget} onOpenChange={(open) => { if (!open && !deleteLoading) setDeleteTarget(null); }} title={isContact ? "Delete message" : "Delete content"} description={`Delete “${deleteTarget?.title || deleteTarget?.subject || deleteTarget?.companyName || "this record"}”? This cannot be undone.`} onConfirm={confirmRemove} isLoading={deleteLoading} />
  </div>;
}
