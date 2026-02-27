import { motion } from "framer-motion";
import { siteConfig } from "@/lib/siteConfig";

export function ClientLogos() {
  return (
    <section className="py-24 bg-white font-['Montserrat']">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-[32px] md:text-[42px] font-bold text-[#1a1a1a] leading-tight">
            {siteConfig.clientsSection.title}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="w-full flex justify-center"
        >
          <img 
            src="/logos-clientes.jpg" 
            alt="Marcas que han confiado en nuestra agencia" 
            className="hidden md:block w-full max-w-5xl object-contain"
            data-testid="img-client-logos-desktop"
          />
          <img 
            src="/logos-clientes-mobile.png" 
            alt="Marcas que han confiado en nuestra agencia" 
            className="block md:hidden w-full max-w-sm object-contain"
            data-testid="img-client-logos-mobile"
          />
        </motion.div>
      </div>
    </section>
  );
}