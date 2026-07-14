const services = [
  {
    icon: "🗺️",
    accent: "border-l-emerald-500",
    glow: "group-hover:shadow-emerald-500/20",
    title: "Geological & Geophysical Survey",
    subtitle: "Survey & Consultant Services",
    desc: "Scientific study of earth structure including origin and history of rocks. Mineral Exploration Planning, Reconciliation Studies, and state-of-the-art visualization technologies.",
    features: ["Mineral Exploration Planning", "Reconciliation Studies", "Prospecting Methodologies", "Geophysical Analysis"],
  },
  {
    icon: "💧",
    accent: "border-l-blue-500",
    glow: "group-hover:shadow-blue-500/20",
    title: "Groundwater Management",
    subtitle: "Hydrogeological Survey Services",
    desc: "Experts in hydrogeological survey for groundwater extractions — Borewell, Dugwell and Tube well. Groundwater management, Rainwater Harvesting, and NOC from CGWA.",
    features: ["Borewell & Dugwell Surveys", "Tube Well Planning", "CGWA NOC Assistance", "Water Quality Testing"],
  },
  {
    icon: "🌧️",
    accent: "border-l-green-500",
    glow: "group-hover:shadow-green-500/20",
    title: "Rainwater Harvesting",
    subtitle: "Rainwater Management",
    desc: "Collection and storage of rainwater from rooftops, roads and open grounds to prevent decline in groundwater levels and conserve surface water.",
    features: ["Collection Systems", "Groundwater Recharge", "V-wire / Borewell Filters", "System Maintenance"],
  },
  {
    icon: "🔍",
    accent: "border-l-violet-500",
    glow: "group-hover:shadow-violet-500/20",
    title: "Minerals & Rock Identification",
    subtitle: "Scientific Mineralogy Services",
    desc: "Expert scientific identification of minerals and rocks with detailed reports. Gemological valuation for precious and semi-precious stones.",
    features: ["Petrological Analysis", "Gemological Valuation", "Identification Reports", "Lab Testing"],
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-20 bg-warm-100/90 dark:bg-night-950/90 overflow-hidden">
      <div className="section-divider mb-16 mx-8" />
      <div className="max-w-6xl mx-auto px-5 sm:px-8">

        <div className="text-center mb-12" data-reveal>
          <p className="text-emerald-700 dark:text-emerald-400 text-xs font-bold tracking-widest uppercase mb-3">What We Do</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 dark:text-white mb-4">
            Our <span className="shimmer-text">Expert Services</span>
          </h2>
          <p className="text-stone-500 dark:text-night-400 max-w-lg mx-auto text-sm">
            Comprehensive geological, geophysical, and environmental services backed by decades of field expertise.
          </p>
        </div>

        <figure className="glass max-w-3xl mx-auto mb-12 rounded-2xl border-l-4 border-l-blue-500 px-7 py-8 relative overflow-hidden" data-reveal="zoom">
          <span className="absolute -top-4 left-4 text-7xl leading-none text-blue-500/15 dark:text-blue-400/15 select-none font-serif">&ldquo;</span>
          <blockquote className="relative text-stone-600 dark:text-night-200 text-sm sm:text-base italic leading-relaxed">
            Beneath the soil, where secrets lie dormant, I trace the hidden paths of water. Through vast rock formations and dark fissures, an unseen world flows, revealed to my gaze. I measure the seepage and inspect the wells, reading the history held within the heart of the stone. No magic wand, no miraculous feat—I simply harness the power of science to secure the water we need. From the raindrops falling from the sky to the aquifers hidden deep below, I safeguard every single drop—for the sake of human life…
          </blockquote>
          <figcaption className="mt-4 text-right text-sm font-semibold gold-text">
            — Dr. R.A. Rathod
          </figcaption>
        </figure>

        <div className="grid md:grid-cols-2 gap-5">
          {services.map((s, i) => (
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
