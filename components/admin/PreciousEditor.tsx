"use client";
import type { SiteContent } from "@/lib/default-content";
import { TextField, TextAreaField } from "./fields";
import ArrayEditor from "./ArrayEditor";

type Props = {
  content: SiteContent;
  onChange: (content: SiteContent) => void;
};

export default function PreciousEditor({ content, onChange }: Props) {
  const { precious } = content;

  return (
    <div>
      <h2 className="text-base font-extrabold text-stone-900 mb-4">Precious Stones Section</h2>
      <TextField label="Eyebrow" value={precious.eyebrow} onChange={(v) => onChange({ ...content, precious: { ...precious, eyebrow: v } })} />
      <div className="grid sm:grid-cols-2 gap-x-4">
        <TextField label="Heading (plain part)" value={precious.headingPlain} onChange={(v) => onChange({ ...content, precious: { ...precious, headingPlain: v } })} />
        <TextField label="Heading (highlighted part)" value={precious.headingHighlight} onChange={(v) => onChange({ ...content, precious: { ...precious, headingHighlight: v } })} />
      </div>
      <TextAreaField label="Intro" value={precious.intro} onChange={(v) => onChange({ ...content, precious: { ...precious, intro: v } })} />
      <TextField label='"What are precious gemstones" heading' value={precious.whatIsHeading} onChange={(v) => onChange({ ...content, precious: { ...precious, whatIsHeading: v } })} />
      <TextAreaField label="Paragraph 1" value={precious.whatIsParagraph1} onChange={(v) => onChange({ ...content, precious: { ...precious, whatIsParagraph1: v } })} />
      <TextAreaField label="Paragraph 2" value={precious.whatIsParagraph2} onChange={(v) => onChange({ ...content, precious: { ...precious, whatIsParagraph2: v } })} />
      <TextField label="Rashi Ratna list heading" value={precious.listHeading} onChange={(v) => onChange({ ...content, precious: { ...precious, listHeading: v } })} />
      <TextField label="Rashi Ratna list subtitle" value={precious.listSubtitle} onChange={(v) => onChange({ ...content, precious: { ...precious, listSubtitle: v } })} />

      <ArrayEditor
        title="Featured gems"
        items={precious.gems}
        onChange={(gems) => onChange({ ...content, precious: { ...precious, gems } })}
        newItem={() => ({ icon: "💎", name: "New gem", desc: "" })}
        itemLabel={(g) => g.name}
        fields={[
          { key: "icon", label: "Icon (emoji)" },
          { key: "name", label: "Name" },
          { key: "desc", label: "Description", type: "textarea" },
        ]}
      />

      <ArrayEditor
        title="Rashi Ratna list"
        items={precious.rashiRatna}
        onChange={(rashiRatna) => onChange({ ...content, precious: { ...precious, rashiRatna } })}
        newItem={() => ({ name: "", en: "" })}
        itemLabel={(r) => r.name}
        fields={[
          { key: "name", label: "Hindi/Sanskrit name" },
          { key: "en", label: "English name" },
        ]}
      />
    </div>
  );
}
