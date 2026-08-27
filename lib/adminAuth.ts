const STORAGE_KEY = "gmic_admin_token";

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(STORAGE_KEY);
}

export function setToken(token: string) {
  window.localStorage.setItem(STORAGE_KEY, token);
}

export function clearToken() {
  window.localStorage.removeItem(STORAGE_KEY);
}

export function isLoggedIn(): boolean {
  return !!getToken();
}

/** fetch() wrapper that attaches the admin bearer token when present. */
export async function authFetch(input: string, init: RequestInit = {}) {
  const token = getToken();
  const headers = new Headers(init.headers);
  if (token) headers.set("Authorization", `Bearer ${token}`);
  const res = await fetch(input, { ...init, headers });
  if (res.status === 401) clearToken();
  return res;
}
