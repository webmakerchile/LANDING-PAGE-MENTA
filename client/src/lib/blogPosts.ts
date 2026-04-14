export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  tag: string;
  date: string;
  color: string;
  content: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: "como-construir-una-identidad-de-marca-solida",
    title: "Cómo construir una identidad de marca sólida",
    excerpt: "La identidad de marca va más allá de un logo bonito. Descubre los elementos clave para crear una marca reconocible y memorable.",
    tag: "Branding",
    date: "10 Abr 2026",
    color: "bg-[#B5C7D3]",
    content: `
      <p>La identidad de marca es el conjunto de elementos visuales y verbales que hacen que tu empresa sea reconocible al instante. Va mucho más allá de tener un logo bonito: incluye colores, tipografías, tono de comunicación, valores y la experiencia general que transmites.</p>

      <h2>¿Por qué importa la identidad de marca?</h2>
      <p>Una marca sólida genera confianza. Cuando un cliente ve siempre los mismos colores, el mismo estilo y el mismo mensaje en todos tus canales, inconscientemente percibe profesionalismo y coherencia. Eso se traduce en más ventas y en clientes más fieles.</p>

      <h2>Los 5 pilares de una identidad de marca fuerte</h2>
      <ul>
        <li><strong>Logo y sistema visual:</strong> Debe ser simple, versátil y memorable. Funciona en blanco y negro, en pequeño y en grande.</li>
        <li><strong>Paleta de colores:</strong> Elige 2 a 4 colores principales y úsalos siempre de la misma manera. Los colores transmiten emociones.</li>
        <li><strong>Tipografía:</strong> Define 1 o 2 familias tipográficas. Una para títulos, otra para texto corrido.</li>
        <li><strong>Tono de voz:</strong> ¿Tu marca es cercana y divertida? ¿O formal y experta? Define cómo hablas y mantén esa coherencia.</li>
        <li><strong>Valores de marca:</strong> ¿Qué defiende tu empresa? ¿Qué promete? Esos valores deben estar presentes en cada decisión creativa.</li>
      </ul>

      <h2>El primer paso: conoce a tu audiencia</h2>
      <p>Antes de diseñar nada, necesitas entender a quién le hablas. Cuál es su edad, qué le preocupa, qué le gusta, cómo toma decisiones de compra. Una marca que conecta con su audiencia no necesita gritar, simplemente resuena.</p>

      <h2>En Menta podemos ayudarte</h2>
      <p>Construir una identidad de marca coherente y potente es uno de los servicios que más disfrutamos en Menta. Si estás empezando o quieres renovar tu marca, conversemos.</p>
    `,
  },
  {
    id: 2,
    slug: "estrategias-de-redes-sociales-que-realmente-funcionan",
    title: "Estrategias de redes sociales que realmente funcionan",
    excerpt: "No se trata de publicar por publicar. Te mostramos cómo crear una estrategia de contenido que conecte con tu audiencia.",
    tag: "Redes Sociales",
    date: "5 Abr 2026",
    color: "bg-[#B2C9AD]",
    content: `
      <p>Publicar todos los días sin una estrategia clara es como gritar en el desierto. Las redes sociales son una herramienta increíblemente poderosa cuando se usan con intención y coherencia, pero pueden ser un gasto enorme de energía si no tienes un plan.</p>

      <h2>El error más común</h2>
      <p>La mayoría de las marcas se preocupan por publicar con frecuencia, pero no por publicar con sentido. La frecuencia importa mucho menos que la relevancia. Un post que conecta de verdad con tu audiencia vale más que diez posts genéricos.</p>

      <h2>Cómo construir una estrategia de contenido efectiva</h2>
      <ul>
        <li><strong>Define tus objetivos:</strong> ¿Quieres más seguidores? ¿Más ventas? ¿Posicionarte como experto? Cada objetivo requiere un tipo de contenido diferente.</li>
        <li><strong>Conoce tu plataforma:</strong> Instagram no es igual que LinkedIn ni que TikTok. Adapta el formato y el tono a cada canal.</li>
        <li><strong>Crea pilares de contenido:</strong> Define 3 a 5 temas sobre los que siempre hablarás. Eso te da dirección y le da coherencia a tu perfil.</li>
        <li><strong>Planifica con anticipación:</strong> Un calendario editorial de 2 a 4 semanas te quita el estrés de "qué publico hoy".</li>
        <li><strong>Analiza y ajusta:</strong> Revisa mensualmente qué publicaciones funcionaron mejor y por qué. Repite lo que funciona.</li>
      </ul>

      <h2>La constancia es la clave</h2>
      <p>No se trata de ser viral, se trata de ser consistente. Las marcas que crecen en redes sociales son aquellas que aparecen regularmente con contenido de valor para su comunidad.</p>

      <h2>¿Necesitas ayuda con tu estrategia?</h2>
      <p>En Menta gestionamos las redes sociales de marcas que quieren crecer de forma inteligente. Contáctanos y diseñamos tu estrategia juntos.</p>
    `,
  },
  {
    id: 3,
    slug: "meta-ads-guia-para-principiantes",
    title: "Meta ADS: guía para principiantes",
    excerpt: "Aprende a configurar tus primeras campañas en Facebook e Instagram Ads de forma efectiva y sin desperdiciar presupuesto.",
    tag: "Meta ADS",
    date: "28 Mar 2026",
    color: "bg-[#4A6670]",
    content: `
      <p>Meta ADS (antes Facebook Ads) es una de las plataformas de publicidad digital más poderosas del mundo. Permite llegar exactamente al tipo de persona que quieres, en el momento preciso. Pero si no sabes cómo configurar una campaña, puedes perder mucho presupuesto sin resultados.</p>

      <h2>¿Qué es Meta ADS?</h2>
      <p>Es la plataforma publicitaria de Meta que incluye Facebook, Instagram, Messenger y Audience Network. Puedes crear anuncios en formato imagen, video, carrusel, stories y más, y segmentarlos por edad, ubicación, intereses, comportamientos y mucho más.</p>

      <h2>Antes de empezar: lo que necesitas tener</h2>
      <ul>
        <li>Una página de Facebook para tu negocio</li>
        <li>Una cuenta de Instagram vinculada (recomendado)</li>
        <li>Acceso al Administrador de Anuncios de Meta</li>
        <li>El píxel de Meta instalado en tu sitio web</li>
        <li>Un presupuesto mínimo para comenzar (desde $5 USD/día)</li>
      </ul>

      <h2>Estructura de una campaña</h2>
      <p>Meta organiza la publicidad en tres niveles:</p>
      <ul>
        <li><strong>Campaña:</strong> Defines el objetivo (tráfico, ventas, reconocimiento, etc.)</li>
        <li><strong>Conjunto de anuncios:</strong> Defines la audiencia, el presupuesto y el calendario</li>
        <li><strong>Anuncio:</strong> El creativo que verá tu audiencia (imagen, video, texto)</li>
      </ul>

      <h2>El error más costoso</h2>
      <p>Intentar llegar a "todo el mundo". La segmentación es tu mejor amiga en Meta ADS. Mientras más específica sea tu audiencia, mejor rendimiento tendrás con el mismo presupuesto.</p>

      <h2>¿Quieres campañas que realmente funcionen?</h2>
      <p>En Menta gestionamos campañas de Meta ADS orientadas a resultados medibles. Si quieres empezar a invertir en publicidad digital de forma inteligente, conversemos.</p>
    `,
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
