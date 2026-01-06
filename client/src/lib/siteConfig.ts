export const siteConfig = {
  name: "Menta Agencia",
  tagline: "BUSCAMOS MARCAS DISPUESTAS A EXPLOTAR SU POTENCIAL",
  heroHeadline: "PENSAMOS DISTINTO, CREAMOS MEJOR.",
  heroSubheadline: "Menta Agencia, un grupo de apasionados por refrescar marcas!",
  heroDescription: "MENTA estudio ha demostrado ser líder en marketing digital con una sólida experiencia en la transformación de ideas en experiencias digitales excepcionales. Somos socio estratégico comprometido con el crecimiento de las empresas, aportando pasión, creatividad y experiencia para lograr un éxito sostenible en el dinámico entorno digital.",
  heroCta: "Empecemos a escribir tu historia de éxito",
  
  navigation: [
    { label: "HOME", href: "#home" },
    { label: "PLANES", href: "#planes" },
    { label: "SERVICIOS", href: "#servicios" },
    { label: "NOSOTROS", href: "#nosotros" },
    { label: "TRABAJEMOS JUNTOS", href: "#contacto" },
  ],
  
  valueProposition: {
    title: "Sabemos que buscas una agencia digital que vea tu publicidad",
    description: "Nos especializamos en marketing digital y publicidad creativa, por ello te ayudaremos a desarrollar estrategias innovadoras que capten la atención de tu audiencia. Contáctanos para llevar tu marca al siguiente nivel con soluciones de marketing efectivas y creativas, que puedas medir con resultados tangibles."
  },
  
  plans: [
    {
      id: "inicial",
      name: "Plan Inicial",
      features: [
        "8 publicaciones mensuales con subida de historias",
        "Gestión de comunidad",
        "Planificación de estrategia y contenido",
        "Cliente envía material audiovisual"
      ],
      highlighted: false
    },
    {
      id: "intermedio",
      name: "Plan Intermedio",
      features: [
        "12 publicaciones mensuales con subida de historias",
        "4 publicidades",
        "Gestión de comunidad",
        "Planificación de estrategia y contenido",
        "Creación de contenido audiovisual con celular"
      ],
      highlighted: true
    },
    {
      id: "profesional",
      name: "Plan Profesional",
      features: [
        "12 publicaciones mensuales (6 reels + 6 carruseles) con subida de historias",
        "Gestión de comunidad",
        "Planificación de estrategia y contenido",
        "Servicio completo de audiovisual profesional",
        "Creación de contenido y edición"
      ],
      highlighted: false
    }
  ],
  
  services: [
    {
      id: "branding",
      title: "BRANDING",
      question: "¿Quieres alcanzar una identidad de marca fuerte y reconocida?",
      description: "Proceso estratégico de construir, gestionar y desarrollar una marca para crear una identidad única y deseable en la mente del consumidor, conectando emocionalmente a través de valores, personalidad y experiencias coherentes, más allá de un simple logo, abarcando desde la identidad visual (colores, tipografía) hasta la voz, el tono y la experiencia del cliente en todos los puntos de contacto para generar lealtad y diferenciarse de la competencia.",
      color: "blue" as const
    },
    {
      id: "web",
      title: "DISEÑO WEB",
      question: "¿Te imaginas una página web que materialice tu visión?",
      description: "Creamos experiencias digitales excepcionales que no solo se ven increíbles, sino que también funcionan perfectamente. Desde landing pages hasta tiendas online completas, desarrollamos sitios web que convierten visitantes en clientes, con diseño responsivo, optimización SEO y una experiencia de usuario impecable.",
      color: "green" as const
    },
    {
      id: "redes",
      title: "GESTIÓN DE REDES",
      question: "¿Quieres que tu marca brille en redes sociales?",
      description: "Gestionamos tus redes sociales de manera integral, desde la creación de contenido hasta la interacción con tu comunidad. Desarrollamos estrategias personalizadas para aumentar tu alcance, engagement y conversiones en todas las plataformas relevantes para tu negocio.",
      color: "terracotta" as const
    },
    {
      id: "estrategia",
      title: "ESTRATEGIA DIGITAL",
      question: "¿Quieres alcanzar tus objetivos de negocio en el mundo digital?",
      description: "Diseñamos estrategias digitales completas que integran todos los canales y tácticas necesarias para alcanzar tus metas de negocio. Desde el análisis de mercado hasta la implementación y medición de resultados, te acompañamos en cada paso del camino.",
      color: "blue" as const
    },
    {
      id: "leads",
      title: "GENERACIÓN DE LEADS",
      question: "¿Necesitas atraer más clientes potenciales a tu negocio?",
      description: "Implementamos campañas de generación de leads altamente efectivas que atraen prospectos calificados a tu negocio. Utilizamos las mejores prácticas en publicidad digital, landing pages optimizadas y automatización de marketing para maximizar tus conversiones.",
      color: "green" as const
    }
  ],
  
  agencyDescription: {
    title: "¿Qué es una agencia de diseño y marketing digital?",
    paragraphs: [
      "Una agencia de diseño y marketing digital es una empresa especializada que crea y ejecuta estrategias online para potenciar la presencia de otras marcas en internet.",
      "Combina creatividad visual (diseño de marca, web) con tácticas de mercado (SEO, redes sociales, publicidad pagada, email marketing) para aumentar visibilidad, atraer clientes y generar ventas, todo medido en tiempo real para optimizar resultados.",
      "Una parte fundamental de su labor es el análisis de resultados y la optimización de estrategias, utilizando métricas para medir el impacto de cada acción y ajustar las tácticas según los objetivos de cada negocio."
    ]
  },
  
  team: {
    title: "EQUIPO MENTA",
    founder: {
      name: "Fundadora",
      bio: "MENTA estudio ha demostrado ser líder en marketing digital con una sólida experiencia en la transformación de ideas en experiencias digitales excepcionales. Somos socio estratégico comprometido con el crecimiento de las empresas, aportando pasión, creatividad y experiencia para lograr un éxito sostenible en el dinámico entorno digital."
    }
  },
  
  clientsSection: {
    title: "Marcas que han confiado en nuestra agencia"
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
      submit: "ENVIAR"
    }
  },
  
  footer: {
    credit: "Desarrollado por webmakerchile.com"
  }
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
