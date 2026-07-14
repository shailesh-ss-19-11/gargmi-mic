"use client";
import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import { WhatsAppIcon } from "./Navbar";

const WA_LINK = "https://wa.me/919156457004";

const SLIDES = [
  {
    src: "https://images.unsplash.com/photo-1523848309072-c199db53f137?auto=format&fit=crop&w=1920&q=80",
    alt: "Open cast mining operations",
  },
  {
    src: "https://images.unsplash.com/photo-1517089152318-42ec560349c0?auto=format&fit=crop&w=1920&q=80",
    alt: "Mining site with equipment",
  },
  {
    src: "https://images.unsplash.com/photo-1560427450-00fa9481f01e?auto=format&fit=crop&w=1920&q=80",
    alt: "Natural mineral specimens",
  },
];

/** Counts from 0 → target once the component is on screen. */
function useCountUp(target: number, duration = 1600) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !started.current) {
        started.current = true;
        const t0 = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - t0) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setVal(Math.round(eased * target));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [target, duration]);

  return { val, ref };
}

function Stat({ target, suffix, label }: { target: number; suffix: string; label: string }) {
  const { val, ref } = useCountUp(target);
  return (
    <div ref={ref} className="text-center">
      <div className="text-xl sm:text-3xl font-extrabold text-emerald-400 tabular-nums">{val}{suffix}</div>
      <div className="text-white/60 text-[10px] sm:text-xs mt-0.5 tracking-wide">{label}</div>
    </div>
  );
}

export default function Hero() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Swiper background */}
      <div className="absolute inset-0">
        <Swiper
          modules={[Autoplay, EffectFade]}
          effect="fade"
          autoplay={{ delay: 4500, disableOnInteraction: false }}
          loop
          allowTouchMove={false}
          onSlideChange={(s) => setActive(s.realIndex)}
          className="hero-swiper"
          style={{ width: "100%", height: "100%" }}
        >
          {SLIDES.map((slide, i) => (
            <SwiperSlide key={slide.src} style={{ height: "100%" }}>
              <img
                src={slide.src}
                alt={slide.alt}
                className={active === i ? "kenburns-loop" : ""}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Rich gradient overlay */}
      <div className="absolute inset-0 z-10"
        style={{ background: "linear-gradient(180deg, rgba(2,5,15,0.55) 0%, rgba(2,5,15,0.45) 40%, rgba(2,5,15,0.72) 100%)" }} />

      {/* Floating glows */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full blur-3xl opacity-20 z-10 animate-float-slow"
        style={{ background: "radial-gradient(#10b981,transparent 70%)" }} />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full blur-3xl opacity-15 z-10 animate-float"
        style={{ background: "radial-gradient(#d4af37,transparent 70%)" }} />

      {/* ISO badge */}
      <div className="absolute top-20 right-4 sm:top-24 sm:right-10 z-20 glass rounded-xl px-3 py-2 text-center animate-float">
        <div className="gold-text font-bold text-[10px] tracking-wider">ISO 9001:2015</div>
        <div className="text-white/60 text-[9px]">Certified Co.</div>
      </div>

      {/* Hero content */}
      <div className="relative z-20 text-center px-5 max-w-4xl mx-auto w-full">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-emerald-300 text-[11px] font-semibold mb-7 tracking-widest uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Premium Minerals &amp; Geological Services
        </div>

        {/* Heading */}
        <h1 className="font-extrabold text-white leading-tight mb-3" style={{ textShadow: "0 2px 24px rgba(0,0,0,0.9)" }}>
          <span className="block text-5xl sm:text-6xl lg:text-7xl">GARGI</span>
          <span className="shimmer-text-bright block text-2xl sm:text-3xl lg:text-3xl">Minerals Industry Consultant</span>
        </h1>
        <p className="text-white/80 text-sm sm:text-base max-w-xl mx-auto leading-relaxed mb-6" style={{ textShadow: "0 1px 12px rgba(0,0,0,0.8)" }}>
          Your trusted partner for premium natural minerals, gemstones, diamonds &amp; expert geological services across India.
        </p>

        {/* Trust badges */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {["🏆 ISO 9001:2015", "🌏 Pan-India Service", "🔬 20+ Yrs Expertise", "💎 1000+ Clients"].map((b) => (
            <span key={b} className="glass text-white/80 text-[11px] font-medium px-3 py-1.5 rounded-full">{b}</span>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <a href="#products"
            className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-400 text-stone-900 font-bold rounded-full text-sm hover:scale-105 hover:shadow-xl hover:shadow-emerald-500/40 transition-all duration-300 active:scale-95">
            Explore Products →
          </a>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 bg-green-500 hover:bg-green-600 text-white font-bold rounded-full text-sm hover:scale-105 hover:shadow-xl hover:shadow-green-500/30 transition-all duration-300 active:scale-95 animate-wa-pulse">
            <WhatsAppIcon size={17} /> WhatsApp Us
          </a>
        </div>

        {/* Desktop contact strip */}
        <div className="mt-6 hidden sm:flex items-center justify-center gap-6">
          <a href="mailto:gargi.mic@gmail.com" className="flex items-center gap-2 text-white/75 hover:text-emerald-300 transition-colors text-sm" style={{ textShadow: "0 1px 8px rgba(0,0,0,0.8)" }}>
            📧 gargi.mic@gmail.com
          </a>
        </div>

        {/* Stats */}
        <div className="mt-10 grid grid-cols-3 gap-4 max-w-xs sm:max-w-sm mx-auto">
          <Stat target={1000} suffix="+" label="Clients" />
          <Stat target={20} suffix="+" label="Yrs Exp." />
          <div className="text-center">
            <div className="text-xl sm:text-3xl font-extrabold text-emerald-400">ISO</div>
            <div className="text-white/60 text-[10px] sm:text-xs mt-0.5 tracking-wide">Certified</div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-1.5 text-white/50 z-20">
        <span className="text-[10px] tracking-widest uppercase">Scroll</span>
        <div className="w-px h-7 bg-gradient-to-b from-emerald-400 to-transparent animate-pulse" />
      </div>
    </section>
  );
}
