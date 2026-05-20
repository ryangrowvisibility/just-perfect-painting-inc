import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CertStrip from "@/components/CertStrip";
import StoryColumn from "@/components/StoryColumn";
import OwnersSection from "@/components/OwnersSection";
import ServicesSection from "@/components/ServicesSection";
import CabinetCompare from "@/components/CabinetCompare";
import ProcessSection from "@/components/ProcessSection";
import HeroQuote from "@/components/HeroQuote";
import ServiceAreaSection from "@/components/ServiceAreaSection";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import SchemaJsonLd from "@/components/SchemaJsonLd";

export default function Home() {
  return (
    <main className="relative isolate min-h-[100dvh] overflow-x-clip">
      <SchemaJsonLd />
      <Header />
      <Hero />
      <CertStrip />
      <StoryColumn />
      <OwnersSection />
      <ServicesSection />
      <CabinetCompare />
      <ProcessSection />
      <HeroQuote />
      <ServiceAreaSection />
      <FaqSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
