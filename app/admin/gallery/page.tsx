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
  Image as ImageIcon,
} from "lucide-react";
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

type Pagination = { page: number; pageSize: number; total: number; totalPages: number };

interface GalleryItem {
  _id: string;
  imageUrl: string;
  caption?: string;
  category?: string;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export default function AdminGalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { search, filter: categoryFilter, sortBy, direction, page, pageSize, setSearch, setFilter: setCategoryFilter, setSortBy, setDirection, setPage, setPageSize } = useTableQuery(10, "category");
  const [categories, setCategories] = useState<string[]>([]);
  const [pagination, setPagination] = useState<Pagination>({ page: 1, pageSize: 10, total: 0, totalPages: 0 });

  // Dialog state
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<GalleryItem | null>(null);
  const [imageUrl, setImageUrl] = useState("");
  const [imagePreview, setImagePreview] = useState("");
  const [caption, setCaption] = useState("");
  const [category, setCategory] = useState("General");
  const [order, setOrder] = useState<number>(0);

  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const [uploading, setUploading] = useState(false);

  // Delete state
  const [deleteTarget, setDeleteTarget] = useState<GalleryItem | null>(null);
  const [detailsTarget, setDetailsTarget] = useState<GalleryItem | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const loadGallery = useCallback(async (requestedPage = page) => {
    setLoading(true);
    setError("");
    const params = new URLSearchParams({ page: String(requestedPage), pageSize: String(pageSize), search, sortBy, direction });
    if (categoryFilter) params.set("category", categoryFilter);
    try {
      const response = await adminFetch(`/api/gallery?${params}`, { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Failed to load gallery items.");
      setItems(data.items || []);
      setCategories(data.categories || []);
      setPagination(data.pagination);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Could not load gallery. Check your connection and retry.");
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [categoryFilter, direction, page, pageSize, search, sortBy]);

  useEffect(() => {
    const timeout = window.setTimeout(() => void loadGallery(), 220);
    return () => window.clearTimeout(timeout);
  }, [loadGallery]);

  function handleOpenAdd() {
    setEditingItem(null);
    setImageUrl("");
    setImagePreview("");
    setCaption("");
    setCategory("General");
    setOrder(0);
    setFormError("");
    setIsDialogOpen(true);
  }

  function handleOpenEdit(item: GalleryItem) {
    setEditingItem(item);
    setImageUrl(item.imageUrl);
    setImagePreview("");
    setCaption(item.caption || "");
    setCategory(item.category || "General");
    setOrder(item.order || 0);
    setFormError("");
    setIsDialogOpen(true);
  }

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const localPreview = URL.createObjectURL(file);
    setImagePreview(localPreview);
    setUploading(true);
    setFormError("");

    try {
      if (!file.type.startsWith("image/")) throw new Error("Choose an image file to upload.");
      if (file.size > 10 * 1024 * 1024) throw new Error("Image must be 10 MB or smaller.");
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", "gallery");

      const res = await adminFetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        setFormError(data.error || "Failed to upload image");
        return;
      }

      setImageUrl(data.url);
    } catch (uploadError) {
      setFormError(uploadError instanceof Error ? uploadError.message : "Could not upload this image. Try again.");
    } finally {
      URL.revokeObjectURL(localPreview);
      setImagePreview("");
      setUploading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!imageUrl) {
      setFormError("Please upload or provide an image URL");
      return;
    }

    setFormError("");
    setFormLoading(true);

    try {
      const payload = {
        imageUrl,
        caption,
        category,
        order: Number(order),
      };

      const url = editingItem ? `/api/gallery/${editingItem._id}` : "/api/gallery";
      const method = editingItem ? "PATCH" : "POST";

      const res = await adminFetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        setFormError(data.error || "Failed to save gallery item");
        setFormLoading(false);
        return;
      }

      setIsDialogOpen(false);
      const nextPage = editingItem ? page : 1;
      setPage(nextPage);
      await loadGallery(nextPage);
    } catch {
      setFormError("An unexpected error occurred while saving item");
    } finally {
      setFormLoading(false);
    }
  }

  async function handleDeleteConfirm() {
    if (!deleteTarget) return;
    setDeleteLoading(true);

    try {
      const res = await adminFetch(`/api/gallery/${deleteTarget._id}`, {
        method: "DELETE",
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to delete gallery item.");
      }

      setDeleteTarget(null);
      const nextPage = items.length === 1 && page > 1 ? page - 1 : page;
      setPage(nextPage);
      await loadGallery(nextPage);
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Could not delete gallery item. Try again.");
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
            Gallery Media
          </h1>
          <p className="text-xs text-carbon/60 uppercase tracking-wider mt-1">
            Manage site gallery photography, site documentation & asset showcases
          </p>
        </div>
        <Button variant="primary" size="sm" onClick={handleOpenAdd}>
          <Plus className="size-3.5" />
          <span>Add Image</span>
        </Button>
      </div>

      {error && (
        <div role="alert" className="flex flex-col gap-3 border border-red-200 bg-red-50 p-3 text-xs text-red-700 sm:flex-row sm:items-center sm:justify-between">
          <AlertCircle className="size-4" />
          <span>{error}</span>
          <Button variant="outline" size="sm" onClick={() => void loadGallery()}>Retry</Button>
        </div>
      )}

      {!loading && !error && <TableControls search={search} onSearch={setSearch} sortBy={sortBy} onSortBy={setSortBy} sortOptions={[{ value: "createdAt", label: "Created date" }, { value: "caption", label: "Caption" }, { value: "category", label: "Category" }, { value: "order", label: "Display order" }]} direction={direction} onDirection={setDirection} filter={categoryFilter} onFilter={setCategoryFilter} filterOptions={[{ value: "", label: "All categories" }, ...categories.filter(Boolean).map((value) => ({ value, label: value }))]} />}

      {/* Media Grid */}
      {loading ? (
        <div aria-live="polite" className="flex min-h-40 items-center justify-center gap-3 border border-graphite/15 bg-surface text-sm text-carbon/65">
          <Loader2 className="size-5 animate-spin text-amber-deep" /> Loading gallery…
        </div>
      ) : error ? null : items.length === 0 ? (
        <div className="border border-graphite/15 bg-surface px-5 py-12 text-center">
          <ImageIcon className="size-8 text-carbon/30 mx-auto mb-2" />
          <p className="text-sm font-semibold text-carbon">{search ? "No matching gallery assets" : "No gallery assets yet"}</p>
          <p className="text-xs text-carbon/60 mt-1">
            {search ? "Adjust your search and try again." : "Add images to upload field photography to Cloudinary."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {items.map((item) => (
            <div
              key={item._id}
              className="border border-graphite/20 bg-surface overflow-hidden flex flex-col group transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-video bg-brand-deep/10">
                <Image
                  src={item.imageUrl}
                  alt={item.caption || "Gallery asset"}
                  fill
                  className="object-cover"
                  unoptimized
                />
                <div className="absolute top-2 left-2">
                  <Badge variant="outline" className="bg-surface/90 text-[10px]">
                    {item.category || "General"}
                  </Badge>
                </div>
              </div>

              <div className="p-3.5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold text-carbon line-clamp-2">
                    {item.caption || "(No caption provided)"}
                  </p>
                  <p className="text-[10px] text-carbon/50 mt-1">
                    Display order: {item.order}
                  </p>
                </div>

                <div className="mt-3 flex justify-end border-t border-graphite/10 pt-2.5"><RowActionsMenu actions={[{ label: "View details", onSelect: () => setDetailsTarget(item) }, { label: "Edit details", icon: <Edit2 className="size-4"/>, onSelect: () => handleOpenEdit(item) }, { label: "Delete image", icon: <Trash2 className="size-4"/>, onSelect: () => setDeleteTarget(item), destructive: true }]}/></div>
              </div>
            </div>
          ))}
        </div>
      )}
      {!loading && !error && <TablePagination page={page} totalPages={pagination.totalPages} total={pagination.total} onPage={setPage} pageSize={pageSize} onPageSize={setPageSize}/>}

      {/* Add / Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingItem ? "Edit Gallery Item" : "Add Image to Gallery"}
            </DialogTitle>
            <DialogDescription>
              Upload media to Cloudinary and set display categorizations.
            </DialogDescription>
          </DialogHeader>

          {formError && (
            <div className="mb-4 p-2.5 bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
              <AlertCircle className="size-4 shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Image Preview & Upload */}
            <div>
              <Label>Image Source *</Label>
              {imagePreview || imageUrl ? (
                <div className="mb-2 relative aspect-video border border-graphite/20 bg-brand-deep/10 overflow-hidden">
                  <Image
                    src={imagePreview || imageUrl}
                    alt="Upload Preview"
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
              ) : null}

              <div className="space-y-2">
                <p className="text-xs text-carbon/55">{imageUrl ? "Image is stored in Cloudinary. Upload another file to replace it." : "Choose an image file to upload it to Cloudinary."}</p>
                <label className="cursor-pointer inline-flex items-center gap-2 border border-graphite/20 px-3 py-2 text-xs font-semibold bg-surface hover:border-amber text-carbon">
                  <Upload className="size-3.5" />
                  <span>{uploading ? "Uploading..." : "Upload Image File"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(event) => { void handleFileSelect(event); event.currentTarget.value = ""; }}
                    disabled={uploading || formLoading}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            <div>
              <Label htmlFor="item-caption">Caption</Label>
              <Input
                id="item-caption"
                placeholder="Brief description of the work, location, or facility"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                disabled={formLoading}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="item-category">Category</Label>
                <Input
                  id="item-category"
                  placeholder="e.g. Construction, Infrastructure"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  disabled={formLoading}
                />
              </div>

              <div>
                <Label htmlFor="item-order">Display Order</Label>
                <Input
                  id="item-order"
                  type="number"
                  value={order}
                  onChange={(e) => setOrder(Number(e.target.value))}
                  disabled={formLoading}
                />
              </div>
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsDialogOpen(false)}
                disabled={formLoading}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="sm"
                disabled={formLoading || uploading}
              >
                {formLoading ? (
                  <>
                    <Loader2 className="size-3.5 animate-spin" />
                    <span>Saving...</span>
                  </>
                ) : editingItem ? (
                  "Update Item"
                ) : (
                  "Add to Gallery"
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={!!detailsTarget} onOpenChange={(open) => { if (!open) setDetailsTarget(null); }}><DialogContent className="max-w-xl" titleId="gallery-details-title"><DialogHeader><DialogTitle id="gallery-details-title">Gallery item details</DialogTitle><DialogDescription>Complete media record and image.</DialogDescription></DialogHeader>{detailsTarget ? <div className="space-y-4"><Image alt={detailsTarget.caption || "Gallery media"} className="max-h-72 w-full object-contain bg-brand-dark" height={480} src={detailsTarget.imageUrl} unoptimized width={960}/><dl className="grid gap-3 sm:grid-cols-2">{[["Caption", detailsTarget.caption || "No caption"], ["Category", detailsTarget.category || "General"], ["Display order", String(detailsTarget.order)], ["Created", new Date(detailsTarget.createdAt).toLocaleString()], ["Updated", new Date(detailsTarget.updatedAt).toLocaleString()], ["Image URL", detailsTarget.imageUrl]].map(([label, value]) => <div className="border border-carbon/10 bg-surface/70 p-3" key={label}><dt className="text-xs font-bold uppercase tracking-wide text-carbon/55">{label}</dt><dd className="mt-1 break-words text-sm">{value}</dd></div>)}</dl></div> : null}</DialogContent></Dialog>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        title="Delete Gallery Media"
        description="Are you sure you want to remove this image from the gallery? This action cannot be undone."
        confirmText="Yes, Delete Media"
        onConfirm={handleDeleteConfirm}
        isLoading={deleteLoading}
      />
    </div>
  );
}
