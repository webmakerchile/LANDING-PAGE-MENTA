import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { ValueProposition } from "@/components/ValueProposition";
import { PricingPlans } from "@/components/PricingPlans";
import { ServicesGrid } from "@/components/ServicesGrid";
import { AgencyDescription } from "@/components/AgencyDescription";
import { TeamSection } from "@/components/TeamSection";
import { ClientLogos } from "@/components/ClientLogos";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <Hero />
        <ValueProposition />
        <PricingPlans />
        <ServicesGrid />
        <AgencyDescription />
        <TeamSection />
        <ClientLogos />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
