"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { adminFetch } from "@/lib/admin-fetch";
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
import { TableControls, TablePagination } from "@/components/admin/table-controls";
import { useTableQuery } from "@/lib/use-table-query";
import { RowActionsMenu } from "@/components/admin/row-actions-menu";

type Pagination = { page: number; pageSize: number; total: number; totalPages: number };

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "super_admin" | "admin";
  createdAt: string;
  updatedAt: string;
}

export default function AdminUsersPage() {
  const router = useRouter();
  const [admins, setAdmins] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { search, sortBy, direction, page, pageSize, setSearch, setSortBy, setDirection, setPage, setPageSize } = useTableQuery(10);
  const [pagination, setPagination] = useState<Pagination>({ page: 1, pageSize: 10, total: 0, totalPages: 0 });

  // Add Admin Dialog state
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [addError, setAddError] = useState("");
  const [addLoading, setAddLoading] = useState(false);

  // Delete Admin Dialog state
  const [deleteTarget, setDeleteTarget] = useState<AdminUser | null>(null);
  const [detailsTarget, setDetailsTarget] = useState<AdminUser | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const loadAdmins = useCallback(async (requestedPage = page) => {
    setLoading(true);
    setError("");
    const params = new URLSearchParams({ page: String(requestedPage), pageSize: String(pageSize), search, sortBy, direction });
    try {
      const response = await adminFetch(`/api/admin/users?${params}`, { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not load administrators.");
      setAdmins(data.admins || []);
      setPagination(data.pagination);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Could not load administrators. Try again.");
      setAdmins([]);
    } finally {
      setLoading(false);
    }
  }, [direction, page, pageSize, search, sortBy]);

  useEffect(() => {
    const timeout = window.setTimeout(() => void loadAdmins(), 220);
    return () => window.clearTimeout(timeout);
  }, [loadAdmins]);

  useEffect(() => {
    let ignore = false;
    async function initAdmins() {
      try {
        const meRes = await adminFetch("/api/admin/me");
        if (!meRes.ok) {
          router.push("/admin/login");
          return;
        }
        const meData = await meRes.json();
        if (meData.user?.role !== "super_admin") {
          router.push("/admin");
          return;
        }

      } catch {
        if (!ignore) {
          setError("Could not verify admin access. Try again.");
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
      const res = await adminFetch("/api/admin/users", {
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

      setIsAddOpen(false);
      setNewName("");
      setNewEmail("");
      setNewPassword("");
      setPage(1);
      await loadAdmins(1);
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
      const res = await adminFetch(`/api/admin/users/${deleteTarget.id}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to delete administrator.");
      }

      const nextPage = admins.length === 1 && page > 1 ? page - 1 : page;
      setPage(nextPage);
      await loadAdmins(nextPage);
      setDeleteTarget(null);
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Could not delete administrator. Try again.");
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
        <div role="alert" className="flex flex-col gap-3 border border-red-200 bg-red-50 p-3 text-xs text-red-700 sm:flex-row sm:items-center sm:justify-between">
          <AlertCircle className="size-4" />
          <span>{error}</span>
          <Button variant="outline" size="sm" onClick={() => void loadAdmins()}>Retry</Button>
        </div>
      )}

      {!loading && !error && <TableControls search={search} onSearch={setSearch} sortBy={sortBy} onSortBy={setSortBy} sortOptions={[{ value: "createdAt", label: "Added date" }, { value: "name", label: "Name" }, { value: "email", label: "Email" }]} direction={direction} onDirection={setDirection} filter="" onFilter={() => {}} />}

      {/* Table */}
      {loading ? (
        <div aria-live="polite" className="flex min-h-40 items-center justify-center gap-3 border border-graphite/15 bg-surface text-sm text-carbon/65">
          <Loader2 className="size-5 animate-spin text-amber-deep" /> Loading administrators…
        </div>
      ) : error ? null : admins.length === 0 ? (
        <div className="border border-graphite/15 bg-surface px-5 py-12 text-center">
          <p className="text-sm font-semibold text-carbon">
            {search ? "No matching administrators" : "No secondary administrators found"}
          </p>
          <p className="text-xs text-carbon/60 mt-1">
            {search ? "Adjust the search and try again." : "Add an administrator to grant staff access to manage projects and gallery assets."}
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
                <TableCell className="text-right"><RowActionsMenu actions={[{ label: "View details", onSelect: () => setDetailsTarget(admin) }, { label: "Delete administrator", icon: <Trash2 className="size-4"/>, onSelect: () => setDeleteTarget(admin), destructive: true }]}/></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
      {!loading && !error && <TablePagination page={page} totalPages={pagination.totalPages} total={pagination.total} onPage={setPage} pageSize={pageSize} onPageSize={setPageSize}/>}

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
      <Dialog open={!!detailsTarget} onOpenChange={(open) => { if (!open) setDetailsTarget(null); }}><DialogContent className="max-w-md" titleId="admin-details-title"><DialogHeader><DialogTitle id="admin-details-title">Administrator details</DialogTitle><DialogDescription>Account information available to this dashboard.</DialogDescription></DialogHeader>{detailsTarget ? <dl className="grid gap-3">{[["Name", detailsTarget.name], ["Email", detailsTarget.email], ["Role", detailsTarget.role.replace("_", " ")], ["Added", new Date(detailsTarget.createdAt).toLocaleString()], ["Updated", new Date(detailsTarget.updatedAt).toLocaleString()]].map(([label, value]) => <div className="border border-carbon/10 bg-surface/70 p-3" key={label}><dt className="text-xs font-bold uppercase tracking-wide text-carbon/55">{label}</dt><dd className="mt-1 break-words text-sm">{value}</dd></div>)}</dl> : null}</DialogContent></Dialog>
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
