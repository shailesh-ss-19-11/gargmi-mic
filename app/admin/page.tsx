"use client";
import { useEffect, useState } from "react";
import { DEFAULT_CONTENT, type SiteContent } from "@/lib/default-content";
import { stones as defaultStones, categories as defaultCategories } from "@/lib/stones-data";
import type { Catalog } from "@/components/ContentProvider";
import { authFetch, clearToken, isLoggedIn } from "@/lib/adminAuth";
import LoginForm from "@/components/admin/LoginForm";
import SiteSettingsEditor from "@/components/admin/SiteSettingsEditor";
import ServicesEditor from "@/components/admin/ServicesEditor";
import ProductsEditor from "@/components/admin/ProductsEditor";
import PreciousEditor from "@/components/admin/PreciousEditor";
import ContactFooterEditor from "@/components/admin/ContactFooterEditor";
import CatalogEditor from "@/components/admin/CatalogEditor";

const TABS = ["Site Settings", "Services", "Products", "Precious Stones", "Contact & Footer", "Stones Catalog"] as const;
type Tab = (typeof TABS)[number];

export default function AdminPage() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [checkedAuth, setCheckedAuth] = useState(false);
  const [tab, setTab] = useState<Tab>("Site Settings");
  const [content, setContent] = useState<SiteContent>(DEFAULT_CONTENT);
  const [catalog, setCatalog] = useState<Catalog>({ stones: defaultStones, categories: defaultCategories });
  const [loaded, setLoaded] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");

  useEffect(() => {
    // Deliberately synchronous: localStorage isn't available during static-export
    // prerendering, so this one-time check has to happen post-mount to avoid a
    // hydration mismatch between the logged-out and logged-in views.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoggedIn(isLoggedIn());
    setCheckedAuth(true);
  }, []);

  useEffect(() => {
    if (!loggedIn) return;
    Promise.all([
      fetch("/.netlify/functions/content-get").then((r) => (r.ok ? r.json() : null)),
      fetch("/.netlify/functions/catalog-get").then((r) => (r.ok ? r.json() : null)),
    ]).then(([c, cat]) => {
      if (c) setContent(c);
      if (cat) setCatalog(cat);
      setLoaded(true);
    });
  }, [loggedIn]);

  const saveContent = async () => {
    setSaveStatus("saving");
    const res = await authFetch("/.netlify/functions/content-save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(content),
    });
    setSaveStatus(res.ok ? "saved" : "error");
  };

  const saveCatalog = async () => {
    setSaveStatus("saving");
    const res = await authFetch("/.netlify/functions/catalog-save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(catalog),
    });
    setSaveStatus(res.ok ? "saved" : "error");
  };

  const handleSave = tab === "Stones Catalog" ? saveCatalog : saveContent;

  if (!checkedAuth) return null;
  if (!loggedIn) return <LoginForm onLoggedIn={() => setLoggedIn(true)} />;

  return (
    <div className="min-h-screen bg-stone-100">
      <header className="sticky top-0 z-10 bg-white border-b border-stone-200 px-5 py-3 flex items-center justify-between">
        <h1 className="font-extrabold text-stone-900 text-sm">GMIC Admin</h1>
        <div className="flex items-center gap-3">
          {saveStatus === "saved" && <span className="text-xs text-emerald-600">Saved ✓</span>}
          {saveStatus === "error" && <span className="text-xs text-red-500">Save failed</span>}
          <button
            onClick={handleSave}
            disabled={!loaded || saveStatus === "saving"}
            className="text-xs px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold"
          >
            {saveStatus === "saving" ? "Saving…" : "Save changes"}
          </button>
          <button
            onClick={() => {
              clearToken();
              setLoggedIn(false);
            }}
            className="text-xs text-stone-400 hover:text-stone-700"
          >
            Log out
          </button>
        </div>
      </header>

      <nav className="bg-white border-b border-stone-200 px-5 flex gap-1 overflow-x-auto">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => {
              setTab(t);
              setSaveStatus("idle");
            }}
            className={`px-3 py-2.5 text-xs font-semibold whitespace-nowrap border-b-2 transition-colors ${
              tab === t ? "border-emerald-600 text-emerald-700" : "border-transparent text-stone-400 hover:text-stone-700"
            }`}
          >
            {t}
          </button>
        ))}
      </nav>

      <main className="max-w-3xl mx-auto px-5 py-8">
        {!loaded ? (
          <p className="text-sm text-stone-400">Loading current content…</p>
        ) : (
          <>
            {tab === "Site Settings" && <SiteSettingsEditor content={content} onChange={setContent} />}
            {tab === "Services" && <ServicesEditor content={content} onChange={setContent} />}
            {tab === "Products" && <ProductsEditor content={content} onChange={setContent} />}
            {tab === "Precious Stones" && <PreciousEditor content={content} onChange={setContent} />}
            {tab === "Contact & Footer" && <ContactFooterEditor content={content} onChange={setContent} />}
            {tab === "Stones Catalog" && <CatalogEditor catalog={catalog} onChange={setCatalog} />}
          </>
        )}
      </main>
    </div>
  );
}
