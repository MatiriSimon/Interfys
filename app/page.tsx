import ContactSection from "@/src/components/ContactSection";
import FeaturedApps from "@/src/components/FeaturedApps";
import FloatingWhatsApp from "@/src/components/FloatingWhatsApp";
import Footer from "@/src/components/Footer";
import Hero from "@/src/components/Hero";
import LocationMap from "@/src/components/LocationMap";
import Navbar from "@/src/components/Navbar";
import Services from "@/src/components/Services";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <FeaturedApps />
        <LocationMap />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
