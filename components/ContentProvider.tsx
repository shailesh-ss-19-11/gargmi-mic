"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { DEFAULT_CONTENT, type SiteContent } from "@/lib/default-content";
import { stones as defaultStones, categories as defaultCategories, type Stone } from "@/lib/stones-data";

export type Catalog = { stones: Stone[]; categories: typeof defaultCategories };

type ContentContextValue = {
  content: SiteContent;
  catalog: Catalog;
  /** Blob-store keys that have an admin-uploaded image override. */
  overriddenImageKeys: Set<string>;
  loading: boolean;
  refresh: () => void;
};

const DEFAULT_CATALOG: Catalog = { stones: defaultStones, categories: defaultCategories };

const ContentContext = createContext<ContentContextValue>({
  content: DEFAULT_CONTENT,
  catalog: DEFAULT_CATALOG,
  overriddenImageKeys: new Set(),
  loading: true,
  refresh: () => {},
});

export function useContent() {
  return useContext(ContentContext);
}

export default function ContentProvider({ children }: { children: React.ReactNode }) {
  const [content, setContent] = useState<SiteContent>(DEFAULT_CONTENT);
  const [catalog, setCatalog] = useState<Catalog>(DEFAULT_CATALOG);
  const [overriddenImageKeys, setOverriddenImageKeys] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  const load = useCallback(() => {
    Promise.allSettled([
      fetch("/.netlify/functions/content-get").then((r) => (r.ok ? r.json() : null)),
      fetch("/.netlify/functions/catalog-get").then((r) => (r.ok ? r.json() : null)),
      fetch("/.netlify/functions/image-index").then((r) => (r.ok ? r.json() : null)),
    ]).then(([contentResult, catalogResult, indexResult]) => {
      if (contentResult.status === "fulfilled" && contentResult.value) setContent(contentResult.value);
      if (catalogResult.status === "fulfilled" && catalogResult.value) setCatalog(catalogResult.value);
      if (indexResult.status === "fulfilled" && indexResult.value?.keys) {
        setOverriddenImageKeys(new Set(indexResult.value.keys as string[]));
      }
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <ContentContext.Provider value={{ content, catalog, overriddenImageKeys, loading, refresh: load }}>
      {children}
    </ContentContext.Provider>
  );
}
