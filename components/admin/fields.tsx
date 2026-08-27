"use client";
import { useRef, useState } from "react";
import { authFetch } from "@/lib/adminAuth";
import { useContent } from "@/components/ContentProvider";
import { resolveImageSrc } from "@/lib/resolveImage";

const inputClass =
  "w-full border border-stone-300 rounded-lg px-3 py-2 text-sm text-stone-900 focus:outline-none focus:border-emerald-500";

export function TextField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block mb-3">
      <span className="block text-xs font-semibold text-stone-500 mb-1">{label}</span>
      <input value={value} onChange={(e) => onChange(e.target.value)} className={inputClass} />
    </label>
  );
}

export function TextAreaField({
  label,
  value,
  onChange,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
}) {
  return (
    <label className="block mb-3">
      <span className="block text-xs font-semibold text-stone-500 mb-1">{label}</span>
      <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={rows} className={`${inputClass} resize-y`} />
    </label>
  );
}

/** Edits a string[] as one item per line. */
export function StringListField({ label, value, onChange, rows = 4 }: { label: string; value: string[]; onChange: (v: string[]) => void; rows?: number }) {
  return (
    <label className="block mb-3">
      <span className="block text-xs font-semibold text-stone-500 mb-1">{label} <span className="font-normal text-stone-400">(one per line)</span></span>
      <textarea
        value={value.join("\n")}
        onChange={(e) => onChange(e.target.value.split("\n").map((s) => s.trim()).filter(Boolean))}
        rows={rows}
        className={`${inputClass} resize-y`}
      />
    </label>
  );
}

const MAX_IMAGE_BYTES = 4 * 1024 * 1024;
const ALLOWED_CONTENT_TYPES = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "image/avif"]);

/** Thumbnail + upload/replace control for one image slot key. */
export function ImageField({ label, imgKey, previewSrc }: { label: string; imgKey: string; previewSrc?: string }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<"idle" | "uploading" | "done" | "error">("idle");
  const { overriddenImageKeys, refresh } = useContent();
  const [localPreview, setLocalPreview] = useState<string | null>(null);
  // Reflects any override already saved from a previous session, not just this component's own lifetime —
  // otherwise collapsing/re-expanding this row (or switching admin tabs) would show the stale default image.
  const preview = localPreview ?? resolveImageSrc(imgKey, previewSrc, overriddenImageKeys);

  const handleFile = async (file: File) => {
    if (!ALLOWED_CONTENT_TYPES.has(file.type)) {
      setStatus("error");
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setStatus("error");
      return;
    }
    setStatus("uploading");
    const dataBase64 = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve((reader.result as string).split(",")[1] || "");
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

    const res = await authFetch("/.netlify/functions/image-upload", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: imgKey, dataBase64, contentType: file.type }),
    });

    if (res.ok) {
      setStatus("done");
      setLocalPreview(URL.createObjectURL(file));
      refresh();
    } else {
      setStatus("error");
    }
  };

  return (
    <div className="mb-3 flex items-center gap-3 p-2 border border-stone-200 rounded-lg">
      {preview ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={preview} alt={label} className="w-14 h-14 object-cover rounded-md flex-shrink-0 bg-stone-100" />
      ) : (
        <div className="w-14 h-14 rounded-md flex-shrink-0 bg-stone-100 flex items-center justify-center text-stone-300 text-xs">no image</div>
      )}
      <div className="flex-1 min-w-0">
        <div className="text-xs font-semibold text-stone-600 truncate">{label}</div>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="mt-1 text-xs px-3 py-1.5 rounded-full bg-emerald-600 text-white font-semibold hover:bg-emerald-700"
        >
          {preview ? "Replace image" : "Upload image"}
        </button>
        {status === "uploading" && <span className="ml-2 text-xs text-stone-400">Uploading…</span>}
        {status === "done" && <span className="ml-2 text-xs text-emerald-600">Saved</span>}
        {status === "error" && <span className="ml-2 text-xs text-red-500">Upload failed (max 4MB — PNG, JPEG, WEBP, GIF or AVIF only)</span>}
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif,image/avif"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
            e.target.value = "";
          }}
        />
      </div>
    </div>
  );
}
