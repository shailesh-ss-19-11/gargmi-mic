"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const WA_LINK = "https://wa.me/919156457004";

const links = [
  { href: "/",         label: "Home" },
  { href: "/#about",   label: "About" },
  { href: "/#services",label: "Services" },
  { href: "/#precious",label: "Rashi Ratna" },
  { href: "/stones",   label: "Minerals & Gemstones 💎" },
  { href: "/#clients", label: "Clients" },
  { href: "/#contact", label: "Contact" },
];


function WhatsAppIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
    </svg>
  );
}

export { WhatsAppIcon };

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
      scrolled
        ? "bg-warm-50/95 dark:bg-night-950/95 backdrop-blur-md shadow-md shadow-warm-300/30 dark:shadow-black/40"
        : "bg-transparent"
    }`}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Logo */}
          <a href="#home" className="group">
            <Image
              src="/assets/gmic-logo.jpg"
              alt="Gargi Minerals Industry Consultant"
              width={382}
              height={435}
              className="h-11 w-auto group-hover:scale-105 transition-transform rounded-sm"
              priority
            />
          </a>

          {/* Mobile — WhatsApp only */}
          <div className="flex md:hidden items-center gap-2">
            <a href={`${WA_LINK}?text=${encodeURIComponent("Hello GMIC!")}`} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-2 bg-green-500 text-white text-xs font-bold rounded-full active:scale-95 transition-transform">
              <WhatsAppIcon size={13}/> Chat
            </a>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-0.5">
            {links.map((l) => {
              const isExternal = !l.href.startsWith("/#") && l.href !== "/";
              const Comp = isExternal ? Link : "a";
              return (
                <Comp key={l.href} href={l.href}
                  className={`px-4 py-2 text-sm relative group transition-colors ${
                    scrolled
                      ? "text-stone-700 hover:text-emerald-700"
                      : "text-white/90 hover:text-emerald-300"
                  }`}>
                  {l.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-400 group-hover:w-full transition-all duration-300"/>
                </Comp>
              );
            })}
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
              className="ml-2 flex items-center gap-1.5 px-4 py-2 bg-green-500 hover:bg-green-600 text-white text-xs font-bold rounded-full transition-all hover:scale-105 hover:shadow-lg hover:shadow-green-500/30">
              <WhatsAppIcon size={13}/> WhatsApp
            </a>
            <a href="#contact"
              className="ml-2 px-5 py-2 bg-gradient-to-r from-emerald-500 to-teal-400 text-white font-bold text-sm rounded-full hover:shadow-lg hover:shadow-emerald-500/30 hover:scale-105 transition-all">
              Get Quote
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
