"use client";
import type { SiteContent, ProductCategory } from "@/lib/default-content";
import { TextField, TextAreaField, StringListField, ImageField } from "./fields";

type Props = {
  content: SiteContent;
  onChange: (content: SiteContent) => void;
};

export default function ProductsEditor({ content, onChange }: Props) {
  const { products } = content;

  const updateCategory = (index: number, patch: Partial<ProductCategory>) => {
    const categories = products.categories.slice();
    categories[index] = { ...categories[index], ...patch };
    onChange({ ...content, products: { ...products, categories } });
  };
  const removeCategory = (index: number) => {
    onChange({ ...content, products: { ...products, categories: products.categories.filter((_, i) => i !== index) } });
  };
  const addCategory = () => {
    const key = `product-${Date.now()}`;
    onChange({
      ...content,
      products: {
        ...products,
        categories: [
          ...products.categories,
          { icon: "💠", image: { key, defaultSrc: "" }, title: "New category", tag: "", items: [], featured: false },
        ],
      },
    });
  };

  return (
    <div>
      <h2 className="text-base font-extrabold text-stone-900 mb-4">Products Section</h2>
      <TextField label="Eyebrow" value={products.eyebrow} onChange={(v) => onChange({ ...content, products: { ...products, eyebrow: v } })} />
      <div className="grid sm:grid-cols-2 gap-x-4">
        <TextField label="Heading prefix" value={products.headingPrefix} onChange={(v) => onChange({ ...content, products: { ...products, headingPrefix: v } })} />
        <TextField label="Heading highlight" value={products.headingHighlight} onChange={(v) => onChange({ ...content, products: { ...products, headingHighlight: v } })} />
      </div>
      <TextAreaField label="Subtitle" value={products.subtitle} onChange={(v) => onChange({ ...content, products: { ...products, subtitle: v } })} />

      <div className="flex items-center justify-between mb-3 mt-6">
        <h3 className="text-sm font-bold text-stone-800">Product categories</h3>
        <button type="button" onClick={addCategory} className="text-xs px-3 py-1.5 rounded-full bg-stone-800 text-white font-semibold hover:bg-stone-900">
          + Add
        </button>
      </div>

      <div className="space-y-3">
        {products.categories.map((cat, i) => (
          <div key={i} className="border border-stone-200 rounded-xl p-4 bg-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-stone-500">{cat.title || `Category ${i + 1}`}</span>
              <button type="button" onClick={() => removeCategory(i)} className="text-xs text-red-500 hover:underline">
                Remove
              </button>
            </div>
            {cat.image && <ImageField label="Thumbnail" imgKey={cat.image.key} previewSrc={cat.image.defaultSrc} />}
            <div className="grid sm:grid-cols-2 gap-x-4">
              <TextField label="Icon (emoji, used when no thumbnail)" value={cat.icon} onChange={(v) => updateCategory(i, { icon: v })} />
              <TextField label="Title" value={cat.title} onChange={(v) => updateCategory(i, { title: v })} />
              <TextField label="Tag" value={cat.tag} onChange={(v) => updateCategory(i, { tag: v })} />
              <label className="flex items-center gap-2 mt-6">
                <input type="checkbox" checked={!!cat.featured} onChange={(e) => updateCategory(i, { featured: e.target.checked })} />
                <span className="text-xs font-semibold text-stone-500">Featured (★ Popular badge)</span>
              </label>
            </div>
            <StringListField label="Items shown as chips" value={cat.items} onChange={(v) => updateCategory(i, { items: v })} />
          </div>
        ))}
      </div>
    </div>
  );
}
