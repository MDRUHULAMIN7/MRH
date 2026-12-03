"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { adminFetch } from "@/lib/admin-fetch";
import {
  Plus,
  Edit2,
  Trash2,
  Upload,
  AlertCircle,
  Loader2,
  X,
} from "lucide-react";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { TableControls, TablePagination } from "@/components/admin/table-controls";
import { useTableQuery } from "@/lib/use-table-query";
import { RowActionsMenu } from "@/components/admin/row-actions-menu";
import { RichTextEditor } from "@/components/admin/rich-text-editor";

type Pagination = { page: number; pageSize: number; total: number; totalPages: number };

interface ProjectItem {
  _id: string;
  title: string;
  slug: string;
  description?: string;
  coverImage?: string;
  images: string[];
  status: "ONGOING" | "COMPLETED" | "UPCOMING";
  publicationStatus: "draft" | "published";
  order: number;
  createdAt: string;
  updatedAt: string;
}

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { search, filter: statusFilter, sortBy, direction, page, pageSize, setSearch, setFilter: setStatusFilter, setSortBy, setDirection, setPage, setPageSize } = useTableQuery(10, "publicationStatus");
  const { filter: projectStatusFilter, setFilter: setProjectStatusFilter } = useTableQuery(10, "status");
  const [pagination, setPagination] = useState<Pagination>({ page: 1, pageSize: 10, total: 0, totalPages: 0 });

  // Dialog Form state (Create or Edit)
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<"ONGOING" | "COMPLETED" | "UPCOMING">("UPCOMING");
  const [publicationStatus, setPublicationStatus] = useState<"draft" | "published">("draft");
  const [order, setOrder] = useState<number>(0);
  const [coverImage, setCoverImage] = useState("");
  const [coverPreview, setCoverPreview] = useState("");
  const [galleryImages, setGalleryImages] = useState<string[]>([]);
  const [galleryPreviews, setGalleryPreviews] = useState<string[]>([]);

  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingExtra, setUploadingExtra] = useState(false);

  // Delete state
  const [deleteTarget, setDeleteTarget] = useState<ProjectItem | null>(null);
  const [detailsTarget, setDetailsTarget] = useState<ProjectItem | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const loadProjects = useCallback(async (requestedPage = page) => {
    setLoading(true);
    setError("");
    const params = new URLSearchParams({ all: "true", page: String(requestedPage), pageSize: String(pageSize), search, sortBy, direction });
    if (statusFilter) params.set("publicationStatus", statusFilter);
    if (projectStatusFilter) params.set("status", projectStatusFilter);
    try {
      const response = await adminFetch(`/api/projects?${params}`, { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Failed to load projects.");
      setProjects(data.projects || []);
      setPagination(data.pagination);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Could not load projects. Check your connection and retry.");
      setProjects([]);
    } finally {
      setLoading(false);
    }
  }, [direction, page, pageSize, projectStatusFilter, search, sortBy, statusFilter]);

  useEffect(() => {
    const timeout = window.setTimeout(() => void loadProjects(), 220);
    return () => window.clearTimeout(timeout);
  }, [loadProjects]);

  function handleOpenCreate() {
    setEditingId(null);
    setTitle("");
    setSlug("");
    setDescription("");
    setStatus("UPCOMING");
    setPublicationStatus("draft");
    setOrder(0);
    setCoverImage("");
    setCoverPreview("");
    setGalleryImages([]);
    setGalleryPreviews([]);
    setFormError("");
    setIsFormOpen(true);
  }

  function handleOpenEdit(project: ProjectItem) {
    setEditingId(project._id);
    setTitle(project.title);
    setSlug(project.slug);
    setDescription(project.description || "");
    setStatus(project.status);
    setPublicationStatus(project.publicationStatus);
    setOrder(project.order || 0);
    setCoverImage(project.coverImage || "");
    setCoverPreview("");
    setGalleryImages(project.images || []);
    setGalleryPreviews([]);
    setFormError("");
    setIsFormOpen(true);
  }

  async function handleFileUpload(file: File): Promise<string | null> {
    if (!file.type.startsWith("image/")) {
      setFormError("Choose an image file to upload.");
      return null;
    }
    if (file.size > 10 * 1024 * 1024) {
      setFormError("Image must be 10 MB or smaller.");
      return null;
    }
    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", "projects");

    try {
      const res = await adminFetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Image upload failed.");
      return data.url;
    } catch (uploadError) {
      setFormError(uploadError instanceof Error ? uploadError.message : "Could not upload image. Try again.");
      return null;
    }
  }

  async function handleCoverFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const preview = URL.createObjectURL(file);
    setCoverPreview(preview);
    setUploadingCover(true);
    try {
      const url = await handleFileUpload(file);
      if (url) setCoverImage(url);
    } finally {
      URL.revokeObjectURL(preview);
      setCoverPreview("");
      setUploadingCover(false);
    }
  }

  async function handleExtraFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const previews = Array.from(files, (file) => URL.createObjectURL(file));
    setGalleryPreviews((current) => [...current, ...previews]);
    setUploadingExtra(true);
    try {
      for (let i = 0; i < files.length; i++) {
        const url = await handleFileUpload(files[i]);
        if (url) setGalleryImages((prev) => [...prev, url]);
        setGalleryPreviews((current) => current.filter((item) => item !== previews[i]));
        URL.revokeObjectURL(previews[i]);
      }
    } finally {
      previews.forEach((preview) => URL.revokeObjectURL(preview));
      setGalleryPreviews((current) => current.filter((item) => !previews.includes(item)));
      setUploadingExtra(false);
    }
  }

  function removeGalleryImage(index: number) {
    setGalleryImages((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError("");
    setFormLoading(true);

    try {
      const payload = {
        title,
        slug: slug.trim() ? slug.trim() : undefined,
        description,
        status,
        publicationStatus,
        order: Number(order),
        coverImage,
        images: galleryImages,
      };

      const url = editingId ? `/api/projects/${editingId}` : "/api/projects";
      const method = editingId ? "PATCH" : "POST";

      const res = await adminFetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        setFormError(data.error || "Failed to save project");
        setFormLoading(false);
        return;
      }

      setIsFormOpen(false);
      const nextPage = editingId ? page : 1;
      setPage(nextPage);
      await loadProjects(nextPage);
    } catch {
      setFormError("An unexpected error occurred while saving project");
    } finally {
      setFormLoading(false);
    }
  }

  async function handleDeleteConfirm() {
    if (!deleteTarget) return;
    setDeleteLoading(true);

    try {
      const res = await adminFetch(`/api/projects/${deleteTarget._id}`, {
        method: "DELETE",
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to delete project.");
      }

      setDeleteTarget(null);
      const nextPage = projects.length === 1 && page > 1 ? page - 1 : page;
      setPage(nextPage);
      await loadProjects(nextPage);
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Could not delete project. Try again.");
    } finally {
      setDeleteLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-graphite/10">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-carbon uppercase font-heading">
            Projects Portfolio
          </h1>
          <p className="text-xs text-carbon/60 uppercase tracking-wider mt-1">
            Manage projects, publication status & showcase imagery
          </p>
        </div>
        <Button variant="primary" size="sm" onClick={handleOpenCreate}>
          <Plus className="size-3.5" />
          <span>Add Project</span>
        </Button>
      </div>

      {error && (
        <div role="alert" className="flex flex-col gap-3 border border-red-200 bg-red-50 p-3 text-xs text-red-700 sm:flex-row sm:items-center sm:justify-between">
          <AlertCircle className="size-4" />
          <span>{error}</span>
          <Button variant="outline" size="sm" onClick={() => void loadProjects()}>Retry</Button>
        </div>
      )}

      {!loading && !error && <TableControls search={search} onSearch={setSearch} sortBy={sortBy} onSortBy={setSortBy} sortOptions={[{ value: "createdAt", label: "Created date" }, { value: "title", label: "Title" }, { value: "status", label: "Project status" }, { value: "publicationStatus", label: "Publication status" }, { value: "order", label: "Display order" }]} direction={direction} onDirection={setDirection} filter={statusFilter} onFilter={setStatusFilter} filterOptions={[{ value: "", label: "All publication statuses" }, { value: "published", label: "Published" }, { value: "draft", label: "Draft" }]} extraFilter={projectStatusFilter} onExtraFilter={setProjectStatusFilter} extraFilterOptions={[{ value: "", label: "All project statuses" }, { value: "ONGOING", label: "Ongoing" }, { value: "COMPLETED", label: "Completed" }, { value: "UPCOMING", label: "Upcoming" }]} />}

      {/* Projects Table */}
      {loading ? (
        <div aria-live="polite" className="flex min-h-40 items-center justify-center gap-3 border border-graphite/15 bg-surface text-sm text-carbon/65">
          <Loader2 className="size-5 animate-spin text-amber-deep" /> Loading projects…
        </div>
      ) : error ? null : projects.length === 0 ? (
        <div className="border border-graphite/15 bg-surface px-5 py-12 text-center">
          <p className="text-sm font-semibold text-carbon">{search || statusFilter || projectStatusFilter ? "No matching projects" : "No projects added yet"}</p>
          <p className="text-xs text-carbon/60 mt-1">
            {search || statusFilter || projectStatusFilter ? "Adjust your search or filters and try again." : "Add a project to publish your first infrastructure or construction work."}
          </p>
        </div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16">Cover</TableHead>
              <TableHead>Title & Slug</TableHead>
              <TableHead>Project Status</TableHead>
              <TableHead>Publication</TableHead>
              <TableHead>Order</TableHead>
              <TableHead>Updated</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {projects.map((project) => (
              <TableRow key={project._id}>
                <TableCell>
                  <div className="size-12 bg-brand-deep/10 relative overflow-hidden border border-graphite/20">
                    {project.coverImage ? (
                      <Image
                        src={project.coverImage}
                        alt={project.title}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    ) : (
                      <div className="size-full flex items-center justify-center text-[10px] text-carbon/40">
                        No img
                      </div>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="font-bold text-carbon">{project.title}</div>
                  <div className="text-xs text-carbon/50 font-mono">
                    /{project.slug}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{project.status}</Badge>
                </TableCell>
                <TableCell>
                  <Badge variant={project.publicationStatus === "published" ? "published" : "draft"}>{project.publicationStatus}</Badge>
                </TableCell>
                <TableCell className="font-mono text-xs">{project.order}</TableCell>
                <TableCell className="text-xs text-carbon/60">
                  {new Date(project.updatedAt).toLocaleDateString()}
                </TableCell>
                <TableCell className="text-right"><RowActionsMenu actions={[{ label: "View details", onSelect: () => setDetailsTarget(project) }, { label: "Edit project", icon: <Edit2 className="size-4"/>, onSelect: () => handleOpenEdit(project) }, { label: "Delete project", icon: <Trash2 className="size-4"/>, onSelect: () => setDeleteTarget(project), destructive: true }]}/></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
      {!loading && !error && <TablePagination page={page} totalPages={pagination.totalPages} total={pagination.total} onPage={setPage} pageSize={pageSize} onPageSize={setPageSize}/>}

      {/* Create / Edit Project Dialog */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="max-w-5xl">
          <DialogHeader>
            <DialogTitle>
              {editingId ? "Edit Project" : "Create New Project"}
            </DialogTitle>
            <DialogDescription>
              Provide project details, cover photo, and gallery assets.
            </DialogDescription>
          </DialogHeader>

          {formError && (
            <div className="mb-4 p-2.5 bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
              <AlertCircle className="size-4 shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="project-title">Project Title *</Label>
                <Input
                  id="project-title"
                  required
                  placeholder="e.g. DOHS Structural Bridge Project"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  disabled={formLoading}
                />
              </div>

              <div>
                <Label htmlFor="project-slug">Slug (URL identifier)</Label>
                <Input
                  id="project-slug"
                  placeholder="Auto-generated if left blank"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  disabled={formLoading}
                />
              </div>
            </div>

            <RichTextEditor label="Project description" value={description} onChange={setDescription} disabled={formLoading}/>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div><Label htmlFor="project-status">Project Status</Label><select id="project-status" value={status} onChange={(e) => setStatus(e.target.value as ProjectItem["status"])} disabled={formLoading} className="w-full h-11 border border-graphite/20 bg-surface px-3 text-sm text-carbon"><option value="ONGOING">Ongoing</option><option value="COMPLETED">Completed</option><option value="UPCOMING">Upcoming</option></select></div>
              <div><Label htmlFor="project-publication-status">Publication Status</Label><select id="project-publication-status" value={publicationStatus} onChange={(e) => setPublicationStatus(e.target.value as "draft" | "published")} disabled={formLoading} className="w-full h-11 border border-graphite/20 bg-surface px-3 text-sm text-carbon"><option value="draft">Draft</option><option value="published">Published</option></select></div>

              <div>
                <Label htmlFor="project-order">Display Order (Lower = First)</Label>
                <Input
                  id="project-order"
                  type="number"
                  value={order}
                  onChange={(e) => setOrder(Number(e.target.value))}
                  disabled={formLoading}
                />
              </div>
            </div>

            {/* Cover Image Upload */}
            <div className="border border-graphite/15 p-3.5 bg-brand-deep/5 space-y-2">
              <Label>Cover Image</Label>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                {coverPreview || coverImage ? (
                  <div className="size-16 relative border border-graphite/20 bg-brand-deep/10 shrink-0">
                    <Image
                      src={coverPreview || coverImage}
                      alt="Cover Preview"
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                ) : null}
                <div className="flex-1 w-full">
                  <div className="flex items-center gap-2">
                    <label className="min-h-10 cursor-pointer inline-flex items-center gap-2 border border-graphite/20 px-3 py-2 text-xs font-semibold bg-surface text-carbon transition-colors hover:border-amber">
                      {uploadingCover ? <Loader2 className="size-3.5 animate-spin" /> : <Upload className="size-3.5" />}
                      <span>{uploadingCover ? "Uploading..." : coverImage ? "Replace Cover Image" : "Upload Cover Image"}</span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/avif"
                        onChange={(event) => { void handleCoverFileChange(event); event.currentTarget.value = ""; }}
                        disabled={uploadingCover || formLoading}
                        className="hidden"
                      />
                    </label>
                    {coverImage && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => setCoverImage("")}
                        className="text-xs text-red-600 hover:text-red-700"
                      >
                        Remove
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Extra Project Images */}
            <div className="border border-graphite/15 p-3.5 bg-brand-deep/5 space-y-2">
              <div className="flex items-center justify-between">
                <Label>Additional Gallery Images ({galleryImages.length})</Label>
                <label className="cursor-pointer inline-flex items-center gap-1.5 border border-graphite/20 px-2.5 py-1 text-xs font-semibold bg-surface hover:border-amber text-carbon">
                  <Upload className="size-3" />
                  <span>{uploadingExtra ? "Uploading..." : "Upload Images"}</span>
                  <input
                    type="file"
                    multiple
                    accept="image/png,image/jpeg,image/webp,image/avif"
                    onChange={(event) => { void handleExtraFileChange(event); event.currentTarget.value = ""; }}
                    disabled={uploadingExtra || formLoading}
                    className="hidden"
                  />
                </label>
              </div>

              {(galleryImages.length > 0 || galleryPreviews.length > 0) && (
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 mt-2">
                  {galleryImages.map((imgUrl, idx) => (
                    <div
                      key={idx}
                      className="relative aspect-square border border-graphite/20 bg-brand-deep/10 group"
                    >
                      <Image
                        src={imgUrl}
                        alt={`Gallery ${idx}`}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                      <button
                        type="button"
                        onClick={() => removeGalleryImage(idx)}
                        className="absolute top-1 right-1 bg-red-600 text-white p-0.5 rounded-xs opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Remove image"
                      >
                        <X className="size-3" />
                      </button>
                    </div>
                  ))}
                  {galleryPreviews.map((preview, idx) => <div className="relative aspect-square border border-amber/50 bg-brand-deep/10" key={preview}><Image src={preview} alt={`Selected gallery preview ${idx + 1}`} fill className="object-cover" unoptimized/><span className="absolute inset-x-0 bottom-0 bg-brand-dark/80 px-1 py-0.5 text-center text-[9px] text-paper">Uploading</span></div>)}
                </div>
              )}
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsFormOpen(false)}
                disabled={formLoading}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="sm"
                disabled={formLoading || uploadingCover || uploadingExtra}
              >
                {formLoading ? (
                  <>
                    <Loader2 className="size-3.5 animate-spin" />
                    <span>Saving...</span>
                  </>
                ) : editingId ? (
                  "Update Project"
                ) : (
                  "Create Project"
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={!!detailsTarget} onOpenChange={(open) => { if (!open) setDetailsTarget(null); }}><DialogContent className="max-w-5xl" titleId="project-details-title"><DialogHeader><DialogTitle id="project-details-title">{detailsTarget?.title} details</DialogTitle><DialogDescription>Complete project record and images.</DialogDescription></DialogHeader>{detailsTarget ? <div className="space-y-4">{detailsTarget.coverImage ? <Image alt={detailsTarget.title} className="max-h-64 w-full object-cover" height={480} src={detailsTarget.coverImage} unoptimized width={960}/> : null}<dl className="grid gap-3 sm:grid-cols-2">{[["Title", detailsTarget.title], ["Slug", detailsTarget.slug], ["Project status", detailsTarget.status], ["Publication status", detailsTarget.publicationStatus], ["Display order", String(detailsTarget.order)], ["Created", new Date(detailsTarget.createdAt).toLocaleString()], ["Updated", new Date(detailsTarget.updatedAt).toLocaleString()], ["Description", detailsTarget.description?.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim() || ""]].filter(([, value]) => Boolean(value)).map(([label, value]) => <div className="border border-carbon/10 bg-surface/70 p-3" key={label}><dt className="text-xs font-bold uppercase tracking-wide text-carbon/55">{label}</dt><dd className="mt-1 whitespace-pre-wrap break-words text-sm">{value}</dd></div>)}</dl>{detailsTarget.images?.length ? <div><p className="text-xs font-bold uppercase tracking-wide text-carbon/55">Additional images</p><div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">{detailsTarget.images.map((src, index) => <Image key={src} alt={`${detailsTarget.title} photo ${index + 1}`} className="aspect-video w-full object-cover" height={180} src={src} unoptimized width={320}/>)}</div></div> : null}</div> : null}</DialogContent></Dialog>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        title="Delete Project"
        description={`Are you sure you want to delete "${deleteTarget?.title}"? This action cannot be undone.`}
        confirmText="Yes, Delete Project"
        onConfirm={handleDeleteConfirm}
        isLoading={deleteLoading}
      />
    </div>
  );
}
