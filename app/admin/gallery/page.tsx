"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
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

interface GalleryItem {
  _id: string;
  imageUrl: string;
  caption?: string;
  category?: string;
  order: number;
  createdAt: string;
}

export default function AdminGalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Dialog state
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<GalleryItem | null>(null);
  const [imageUrl, setImageUrl] = useState("");
  const [caption, setCaption] = useState("");
  const [category, setCategory] = useState("General");
  const [order, setOrder] = useState<number>(0);

  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const [uploading, setUploading] = useState(false);

  // Delete state
  const [deleteTarget, setDeleteTarget] = useState<GalleryItem | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  async function refreshGallery() {
    setLoading(true);
    try {
      const res = await fetch("/api/gallery");
      const data = await res.json();
      if (res.ok) {
        setItems(data.items || []);
      }
    } catch {
      // Refresh error ignored
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let ignore = false;
    async function fetchGallery() {
      try {
        const res = await fetch("/api/gallery");
        const data = await res.json();
        if (!ignore) {
          if (!res.ok) {
            setError(data.error || "Failed to load gallery items");
          } else {
            setItems(data.items || []);
          }
        }
      } catch {
        if (!ignore) {
          setError("An unexpected error occurred while loading gallery");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    fetchGallery();
    return () => {
      ignore = true;
    };
  }, []);

  function handleOpenAdd() {
    setEditingItem(null);
    setImageUrl("");
    setCaption("");
    setCategory("General");
    setOrder(0);
    setFormError("");
    setIsDialogOpen(true);
  }

  function handleOpenEdit(item: GalleryItem) {
    setEditingItem(item);
    setImageUrl(item.imageUrl);
    setCaption(item.caption || "");
    setCategory(item.category || "General");
    setOrder(item.order || 0);
    setFormError("");
    setIsDialogOpen(true);
  }

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setFormError("");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        setFormError(data.error || "Failed to upload image");
        return;
      }

      setImageUrl(data.url);
    } catch {
      setFormError("An error occurred while uploading file");
    } finally {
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

      const res = await fetch(url, {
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
      await refreshGallery();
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
      const res = await fetch(`/api/gallery/${deleteTarget._id}`, {
        method: "DELETE",
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.error || "Failed to delete gallery item");
        setDeleteLoading(false);
        return;
      }

      setItems((prev) => prev.filter((i) => i._id !== deleteTarget._id));
      setDeleteTarget(null);
    } catch {
      alert("An unexpected error occurred");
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
        <div className="p-3 bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
          <AlertCircle className="size-4" />
          <span>{error}</span>
        </div>
      )}

      {/* Media Grid */}
      {loading ? (
        <div className="py-16 text-center text-xs uppercase tracking-widest text-carbon/50">
          Loading gallery items...
        </div>
      ) : items.length === 0 ? (
        <div className="border border-graphite/15 bg-paper p-12 text-center">
          <ImageIcon className="size-8 text-carbon/30 mx-auto mb-2" />
          <p className="text-sm font-semibold text-carbon">No gallery assets yet</p>
          <p className="text-xs text-carbon/60 mt-1">
            Click &quot;Add Image&quot; to upload photography or project field media.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {items.map((item) => (
            <div
              key={item._id}
              className="border border-graphite/20 bg-paper overflow-hidden flex flex-col group transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-video bg-graphite/10">
                <Image
                  src={item.imageUrl}
                  alt={item.caption || "Gallery asset"}
                  fill
                  className="object-cover"
                  unoptimized
                />
                <div className="absolute top-2 left-2">
                  <Badge variant="outline" className="bg-paper/90 text-[10px]">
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

                <div className="mt-3 pt-2.5 border-t border-graphite/10 flex items-center justify-end gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleOpenEdit(item)}
                    className="p-1.5 text-carbon hover:text-amber"
                    title="Edit details"
                  >
                    <Edit2 className="size-3.5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setDeleteTarget(item)}
                    className="p-1.5 text-red-600 hover:text-red-700 hover:bg-red-50"
                    title="Delete image"
                  >
                    <Trash2 className="size-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingItem ? "Edit Gallery Item" : "Add Image to Gallery"}
            </DialogTitle>
            <DialogDescription>
              Upload media to Vercel Blob and set display categorizations.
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
              {imageUrl ? (
                <div className="mb-2 relative aspect-video border border-graphite/20 bg-graphite/10 overflow-hidden">
                  <Image
                    src={imageUrl}
                    alt="Upload Preview"
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
              ) : null}

              <div className="space-y-2">
                <Input
                  type="text"
                  placeholder="https://... or upload from disk"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  disabled={formLoading}
                />
                <label className="cursor-pointer inline-flex items-center gap-2 border border-graphite/20 px-3 py-2 text-xs font-semibold bg-paper hover:border-amber text-carbon">
                  <Upload className="size-3.5" />
                  <span>{uploading ? "Uploading..." : "Upload Image File"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileSelect}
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
