"use client";
import { useContent } from "@/components/ContentProvider";

export default function About() {
  const { content } = useContent();
  const { about, business } = content;

  return (
    <section id="about" className="relative py-20 bg-white/90 dark:bg-night-900/90">
      <div className="section-divider mb-16 mx-8" />
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Text */}
          <div data-reveal="left">
            <p className="text-emerald-700 dark:text-emerald-400 text-xs font-bold tracking-widest uppercase mb-3">{about.eyebrow}</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 dark:text-white mb-5 leading-snug">
              {about.headingPlain} <span className="shimmer-text">{about.headingHighlight}</span>
            </h2>
            <p className="text-stone-600 dark:text-night-300 text-sm leading-relaxed mb-4">
              {about.paragraph1}
            </p>
            <p className="text-stone-600 dark:text-night-300 text-sm leading-relaxed mb-8">
              {about.paragraph2}
            </p>

            {/* Founder */}
            <div className="glass gold-ring flex items-center gap-4 p-5 rounded-2xl">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-lg font-extrabold text-stone-900 flex-shrink-0 shadow-lg shadow-gold-500/30">
                {business.founderName.replace(/^Dr\.\s*/, "").charAt(0)}
              </div>
              <div>
                <div className="text-stone-900 dark:text-white font-semibold text-sm">{business.founderName}</div>
                <div className="text-emerald-700 dark:text-emerald-400 text-xs">{business.founderTitle}</div>
                <div className="text-stone-400 dark:text-night-400 text-xs mt-0.5">{business.email}</div>
              </div>
            </div>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-2 gap-4">
            {about.highlights.map((h, i) => (
              <div key={h.title}
                data-reveal="zoom" style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
                className="card-lift shine rounded-2xl p-5 bg-warm-50/80 dark:bg-night-800/80 backdrop-blur-sm border border-warm-200 dark:border-night-700 hover:border-emerald-400 dark:hover:border-emerald-600/50 group">
                <div className="text-2xl mb-3 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300 inline-block">{h.icon}</div>
                <div className="text-stone-900 dark:text-white font-semibold text-sm mb-1">{h.title}</div>
                <div className="text-stone-500 dark:text-night-400 text-xs leading-relaxed">{h.desc}</div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
