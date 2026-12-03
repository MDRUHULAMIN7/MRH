"use client";

import React, { useEffect, useState } from "react";
import { KeyRound, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { adminFetch } from "@/lib/admin-fetch";

type SiteTheme = { darkStart: string; darkEnd: string; lightSurface: string };
const DEFAULT_SITE_THEME: SiteTheme = { darkStart: "#103A2A", darkEnd: "#08271D", lightSurface: "#F8F6EF" };

export default function AdminSettingsPage() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [theme, setTheme] = useState<SiteTheme>(DEFAULT_SITE_THEME);
  const [themeLoading, setThemeLoading] = useState(true);
  const [themeSaving, setThemeSaving] = useState(false);
  const [themeError, setThemeError] = useState("");
  const [themeSuccess, setThemeSuccess] = useState("");

  useEffect(() => {
    let active = true;
    void adminFetch("/api/admin/settings/theme", { cache: "no-store" })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Could not load site theme.");
        if (active && data.theme) setTheme(data.theme);
      })
      .catch((loadError) => {
        if (active) setThemeError(loadError instanceof Error ? loadError.message : "Could not load site theme.");
      })
      .finally(() => { if (active) setThemeLoading(false); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--mrh-dark-start", theme.darkStart);
    root.style.setProperty("--mrh-dark-end", theme.darkEnd);
    root.style.setProperty("--mrh-light-surface", theme.lightSurface);
  }, [theme]);

  async function handleThemeSave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setThemeSaving(true);
    setThemeError("");
    setThemeSuccess("");
    try {
      const response = await adminFetch("/api/admin/settings/theme", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(theme),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not save site theme.");
      setTheme(data.theme);
      window.dispatchEvent(new CustomEvent("mrh-theme-change", { detail: data.theme }));
      setThemeSuccess("Website background colors saved.");
    } catch (saveError) {
      setThemeError(saveError instanceof Error ? saveError.message : "Could not save site theme.");
    } finally {
      setThemeSaving(false);
    }
  }

  async function handlePasswordChange(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (newPassword.length < 6) {
      setError("New password must be at least 6 characters");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("New passwords do not match");
      return;
    }

    setLoading(true);

    try {
      const res = await adminFetch("/api/admin/me/password", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword,
          newPassword,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to change password");
        setLoading(false);
        return;
      }

      setSuccess(
        "Your password has been changed successfully. Other active login sessions have been invalidated.",
      );
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-4xl space-y-6">
      {/* Header */}
      <div className="pb-4 border-b border-graphite/10">
        <h1 className="text-2xl font-bold tracking-tight text-carbon uppercase font-heading">
          Account Security Settings
        </h1>
        <p className="text-xs text-carbon/60 uppercase tracking-wider mt-1">
          Manage your credentials and authentication security
        </p>
      </div>

      <section className="border border-graphite/15 bg-surface p-6 sm:p-8" aria-labelledby="site-theme-title">
        <div className="mb-6 border-b border-graphite/10 pb-4">
          <h2 id="site-theme-title" className="font-heading text-base font-bold uppercase text-carbon">Website background theme</h2>
          <p className="mt-2 text-sm leading-6 text-carbon/65">Set the dark green gradient and off-white page surface for the public site and dashboard. Text and amber accents stay unchanged.</p>
        </div>
        {themeError && <div role="alert" className="mb-4 border border-red-200 bg-red-50 p-3 text-sm text-red-700">{themeError}</div>}
        {themeSuccess && <div role="status" className="mb-4 border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">{themeSuccess}</div>}
        <form className="space-y-5" onSubmit={handleThemeSave}>
          <div className="grid gap-4 sm:grid-cols-3">
            {([
              ["Gradient start", "darkStart"],
              ["Gradient end", "darkEnd"],
              ["Off-white surface", "lightSurface"],
            ] as const).map(([label, key]) => <label className="grid gap-2 text-xs font-semibold text-carbon" key={key}>{label}<span className="flex min-h-12 items-center gap-3 border border-graphite/20 bg-surface px-3"><input aria-label={label} className="size-8 cursor-pointer border-0 bg-transparent p-0" disabled={themeLoading || themeSaving} onChange={(event) => setTheme((current) => ({ ...current, [key]: event.target.value.toUpperCase() }))} type="color" value={theme[key]}/><span className="font-mono text-sm">{theme[key]}</span></span></label>)}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div aria-label="Website color preview" className="h-12 min-w-52 flex-1 border border-carbon/15" style={{ background: `linear-gradient(135deg, ${theme.darkStart} 0%, ${theme.darkEnd} 100%)` }} />
            <div aria-hidden="true" className="h-12 w-24 border border-carbon/15" style={{ backgroundColor: theme.lightSurface }} />
            <Button type="submit" variant="primary" size="sm" disabled={themeLoading || themeSaving}>{themeSaving ? <><Loader2 className="size-4 animate-spin"/> Saving…</> : "Save website colors"}</Button>
          </div>
        </form>
      </section>

      {/* Change Password Card */}
      <div className="border border-graphite/15 bg-surface p-6 sm:p-8">
        <div className="flex items-center gap-2.5 mb-6 pb-4 border-b border-graphite/10">
          <KeyRound className="size-5 text-amber" />
          <h2 className="text-base font-bold text-carbon font-heading uppercase">
            Change Password
          </h2>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
            <AlertCircle className="size-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="mb-6 p-3 bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-start gap-2.5">
            <CheckCircle2 className="size-4 shrink-0 mt-0.5 text-emerald-600" />
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handlePasswordChange} className="space-y-4">
          <div>
            <Label htmlFor="current-password">Current Password</Label>
            <Input
              id="current-password"
              type="password"
              required
              placeholder="••••••••"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              disabled={loading}
            />
          </div>

          <div>
            <Label htmlFor="new-password">New Password (min. 6 characters)</Label>
            <Input
              id="new-password"
              type="password"
              required
              minLength={6}
              placeholder="••••••••"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              disabled={loading}
            />
          </div>

          <div>
            <Label htmlFor="confirm-password">Confirm New Password</Label>
            <Input
              id="confirm-password"
              type="password"
              required
              minLength={6}
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={loading}
            />
          </div>

          <div className="pt-2">
            <Button
              type="submit"
              variant="primary"
              size="sm"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="size-3.5 animate-spin" />
                  <span>Updating Password...</span>
                </>
              ) : (
                "Update Password"
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
