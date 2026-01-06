import { motion } from "framer-motion";
import { siteConfig } from "@/lib/siteConfig";

// Generamos 18 placeholders para simular la grilla de la imagen (3 filas de 6)
const clients = Array.from({ length: 18 }).map((_, i) => i);

export function ClientLogos() {
  return (
    <section className="py-24 bg-white font-['Montserrat']">
      <div className="max-w-7xl mx-auto px-6">

        {/* Título: Grande, oscuro y centrado */}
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

        {/* Grid de Logos: Limpio, sin bordes, solo los logotipos flotando */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-12 gap-y-16 items-center justify-items-center opacity-80">
          {clients.map((client, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="w-full flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 hover:opacity-100 group"
            >
              {/* PLACEHOLDER PARA LOGO:
                 Aquí debes reemplazar este <div> por tu etiqueta <img> real.
                 Ejemplo: <img src={`/logos/client-${index}.png`} alt="Cliente" className="max-h-12 w-auto object-contain" />
              */}
              <div className="h-8 w-32 bg-gray-200/50 rounded flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                 <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">LOGO {index + 1}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}