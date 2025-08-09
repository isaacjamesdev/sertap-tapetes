import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import Benefits from "@/components/Benefits";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import InstagramSection from "@/components/InstagramSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";

export default function Home() {
  return (
    <main className="min-h-screen bg-brand-white">
      <Header />
      <Hero />
      <Products />
      <Benefits />
      <InstagramSection />
      <Gallery />
      <Testimonials />
      <ContactSection />
      <Footer />
      <WhatsAppFloatingButton />
    </main>
  );
}
