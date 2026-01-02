import Navbar from "@/components/Navbar";
import StatsSection from "@/components/StatsSection";
import TrustSection from "@/components/TrustSection";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import ScrollWrapper from "@/components/ScrollWrapper";

export default function Home() {
  return (
    <ScrollWrapper>
      <main className="bg-white">
        <Navbar />
        <section className="w-full ">
          <HeroSection />
        </section>
        <section id="features" className="w-full">
          <StatsSection />
        </section>
        <section id="services" className="w-full">
          <ServicesSection />
        </section>
        <section className="w-full">
          <TrustSection />
        </section>
        <Footer />
      </main>
    </ScrollWrapper>
  );
}
