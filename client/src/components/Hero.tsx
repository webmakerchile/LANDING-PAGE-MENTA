import React from 'react';
import { MessageCircle } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="pt-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">

          {/* Lado Izquierdo: Collage Visual (Usando tu imagen con todos los elementos) */}
          <div className="relative flex justify-center lg:justify-start">
            <img 
              src="/hero.webp" 
              alt="Menta Agencia Creativa" 
              className="w-full max-w-[550px] z-10" 
            />
          </div>

          {/* Lado Derecho: Textos con tamaños y pesos exactos */}
          <div className="flex flex-col gap-6">
            <h2 className="text-[36px] md:text-[44px] font-bold leading-[1.1] text-[#1a1a1a] tracking-tight">
              Menta Agencia, un grupo de apasionados por refrescar marcas!
            </h2>
            <div className="text-[16px] md:text-[17px] space-y-6 text-[#444] leading-relaxed">
              <p>
                <strong className="text-black font-extrabold uppercase tracking-tighter">MENTA estudio</strong> ha demostrado ser líder en marketing digital con una sólida experiencia en la transformación de ideas en experiencias digitales excepcionales.
              </p>
              <p>
                Somos socio estratégico comprometido con el crecimiento de las empresas, aportando pasión, creatividad y experiencia para lograr un éxito sostenible en el dinámico entorno digital.
              </p>
            </div>
          </div>
        </div>

        {/* Botón CTA - Color Azul #B5C7D3 exacto */}
        <div className="flex justify-center -mb-8 relative z-20">
          <button className="bg-[#B5C7D3] hover:bg-[#A34343] hover:text-white text-[#1a1a1a] px-10 py-4 rounded-full flex items-center gap-3 font-bold text-[15px] transition-all duration-300 shadow-lg group">
            <MessageCircle size={20} className="group-hover:scale-110 transition-transform" />
            Empecemos a escribir tu historia de éxito
          </button>
        </div>
      </div>

      {/* Franja Verde Inferior - Color #B2C9AD exacto */}
      <div className="bg-[#B2C9AD] pt-24 pb-28 px-6 text-center">
        <h3 className="text-white text-[34px] md:text-[48px] font-bold max-w-4xl mx-auto leading-tight mb-8 tracking-tight">
          Sabemos que buscas una agencia digital que vea tu publicidad 
        </h3>
        <div className="max-w-3xl mx-auto space-y-8">
          <p className="text-white text-[15px] md:text-[18px] leading-relaxed font-medium">
            Nos especializamos en marketing digital y publicidad creativa, por ello te ayudaremos a desarrollar estrategias innovadoras que capten la atención de tu audiencia.
          </p>
          <p className="text-white text-[15px] md:text-[18px] leading-relaxed font-medium">
            Contáctanos para llevar tu marca al siguiente nivel con soluciones de marketing efectivas y creativas, que puedas medir con resultados tangibles.
          </p>
        </div>
      </div>
    </section>
  );
}