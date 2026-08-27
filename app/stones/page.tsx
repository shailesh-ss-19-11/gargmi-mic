"use client";
import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Stone } from "@/lib/stones-data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { WhatsAppIcon } from "@/components/Navbar";
import { useContent } from "@/components/ContentProvider";
import { resolveImageSrc } from "@/lib/resolveImage";

const STONE_HAS_IMAGE = new Set([
  "agate-slice","alexandrite","amazonite-cab","amethyst-rough",
  "andalusite","apatite","aquamarine","aura-quartz","azurite-specimen",
  "basalt","black-rutile-quartz","black-tourmaline","bloodstone","blue-lace-agate",
  "blue-sapphire","blue-topaz","botswana-agate","calcite","carnelian",
  "cavansite","celestite","certified-rudraksha-mala","charoite",
  "chrysocolla","cinnabar","citrine-cab","clear-quartz",
  "crazy-lace-agate","dalmatian-jasper","dendritic-agate","desert-rose","diamond","emerald",
  "fire-agate","fluorite","garnet","geode",
  "golden-healer-quartz","golden-rutilated-quartz","granite","green-aventurine","green-quartz",
  "green-sapphire","heart-stones","hematite","hessonite-garnet","howlite","imperial-topaz",
  "iolite","jasper-cab","kambaba-jasper","kunzite","kyanite","labradorite-cab",
  "lapis-lazuli","larimar","lepidolite","limestone",
  "malachite-rough","marble","mica","milky-quartz",
  "moissanite","moonstone-cab","morganite","moss-agate","natural-pearl","nummite","obsidian",
  "ocean-jasper","opal-stone","padparadscha-sapphire","pearl-moti",
  "peridot","phantom-quartz","picture-jasper","prehnite",
  "pyrite-rough","raw-agate","red-coral","red-jasper-tumble",
  "rhodocrosite","rhodonite","rose-quartz-cab",
  "ruby-fuchsite","ruby","sandstone","selenite","serpentine","shungite-gs1",
  "smoky-quartz","snowflake-obsidian","sodalite","spinel","strawberry-quartz",
  "sunstone-cab","tanzanite","tiger-eye-stone","tourmaline","turquoise","unakite",
  "white-topaz","yellow-sapphire","zircon","ceylon-sapphire",
]);

// Stones whose image is a duplicate of another stone — show placeholder instead
const STONE_IMAGE_COMING_SOON = new Set([
  // amethyst variants (amethyst-rough has the representative image)
  "amethyst-bracelet","amethyst-tumble","crystal-healing-bracelet",
  // rocks sharing the basalt image
  "petrified-wood","pumice-stone","shale",
  // jasper (brecciated shares red-jasper-tumble photo)
  "brecciated-jasper",
  // tiger-eye variants + cat's-eye (wrong mineral entirely)
  "cats-eye","tiger-eye-band","tiger-eye-cab","tiger-eye-palm-stone",
  // rudraksha mukhi beads (all share the mala image)
  "one-mukhi-rudraksha","three-mukhi-rudraksha","five-mukhi-rudraksha","seven-mukhi-rudraksha",
  // citrine forms (citrine-cab is the representative)
  "citrine-cluster","citrine-tumble",
  // clear-quartz duplicates
  "crystal-cluster","druzy-quartz","white-sapphire",
  // rose-quartz duplicates + jewellery items sharing rose-quartz photo
  "rose-quartz-bracelet","rose-quartz-specimen","custom-mineral-jewellery","gemstone-beads-bracelet",
  // jasper-jaguar shares kambaba-jasper photo (different varieties)
  "jasper-jaguar",
  // lapis forms (lapis-lazuli is the representative)
  "lapis-lazuli-bracelet","lapis-tumble",
  // malachite forms (malachite-rough is the representative)
  "malachite-bracelet","malachite-cab",
  // pyrite forms (pyrite-rough is the representative)
  "pyrite-cab","pyrite-tumble",
]);

const CATEGORY_LABEL: Record<string, string> = {
  precious: "Precious",
  "semi-precious": "Semi-Precious",
  mineral: "Mineral",
  rock: "Rock",
  rudraksha: "Rudraksha",
  bracelet: "Bracelet",
  decorative: "Decorative",
};

function StoneCard({ s }: { s: Stone }) {
  const { content, overriddenImageKeys } = useContent();
  const waBase = `https://wa.me/${content.business.whatsappNumber}?text=`;
  const imgKey = `stone-${s.id}`;
  const overridden = overriddenImageKeys.has(imgKey);
  const comingSoon = !overridden && STONE_IMAGE_COMING_SOON.has(s.id);
  const defaultSrc = STONE_HAS_IMAGE.has(s.id) ? `/assets/stones-images/${s.id}.png` : undefined;
  const photoSrc = resolveImageSrc(imgKey, defaultSrc, overriddenImageKeys);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const hasImg = !!photoSrc && photoSrc !== failedSrc;
  const waMsg = encodeURIComponent(
    `Hello GMIC! I'm interested in ${s.name}. Please share more details.`
  );

  return (
    <div className="group rounded-2xl overflow-hidden bg-white dark:bg-night-800 border border-warm-200 dark:border-night-700 hover:border-amber-400 dark:hover:border-amber-600/50 shadow-sm hover:shadow-xl hover:shadow-amber-500/10 transition-all duration-300 hover:-translate-y-1 flex flex-col">

      {/* Image area — gradient is always the base; real photo layers on top */}
      <div className={`relative h-44 overflow-hidden bg-gradient-to-br ${s.gradient} flex items-center justify-center`}>
        {/* Gradient shimmer (always present as fallback bg) */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 group-hover:via-white/20 transition-all duration-500" />
        <div className="absolute w-28 h-28 rounded-full bg-white/10 blur-xl" />
        <span className="relative text-6xl drop-shadow-lg group-hover:scale-110 transition-transform duration-300 select-none z-0">
          {s.emoji}
        </span>

        {/* Real photo — overlays gradient when image exists */}
        {hasImg && photoSrc && (
          <Image
            src={photoSrc}
            alt={s.name}
            fill
            unoptimized
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
            className="object-cover z-10 group-hover:scale-105 transition-transform duration-500"
            onError={() => setFailedSrc(photoSrc)}
          />
        )}

        {/* Category badge */}
        <span className="absolute top-3 left-3 z-20 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-black/40 text-white backdrop-blur-sm">
          {CATEGORY_LABEL[s.category]}
        </span>

        {/* Coming-soon badge */}
        {comingSoon && (
          <span className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 text-[10px] font-medium px-2.5 py-1 rounded-full bg-black/50 text-white/90 backdrop-blur-sm whitespace-nowrap">
            🖼️ Image will load soon
          </span>
        )}

        {/* Photo indicator */}
        {hasImg && (
          <span className="absolute top-3 right-3 z-20 text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-amber-500/90 text-stone-900">
            PHOTO
          </span>
        )}
      </div>

      {/* Details */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-stone-900 dark:text-white font-bold text-sm mb-1 leading-snug">{s.name}</h3>
        <p className="text-stone-500 dark:text-night-400 text-xs leading-relaxed mb-3 line-clamp-2 flex-1">
          {s.description}
        </p>

        {/* Color + properties */}
        <div className="flex flex-wrap gap-1 mb-3">
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-warm-100 dark:bg-night-700 text-stone-600 dark:text-night-200 border border-warm-200 dark:border-night-600">
            🎨 {s.color}
          </span>
          {s.properties?.slice(0, 2).map((p) => (
            <span key={p} className="text-[10px] px-2 py-0.5 rounded-full bg-warm-100 dark:bg-night-700 text-stone-600 dark:text-night-200 border border-warm-200 dark:border-night-600">
              {p}
            </span>
          ))}
        </div>

        {/* Price */}
        <div className="flex items-end justify-between mb-3">
          <div>
            <div className="text-amber-700 dark:text-amber-400 font-semibold text-sm leading-none">Contact for Price</div>
          </div>
          <div className="text-right">
            <div className="text-stone-400 text-[10px]">{s.moq}</div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <a
            href={`${waBase}${waMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-green-500 hover:bg-green-600 text-white text-xs font-bold rounded-xl transition-all active:scale-95"
          >
            <WhatsAppIcon size={13} /> Enquire
          </a>
          <a
            href="/#contact"
            className="flex-1 flex items-center justify-center py-2 bg-gradient-to-r from-amber-500 to-yellow-500 text-stone-900 text-xs font-bold rounded-xl transition-all hover:scale-105 active:scale-95"
          >
            Get Quote
          </a>
        </div>
      </div>
    </div>
  );
}

export default function StonesPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const { catalog, content } = useContent();
  const { stones, categories } = catalog;
  const waBase = `https://wa.me/${content.business.whatsappNumber}?text=`;

  const filtered = useMemo(() => {
    let list = stones;
    if (activeCategory !== "all") list = list.filter((s) => s.category === activeCategory);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.color.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q) ||
          s.properties?.some((p) => p.toLowerCase().includes(q))
      );
    }
    return list;
  }, [stones, activeCategory, search]);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-warm-50 dark:bg-night-950 pt-20 pb-24 md:pb-10">

        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-2 pb-1">
          <Link href="/" className="inline-flex items-center gap-1.5 text-stone-500 dark:text-night-400 hover:text-amber-700 dark:hover:text-amber-400 text-xs transition-colors">
            ← Back to Home
          </Link>
        </div>

        {/* Hero bar */}
        <div className="bg-gradient-to-r from-stone-900 via-stone-800 to-stone-900 py-12 px-5 text-center mb-10">
          <p className="text-amber-400 text-xs font-bold tracking-widest uppercase mb-2">
            Gargi Minerals Industry Consultant
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-2">
            Stones &amp; <span className="shimmer-text">Gems Catalogue</span>
          </h1>
          <p className="text-stone-400 text-sm max-w-lg mx-auto">
            {stones.length}+ natural stones, minerals &amp; gemstones — sourced directly. Prices are indicative; contact us for bulk orders.
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6">

          {/* Search */}
          <div className="relative max-w-md mx-auto mb-6">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 text-base">🔍</span>
            <input
              type="text"
              placeholder="Search by name, color, property..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-3 rounded-2xl bg-white dark:bg-night-800 border border-warm-200 dark:border-night-700 text-stone-900 dark:text-white text-sm placeholder-stone-400 focus:outline-none focus:border-amber-500 transition-colors shadow-sm"
            />
          </div>

          {/* Category tabs — desktop only; mobile uses the fixed bottom nav */}
          <div className="hidden md:flex gap-2 overflow-x-auto pb-2 mb-8 scrollbar-hide justify-start md:justify-center">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all flex-shrink-0 ${
                  activeCategory === cat.id
                    ? "bg-amber-500 text-stone-900 shadow-md shadow-amber-500/30"
                    : "bg-white dark:bg-night-800 text-stone-600 dark:text-night-300 border border-warm-200 dark:border-night-700 hover:border-amber-400"
                }`}
              >
                {cat.emoji} {cat.label}
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  activeCategory === cat.id ? "bg-stone-900/20" : "bg-warm-100 dark:bg-night-700"
                }`}>
                  {cat.id === "all" ? stones.length : stones.filter((s) => s.category === cat.id).length}
                </span>
              </button>
            ))}
          </div>

          {/* Results count */}
          <p className="text-stone-500 dark:text-night-400 text-xs mb-4">
            Showing <span className="font-bold text-amber-700 dark:text-amber-400">{filtered.length}</span> items
            {search && (
              <> matching &ldquo;<span className="text-stone-700 dark:text-stone-300">{search}</span>&rdquo;</>
            )}
          </p>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {filtered.map((s) => (
                <StoneCard key={s.id} s={s} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="text-5xl mb-3">🔍</div>
              <p className="text-stone-500 dark:text-night-400">
                No items found for &ldquo;{search}&rdquo;
              </p>
              <button
                onClick={() => setSearch("")}
                className="mt-3 text-amber-700 dark:text-amber-400 text-sm hover:underline"
              >
                Clear search
              </button>
            </div>
          )}

          {/* Bottom CTA */}
          <div className="mt-14 text-center p-8 rounded-3xl bg-gradient-to-br from-stone-900 to-stone-800 border border-stone-700">
            <p className="text-amber-400 text-xs font-bold tracking-widest uppercase mb-2">
              Can&apos;t find what you need?
            </p>
            <h3 className="text-white font-extrabold text-xl mb-3">We Have 200+ More Varieties</h3>
            <p className="text-stone-400 text-sm mb-6">
              Contact us for custom orders, bulk pricing, lab certificates and exclusive specimens.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={`${waBase}${encodeURIComponent("Hello GMIC! I'm looking for a specific stone. Can you help me?")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-7 py-3 bg-green-500 hover:bg-green-600 text-white font-bold rounded-full text-sm transition-all hover:scale-105"
              >
                <WhatsAppIcon size={17} /> Chat on WhatsApp
              </a>
              <a
                href="/#contact"
                className="flex items-center justify-center px-7 py-3 bg-gradient-to-r from-amber-500 to-yellow-500 text-stone-900 font-bold rounded-full text-sm transition-all hover:scale-105"
              >
                Send Enquiry →
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />

      {/* Bottom category navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 dark:bg-night-950/95 backdrop-blur-md border-t border-warm-200 dark:border-night-700 shadow-[0_-4px_24px_rgba(0,0,0,0.08)]">
        <div className="flex gap-1.5 overflow-x-auto px-3 py-2 scrollbar-hide">
          {categories.map((cat) => {
            const count = cat.id === "all" ? stones.length : stones.filter((s) => s.category === cat.id).length;
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => { setActiveCategory(cat.id); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className={`flex flex-col items-center gap-0.5 px-3 pt-1.5 pb-1 rounded-xl flex-shrink-0 min-w-[56px] transition-all active:scale-95 ${
                  active
                    ? "bg-amber-500 text-stone-900 shadow-md shadow-amber-500/30"
                    : "bg-warm-100 dark:bg-night-800 text-stone-500 dark:text-night-400"
                }`}
              >
                <span className="text-lg leading-none">{cat.emoji}</span>
                <span className="text-[9px] font-bold whitespace-nowrap leading-tight mt-0.5">{cat.label}</span>
                <span className={`text-[8px] font-semibold px-1 rounded-full ${active ? "bg-stone-900/20 text-stone-900" : "bg-warm-200 dark:bg-night-700 text-stone-400"}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
