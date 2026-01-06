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
            {/* Decoración: Flor detrás (Placeholder para tu imagen 'flower.png') */}
            <div className="absolute top-10 left-10 w-40 h-40 opacity-80 z-0 rotate-[-15deg]">
               {/* Si tienes la flor, descomenta esto: 
               <img src="/flower-decoration.png" alt="Flor" className="w-full h-full object-contain" />
               */}
               {/* SVG Placeholder de la flor si no tienes imagen */}
               <svg viewBox="0 0 100 100" className="w-full h-full fill-[#FFF5F5]">
                 <path d="M50 0 C60 20 80 20 100 50 C80 80 60 80 50 100 C40 80 20 80 0 50 C20 20 40 20 50 0 Z" />
               </svg>
            </div>

            {/* FOTO PRINCIPAL: Isidora escribiendo */}
            {/* Nota: Necesitas una foto recortada (PNG transparente) de la fundadora mirando hacia abajo */}
            <img 
              src="/founder-isidora.png" 
              alt="Isidora Fundadora" 
              className="relative z-10 max-h-full object-contain drop-shadow-2xl"
              style={{ maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)' }}
            />

            {/* Flecha Garabato Superior Izquierda */}
            <svg className="absolute top-20 -left-6 w-24 h-24 text-[#1a1a1a] z-20 hidden md:block" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20,80 Q10,50 40,20 L35,25 M40,20 L35,15" strokeLinecap="round" strokeLinejoin="round" />
            </svg>

             {/* Flecha Garabato Inferior Derecha (apuntando al texto) */}
             <svg className="absolute bottom-10 -right-10 w-32 h-32 text-[#1a1a1a] z-20 hidden md:block rotate-12" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M10,10 Q50,50 90,90 M80,90 L90,90 L90,80" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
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
            <h2 className="text-[#A34343] text-[90px] md:text-[110px] leading-none font-normal mb-8 ml-[-10px]" style={{ fontFamily: '"Pattaya", cursive' }}>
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

            {/* Flecha Garabato Decorativa Superior Derecha */}
            <svg className="absolute -top-10 right-0 w-40 h-20 text-[#1a1a1a] z-0 opacity-80" viewBox="0 0 200 100" fill="none" stroke="currentColor" strokeWidth="1.5">
               <path d="M10,50 Q50,10 90,50 T180,50 L170,40 M180,50 L170,60" strokeLinecap="round" strokeLinejoin="round" />
            </svg>

            {/* Garabato espiral abajo */}
            <svg className="absolute -bottom-20 right-20 w-24 h-24 text-[#1a1a1a] z-0" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
               <path d="M50,50 m-40,0 a40,40 0 1,0 80,0 a40,40 0 1,0 -80,0" strokeDasharray="10 15" strokeLinecap="round" />
            </svg>

          </motion.div>
        </div>
      </div>
    </section>
  );
}