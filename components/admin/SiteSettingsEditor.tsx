"use client";
import type { SiteContent } from "@/lib/default-content";
import { TextField, TextAreaField, StringListField, ImageField } from "./fields";
import ArrayEditor from "./ArrayEditor";

type Props = {
  content: SiteContent;
  onChange: (content: SiteContent) => void;
};

export default function SiteSettingsEditor({ content, onChange }: Props) {
  const { business, hero, about } = content;

  return (
    <div>
      <h2 className="text-base font-extrabold text-stone-900 mb-4">Business Info</h2>
      <ImageField label="Logo" imgKey={business.logo.key} previewSrc={business.logo.defaultSrc} />
      <div className="grid sm:grid-cols-2 gap-x-4">
        <TextField label="Business name" value={business.name} onChange={(v) => onChange({ ...content, business: { ...business, name: v } })} />
        <TextField label="Founder name" value={business.founderName} onChange={(v) => onChange({ ...content, business: { ...business, founderName: v } })} />
        <TextField label="Founder title" value={business.founderTitle} onChange={(v) => onChange({ ...content, business: { ...business, founderTitle: v } })} />
        <TextField label="Email" value={business.email} onChange={(v) => onChange({ ...content, business: { ...business, email: v } })} />
        <TextField label="WhatsApp number (digits only, e.g. 91XXXXXXXXXX)" value={business.whatsappNumber} onChange={(v) => onChange({ ...content, business: { ...business, whatsappNumber: v } })} />
        <TextField label="GST number" value={business.gst} onChange={(v) => onChange({ ...content, business: { ...business, gst: v } })} />
      </div>
      <TextField label="Address line 1" value={business.addressLine1} onChange={(v) => onChange({ ...content, business: { ...business, addressLine1: v } })} />
      <TextField label="Address line 2" value={business.addressLine2} onChange={(v) => onChange({ ...content, business: { ...business, addressLine2: v } })} />
      <TextField label="Address line 3" value={business.addressLine3} onChange={(v) => onChange({ ...content, business: { ...business, addressLine3: v } })} />

      <h2 className="text-base font-extrabold text-stone-900 mt-8 mb-4">Hero Section</h2>
      <TextField label="Badge text" value={hero.badge} onChange={(v) => onChange({ ...content, hero: { ...hero, badge: v } })} />
      <div className="grid sm:grid-cols-2 gap-x-4">
        <TextField label="Title line 1" value={hero.titleLine1} onChange={(v) => onChange({ ...content, hero: { ...hero, titleLine1: v } })} />
        <TextField label="Title line 2" value={hero.titleLine2} onChange={(v) => onChange({ ...content, hero: { ...hero, titleLine2: v } })} />
      </div>
      <TextAreaField label="Subtitle" value={hero.subtitle} onChange={(v) => onChange({ ...content, hero: { ...hero, subtitle: v } })} />
      <StringListField label="Trust badges" value={hero.trustBadges} onChange={(v) => onChange({ ...content, hero: { ...hero, trustBadges: v } })} />
      <div className="grid sm:grid-cols-2 gap-x-4">
        <TextField label="Primary CTA text" value={hero.ctaPrimary} onChange={(v) => onChange({ ...content, hero: { ...hero, ctaPrimary: v } })} />
        <TextField label="WhatsApp CTA text" value={hero.ctaWhatsapp} onChange={(v) => onChange({ ...content, hero: { ...hero, ctaWhatsapp: v } })} />
      </div>
      <div className="mt-2">
        {hero.slides.map((slide, i) => (
          <ImageField key={slide.key} label={`Background slide ${i + 1}`} imgKey={slide.key} previewSrc={slide.defaultSrc} />
        ))}
      </div>

      <h2 className="text-base font-extrabold text-stone-900 mt-8 mb-4">About Section</h2>
      <TextField label="Eyebrow" value={about.eyebrow} onChange={(v) => onChange({ ...content, about: { ...about, eyebrow: v } })} />
      <div className="grid sm:grid-cols-2 gap-x-4">
        <TextField label="Heading (plain part)" value={about.headingPlain} onChange={(v) => onChange({ ...content, about: { ...about, headingPlain: v } })} />
        <TextField label="Heading (highlighted part)" value={about.headingHighlight} onChange={(v) => onChange({ ...content, about: { ...about, headingHighlight: v } })} />
      </div>
      <TextAreaField label="Paragraph 1" value={about.paragraph1} onChange={(v) => onChange({ ...content, about: { ...about, paragraph1: v } })} />
      <TextAreaField label="Paragraph 2" value={about.paragraph2} onChange={(v) => onChange({ ...content, about: { ...about, paragraph2: v } })} />

      <ArrayEditor
        title="About highlight cards"
        items={about.highlights}
        onChange={(highlights) => onChange({ ...content, about: { ...about, highlights } })}
        newItem={() => ({ icon: "✨", title: "New highlight", desc: "" })}
        itemLabel={(h) => h.title}
        fields={[
          { key: "icon", label: "Icon (emoji)" },
          { key: "title", label: "Title" },
          { key: "desc", label: "Description", type: "textarea" },
        ]}
      />
    </div>
  );
}
