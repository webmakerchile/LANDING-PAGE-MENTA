export const siteConfig = {
  name: "Menta Agencia",
  tagline: "BUSCAMOS MARCAS DISPUESTAS A EXPLOTAR SU POTENCIAL",
  heroHeadline: "PENSAMOS DISTINTO, CREAMOS MEJOR.",
  heroSubheadline:
    "Menta Agencia, un grupo de apasionados por refrescar marcas!",
  heroDescription:
    "MENTA estudio ha demostrado ser líder en marketing digital con una sólida experiencia en la transformación de ideas en experiencias digitales excepcionales. Somos socio estratégico comprometido con el crecimiento de las empresas, aportando pasión, creatividad y experiencia para lograr un éxito sostenible en el dinámico entorno digital.",
  heroCta: "Empecemos a escribir tu historia de éxito",

  navigation: [
    { label: "HOME", href: "#home" },
    { label: "PLANES", href: "#planes" },
    { label: "SERVICIOS", href: "#servicios" },
    { label: "NOSOTROS", href: "#nosotros" },
    { label: "TRABAJEMOS JUNTOS", href: "#contacto" },
  ],

  

  plans: [
    {
      id: "inicial",
      name: "Plan Inicial",
      features: [
        "8 publicaciones mensuales con subida de historias",
        "Gestión de comunidad",
        "Planificación de estrategia y contenido",
        "Cliente envía material audiovisual",
      ],
      highlighted: false,
    },
    {
      id: "intermedio",
      name: "Plan Intermedio",
      features: [
        "12 publicaciones mensuales con subida de historias",
        "4 publicidades",
        "Gestión de comunidad",
        "Planificación de estrategia y contenido",
        "Creación de contenido audiovisual con celular",
      ],
      highlighted: true,
    },
    {
      id: "profesional",
      name: "Plan Profesional",
      features: [
        "12 publicaciones mensuales (6 reels + 6 carruseles) con subida de historias",
        "Gestión de comunidad",
        "Planificación de estrategia y contenido",
        "Servicio completo de audiovisual profesional",
        "Creación de contenido y edición",
      ],
      highlighted: false,
    },
  ],

  services: [
    {
      id: "branding",
      title: "BRANDING",
      question: "¿Quieres alcanzar una identidad de marca fuerte y reconocida?",
      description:
        "Proceso estratégico de construir, gestionar y desarrollar una marca...", // (Texto completo igual)
      color: "blue", // AZUL
    },
    {
      id: "web",
      title: "DISEÑO WEB",
      question: "¿Te imaginas una página web que materialice tu visión?",
      description: "Creamos experiencias digitales excepcionales...", // (Texto completo igual)
      color: "green", // VERDE
    },
    {
      id: "redes",
      title: "GESTIÓN DE REDES",
      question: "¿Quieres que tu marca brille en redes sociales?",
      description: "Gestionamos tus redes sociales de manera integral...", // (Texto completo igual)
      color: "terracotta", // ROJO
    },
    {
      id: "estrategia",
      title: "ESTRATEGIA", // (Título corto como en la imagen)
      question: "¿Quieres alcanzar tus objetivos de marca?",
      description: "Diseñamos estrategias digitales completas...", // (Texto completo igual)
      color: "terracotta", // ROJO (Corregido según imagen)
    },
    {
      id: "leads",
      title: "GENERACIÓN DE LEADS",
      question: "¿Te imaginas una página web que materialice tu visión?", // (Texto visible en imagen)
      description: "Implementamos campañas de generación de leads...", // (Texto completo igual)
      color: "blue", // AZUL (Corregido según imagen, ocupa 2 espacios)
    },
  ],

  agencyDescription: {
    title: "¿Qué es una agencia de diseño y marketing digital?",
    paragraphs: [
      "Una agencia de diseño y marketing digital es una empresa especializada que crea y ejecuta estrategias online para potenciar la presencia de otras marcas en internet.",
      "Combina creatividad visual (diseño de marca, web) con tácticas de mercado (SEO, redes sociales, publicidad pagada, email marketing) para aumentar visibilidad, atraer clientes y generar ventas, todo medido en tiempo real para optimizar resultados.",
      "Una parte fundamental de su labor es el análisis de resultados y la optimización de estrategias, utilizando métricas para medir el impacto de cada acción y ajustar las tácticas según los objetivos de cada negocio.",
    ],
  },

  team: {
    title: "EQUIPO MENTA",
    founder: {
      name: "Fundadora",
      bio: "MENTA estudio ha demostrado ser líder en marketing digital con una sólida experiencia en la transformación de ideas en experiencias digitales excepcionales. Somos socio estratégico comprometido con el crecimiento de las empresas, aportando pasión, creatividad y experiencia para lograr un éxito sostenible en el dinámico entorno digital.",
    },
  },

  clientsSection: {
    title: "Marcas que han confiado en nuestra agencia",
  },

  contact: {
    title: "Trabajemos en tu marca.",
    email: "contacto@mentadesign.cl",
    formLabels: {
      name: "NOMBRE",
      email: "*CORREO",
      phone: "TELÉFONO",
      budget: "PRESUPUESTO (OPCIONAL)",
      message: "MENSAJE",
      submit: "ENVIAR",
    },
  },

  footer: {
    credit: "Desarrollado por webmakerchile.com",
  },
};

export type ServiceColor = "blue" | "green" | "terracotta";

export interface Service {
  id: string;
  title: string;
  question: string;
  description: string;
  color: ServiceColor;
}

export interface Plan {
  id: string;
  name: string;
  features: string[];
  highlighted: boolean;
}
