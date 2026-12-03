"use client";

import React, { useEffect, useState } from "react";
import { Suspense } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  FolderGit2,
  Image as ImageIcon,
  Users,
  KeyRound,
  Award,
  Package,
  Building2,
  FileText,
  Newspaper,
  Mail,
  ClipboardList,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { adminFetch } from "@/lib/admin-fetch";

interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: "super_admin" | "admin";
}

export default function AdminLayout({
  children,
}: {
  readonly children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const isLoginPage = pathname === "/admin/login";

  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(!isLoginPage);
  const [authError, setAuthError] = useState("");
  const [authAttempt, setAuthAttempt] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (isLoginPage) return;

    let ignore = false;
    async function fetchMe() {
      setLoading(true);
      setAuthError("");
      try {
        const res = await adminFetch("/api/admin/me");
        if (!ignore && res.ok) {
          const data = await res.json();
          setUser(data.user);
        } else if (!ignore && res.status === 401) {
          router.push("/admin/login");
        } else if (!ignore) {
          throw new Error("Could not verify your admin session.");
        }
      } catch {
        if (!ignore) setAuthError("Could not connect to the admin service. Check your connection and retry.");
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    fetchMe();
    return () => {
      ignore = true;
    };
  }, [authAttempt, isLoginPage, router, pathname]);

  async function handleLogout() {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // Ignore network errors on logout
    }
    router.push("/admin/login");
    router.refresh();
  }

  if (isLoginPage) {
    return <>{children}</>;
  }

  const navItems = [
    {
      href: "/admin",
      label: "Dashboard",
      icon: LayoutDashboard,
      active: pathname === "/admin",
    },
    {
      href: "/admin/content/project",
      label: "Projects",
      icon: FolderGit2,
      active: pathname.startsWith("/admin/content/project"),
    },
    {
      href: "/admin/content/gallery",
      label: "Gallery",
      icon: ImageIcon,
      active: pathname.startsWith("/admin/content/gallery"),
    },
    { href: "/admin/content/product", label: "Products", icon: Package, active: pathname.startsWith("/admin/content/product") },
    { href: "/admin/content/certificate", label: "Certificates", icon: Award, active: pathname.startsWith("/admin/content/certificate") },
    { href: "/admin/content/client", label: "Our Clients", icon: Building2, active: pathname.startsWith("/admin/content/client") },
    { href: "/admin/content/tender", label: "Notice / Tender", icon: FileText, active: pathname.startsWith("/admin/content/tender") },
    { href: "/admin/content/blog", label: "Blog", icon: Newspaper, active: pathname.startsWith("/admin/content/blog") },
    { href: "/admin/content/contact", label: "Contact Messages", icon: Mail, active: pathname.startsWith("/admin/content/contact") },
    { href: "/admin/quotations", label: "Quotation Requests", icon: ClipboardList, active: pathname.startsWith("/admin/quotations") },
    ...(user?.role === "super_admin"
      ? [
          {
            href: "/admin/users",
            label: "Admins",
            icon: Users,
            active: pathname.startsWith("/admin/users"),
          },
        ]
      : []),
    {
      href: "/admin/settings",
      label: "Settings",
      icon: KeyRound,
      active: pathname.startsWith("/admin/settings"),
    },
  ];

  return (
    <div className="min-h-screen bg-canvas text-carbon flex flex-col md:flex-row">
      {/* Mobile Top Header */}
      <div className="md:hidden flex items-center justify-between border-b border-graphite/20 bg-carbon text-paper px-4 py-3">
        <span className="font-heading font-bold text-sm uppercase tracking-wider text-amber">
          MRH Admin
        </span>
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-1 text-paper hover:text-amber"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex h-[100dvh] w-[min(18rem,86vw)] flex-col overflow-y-auto bg-carbon text-paper transition-transform duration-300 ease-out md:static md:h-auto md:w-64 md:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6 border-b border-graphite/40">
          <Link href="/admin" className="block">
            <span className="font-heading font-extrabold text-base uppercase tracking-wider text-paper">
              M/s Md. Rakib Hasan
            </span>
            <span className="block text-[10px] uppercase font-bold tracking-widest text-amber mt-0.5">
              Control Panel
            </span>
          </Link>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                  item.active
                    ? "bg-amber text-carbon font-extrabold"
                    : "text-steel hover:bg-graphite hover:text-paper"
                }`}
              >
                <Icon className="size-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-graphite/40">
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 w-full py-2 text-xs text-steel hover:text-paper uppercase tracking-wider font-semibold transition-colors"
          >
            <span>View Public Site</span>
            <span className="text-amber text-sm">↗</span>
          </Link>
        </div>
      </aside>

      {/* Backdrop for mobile */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 transition-opacity duration-300 md:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar */}
        <header className="flex min-h-16 items-center justify-between gap-3 border-b border-graphite/15 bg-paper px-3 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-widest text-carbon/50">
              Admin Portal
            </span>
          </div>

          <div className="flex min-w-0 items-center gap-2 sm:gap-4">
            {user ? (
              <div className="flex items-center gap-3">
                <div className="text-right hidden sm:block">
                  <div className="text-xs font-bold text-carbon">{user.name}</div>
                  <div className="text-[10px] text-carbon/50">{user.email}</div>
                </div>
                <Badge
                  variant={user.role === "super_admin" ? "super_admin" : "admin"}
                >
                  {user.role === "super_admin" ? "Super Admin" : "Admin"}
                </Badge>
              </div>
            ) : null}

            <Link
              href="/admin/settings"
              className="text-xs font-semibold text-carbon/70 hover:text-amber hidden sm:flex items-center gap-1 transition-colors"
            >
              <KeyRound className="size-3.5" />
              <span>Change Password</span>
            </Link>

            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="border-graphite/20 hover:border-red-600 hover:bg-red-50 hover:text-red-600 text-xs"
            >
              <LogOut className="size-3.5" />
              <span>Logout</span>
            </Button>
          </div>
        </header>

        {/* Content Body */}
          <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6 md:p-8">
          {loading ? (
            <div aria-live="polite" className="flex min-h-56 items-center justify-center gap-3 text-sm text-carbon/60">
              <span className="size-5 animate-spin rounded-full border-2 border-amber-deep/25 border-t-amber-deep" aria-hidden="true" />
              Loading admin dashboard…
            </div>
          ) : authError ? (
            <div role="alert" className="mx-auto flex max-w-lg flex-col items-center gap-4 border border-red-200 bg-red-50 p-6 text-center text-sm text-red-700">
              <span>{authError}</span>
              <Button variant="outline" size="sm" onClick={() => setAuthAttempt((attempt) => attempt + 1)}>Retry</Button>
            </div>
          ) : (
            <Suspense fallback={<div aria-live="polite" className="flex min-h-56 items-center justify-center text-sm text-carbon/60">Loading admin data…</div>}>{children}</Suspense>
          )}
        </main>
      </div>
    </div>
  );
}
