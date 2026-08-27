"use client";
import { useState } from "react";
import { WhatsAppIcon } from "./Navbar";
import { useContent } from "@/components/ContentProvider";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", service: "", message: "" });
  const [sent, setSent]  = useState(false);
  const { content } = useContent();
  const { contact, business } = content;
  const waLink = `https://wa.me/${business.whatsappNumber}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const sub  = encodeURIComponent(`Enquiry from ${form.name} – ${form.service || "General"}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nService: ${form.service}\n\nMessage:\n${form.message}`);
    window.location.href = `mailto:${business.email}?subject=${sub}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="py-20 bg-white/90 dark:bg-night-900/90">
      <div className="section-divider mb-16 mx-8" />
      <div className="max-w-6xl mx-auto px-5 sm:px-8">

        <div className="text-center mb-10" data-reveal>
          <p className="text-emerald-700 dark:text-emerald-400 text-xs font-bold tracking-widest uppercase mb-3">{contact.eyebrow}</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 dark:text-white mb-4">
            {contact.headingPlain} <span className="shimmer-text">{contact.headingHighlight}</span>
          </h2>
          <p className="text-stone-500 dark:text-night-300 text-sm max-w-md mx-auto">
            {contact.subtitle}
          </p>
        </div>

        {/* WhatsApp banner */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-2xl bg-green-500 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white flex-shrink-0">
              <WhatsAppIcon size={22}/>
            </div>
            <div>
              <div className="text-white font-bold text-sm">Chat on WhatsApp</div>
              <div className="text-green-100 text-xs">Instant response — available 24/7</div>
            </div>
          </div>
          <a href={`${waLink}?text=${encodeURIComponent("Hello GMIC! I'd like to know more about your products and services.")}`}
            target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 bg-white text-green-700 font-bold text-sm rounded-full hover:scale-105 transition-transform flex-shrink-0 active:scale-95">
            <WhatsAppIcon size={16}/> Chat on WhatsApp
          </a>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Info */}
          <div className="space-y-3" data-reveal="left">
            {/* Founder */}
            <div className="flex items-center gap-4 p-5 rounded-2xl bg-warm-50 dark:bg-night-800 border border-warm-200 dark:border-night-700">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-teal-700 flex items-center justify-center text-lg font-extrabold text-stone-900 flex-shrink-0">
                {business.founderName.replace(/^Dr\.\s*/, "").charAt(0)}
              </div>
              <div>
                <div className="text-stone-900 dark:text-white font-bold text-sm">{business.founderName}</div>
                <div className="text-emerald-700 dark:text-emerald-400 text-xs">{business.founderTitle}</div>
                <div className="text-stone-400 dark:text-night-400 text-xs">ISO 9001:2015 Certified · GST: {business.gst}</div>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-4 p-4 rounded-2xl bg-warm-50 dark:bg-night-800 border border-warm-200 dark:border-night-700">
              <div className="w-9 h-9 rounded-xl bg-white dark:bg-night-700 border border-warm-200 dark:border-night-600 flex items-center justify-center text-base flex-shrink-0">📍</div>
              <div>
                <div className="text-stone-400 dark:text-night-400 text-[10px]">Office Address</div>
                <div className="text-stone-800 dark:text-night-100 text-sm leading-snug">
                  {business.addressLine1}<br/>
                  {business.addressLine2}<br/>
                  {business.addressLine3}
                </div>
              </div>
            </div>

            {[
              { icon: "📧", label: "Email",   val: business.email, href: `mailto:${business.email}` },
              { icon: "🌐", label: "Website", val: "www.gargimic.com",     href: "https://www.gargimic.com" },
            ].map((c) => (
              <a key={c.label} href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-warm-50 dark:bg-night-800 border border-warm-200 dark:border-night-700 hover:border-emerald-400 dark:hover:border-emerald-600/50 transition-colors group">
                <div className="w-9 h-9 rounded-xl bg-white dark:bg-night-700 border border-warm-200 dark:border-night-600 flex items-center justify-center text-base flex-shrink-0">{c.icon}</div>
                <div>
                  <div className="text-stone-400 dark:text-night-400 text-[10px]">{c.label}</div>
                  <div className="text-stone-800 dark:text-night-100 text-sm group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">{c.val}</div>
                </div>
              </a>
            ))}

            <a href={waLink} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-2xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800/50 hover:border-green-400 dark:hover:border-green-600 transition-colors group">
              <div className="w-9 h-9 rounded-xl bg-green-100 dark:bg-green-900/40 flex items-center justify-center text-green-600 flex-shrink-0 group-hover:bg-green-500 group-hover:text-white transition-all">
                <WhatsAppIcon size={17}/>
              </div>
              <div>
                <div className="text-stone-400 dark:text-night-400 text-[10px]">WhatsApp</div>
                <div className="text-stone-800 dark:text-night-100 text-sm group-hover:text-green-700 dark:group-hover:text-green-400 transition-colors">Chat on WhatsApp</div>
              </div>
            </a>
          </div>

          {/* Form */}
          <div className="glass rounded-2xl p-6" data-reveal="right">
            {sent ? (
              <div className="text-center py-10">
                <div className="text-4xl mb-3">💌</div>
                <h3 className="text-stone-900 dark:text-white font-bold mb-2">Message Ready!</h3>
                <p className="text-stone-500 dark:text-night-300 text-sm mb-5">Your email client opened with your message pre-filled.</p>
                <a href={`${waLink}?text=${encodeURIComponent("Hello GMIC! I'd like to enquire about your services.")}`}
                  target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-bold rounded-full text-sm transition-all">
                  <WhatsAppIcon size={16}/> Or WhatsApp us
                </a>
                <div className="mt-4">
                  <button onClick={() => setSent(false)} className="text-emerald-700 dark:text-emerald-400 text-sm hover:underline">Send another</button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <h3 className="text-stone-900 dark:text-white font-bold text-base mb-4">Send an Enquiry</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-stone-500 dark:text-night-300 text-xs mb-1 block">Your Name *</label>
                    <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Full name"
                      className="w-full bg-white dark:bg-night-700 border border-warm-200 dark:border-night-600 rounded-xl px-4 py-3 text-stone-900 dark:text-white text-sm placeholder-stone-400 dark:placeholder-night-500 focus:outline-none focus:border-emerald-500 transition-colors"/>
                  </div>
                  <div>
                    <label className="text-stone-500 dark:text-night-300 text-xs mb-1 block">Email *</label>
                    <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full bg-white dark:bg-night-700 border border-warm-200 dark:border-night-600 rounded-xl px-4 py-3 text-stone-900 dark:text-white text-sm placeholder-stone-400 dark:placeholder-night-500 focus:outline-none focus:border-emerald-500 transition-colors"/>
                  </div>
                </div>
                <div>
                  <label className="text-stone-500 dark:text-night-300 text-xs mb-1 block">Interested In</label>
                  <select value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full bg-white dark:bg-night-700 border border-warm-200 dark:border-night-600 rounded-xl px-4 py-3 text-stone-900 dark:text-white text-sm focus:outline-none focus:border-emerald-500 transition-colors">
                    <option value="">Select a service or product...</option>
                    <optgroup label="Gemstones & Minerals">
                      <option>Precious Gemstones (Diamond, Ruby, Emerald, Sapphire)</option>
                      <option>Semi-Precious Stones (Malachite, Opal, Jasper etc.)</option>
                      <option>Mineral Specimens (Lepidolite, Shungite, Cavansite etc.)</option>
                      <option>Rudraksha & Pearls</option>
                      <option>Decorative Stones</option>
                      <option>Bracelets & Jewellery</option>
                    </optgroup>
                    <optgroup label="Services">
                      <option>Geological Survey & Consultant</option>
                      <option>Groundwater Investigation</option>
                      <option>Rainwater Harvesting System</option>
                      <option>Mineral Identification & Valuation</option>
                      <option>Pre-Feasibility Reports</option>
                    </optgroup>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-stone-500 dark:text-night-300 text-xs mb-1 block">Message *</label>
                  <textarea required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your requirements..."
                    className="w-full bg-white dark:bg-night-700 border border-warm-200 dark:border-night-600 rounded-xl px-4 py-3 text-stone-900 dark:text-white text-sm placeholder-stone-400 dark:placeholder-night-500 focus:outline-none focus:border-emerald-500 transition-colors resize-none"/>
                </div>
                <button type="submit"
                  className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-teal-500 text-stone-900 font-bold rounded-xl text-sm hover:scale-[1.02] hover:shadow-lg hover:shadow-emerald-500/30 transition-all active:scale-[.98]">
                  Send Enquiry →
                </button>
                <a href={`${waLink}?text=${encodeURIComponent("Hello GMIC! I'd like to enquire about your products/services.")}`}
                  target="_blank" rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3.5 bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl text-sm transition-all active:scale-[.98]">
                  <WhatsAppIcon size={17}/> Contact via WhatsApp
                </a>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
