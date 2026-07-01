import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Products from "@/components/Products";
import Clients from "@/components/Clients";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import MobileBottomNav from "@/components/MobileBottomNav";

export default function Home() {
  return (
    <main className="pb-16">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Products />
      <Clients />
      <Contact />
      <Footer />
      <WhatsAppFloat />
      <MobileBottomNav />
    </main>
  );
}
