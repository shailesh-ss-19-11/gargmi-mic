"use client";
import { useMemo, useState } from "react";
import type { Stone } from "@/lib/stones-data";
import type { Catalog } from "@/components/ContentProvider";
import { TextField, TextAreaField, StringListField, ImageField } from "./fields";
import ArrayEditor from "./ArrayEditor";

type Props = {
  catalog: Catalog;
  onChange: (catalog: Catalog) => void;
};

const CATEGORY_OPTIONS: Stone["category"][] = ["precious", "semi-precious", "mineral", "rock", "rudraksha", "bracelet", "decorative"];

function slugify(name: string) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function CatalogEditor({ catalog, onChange }: Props) {
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (!search.trim()) return catalog.stones;
    const q = search.toLowerCase();
    return catalog.stones.filter((s) => s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q) || s.category.includes(q));
  }, [catalog.stones, search]);

  const updateStone = (id: string, patch: Partial<Stone>) => {
    onChange({ ...catalog, stones: catalog.stones.map((s) => (s.id === id ? { ...s, ...patch } : s)) });
  };
  const removeStone = (id: string) => {
    onChange({ ...catalog, stones: catalog.stones.filter((s) => s.id !== id) });
  };
  const addStone = () => {
    const name = "New Stone";
    let id = slugify(name);
    let n = 1;
    while (catalog.stones.some((s) => s.id === id)) id = `${slugify(name)}-${++n}`;
    const stone: Stone = {
      id,
      name,
      moq: "",
      color: "",
      description: "",
      category: "mineral",
      gradient: "from-stone-400 via-gray-500 to-stone-700",
      textColor: "text-white",
      emoji: "💎",
      properties: [],
    };
    onChange({ ...catalog, stones: [stone, ...catalog.stones] });
    setExpanded(id);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-base font-extrabold text-stone-900">Stones Catalog ({catalog.stones.length} items)</h2>
        <button type="button" onClick={addStone} className="text-xs px-3 py-1.5 rounded-full bg-stone-800 text-white font-semibold hover:bg-stone-900">
          + Add stone
        </button>
      </div>

      <input
        type="text"
        placeholder="Search by name, id or category…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full mb-4 border border-stone-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-500"
      />

      <p className="text-xs text-stone-400 mb-3">Showing {filtered.length} of {catalog.stones.length}</p>

      <div className="space-y-2 mb-10">
        {filtered.map((s) => {
          const isOpen = expanded === s.id;
          return (
            <div key={s.id} className="border border-stone-200 rounded-xl bg-white overflow-hidden">
              <button
                type="button"
                onClick={() => setExpanded(isOpen ? null : s.id)}
                className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <span className="text-lg flex-shrink-0">{s.emoji}</span>
                  <span className="text-sm font-semibold text-stone-800 truncate">{s.name}</span>
                  <span className="text-[10px] uppercase tracking-wide text-stone-400 flex-shrink-0">{s.category}</span>
                </span>
                <span className="text-stone-400 text-xs flex-shrink-0">{isOpen ? "Close ▲" : "Edit ▼"}</span>
              </button>

              {isOpen && (
                <div className="px-4 pb-4 border-t border-stone-100 pt-4">
                  <ImageField label="Photo" imgKey={`stone-${s.id}`} previewSrc={`/assets/stones-images/${s.id}.png`} />
                  <div className="grid sm:grid-cols-2 gap-x-4">
                    <TextField label="Name" value={s.name} onChange={(v) => updateStone(s.id, { name: v })} />
                    <TextField label="MOQ" value={s.moq} onChange={(v) => updateStone(s.id, { moq: v })} />
                    <TextField label="Color" value={s.color} onChange={(v) => updateStone(s.id, { color: v })} />
                    <TextField label="Emoji" value={s.emoji} onChange={(v) => updateStone(s.id, { emoji: v })} />
                    <label className="block mb-3">
                      <span className="block text-xs font-semibold text-stone-500 mb-1">Category</span>
                      <select
                        value={s.category}
                        onChange={(e) => updateStone(s.id, { category: e.target.value as Stone["category"] })}
                        className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm"
                      >
                        {CATEGORY_OPTIONS.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </label>
                  </div>
                  <TextAreaField label="Description" value={s.description} onChange={(v) => updateStone(s.id, { description: v })} />
                  <StringListField label="Properties" value={s.properties ?? []} onChange={(v) => updateStone(s.id, { properties: v })} rows={3} />
                  <div className="grid sm:grid-cols-2 gap-x-4">
                    <TextField label="Gradient class (advanced, Tailwind)" value={s.gradient} onChange={(v) => updateStone(s.id, { gradient: v })} />
                    <TextField label="Text color class (advanced, Tailwind)" value={s.textColor} onChange={(v) => updateStone(s.id, { textColor: v })} />
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-[10px] text-stone-400">ID: {s.id}</span>
                    <button type="button" onClick={() => removeStone(s.id)} className="text-xs text-red-500 hover:underline">
                      Remove stone
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
        {filtered.length === 0 && <p className="text-xs text-stone-400">No stones match &ldquo;{search}&rdquo;.</p>}
      </div>

      <ArrayEditor
        title="Categories"
        items={catalog.categories}
        onChange={(categories) => onChange({ ...catalog, categories })}
        newItem={() => ({ id: "", label: "", emoji: "💠" })}
        itemLabel={(c) => c.label}
        fields={[
          { key: "id", label: "ID (used internally, no spaces)" },
          { key: "label", label: "Label" },
          { key: "emoji", label: "Emoji" },
        ]}
      />
    </div>
  );
}
