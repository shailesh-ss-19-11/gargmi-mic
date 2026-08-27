"use client";
import Link from "next/link";
import AdminImage from "@/components/AdminImage";
import { useContent } from "@/components/ContentProvider";

export default function Products() {
  const { content } = useContent();
  const { products } = content;

  return (
    <section id="products" className="relative py-20 bg-white/90 dark:bg-night-900/90 overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-60 pointer-events-none" />
      <div className="section-divider mb-16 mx-8 relative" />
      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative">

        <div className="text-center mb-12" data-reveal>
          <p className="text-emerald-700 dark:text-emerald-400 text-xs font-bold tracking-widest uppercase mb-3">{products.eyebrow}</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 dark:text-white mb-4">
            {products.headingPrefix} <span className="shimmer-text">{products.headingHighlight}</span>
          </h2>
          <p className="text-stone-500 dark:text-night-300 max-w-lg mx-auto text-sm">
            {products.subtitle}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.categories.map((cat, i) => (
            <Link key={cat.title} href="/stones"
              data-reveal="zoom" style={{ ["--reveal-delay" as string]: `${i * 70}ms` }}
              className={`card-lift shine group relative block overflow-hidden rounded-2xl p-5 cursor-pointer
                ${cat.featured
                  ? "gold-ring bg-gradient-to-br from-emerald-50 to-warm-50 dark:from-emerald-950/40 dark:to-night-800 ring-1 ring-emerald-400/20"
                  : "bg-warm-50/80 dark:bg-night-800/80 backdrop-blur-sm border border-warm-200 dark:border-night-700 hover:border-emerald-300 dark:hover:border-emerald-600/40"
                }`}>
              {cat.featured && (
                <span className="absolute top-3 right-3 z-10 text-[10px] font-bold bg-gradient-to-r from-gold-500 to-gold-300 text-stone-900 px-2.5 py-0.5 rounded-full shadow-sm">★ Popular</span>
              )}
              <div className="flex items-center gap-3 mb-4">
                <span className="relative flex-shrink-0">
                  {cat.image ? (
                    <span className="block w-12 h-12 rounded-xl overflow-hidden ring-2 ring-white dark:ring-night-700 shadow-md group-hover:scale-110 transition-transform duration-300">
                      <AdminImage imgKey={cat.image.key} defaultSrc={cat.image.defaultSrc} alt={cat.title} className="w-full h-full object-cover" />
                    </span>
                  ) : (
                    <span className="flex w-12 h-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400/20 to-blue-400/20 text-2xl group-hover:scale-110 transition-transform duration-300">{cat.icon}</span>
                  )}
                </span>
                <div>
                  <div className="text-[10px] text-stone-400 dark:text-night-400 uppercase tracking-widest">{cat.tag}</div>
                  <div className="text-stone-900 dark:text-white font-bold text-sm leading-snug">{cat.title}</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {cat.items.map((item) => (
                  <span key={item}
                    className="text-[11px] px-2.5 py-1 rounded-full bg-white dark:bg-night-700 text-stone-600 dark:text-night-200 border border-warm-200 dark:border-night-600 group-hover:border-emerald-300 dark:group-hover:border-emerald-600/40 transition-colors">
                    {item}
                  </span>
                ))}
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                View collection →
              </span>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10 flex flex-col sm:flex-row gap-3 justify-center" data-reveal>
          <Link href="/stones"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-gradient-to-r from-emerald-600 to-teal-500 text-stone-900 font-bold rounded-full text-sm hover:scale-105 hover:shadow-xl hover:shadow-emerald-500/30 transition-all">
            💎 Browse Full Stones Catalogue →
          </Link>
          <a href="#contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border border-emerald-500 text-emerald-700 dark:text-emerald-400 font-bold rounded-full text-sm hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-all">
            Request Custom Quote
          </a>
        </div>
      </div>
    </section>
  );
}
