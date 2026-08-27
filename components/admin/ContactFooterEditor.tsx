"use client";
import type { SiteContent } from "@/lib/default-content";
import { TextField, TextAreaField, StringListField } from "./fields";
import ArrayEditor from "./ArrayEditor";

type Props = {
  content: SiteContent;
  onChange: (content: SiteContent) => void;
};

export default function ContactFooterEditor({ content, onChange }: Props) {
  const { contact, footer, clients } = content;

  return (
    <div>
      <h2 className="text-base font-extrabold text-stone-900 mb-4">Contact Section</h2>
      <TextField label="Eyebrow" value={contact.eyebrow} onChange={(v) => onChange({ ...content, contact: { ...contact, eyebrow: v } })} />
      <div className="grid sm:grid-cols-2 gap-x-4">
        <TextField label="Heading (plain part)" value={contact.headingPlain} onChange={(v) => onChange({ ...content, contact: { ...contact, headingPlain: v } })} />
        <TextField label="Heading (highlighted part)" value={contact.headingHighlight} onChange={(v) => onChange({ ...content, contact: { ...contact, headingHighlight: v } })} />
      </div>
      <TextAreaField label="Subtitle" value={contact.subtitle} onChange={(v) => onChange({ ...content, contact: { ...contact, subtitle: v } })} />

      <h2 className="text-base font-extrabold text-stone-900 mt-8 mb-4">Footer</h2>
      <TextAreaField label="Tagline" value={footer.tagline} onChange={(v) => onChange({ ...content, footer: { ...footer, tagline: v } })} />
      <StringListField label="Services list" value={footer.services} onChange={(v) => onChange({ ...content, footer: { ...footer, services: v } })} />
      <TextField label="Developed by" value={footer.developedBy} onChange={(v) => onChange({ ...content, footer: { ...footer, developedBy: v } })} />

      <ArrayEditor
        title="Quick links"
        items={footer.quickLinks}
        onChange={(quickLinks) => onChange({ ...content, footer: { ...footer, quickLinks } })}
        newItem={() => ({ href: "#", label: "" })}
        itemLabel={(l) => l.label}
        fields={[
          { key: "label", label: "Label" },
          { key: "href", label: "Link (e.g. #contact)" },
        ]}
      />

      <h2 className="text-base font-extrabold text-stone-900 mt-8 mb-4">Clients Section</h2>
      <TextField label="Eyebrow" value={clients.eyebrow} onChange={(v) => onChange({ ...content, clients: { ...clients, eyebrow: v } })} />
      <div className="grid sm:grid-cols-2 gap-x-4">
        <TextField label="Heading (plain part)" value={clients.headingPlain} onChange={(v) => onChange({ ...content, clients: { ...clients, headingPlain: v } })} />
        <TextField label="Heading (highlighted part)" value={clients.headingHighlight} onChange={(v) => onChange({ ...content, clients: { ...clients, headingHighlight: v } })} />
      </div>
      <TextAreaField label="Subtitle" value={clients.subtitle} onChange={(v) => onChange({ ...content, clients: { ...clients, subtitle: v } })} />

      <ArrayEditor
        title="Stats strip"
        items={clients.stats}
        onChange={(stats) => onChange({ ...content, clients: { ...clients, stats } })}
        newItem={() => ({ value: "", label: "" })}
        itemLabel={(s) => s.label}
        fields={[
          { key: "value", label: "Value" },
          { key: "label", label: "Label" },
        ]}
      />

      <ArrayEditor
        title="Client list"
        items={clients.list}
        onChange={(list) => onChange({ ...content, clients: { ...clients, list } })}
        newItem={() => ({ name: "", location: "" })}
        itemLabel={(c) => c.name}
        fields={[
          { key: "name", label: "Company name" },
          { key: "location", label: "Location" },
        ]}
      />
    </div>
  );
}
