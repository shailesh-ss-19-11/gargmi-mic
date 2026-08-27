"use client";
import Link from "next/link";
import { useContent } from "@/components/ContentProvider";

export default function PreciousStones() {
  const { content } = useContent();
  const { precious } = content;

  return (
    <section id="precious" className="relative py-20 bg-warm-50/70 dark:bg-night-950/70 overflow-hidden">
      <div className="section-divider mb-16 mx-8 relative" />
      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative">

        {/* Heading */}
        <div className="text-center mb-12" data-reveal>
          <p className="text-gold-600 dark:text-gold-400 text-xs font-bold tracking-widest uppercase mb-3">
            {precious.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 dark:text-white mb-4">
            {precious.headingPlain} <span className="shimmer-text">{precious.headingHighlight}</span>
          </h2>
          <p className="text-stone-500 dark:text-night-300 max-w-2xl mx-auto text-sm leading-relaxed">
            {precious.intro}
          </p>
        </div>

        {/* What are precious gemstones */}
        <div className="glass gold-ring rounded-2xl p-7 sm:p-9 mb-12 max-w-3xl mx-auto" data-reveal="zoom">
          <h3 className="text-stone-900 dark:text-white font-bold text-lg mb-3">{precious.whatIsHeading}</h3>
          <p className="text-stone-600 dark:text-night-300 text-sm leading-relaxed mb-3">
            {precious.whatIsParagraph1}
          </p>
          <p className="text-stone-500 dark:text-night-400 text-xs leading-relaxed">
            {precious.whatIsParagraph2}
          </p>
        </div>

        {/* The four precious gems */}
        <div className="grid sm:grid-cols-2 gap-4 mb-14">
          {precious.gems.map((g, i) => (
            <div key={g.name}
              data-reveal="zoom" style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}
              className="card-lift shine rounded-2xl p-6 bg-white/80 dark:bg-night-800/80 backdrop-blur-sm border border-warm-200 dark:border-night-700 hover:border-gold-400 dark:hover:border-gold-600/50 group">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl group-hover:scale-110 transition-transform duration-300">{g.icon}</span>
                <h3 className="text-stone-900 dark:text-white font-bold text-base">{g.name}</h3>
              </div>
              <p className="text-stone-500 dark:text-night-400 text-xs leading-relaxed">{g.desc}</p>
            </div>
          ))}
        </div>

        {/* List of precious stones — Rashi Ratna */}
        <div className="text-center mb-8" data-reveal>
          <h3 className="text-2xl font-extrabold text-stone-900 dark:text-white mb-2">
            {precious.listHeading}
          </h3>
          <p className="text-stone-500 dark:text-night-400 text-sm">{precious.listSubtitle}</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-12">
          {precious.rashiRatna.map((r, i) => (
            <div key={r.name}
              data-reveal="zoom" style={{ ["--reveal-delay" as string]: `${i * 45}ms` }}
              className="card-lift rounded-xl p-4 bg-warm-50/80 dark:bg-night-800/80 backdrop-blur-sm border border-warm-200 dark:border-night-700 hover:border-gold-400 dark:hover:border-gold-600/50 text-center group">
              <div className="text-stone-900 dark:text-white font-bold text-sm mb-0.5">{r.name}</div>
              <div className="text-gold-600 dark:text-gold-400 text-xs">{r.en}</div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center flex flex-col sm:flex-row gap-3 justify-center" data-reveal>
          <Link href="/stones"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-gradient-to-r from-gold-500 to-gold-300 text-stone-900 font-bold rounded-full text-sm hover:scale-105 hover:shadow-xl hover:shadow-gold-500/30 transition-all">
            💎 Explore Precious Collection →
          </Link>
          <a href="#contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border border-gold-500 text-gold-600 dark:text-gold-400 font-bold rounded-full text-sm hover:bg-gold-500/10 transition-all">
            Enquire About Rashi Ratna
          </a>
        </div>
      </div>
    </section>
  );
}
