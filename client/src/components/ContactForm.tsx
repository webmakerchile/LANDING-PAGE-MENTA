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
      {/* Debes subir la imagen de nubes como 'clouds-bg.jpg' a tu carpeta public */}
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
          <div className="flex justify-end pt-4">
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

        {/* Botón Flotante de WhatsApp (Izquierda) y Footer Rojo */}
        {/* Esto se maneja mejor en el componente Footer global, pero aquí está el botón verde si lo quieres fijo */}
        <div className="fixed bottom-6 left-6 z-50">
           <a 
             href="https://wa.me/56912345678" 
             target="_blank" 
             className="w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
           >
             <svg width="30" height="30" viewBox="0 0 24 24" fill="white">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.698c.995.551 1.95.842 3.29.842l.004-.001c3.181 0 5.767-2.587 5.768-5.767s-2.587-5.767-5.766-5.767zm6.307 9.873c-.22.613-1.077 1.135-1.488 1.178-.363.039-.817.159-2.827-.674-1.29-.534-2.128-1.841-2.259-2.016-.131-.176-1.076-1.433-1.076-2.733 0-1.299.68-1.938.922-2.203.204-.225.545-.281.725-.281.18 0 .361.002.518.006.166.004.389-.063.606.458.225.544.763 1.868.83 2.003.067.135.112.292.01.46-.101.168-.157.269-.303.437-.134.157-.281.349-.123.618.399.685 1.071 1.485 1.938 2.257.653.582 1.205.795 1.631 1.009.28.14.654.123.896-.134.292-.309 1.246-1.45 1.583-1.944.337-.494.674-.415 1.123-.247.449.169 2.852 1.344 3.346 1.591.494.247.83.371.942.562.112.191.112 1.111-.108 1.724z"/>
             </svg>
           </a>
        </div>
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