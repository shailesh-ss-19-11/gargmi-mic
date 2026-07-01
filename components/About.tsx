const highlights = [
  { icon: "🌍", title: "Geological Expertise",  desc: "Deep scientific knowledge of earth structures, rocks, soils and mineral formations." },
  { icon: "💎", title: "Premium Specimens",      desc: "Prime range of natural mineral specimens for institutes and organisations." },
  { icon: "🔬", title: "Petrological Services",  desc: "Expert petrological and gemological identification and valuation services." },
  { icon: "🏆", title: "ISO 9001:2015",          desc: "Certified company ensuring the highest quality standards in every service." },
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-night-900">
      <div className="section-divider mb-16 mx-8" />
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Text */}
          <div>
            <p className="text-emerald-700 dark:text-emerald-400 text-xs font-bold tracking-widest uppercase mb-3">About Us</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 dark:text-white mb-5 leading-snug">
              Leaders in <span className="shimmer-text">Mineral Expertise</span>
            </h2>
            <p className="text-stone-600 dark:text-night-300 text-sm leading-relaxed mb-4">
              Gargi Minerals Industry Consultant offers a wide variety of rocks and mineral specimens for institutes and organisations, providing Hydrogeological, Geological, Geophysical and Mineral Exploration services.
            </p>
            <p className="text-stone-600 dark:text-night-300 text-sm leading-relaxed mb-8">
              We stock the prime range of Natural Mineral Specimens and provide Petrological and Gemological services — a remarkable enterprise delivering superior quality products and services.
            </p>

            {/* Founder */}
            <div className="flex items-center gap-4 p-5 rounded-2xl bg-warm-50 dark:bg-night-800 border border-warm-200 dark:border-night-700">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-teal-700 flex items-center justify-center text-lg font-extrabold text-stone-900 flex-shrink-0">R</div>
              <div>
                <div className="text-stone-900 dark:text-white font-semibold text-sm">Dr. R.A. Rathod</div>
                <div className="text-emerald-700 dark:text-emerald-400 text-xs">Founder &amp; CEO</div>
                <div className="text-stone-400 dark:text-night-400 text-xs mt-0.5">gargi.mic@gmail.com</div>
              </div>
            </div>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-2 gap-4">
            {highlights.map((h) => (
              <div key={h.title}
                className="card-lift rounded-2xl p-5 bg-warm-50 dark:bg-night-800 border border-warm-200 dark:border-night-700 hover:border-emerald-400 dark:hover:border-emerald-600/50 group">
                <div className="text-2xl mb-3 group-hover:scale-110 transition-transform inline-block">{h.icon}</div>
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
