import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react"; // Usaremos esto como icono de chat/WhatsApp
import { siteConfig } from "@/lib/siteConfig";

export function AgencyDescription() {
  return (
    <section id="nosotros" className="py-24 md:py-32 bg-white relative overflow-hidden font-['Montserrat']">

      {/* Decoración de fondo (Mancha lila sutil detrás de la estatua) */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-[#E6A4B4]/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* COLUMNA IZQUIERDA: TEXTO */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Título */}
            <h2 className="text-[32px] md:text-[40px] font-bold text-[#1a1a1a] mb-8 leading-[1.15] tracking-tight">
              {siteConfig.agencyDescription.title}
            </h2>

            {/* Párrafos */}
            <div className="space-y-6 text-[#4a4a4a]">
              {siteConfig.agencyDescription.paragraphs.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className="text-[15px] md:text-[16px] leading-[1.6] font-medium text-justify"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>
          </motion.div>

          {/* COLUMNA DERECHA: IMAGEN (ESTATUA) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center lg:justify-end relative"
          >
            {/* Debes recortar la estatua de tu imagen original y subirla como 'agency-statue.png' */}
            <img 
              src="/agency-statue.png" 
              alt="Estrategia y Diseño Menta" 
              className="w-full max-w-[450px] object-contain drop-shadow-xl"
            />

            {/* Elemento decorativo flotante (Mariposa) - Opcional si ya viene en la imagen */}
            <motion.div 
               animate={{ y: [0, -10, 0] }}
               transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
               className="absolute top-0 right-10 w-12 h-12 bg-transparent"
            >
               {/* Aquí iría la mariposa si estuviera separada */}
            </motion.div>
          </motion.div>
        </div>

        {/* BOTÓN INFERIOR: WHATSAPP */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-24 flex justify-center"
        >
          <a 
            href="https://wa.me/56912345678" // Reemplaza con el número real
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white hover:bg-[#fafafa] text-[#1a1a1a] px-8 py-4 rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-gray-100 flex items-center gap-4 transition-all duration-300 hover:-translate-y-1"
          >
            <div className="w-10 h-10 bg-[#25D366] rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform">
              <MessageCircle size={24} fill="white" className="text-white" />
            </div>
            <span className="text-[20px] font-bold tracking-tight">
              ¿Trabajamos en tu marca?
            </span>
          </a>
        </motion.div>

      </div>
    </section>
  );
}