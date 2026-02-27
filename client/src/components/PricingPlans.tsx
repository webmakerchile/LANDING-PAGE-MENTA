import React from 'react';
import { motion } from "framer-motion";

export function PricingPlans() {
  const plans = [
    {
      title: "Plan inicial",
      // Color Verde exacto del texto en la imagen
      titleColor: "text-[#9CBFA7]", 
      // Sube esta imagen a tu carpeta public
      image: "/illustration-plan-inicial.png", 
      features: [
        "8 PUBLICACIONES MENSUALES CON SUBIDA DE HISTORIAS",
        "GESTIÓN DE COMUNIDAD",
        "PLANIFICACIÓN DE ESTRATEGIA Y CONTENIDO (CLIENTE ENVÍA MATERIAL AUDIOVISUAL)"
      ]
    },
    {
      title: "Plan intermedio",
      // Color Azul exacto del texto en la imagen
      titleColor: "text-[#AABFD6]", 
      image: "/illustration-plan-intermedio.png", 
      features: [
        "12 PUBLICACIONES MENSUALES CON SUBIDA DE HISTORIAS",
        "4 PUBLICIDADES",
        "GESTIÓN DE COMUNIDAD",
        "PLANIFICACIÓN DE ESTRATEGIA Y CONTENIDO",
        "CREACIÓN DE CONTENIDO AUDIOVISUAL CON CELULAR."
      ]
    },
    {
      title: "Plan profesional",
      // Color Rosado/Rojo exacto del texto en la imagen
      titleColor: "text-[#E6A4B4]", 
      image: "/illustration-plan-profesional.png", 
      features: [
        "12 PUBLICACIONES MENSUALES (6 REELS + 6 CARRUSELES) CON SUBIDA DE HISTORIAS",
        "GESTIÓN DE COMUNIDAD",
        "PLANIFICACIÓN DE ESTRATEGIA Y CONTENIDO",
        "SERVICIO COMPLETO DE AUDIOVISUAL PROFESIONAL",
        "CREACIÓN DE CONTENIDO Y EDICIÓN."
      ]
    }
  ];

  return (
    <section id="planes" className="py-16 md:py-20 bg-background font-['Montserrat']">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              // Tarjeta blanca con bordes redondeados, sombra suave y padding exacto
              className="bg-white rounded-[20px] p-8 pb-12 shadow-[0_4px_30px_rgba(0,0,0,0.06)] flex flex-col items-center text-center h-full hover:shadow-[0_10px_40px_rgba(0,0,0,0.1)] transition-shadow duration-300 border border-transparent"
            >
              {/* Espacio para la ilustración superior */}
              <div className="mb-6 w-full flex justify-center items-end h-40">
                <img 
                  src={plan.image} 
                  alt={plan.title} 
                  className="max-h-full w-auto object-contain"
                  onError={(e) => {
                    // Placeholder por si falta la imagen
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement.innerHTML = `<div class="w-full h-full bg-gray-50 rounded-lg flex items-center justify-center text-gray-300 text-xs">Ilustración ${plan.title}</div>`;
                  }}
                />
              </div>

              {/* Título del Plan: Fuente Bold, tamaño grande */}
              <h3 className={`text-[28px] font-bold mb-8 ${plan.titleColor} tracking-tight`}>
                {plan.title}
              </h3>

              {/* Lista de características: Sin bullets, uppercase, color gris oscuro */}
              <div className="space-y-5 w-full text-left px-2">
                {plan.features.map((feature, i) => (
                  <p key={i} className="text-[#333333] text-[13px] font-medium leading-[1.6] uppercase">
                    {feature}
                  </p>
                ))}
              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}