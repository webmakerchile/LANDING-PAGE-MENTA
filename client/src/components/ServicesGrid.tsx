import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X } from "lucide-react";
import { siteConfig, type Service } from "@/lib/siteConfig";

// Colores exactos extraídos de la imagen
const colorClasses = {
  blue: "bg-[#B5C7D3]",       // Azul Menta
  green: "bg-[#B2C9AD]",      // Verde Menta
  terracotta: "bg-[#A34343]", // Rojo Terracota
};

export function ServicesGrid() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <section id="servicios" className="bg-white font-['Montserrat']">
      {/* GRID EXACTO:
         - grid-cols-1 en móvil
         - grid-cols-3 en desktop
         - Gap de 0 para que las tarjetas se toquen como bloques sólidos
      */}
      <div className="grid grid-cols-1 md:grid-cols-3 w-full">
        {siteConfig.services.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            // Lógica de expansión: Si es 'leads', ocupa 2 columnas (md:col-span-2)
            className={`${colorClasses[service.color]} 
              ${service.id === 'leads' ? 'md:col-span-2' : 'md:col-span-1'} 
              relative h-[300px] flex flex-col items-center justify-center p-8 text-center cursor-pointer transition-all duration-300 hover:brightness-105 hover:z-10`}
            onClick={() => setSelectedService(service)}
          >
            {/* Título */}
            <h3 className="text-white text-[28px] font-bold uppercase mb-4 tracking-tight drop-shadow-sm leading-none">
              {service.title}
            </h3>

            {/* Pregunta */}
            <p className="text-white text-[15px] font-medium max-w-[280px] mx-auto leading-snug opacity-95">
              {service.question}
            </p>

            {/* Botón + (Círculo blanco pequeño) */}
            <div className="absolute top-6 right-6 bg-white rounded-full w-8 h-8 flex items-center justify-center shadow-sm">
              <Plus size={16} className="text-gray-800" strokeWidth={3} />
            </div>
          </motion.div>
        ))}
      </div>

      {/* MODAL DESPLEGABLE (Mismo diseño limpio) */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setSelectedService(null)}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-white rounded-[20px] max-w-lg w-full p-8 relative shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Botón Cerrar */}
              <button 
                onClick={() => setSelectedService(null)}
                className="absolute top-5 right-5 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={24} />
              </button>

              <div className="flex flex-col items-center text-center">
                {/* Ilustración */}
                <div className="mb-6 h-36 w-full flex items-center justify-center">
                   {/* Usa las ilustraciones recortadas aquí */}
                   <img 
                      src={`/service-${selectedService.id}.png`} 
                      alt={selectedService.title} 
                      className="h-full object-contain" 
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        e.currentTarget.parentElement.innerHTML = '<div class="text-gray-300">Ilustración</div>';
                      }}
                   />
                </div>

                {/* Título en color del servicio */}
                <h3 className={`text-[26px] font-bold mb-4 uppercase ${
                   selectedService.color === 'blue' ? 'text-[#B5C7D3]' : 
                   selectedService.color === 'green' ? 'text-[#B2C9AD]' : 'text-[#A34343]'
                }`}>
                  {selectedService.title}
                </h3>

                {/* Barra separadora lateral como en el diseño (detalle sutil) */}
                <div className="w-px h-12 bg-gray-200 mb-4 hidden"></div>

                {/* Descripción Justificada */}
                <p className="text-[#555] text-[14px] leading-[1.6] text-center px-2">
                  {selectedService.description}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}