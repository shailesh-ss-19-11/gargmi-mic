import Image from "next/image";
import { WhatsAppIcon } from "./Navbar";

const WA_LINK = "https://wa.me/919156457004";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#070B14" }}>
      {/* WhatsApp strip */}
      <div className="bg-green-600 py-3 px-5">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-white text-sm font-medium text-center sm:text-left">
            💬 Questions? Reach us instantly on WhatsApp!
          </p>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2 bg-white text-green-700 font-bold text-sm rounded-full hover:scale-105 transition-transform flex-shrink-0 active:scale-95">
            <WhatsAppIcon size={15}/> Chat on WhatsApp
          </a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">

          {/* Brand */}
          <div>
            <div className="mb-4">
              <Image
                src="/assets/gmic-logo.jpg"
                alt="Gargi Minerals Industry Consultant"
                width={653}
                height={408}
                className="h-14 w-auto rounded-sm"
              />
            </div>
            <p className="text-gray-400 text-xs leading-relaxed mb-4">
              ISO 9001:2015 certified company offering premium minerals, gemstones, and expert geological services across India.
            </p>
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-green-400 hover:text-green-300 text-xs transition-colors">
              <WhatsAppIcon size={13}/> Chat on WhatsApp
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[["#home","Home"],["#products","Products"],["#services","Services"],["#clients","Clients"],["#contact","Contact"]].map(([h,l]) => (
                <li key={h}>
                  <a href={h} className="text-gray-400 hover:text-emerald-400 transition-colors text-sm">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-4">Services</h4>
            <ul className="space-y-2">
              {["Geological Survey","Groundwater Management","Rainwater Harvesting","Mineral Identification","Gemological Valuation"].map((s) => (
                <li key={s} className="text-gray-400 text-sm">{s}</li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-4">Contact</h4>
            <div className="space-y-2.5">
              <div className="text-gray-400 text-xs leading-snug">
                📍 112d/E 141/142, Darshan Colony,<br/>
                Nandanvan Layout, Nagpur – 440009<br/>
                Maharashtra, India
              </div>
              <a href="mailto:gargi.mic@gmail.com" className="flex items-center gap-2 text-gray-400 hover:text-emerald-400 transition-colors text-sm">
                📧 gargi.mic@gmail.com
              </a>
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 text-green-400 hover:text-green-300 transition-colors text-sm">
                <WhatsAppIcon size={14}/> Chat on WhatsApp
              </a>
              <div className="text-gray-600 text-xs pt-1">GST: 27ARCPR5399E1ZD</div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent mb-5" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} Gargi Minerals Industry Consultant · Dr. R.A. Rathod, Founder &amp; CEO
          </p>
          <p className="text-gray-500 text-xs">
            Developed &amp; maintained by{" "}
            <span className="text-emerald-400 font-semibold">Shailesh Gokhale</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
