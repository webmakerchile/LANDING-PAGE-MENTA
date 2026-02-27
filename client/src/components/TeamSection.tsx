import { motion } from "framer-motion";

// Datos exactos extraídos de la imagen
const teamMembers = [
  {
    id: "isidora",
    name: "Isidora Sánchez",
    role: "DISEÑO INTEGRAL",
    subrole: "Creatividad estratégica",
    details: ["EXPERTA EN MARKETING GROWTH", "Colaboración efectiva", "Análisis de marca"],
    alignment: "right", // Texto a la izquierda, Imagen a la derecha
    image: "/team-isidora.webp"
  },
  {
    id: "javiera",
    name: "Javiera Stitic",
    role: "DISEÑADORA GRÁFICA PROFESIONAL",
    subrole: "",
    details: ["Especialidad en área creativa", "Análisis de marca & creación de contenido"],
    alignment: "left", // Imagen a la izquierda, Texto a la derecha
    image: "/team-javiera.webp"
  },
  {
    id: "victor",
    name: "Victor Sánchez",
    role: "ÁREA AUDIOVISUAL",
    subrole: "",
    details: ["Creación & edición de material audiovisual"],
    alignment: "right",
    image: "/team-victor.webp"
  },
  {
    id: "lukas",
    name: "Lukas Cruzat",
    role: "COMUNICADOR AUDIOVISUAL & FOTÓGRAFO",
    subrole: "",
    details: ["Especialidad en publicidad, grabación y edición de vídeo, animación 2D"],
    alignment: "left",
    image: "/team-lukas.webp"
  },
  {
    id: "miembro5",
    name: "Nuevo Miembro",
    role: "ROL DEL MIEMBRO",
    subrole: "",
    details: ["Descripción del rol"],
    alignment: "right",
    image: ""
  },
  {
    id: "miembro6",
    name: "Nuevo Miembro",
    role: "ROL DEL MIEMBRO",
    subrole: "",
    details: ["Descripción del rol"],
    alignment: "left",
    image: ""
  }
];

export function TeamSection() {
  return (
    <section id="nosotros" className="py-24 bg-[#FFF5F5] font-['Montserrat']">
      <div className="max-w-6xl mx-auto px-6">

        {/* Título Principal */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-[40px] font-bold text-[#1a1a1a] uppercase tracking-tight">
            EQUIPO MENTA
          </h2>
        </motion.div>

        {/* Grid de Equipo */}
        <div className="grid md:grid-cols-2 gap-x-4 gap-y-16">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              // Flex container: si es 'right', alinea al final (texto izq - foto der)
              // si es 'left', alinea al inicio (foto izq - texto der)
              className={`flex items-center gap-6 ${
                member.alignment === 'right' 
                  ? 'flex-col-reverse md:flex-row md:justify-end md:text-right' 
                  : 'flex-col-reverse md:flex-row-reverse md:justify-end md:text-left'
              }`}
            >

              {/* Bloque de Texto */}
              <div className="flex flex-col justify-center max-w-[260px]">
                {/* Roles en Rojo Terracota */}
                <h3 className="text-[#A34343] font-bold text-[15px] leading-tight uppercase mb-1">
                  {member.role}
                </h3>
                {member.subrole && (
                  <p className="text-[#333] text-[15px] leading-tight mb-3">
                    {member.subrole}
                  </p>
                )}

                {/* Detalles extra */}
                <div className="text-[#333] text-[15px] leading-snug space-y-1">
                  {member.details.map((line, i) => (
                    <p key={i} className={i === 0 && member.details.length > 1 ? "text-[#A34343] font-bold uppercase mb-1" : ""}>
                      {line}
                    </p>
                  ))}
                </div>
              </div>

              {/* Bloque de Imagen y Nombre */}
              <div className="flex flex-col items-center">
                {/* Foto con forma de flor (Clip-path simulado con border-radius complejo o imagen PNG) */}
                <div className="w-32 h-32 md:w-36 md:h-36 relative mb-3">
                   {/* Sube las fotos recortadas con la forma de flor o usa este estilo para simularlo */}
                   {member.image ? (
                     <img 
                        src={member.image} 
                        alt={member.name}
                        className="w-full h-full object-cover rounded-[2rem] shadow-sm bg-white" 
                        style={{ borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%" }} 
                     />
                   ) : (
                     <div 
                        className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400 shadow-sm"
                        style={{ borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%" }}
                     >
                       <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                         <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0" />
                       </svg>
                     </div>
                   )}
                </div>

                {/* Cápsula de Nombre */}
                <div className="bg-[#A34343] text-white px-4 py-1.5 rounded-full text-[13px] font-bold shadow-md whitespace-nowrap">
                  {member.name}
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}