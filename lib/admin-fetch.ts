"use client";

let refreshInFlight: Promise<boolean> | null = null;
let refreshVersion = 0;

async function refreshSession() {
  try {
    const response = await fetch("/api/auth/refresh", { method: "POST", credentials: "same-origin" });
    return response.ok;
  } catch {
    return false;
  }
}

export async function adminFetch(input: RequestInfo | URL, init: RequestInit = {}) {
  const observedRefreshVersion = refreshVersion;
  const options = { ...init, credentials: init.credentials ?? "same-origin" as RequestCredentials };
  const response = await fetch(input, options);
  const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
  if (response.status !== 401 || url.includes("/api/auth/")) return response;

  if (observedRefreshVersion !== refreshVersion) return fetch(input, options);

  if (!refreshInFlight) {
    refreshInFlight = refreshSession().then((refreshed) => {
      if (refreshed) refreshVersion += 1;
      return refreshed;
    }).finally(() => { refreshInFlight = null; });
  }
  if (!await refreshInFlight) return response;
  return fetch(input, options);
}
