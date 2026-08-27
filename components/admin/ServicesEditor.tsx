"use client";
import type { SiteContent } from "@/lib/default-content";
import { TextField, TextAreaField } from "./fields";
import ArrayEditor from "./ArrayEditor";

type Props = {
  content: SiteContent;
  onChange: (content: SiteContent) => void;
};

export default function ServicesEditor({ content, onChange }: Props) {
  const { services } = content;

  return (
    <div>
      <h2 className="text-base font-extrabold text-stone-900 mb-4">Services Section</h2>
      <TextField label="Eyebrow" value={services.eyebrow} onChange={(v) => onChange({ ...content, services: { ...services, eyebrow: v } })} />
      <div className="grid sm:grid-cols-2 gap-x-4">
        <TextField label="Heading prefix" value={services.headingPrefix} onChange={(v) => onChange({ ...content, services: { ...services, headingPrefix: v } })} />
        <TextField label="Heading highlight" value={services.headingHighlight} onChange={(v) => onChange({ ...content, services: { ...services, headingHighlight: v } })} />
      </div>
      <TextAreaField label="Subtitle" value={services.subtitle} onChange={(v) => onChange({ ...content, services: { ...services, subtitle: v } })} />
      <TextAreaField label="Quote text" value={services.quoteText} onChange={(v) => onChange({ ...content, services: { ...services, quoteText: v } })} rows={5} />
      <TextField label="Quote author" value={services.quoteAuthor} onChange={(v) => onChange({ ...content, services: { ...services, quoteAuthor: v } })} />

      <ArrayEditor
        title="Service cards"
        items={services.items}
        onChange={(items) => onChange({ ...content, services: { ...services, items } })}
        newItem={() => ({
          icon: "🔧",
          accent: "border-l-emerald-500",
          glow: "group-hover:shadow-emerald-500/20",
          title: "New service",
          subtitle: "",
          desc: "",
          features: [],
        })}
        itemLabel={(s) => s.title}
        fields={[
          { key: "icon", label: "Icon (emoji)" },
          { key: "title", label: "Title" },
          { key: "subtitle", label: "Subtitle" },
          { key: "desc", label: "Description", type: "textarea" },
          { key: "features", label: "Features", type: "stringList" },
          { key: "accent", label: "Accent border class (advanced, Tailwind)" },
          { key: "glow", label: "Hover glow class (advanced, Tailwind)" },
        ]}
      />
    </div>
  );
}
