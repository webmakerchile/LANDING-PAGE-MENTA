import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { blogPosts } from "@/lib/blogPosts";

export default function Blog() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-white font-['Montserrat']">
      <Navigation />

      {/* Hero */}
      <section className="bg-[#FFF5F5] pt-36 pb-20 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-[48px] md:text-[64px] font-extrabold text-[#1a1a1a] uppercase tracking-tight mb-4">
            Nuestro Blog
          </h1>
          <p className="text-[18px] text-[#666] max-w-xl mx-auto">
            Consejos, tendencias y novedades del mundo digital
          </p>
        </motion.div>
      </section>

      {/* Posts grid */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-3 gap-8">
          {blogPosts.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              className="bg-white rounded-2xl overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.07)] flex flex-col hover:shadow-[0_12px_36px_rgba(0,0,0,0.12)] transition-shadow duration-300 cursor-pointer group"
              onClick={() => navigate(`/blog/${post.slug}`)}
              data-testid={`card-blog-${post.id}`}
            >
              {/* Color block header */}
              <div className={`${post.color} h-40 flex items-center justify-center`}>
                <span className="text-white text-5xl font-black opacity-20 select-none">M</span>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-[#B2C9AD] text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {post.tag}
                  </span>
                  <span className="text-[12px] text-[#999] uppercase tracking-wider">{post.date}</span>
                </div>

                <h2 className="text-[18px] font-bold text-[#1a1a1a] leading-snug mb-3 flex-1 group-hover:text-[#A34343] transition-colors">
                  {post.title}
                </h2>

                <p className="text-[14px] text-[#666] leading-relaxed mb-5">
                  {post.excerpt}
                </p>

                <span className="text-[13px] font-bold text-[#A34343] uppercase tracking-wider group-hover:opacity-70 transition-opacity">
                  Leer más →
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Volver al inicio */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-20 text-center bg-[#FFF5F5] rounded-2xl p-12"
        >
          <p className="text-[16px] text-[#999] mb-6">
            Próximamente publicaremos más artículos sobre marketing digital, branding y diseño web.<br />
            En Shopify podrán crear y publicar nuevos artículos directamente desde el panel de administración.
          </p>
          <button
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 bg-[#A34343] text-white px-6 py-3 rounded-full font-bold text-[14px] hover:opacity-90 transition-opacity"
            data-testid="button-back-home"
          >
            <ArrowLeft size={16} />
            Volver al inicio
          </button>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
