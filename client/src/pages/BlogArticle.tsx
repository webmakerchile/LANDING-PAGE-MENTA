import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useLocation, useParams } from "wouter";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { getPostBySlug, blogPosts } from "@/lib/blogPosts";

export default function BlogArticle() {
  const params = useParams<{ slug: string }>();
  const [, navigate] = useLocation();
  const post = getPostBySlug(params.slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-white font-['Montserrat']">
        <Navigation />
        <div className="flex flex-col items-center justify-center pt-48 pb-32 gap-6">
          <h1 className="text-[32px] font-bold text-[#1a1a1a]">Artículo no encontrado</h1>
          <button
            onClick={() => navigate("/blog")}
            className="inline-flex items-center gap-2 bg-[#A34343] text-white px-6 py-3 rounded-full font-bold text-[14px] hover:opacity-90 transition-opacity"
          >
            <ArrowLeft size={16} /> Volver al Blog
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white font-['Montserrat']">
      <Navigation />

      {/* Header del artículo */}
      <section className={`${post.color} pt-36 pb-16`}>
        <div className="max-w-3xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <button
              onClick={() => navigate("/blog")}
              className="inline-flex items-center gap-2 text-white/80 hover:text-white text-[13px] font-bold uppercase tracking-wider mb-8 transition-colors"
              data-testid="button-back-blog"
            >
              <ArrowLeft size={15} /> Volver al Blog
            </button>

            <div className="flex items-center gap-3 mb-4">
              <span className="bg-white/30 text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                {post.tag}
              </span>
              <span className="text-white/70 text-[12px] uppercase tracking-wider">{post.date}</span>
            </div>

            <h1 className="text-[32px] md:text-[44px] font-extrabold text-white leading-tight">
              {post.title}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Contenido del artículo */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="prose-menta"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* CTA al final */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-16 bg-[#FFF5F5] rounded-2xl p-10 text-center"
        >
          <p className="text-[15px] text-[#666] mb-6">
            ¿Te gustó este artículo? Revisa más contenido en nuestro blog.
          </p>
          <button
            onClick={() => navigate("/blog")}
            className="inline-flex items-center gap-2 bg-[#A34343] text-white px-6 py-3 rounded-full font-bold text-[14px] hover:opacity-90 transition-opacity"
            data-testid="button-more-articles"
          >
            <ArrowLeft size={16} /> Ver más artículos
          </button>
        </motion.div>
      </section>

      {/* Artículos relacionados */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <h2 className="text-[22px] font-bold text-[#1a1a1a] mb-8">Otros artículos</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {blogPosts.filter((p) => p.slug !== post.slug).map((related) => (
            <button
              key={related.id}
              onClick={() => navigate(`/blog/${related.slug}`)}
              className="text-left bg-white rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-shadow duration-300 group"
              data-testid={`card-related-${related.id}`}
            >
              <div className={`${related.color} h-24`} />
              <div className="p-5">
                <span className="text-[11px] font-bold text-[#B2C9AD] uppercase tracking-wider">{related.tag}</span>
                <h3 className="text-[15px] font-bold text-[#1a1a1a] mt-1 mb-2 leading-snug group-hover:text-[#A34343] transition-colors">
                  {related.title}
                </h3>
                <span className="text-[12px] font-bold text-[#A34343] uppercase tracking-wider">Leer más →</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
