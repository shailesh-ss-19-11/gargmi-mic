const clients = [
  { name: "Lloyds Metals and Energy Limited",             location: "Chandrapur, Maharashtra" },
  { name: "KEC International Limited",                     location: "Nagpur, Maharashtra" },
  { name: "Aurobindo Pharma Limited",                     location: "Hyderabad, Telangana" },
  { name: "Thinklabs Techno Solutions Pvt. Ltd.",          location: "Andheri (East), Mumbai" },
  { name: "Fitkids Education and Training Pvt. Ltd.",     location: "Bangalore, Karnataka" },
  { name: "Jagdamba Stone Crusher",                       location: "Wardha, Maharashtra" },
  { name: "Vaishnavi Laminates and Wood Works Pvt. Ltd.", location: "Nagpur, Maharashtra" },
  { name: "Avani Associates",                             location: "Nagpur, Maharashtra" },
  { name: "Western Coalfields Ltd.",                      location: "Nagpur, Maharashtra" },
  { name: "CIE Automotive India Ltd.",                    location: "Nagpur" },
  { name: "MSP Steel & Power Limited",                    location: "Raigarh, Chhattisgarh" },
];

export default function Clients() {
  const doubled = [...clients, ...clients];

  return (
    <section id="clients" className="py-20 bg-warm-100/90 dark:bg-night-950/90 overflow-hidden">
      <div className="section-divider mb-16 mx-8" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 mb-10">
        <div className="text-center" data-reveal>
          <p className="text-emerald-700 dark:text-emerald-400 text-xs font-bold tracking-widest uppercase mb-3">Trusted By</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 dark:text-white mb-4">
            Our <span className="shimmer-text">Valued Clients</span>
          </h2>
          <p className="text-stone-500 dark:text-night-400 text-sm max-w-md mx-auto">
            Trusted by leading companies across mining, pharma, automotive and infrastructure sectors in India.
          </p>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative">
        <div className="absolute left-0 inset-y-0 w-16 sm:w-24 z-10 bg-gradient-to-r from-warm-100 dark:from-night-950 to-transparent pointer-events-none"/>
        <div className="absolute right-0 inset-y-0 w-16 sm:w-24 z-10 bg-gradient-to-l from-warm-100 dark:from-night-950 to-transparent pointer-events-none"/>
        <div className="flex gap-4 animate-marquee whitespace-nowrap">
          {doubled.map((c, i) => (
            <div key={i}
              className="shine inline-flex flex-col flex-shrink-0 min-w-[220px] px-5 py-4 rounded-2xl bg-white dark:bg-night-800 border border-warm-200 dark:border-night-700 hover:border-emerald-400 dark:hover:border-emerald-600/50 shadow-sm dark:shadow-none transition-colors">
              <div className="text-stone-900 dark:text-white font-semibold text-sm whitespace-normal leading-snug">{c.name}</div>
              <div className="text-stone-400 dark:text-night-400 text-xs mt-1">{c.location}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 mt-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[["11+","Enterprise Clients"],["4","States Covered"],["100%","Satisfaction Rate"],["Pan India","Service Reach"]].map(([n,l], i) => (
            <div key={l}
              data-reveal="zoom" style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
              className="card-lift text-center py-6 rounded-2xl glass">
              <div className="text-2xl font-extrabold shimmer-text">{n}</div>
              <div className="text-stone-500 dark:text-night-400 text-xs mt-1">{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
