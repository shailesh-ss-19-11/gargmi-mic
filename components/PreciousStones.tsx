import Link from "next/link";

const rashiRatna = [
  { name: "Panna", en: "Emerald Stone" },
  { name: "Manik", en: "Ruby Stone" },
  { name: "Pukhraj", en: "Yellow Sapphire" },
  { name: "Neelam", en: "Blue Sapphire" },
  { name: "Hara Pukhraj", en: "Green Sapphire" },
  { name: "Gulabi Pukhraj", en: "Pink Sapphire" },
  { name: "Safed Pukhraj", en: "White Sapphire" },
  { name: "Gomed", en: "Hessonite" },
  { name: "Lehsunia", en: "Cat's Eye" },
  { name: "Moti", en: "Pearl" },
  { name: "Moonga", en: "Coral Stone" },
  { name: "Heera", en: "Diamond" },
];

const gems = [
  {
    icon: "❤️",
    name: "Ruby",
    desc: "Most coveted when it is a deep shade of red with a touch of blue. Rubies are commonly used as a symbol of intense love and romance since they are known to arouse passion and devotion. The gem's captivating look radiates strong yet comforting energy that draws people to both the stone and the person wearing it.",
  },
  {
    icon: "💚",
    name: "Emerald",
    desc: "Well renowned for its calming qualities and represents rebirth and hope. This precious gem has long been linked to stories of unwavering love, loyalty and honesty. It lives up to its promise of boosting the wearer's appearance — from informal meetings to formal dinners and everything in between.",
  },
  {
    icon: "💙",
    name: "Sapphire",
    desc: "One of the most expensive gemstones in the world. Sapphire comes in a range of hues, including blue, pink and yellow. The blue variant is the most popular and expensive, astounding you with its deep ocean-blue tones, while pink sapphires — light pink, orange-hued, purplish and every shade in between — are growing ever more popular.",
  },
  {
    icon: "💎",
    name: "Diamond",
    desc: "Traditionally seen as a symbol of faithfulness, love, purity and innocence, diamonds have been regarded over the centuries as a love-bearing crystal — dependable in its virtues when received as a gift. Its illumination inspires imagination and ingenuity, while its hardness and invincibility bring strength, fortitude and courage.",
  },
];

export default function PreciousStones() {
  return (
    <section id="precious" className="relative py-20 bg-warm-50/70 dark:bg-night-950/70 overflow-hidden">
      <div className="section-divider mb-16 mx-8 relative" />
      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative">

        {/* Heading */}
        <div className="text-center mb-12" data-reveal>
          <p className="text-gold-600 dark:text-gold-400 text-xs font-bold tracking-widest uppercase mb-3">
            Precious · Rashi Ratna
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 dark:text-white mb-4">
            Crafting Brilliance with <span className="shimmer-text">Natural Luxurious Stones</span>
          </h2>
          <p className="text-stone-500 dark:text-night-300 max-w-2xl mx-auto text-sm leading-relaxed">
            Lavik Gem &amp; Jewels — a journey of pure brilliance and enchanting artistry. Crafted with
            precision and sourced ethically, our precious stones offer eternal grandeur and shine. From
            Ruby and Sapphire to Emerald and Diamond, be inspired to shine forever with elegance and style.
          </p>
        </div>

        {/* What are precious gemstones */}
        <div className="glass gold-ring rounded-2xl p-7 sm:p-9 mb-12 max-w-3xl mx-auto" data-reveal="zoom">
          <h3 className="text-stone-900 dark:text-white font-bold text-lg mb-3">What Are Precious Gemstones?</h3>
          <p className="text-stone-600 dark:text-night-300 text-sm leading-relaxed mb-3">
            Only four stones are considered <span className="font-semibold text-gold-600 dark:text-gold-400">&ldquo;precious&rdquo;</span>:
            sapphires, diamonds, rubies and emeralds. These four have historically been the priciest and most
            valuable kinds of gemstones. All others are regarded as semi-precious — such as tanzanite, opal,
            aquamarine, morganite, amethyst, topaz, moonstone, garnet, peridot, onyx, tourmaline, rose quartz
            and citrine.
          </p>
          <p className="text-stone-500 dark:text-night-400 text-xs leading-relaxed">
            Precious stones are rare gemstones found in nature, treasured for their beauty, durability and rarity.
          </p>
        </div>

        {/* The four precious gems */}
        <div className="grid sm:grid-cols-2 gap-4 mb-14">
          {gems.map((g, i) => (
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
            List of <span className="shimmer-text">Precious Stones</span>
          </h3>
          <p className="text-stone-500 dark:text-night-400 text-sm">Authentic Rashi Ratna, sourced &amp; certified.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-12">
          {rashiRatna.map((r, i) => (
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
