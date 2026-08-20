import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Products from "@/components/Products";
import PreciousStones from "@/components/PreciousStones";
import Clients from "@/components/Clients";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import MobileBottomNav from "@/components/MobileBottomNav";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <main className="relative pb-16">
      {/* Site-wide ambient aurora */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="aurora-blob animate-float-slow"
          style={{ width: 520, height: 520, top: "-8%", left: "-6%", background: "radial-gradient(circle, #10b981, transparent 65%)" }} />
        <div className="aurora-blob animate-float"
          style={{ width: 440, height: 440, top: "38%", right: "-8%", background: "radial-gradient(circle, #6366f1, transparent 65%)" }} />
        <div className="aurora-blob animate-float-slow"
          style={{ width: 380, height: 380, bottom: "-6%", left: "30%", background: "radial-gradient(circle, #d4af37, transparent 65%)" }} />
      </div>

      <ScrollReveal />
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Products />
      <PreciousStones />
      <Clients />
      <Contact />
      <Footer />
      <WhatsAppFloat />
      <MobileBottomNav />
    </main>
  );
}
