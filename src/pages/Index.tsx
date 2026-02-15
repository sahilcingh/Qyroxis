import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PhilosophySection from "@/components/PhilosophySection";
import CapabilitiesSection from "@/components/CapabilitiesSection";
import ApproachSection from "@/components/ApproachSection";
import WhySection from "@/components/WhySection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <PhilosophySection />
      <CapabilitiesSection />
      <ApproachSection />
      <WhySection />
      <ContactSection />
      <Footer />
    </main>
  );
};

export default Index;
