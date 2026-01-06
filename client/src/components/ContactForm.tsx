import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { siteConfig } from "@/lib/siteConfig";

// Esquema de validación simple
const contactFormSchema = z.object({
  name: z.string().min(2, "El nombre es requerido"),
  email: z.string().email("Correo inválido"),
  phone: z.string().optional(),
  budget: z.string().optional(),
  message: z.string().min(5, "El mensaje es requerido"),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export function ContactForm() {
  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = (data: ContactFormData) => {
    console.log("Formulario enviado:", data);
    // Aquí iría tu lógica de envío (API, EmailJS, etc.)
  };

  return (
    <section id="contacto" className="relative py-24 md:py-32 font-['Montserrat'] bg-[#D0D9E6]">

      {/* IMAGEN DE FONDO (NUBES) */}
      <div 
        className="absolute inset-0 z-0 opacity-60 mix-blend-multiply"
        style={{
          backgroundImage: "url('/clouds-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Contenedor del Formulario */}
      <div className="relative z-10 max-w-5xl mx-auto px-6">

        {/* Título Principal */}
        <h2 className="text-[42px] md:text-[56px] font-bold text-[#1a1a1a] mb-12 tracking-tight text-center md:text-left">
          Trabajemos en tu marca.
        </h2>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-10 max-w-4xl">

          {/* Fila 1: Nombre y Correo */}
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
            <div className="space-y-2">
              <label className="block text-[13px] font-bold text-[#1a1a1a] uppercase tracking-wider">
                NOMBRE
              </label>
              <input 
                {...form.register("name")}
                type="text" 
                className="w-full bg-transparent border-b border-[#1a1a1a] py-2 text-[#1a1a1a] focus:outline-none focus:border-[#A34343] transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-[13px] font-bold text-[#1a1a1a] uppercase tracking-wider">
                *CORREO
              </label>
              <input 
                {...form.register("email")}
                type="email" 
                required
                className="w-full bg-transparent border-b border-[#1a1a1a] py-2 text-[#1a1a1a] focus:outline-none focus:border-[#A34343] transition-colors"
              />
            </div>
          </div>

          {/* Fila 2: Teléfono y Presupuesto */}
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
            <div className="space-y-2">
              <label className="block text-[13px] font-bold text-[#1a1a1a] uppercase tracking-wider">
                TELÉFONO
              </label>
              <input 
                {...form.register("phone")}
                type="tel" 
                className="w-full bg-transparent border-b border-[#1a1a1a] py-2 text-[#1a1a1a] focus:outline-none focus:border-[#A34343] transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-[13px] font-bold text-[#1a1a1a] uppercase tracking-wider">
                PRESUPUESTO (OPCIONAL)
              </label>
              <input 
                {...form.register("budget")}
                type="text" 
                className="w-full bg-transparent border-b border-[#1a1a1a] py-2 text-[#1a1a1a] focus:outline-none focus:border-[#A34343] transition-colors"
              />
            </div>
          </div>

          {/* Fila 3: Mensaje (Caja Grande) */}
          <div className="space-y-2">
            <label className="block text-[13px] font-bold text-[#1a1a1a] uppercase tracking-wider">
              MENSAJE
            </label>
            <textarea 
              {...form.register("message")}
              rows={5}
              className="w-full bg-transparent border border-[#1a1a1a] p-3 text-[#1a1a1a] focus:outline-none focus:border-[#A34343] transition-colors resize-none"
            />
          </div>

          {/* Botón de Enviar (Alineado a la derecha) */}
          <div className="flex justify-end pt-4 pb-12 md:pb-0">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="bg-[#B5C7D3] border border-[#1a1a1a] text-[#1a1a1a] px-12 py-3 text-[14px] font-bold uppercase tracking-widest hover:bg-[#A34343] hover:text-white transition-all shadow-sm"
            >
              ENVIAR
            </motion.button>
          </div>

        </form>
      </div>

      {/* Footer Rojo Inferior */}
      <div className="absolute bottom-0 w-full bg-[#A34343] py-3 text-center">
         <a href={`mailto:${siteConfig.contact.email}`} className="text-[#1a1a1a] font-bold text-sm tracking-wide">
            {siteConfig.contact.email}
         </a>
      </div>

    </section>
  );
}