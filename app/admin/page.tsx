"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  FolderGit2,
  Image as ImageIcon,
  Users,
  ArrowUpRight,
  Plus,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface DashboardStats {
  totalProjects: number;
  publishedProjects: number;
  galleryCount: number;
  adminsCount: number;
  userRole?: string;
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({
    totalProjects: 0,
    publishedProjects: 0,
    galleryCount: 0,
    adminsCount: 0,
  });
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [loadAttempt, setLoadAttempt] = useState(0);

  useEffect(() => {
    async function loadStats() {
      setLoading(true);
      setLoadError("");
      try {
        const [meRes, projectsRes, publishedProjectsRes, galleryRes] = await Promise.all([
          fetch("/api/admin/me"),
          fetch("/api/content/project?page=1&pageSize=1"),
          fetch("/api/content/project?status=published&page=1&pageSize=1"),
          fetch("/api/content/gallery?page=1&pageSize=1"),
        ]);
        if (!meRes.ok || !projectsRes.ok || !publishedProjectsRes.ok || !galleryRes.ok) throw new Error("Could not load dashboard data.");

        let userRole = "admin";
        if (meRes.ok) {
          const meData = await meRes.json();
          userRole = meData.user?.role;
        }

        let totalP = 0;
        let pubP = 0;
        const projectsData = await projectsRes.json();
        totalP = projectsData.pagination?.total ?? 0;
        const publishedData = await publishedProjectsRes.json();
        pubP = publishedData.pagination?.total ?? 0;

        let totalG = 0;
        const galleryData = await galleryRes.json();
        totalG = galleryData.pagination?.total ?? 0;

        let totalA = 0;
        if (userRole === "super_admin") {
          const adminsRes = await fetch("/api/admin/users");
          if (!adminsRes.ok) throw new Error("Could not load administrator count.");
          const aData = await adminsRes.json();
          totalA = aData.pagination?.total ?? 0;
        }

        setStats({
          totalProjects: totalP,
          publishedProjects: pubP,
          galleryCount: totalG,
          adminsCount: totalA,
          userRole,
        });
      } catch (err) {
        setLoadError(err instanceof Error ? err.message : "Could not load dashboard data. Try again.");
      } finally {
        setLoading(false);
      }
    }

    loadStats();
  }, [loadAttempt]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-graphite/10">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-carbon uppercase font-heading">
            System Overview
          </h1>
          <p className="text-xs text-carbon/60 uppercase tracking-wider mt-1">
            M/s Md. Rakib Hasan · Content & Administration
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/admin/content/project">
            <Button variant="primary" size="sm">
              <Plus className="size-3.5" />
              <span>New Project</span>
            </Button>
          </Link>
          <Link href="/admin/content/gallery">
            <Button variant="outline" size="sm">
              <Plus className="size-3.5" />
              <span>Add Media</span>
            </Button>
          </Link>
        </div>
      </div>

      {loadError && <div role="alert" className="flex flex-col gap-3 border border-red-200 bg-red-50 p-4 text-sm text-red-700 sm:flex-row sm:items-center sm:justify-between"><span>{loadError}</span><Button variant="outline" size="sm" onClick={() => setLoadAttempt((attempt) => attempt + 1)}>Retry</Button></div>}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <div className="border border-graphite/15 bg-paper p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-carbon/60">
              Projects
            </span>
            <FolderGit2 className="size-5 text-amber" />
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-carbon font-heading">
              {loading ? <Loader2 className="size-6 animate-spin text-amber-deep" /> : stats.totalProjects}
            </span>
            <span className="text-xs text-carbon/60">
              ({stats.publishedProjects} published)
            </span>
          </div>
          <div className="mt-4 pt-3 border-t border-graphite/10">
            <Link
              href="/admin/content/project"
              className="text-xs font-semibold text-carbon hover:text-amber inline-flex items-center gap-1"
            >
              <span>Manage projects</span>
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </div>

        <div className="border border-graphite/15 bg-paper p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-carbon/60">
              Gallery Media
            </span>
            <ImageIcon className="size-5 text-amber" />
          </div>
          <div className="mt-4">
            <span className="text-3xl font-bold text-carbon font-heading">
              {loading ? <Loader2 className="size-6 animate-spin text-amber-deep" /> : stats.galleryCount}
            </span>
            <span className="text-xs text-carbon/60 ml-2">assets uploaded</span>
          </div>
          <div className="mt-4 pt-3 border-t border-graphite/10">
            <Link
              href="/admin/content/gallery"
              className="text-xs font-semibold text-carbon hover:text-amber inline-flex items-center gap-1"
            >
              <span>Manage media</span>
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </div>

        {stats.userRole === "super_admin" && (
          <div className="border border-graphite/15 bg-paper p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-carbon/60">
                Admin Team
              </span>
              <Users className="size-5 text-amber" />
            </div>
            <div className="mt-4">
              <span className="text-3xl font-bold text-carbon font-heading">
                {loading ? <Loader2 className="size-6 animate-spin text-amber-deep" /> : stats.adminsCount}
              </span>
              <span className="text-xs text-carbon/60 ml-2">
                active administrator accounts
              </span>
            </div>
            <div className="mt-4 pt-3 border-t border-graphite/10">
              <Link
                href="/admin/users"
                className="text-xs font-semibold text-carbon hover:text-amber inline-flex items-center gap-1"
              >
                <span>Manage admin team</span>
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Quick Directives */}
      <div className="border border-graphite/15 bg-paper p-6">
        <h2 className="text-sm font-bold uppercase tracking-wider text-carbon mb-2 font-heading">
          Publishing Workflow Guidelines
        </h2>
        <ul className="text-xs text-carbon/75 space-y-2 list-disc list-inside">
          <li>
            Projects saved as <strong>Draft</strong> are only visible within this
            admin portal. Switch status to <strong>Published</strong> to display
            them live on the public site.
          </li>
          <li>
            Uploaded images are stored securely on Cloudinary and optimized for
            low-latency public access.
          </li>
          <li>
            Passwords can be updated anytime under <strong>Settings</strong>.
            Changing your password will revoke previous login sessions for
            security.
          </li>
        </ul>
      </div>
    </div>
  );
}
