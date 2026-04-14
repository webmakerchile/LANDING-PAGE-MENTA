import React from 'react';
import { MessageCircle } from "lucide-react";

export function Hero() {
  const scrollToContact = () => {
    const el = document.querySelector('#contacto');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="overflow-hidden bg-white">

      {/* BANNER PRINCIPAL — imagen completa como fondo */}
      <div className="relative w-full">
        <img
          src="/banner-hero.png"
          alt="Menta Agencia"
          className="w-full object-cover object-center"
          style={{ maxHeight: '80vh', minHeight: '420px' }}
        />

        {/* Botón CTA superpuesto en la parte inferior del banner */}
        <div className="absolute bottom-8 left-0 right-0 flex justify-center z-10">
          <button
            onClick={scrollToContact}
            className="bg-white/90 backdrop-blur-sm hover:bg-[#A34343] hover:text-white text-[#1a1a1a] px-8 py-4 rounded-full flex items-center gap-3 font-bold text-[14px] md:text-[16px] transition-all duration-300 shadow-xl group"
            data-testid="button-hero-cta"
          >
            <MessageCircle size={20} className="group-hover:scale-110 transition-transform" />
            Empecemos a escribir tu historia de éxito
          </button>
        </div>
      </div>

      {/* Franja Verde Inferior */}
      <div className="bg-[#B2C9AD] pt-20 pb-24 px-6 text-center">
        <h3 className="text-white text-[28px] md:text-[44px] font-bold max-w-4xl mx-auto leading-tight mb-8 tracking-tight">
          Sabemos que buscas una agencia digital que vea tu publicidad
        </h3>
        <div className="max-w-3xl mx-auto space-y-6">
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
