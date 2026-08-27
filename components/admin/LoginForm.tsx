"use client";
import { useState } from "react";
import { setToken } from "@/lib/adminAuth";

export default function LoginForm({ onLoggedIn }: { onLoggedIn: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/.netlify/functions/auth-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        setError(res.status === 401 ? "That doesn't match." : body?.error || `Request failed (${res.status}).`);
        return;
      }
      const { token } = await res.json();
      setToken(token);
      onLoggedIn();
    } catch {
      setError("Could not reach the admin service. Is it running?");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-100 px-5">
      <form onSubmit={submit} className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-lg font-extrabold text-stone-900 mb-1">GMIC Admin</h1>
        <p className="text-stone-500 text-sm mb-6">Sign in to edit site content, catalog and images.</p>
        <label className="block mb-4">
          <span className="block text-xs font-semibold text-stone-500 mb-1">Name</span>
          <input
            type="password"
            autoFocus
            placeholder="Enter your name"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-stone-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-emerald-500"
          />
        </label>
        {error && <p className="text-red-500 text-xs mb-4">{error}</p>}
        <button
          type="submit"
          disabled={busy || !password}
          className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold rounded-lg text-sm transition-colors"
        >
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}
