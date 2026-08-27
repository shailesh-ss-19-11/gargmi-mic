"use client";
import { useState } from "react";
import { WhatsAppIcon } from "./Navbar";
import { useContent } from "@/components/ContentProvider";

export default function WhatsAppFloat() {
  const [open, setOpen] = useState(false);
  const { content } = useContent();
  const waLink = `https://wa.me/${content.business.whatsappNumber}`;

  return (
    /* On mobile: sit 88px above bottom (accounts for 64px nav + 24px gap)
       On desktop: standard bottom-right position */
    <div className="fixed z-50 bottom-[88px] right-4 md:bottom-6 md:right-6 flex flex-col items-end gap-3">

      {/* Expanded panel */}
      {open && (
        <div className="flex flex-col gap-2 mb-1 animate-fade-up">
          <a href={`${waLink}?text=${encodeURIComponent("Hello GMIC! I'm interested in your products/services.")}`}
            target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-3 bg-white dark:bg-stone-800 px-4 py-3 rounded-2xl shadow-xl border border-stone-100 dark:border-stone-700 hover:border-green-400 transition-colors text-sm font-semibold text-stone-800 dark:text-white active:scale-95">
            <span className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white flex-shrink-0">
              <WhatsAppIcon size={17} />
            </span>
            <div>
              <div className="text-[10px] text-stone-400 leading-none mb-0.5">WhatsApp</div>
              Chat on WhatsApp
            </div>
          </a>
        </div>
      )}

      {/* FAB */}
      <button
        onClick={() => setOpen(!open)}
        className={`w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-lg shadow-green-500/40 flex items-center justify-center transition-all duration-300 active:scale-90 ${
          open ? "rotate-45 scale-110" : "animate-wa-pulse"
        }`}
        aria-label="Contact"
      >
        {open ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <WhatsAppIcon size={26} />
        )}
      </button>
    </div>
  );
}
