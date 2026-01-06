import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { ValueProposition } from "@/components/ValueProposition"; // Asumo que este componente ya lo tienes o es un placeholder
import { PricingPlans } from "@/components/PricingPlans";
import { ServicesGrid } from "@/components/ServicesGrid";
import { AgencyDescription } from "@/components/AgencyDescription";
import { TeamSection } from "@/components/TeamSection";
import { FounderSection } from "@/components/FounderSection"; // <--- Importado
import { ClientLogos } from "@/components/ClientLogos"; // Asumo que este componente ya lo tienes
import { ContactForm } from "@/components/ContactForm"; // Asumo que este componente ya lo tienes
import { Footer } from "@/components/Footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background font-['Montserrat']">
      <Navigation />
      <main>
        <Hero />
        {/* Si ValueProposition no lo hemos creado, asegúrate de que exista o coméntalo */}
        <ValueProposition /> 

        {/* Nota: En el diseño original los Servicios suelen ir antes de los Planes, 
            pero respeto tu orden actual si así lo prefieres */}
        <PricingPlans />
        <ServicesGrid />

        <AgencyDescription />
        <TeamSection />

        {/* Nueva sección agregada aquí */}
        <FounderSection /> 

        <ClientLogos />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}