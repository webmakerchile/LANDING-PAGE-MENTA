import { motion } from "framer-motion";
import { siteConfig } from "@/lib/siteConfig";

export function FounderSection() {
  return (
    <section className="bg-[#B2C9AD] py-20 md:py-28 relative overflow-hidden font-['Montserrat']">

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* COLUMNA IZQUIERDA: FOTO Y DECORACIÓN */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[500px] flex items-end justify-center lg:justify-start"
          >
            <img 
              src="/fundadora.webp" 
              alt="Isidora Fundadora" 
              className="relative z-10 max-h-full object-contain drop-shadow-2xl"
              style={{ maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)' }}
            />
          </motion.div>

          {/* COLUMNA DERECHA: TEXTO */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative z-10"
          >
            {/* Título pequeño */}
            <h3 className="text-[#A34343] text-[24px] font-bold mb-0 ml-2">
              Sobre la fundadora
            </h3>

            {/* Nombre Gigante Cursiva */}
            <h2 className="text-[#A34343] text-[90px] md:text-[110px] leading-none font-bold mb-8 ml-[-10px]" style={{ fontFamily: '"Dancing Script", cursive' }}>
              Isidora
            </h2>

            {/* Texto Descriptivo */}
            <div className="space-y-6 text-[#1a1a1a] font-medium text-[16px] md:text-[17px] leading-relaxed max-w-lg">
              <p>
                <strong className="text-black font-bold">MENTA estudio</strong> ha demostrado ser líder en marketing digital con una sólida experiencia en la transformación de ideas en experiencias digitales excepcionales.
              </p>
              <p>
                Somos socio estratégico comprometido con el crecimiento de las empresas, aportando pasión, creatividad y experiencia para lograr un éxito sostenible en el dinámico entorno digital.
              </p>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}