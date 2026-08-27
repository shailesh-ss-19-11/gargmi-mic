"use client";
import { TextField, TextAreaField, StringListField } from "./fields";

export type FieldSpec<T> = {
  key: keyof T & string;
  label: string;
  type?: "text" | "textarea" | "stringList";
};

type Props<T> = {
  title: string;
  items: T[];
  fields: FieldSpec<T>[];
  onChange: (items: T[]) => void;
  newItem: () => T;
  itemLabel: (item: T) => string;
};

/** Generic add/edit/remove editor for an array of plain-object records. */
export default function ArrayEditor<T extends Record<string, unknown>>({ title, items, fields, onChange, newItem, itemLabel }: Props<T>) {
  const updateItem = (index: number, patch: Partial<T>) => {
    const next = items.slice();
    next[index] = { ...next[index], ...patch };
    onChange(next);
  };
  const removeItem = (index: number) => onChange(items.filter((_, i) => i !== index));
  const addItem = () => onChange([...items, newItem()]);

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-bold text-stone-800">{title}</h3>
        <button type="button" onClick={addItem} className="text-xs px-3 py-1.5 rounded-full bg-stone-800 text-white font-semibold hover:bg-stone-900">
          + Add
        </button>
      </div>
      <div className="space-y-3">
        {items.map((item, i) => (
          <div key={i} className="border border-stone-200 rounded-xl p-4 bg-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-stone-500">{itemLabel(item) || `Item ${i + 1}`}</span>
              <button type="button" onClick={() => removeItem(i)} className="text-xs text-red-500 hover:underline">
                Remove
              </button>
            </div>
            {fields.map((f) => {
              const value = item[f.key];
              if (f.type === "stringList") {
                return (
                  <StringListField
                    key={f.key}
                    label={f.label}
                    value={(value as string[]) ?? []}
                    onChange={(v) => updateItem(i, { [f.key]: v } as Partial<T>)}
                  />
                );
              }
              if (f.type === "textarea") {
                return (
                  <TextAreaField
                    key={f.key}
                    label={f.label}
                    value={(value as string) ?? ""}
                    onChange={(v) => updateItem(i, { [f.key]: v } as Partial<T>)}
                  />
                );
              }
              return (
                <TextField
                  key={f.key}
                  label={f.label}
                  value={(value as string) ?? ""}
                  onChange={(v) => updateItem(i, { [f.key]: v } as Partial<T>)}
                />
              );
            })}
          </div>
        ))}
        {items.length === 0 && <p className="text-xs text-stone-400">No items yet.</p>}
      </div>
    </div>
  );
}
