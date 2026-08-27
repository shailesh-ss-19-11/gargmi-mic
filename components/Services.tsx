"use client";
import { useContent } from "@/components/ContentProvider";

export default function Services() {
  const { content } = useContent();
  const { services } = content;

  return (
    <section id="services" className="relative py-20 bg-warm-100/90 dark:bg-night-950/90 overflow-hidden">
      <div className="section-divider mb-16 mx-8" />
      <div className="max-w-6xl mx-auto px-5 sm:px-8">

        <div className="text-center mb-12" data-reveal>
          <p className="text-emerald-700 dark:text-emerald-400 text-xs font-bold tracking-widest uppercase mb-3">{services.eyebrow}</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 dark:text-white mb-4">
            {services.headingPrefix} <span className="shimmer-text">{services.headingHighlight}</span>
          </h2>
          <p className="text-stone-500 dark:text-night-400 max-w-lg mx-auto text-sm">
            {services.subtitle}
          </p>
        </div>

        <figure className="glass max-w-3xl mx-auto mb-12 rounded-2xl border-l-4 border-l-blue-500 px-7 py-8 relative overflow-hidden" data-reveal="zoom">
          <span className="absolute -top-4 left-4 text-7xl leading-none text-blue-500/15 dark:text-blue-400/15 select-none font-serif">&ldquo;</span>
          <blockquote className="relative text-stone-600 dark:text-night-200 text-sm sm:text-base italic leading-relaxed">
            {services.quoteText}
          </blockquote>
          <figcaption className="mt-4 text-right text-sm font-semibold gold-text">
            — {services.quoteAuthor}
          </figcaption>
        </figure>

        <div className="grid md:grid-cols-2 gap-5">
          {services.items.map((s, i) => (
            <div key={s.title}
              data-reveal={i % 2 === 0 ? "left" : "right"} style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}
              className={`card-lift shine group rounded-2xl p-6 bg-white/80 dark:bg-night-800/80 backdrop-blur-sm border border-warm-200 dark:border-night-700 border-l-4 ${s.accent} shadow-sm ${s.glow}`}>
              <div className="text-3xl mb-3 inline-block group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300">{s.icon}</div>
              <p className="text-stone-400 dark:text-night-500 text-[10px] uppercase tracking-widest mb-1">{s.subtitle}</p>
              <h3 className="text-stone-900 dark:text-white font-bold text-base mb-3">{s.title}</h3>
              <p className="text-stone-500 dark:text-night-400 text-sm leading-relaxed mb-4">{s.desc}</p>
              <div className="grid grid-cols-2 gap-1.5">
                {s.features.map((f) => (
                  <div key={f} className="flex items-center gap-2 text-xs text-stone-600 dark:text-night-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 flex-shrink-0"/>
                    {f}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
