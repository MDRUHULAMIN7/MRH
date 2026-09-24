"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { UserPlus, Trash2, AlertCircle, Loader2 } from "lucide-react";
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
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface AdminUser {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export default function AdminUsersPage() {
  const router = useRouter();
  const [admins, setAdmins] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Add Admin Dialog state
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [addError, setAddError] = useState("");
  const [addLoading, setAddLoading] = useState(false);

  // Delete Admin Dialog state
  const [deleteTarget, setDeleteTarget] = useState<AdminUser | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  useEffect(() => {
    let ignore = false;
    async function initAdmins() {
      try {
        const meRes = await fetch("/api/admin/me");
        if (!meRes.ok) {
          router.push("/admin/login");
          return;
        }
        const meData = await meRes.json();
        if (meData.user?.role !== "super_admin") {
          router.push("/admin");
          return;
        }

        const res = await fetch("/api/admin/users");
        const data = await res.json();

        if (!ignore) {
          if (!res.ok) {
            setError(data.error || "Failed to load administrators");
          } else {
            setAdmins(data.admins || []);
          }
        }
      } catch {
        if (!ignore) {
          setError("An unexpected error occurred while loading admins");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    initAdmins();
    return () => {
      ignore = true;
    };
  }, [router]);

  async function handleAddAdmin(e: React.FormEvent) {
    e.preventDefault();
    setAddError("");
    setAddLoading(true);

    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newName,
          email: newEmail,
          password: newPassword,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setAddError(data.error || "Failed to create administrator");
        setAddLoading(false);
        return;
      }

      setAdmins((prev) => [data.user, ...prev]);
      setIsAddOpen(false);
      setNewName("");
      setNewEmail("");
      setNewPassword("");
    } catch {
      setAddError("An error occurred. Please try again.");
    } finally {
      setAddLoading(false);
    }
  }

  async function handleDeleteConfirm() {
    if (!deleteTarget) return;
    setDeleteLoading(true);

    try {
      const res = await fetch(`/api/admin/users/${deleteTarget.id}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Failed to delete administrator");
        setDeleteLoading(false);
        return;
      }

      setAdmins((prev) => prev.filter((a) => a.id !== deleteTarget.id));
      setDeleteTarget(null);
    } catch {
      alert("An unexpected error occurred while deleting administrator");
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
            Admin Team Management
          </h1>
          <p className="text-xs text-carbon/60 uppercase tracking-wider mt-1">
            Super Administrator Access · Add & remove content administrators
          </p>
        </div>
        <Button
          variant="primary"
          size="sm"
          onClick={() => {
            setAddError("");
            setIsAddOpen(true);
          }}
        >
          <UserPlus className="size-3.5" />
          <span>Add Admin</span>
        </Button>
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
          <AlertCircle className="size-4" />
          <span>{error}</span>
        </div>
      )}

      {/* Table */}
      {loading ? (
        <div className="py-16 text-center text-xs uppercase tracking-widest text-carbon/50">
          Loading administrators...
        </div>
      ) : admins.length === 0 ? (
        <div className="border border-graphite/15 bg-paper p-12 text-center">
          <p className="text-sm font-semibold text-carbon">
            No secondary administrators found
          </p>
          <p className="text-xs text-carbon/60 mt-1">
            Click &quot;Add Admin&quot; above to grant staff access to manage projects
            and gallery assets.
          </p>
        </div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Administrator</TableHead>
              <TableHead>Email Address</TableHead>
              <TableHead>Added On</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {admins.map((admin) => (
              <TableRow key={admin.id}>
                <TableCell className="font-semibold text-carbon">
                  {admin.name}
                </TableCell>
                <TableCell className="text-carbon/75">{admin.email}</TableCell>
                <TableCell className="text-carbon/60 text-xs">
                  {new Date(admin.createdAt).toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setDeleteTarget(admin)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50 p-1.5"
                    title="Delete admin account"
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      {/* Add Admin Dialog */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Administrator</DialogTitle>
            <DialogDescription>
              Create an admin account for staff to manage projects and gallery media.
            </DialogDescription>
          </DialogHeader>

          {addError && (
            <div className="mb-4 p-2.5 bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
              <AlertCircle className="size-4 shrink-0" />
              <span>{addError}</span>
            </div>
          )}

          <form onSubmit={handleAddAdmin} className="space-y-4">
            <div>
              <Label htmlFor="admin-name">Full Name</Label>
              <Input
                id="admin-name"
                required
                placeholder="e.g. Engr. Tanvir Ahmed"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                disabled={addLoading}
              />
            </div>

            <div>
              <Label htmlFor="admin-email">Email Address</Label>
              <Input
                id="admin-email"
                type="email"
                required
                placeholder="admin@mrh.com.bd"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                disabled={addLoading}
              />
            </div>

            <div>
              <Label htmlFor="admin-password">Password (min. 6 characters)</Label>
              <Input
                id="admin-password"
                type="password"
                required
                minLength={6}
                placeholder="••••••••"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                disabled={addLoading}
              />
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsAddOpen(false)}
                disabled={addLoading}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="sm"
                disabled={addLoading}
              >
                {addLoading ? (
                  <>
                    <Loader2 className="size-3.5 animate-spin" />
                    <span>Creating...</span>
                  </>
                ) : (
                  "Create Admin"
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
        title="Revoke Administrator Access"
        description={`Are you sure you want to delete ${deleteTarget?.name} (${deleteTarget?.email})? They will immediately lose access to this dashboard.`}
        confirmText="Yes, Delete Admin"
        onConfirm={handleDeleteConfirm}
        isLoading={deleteLoading}
      />
    </div>
  );
}
