import { motion } from "framer-motion";
import { siteConfig } from "@/lib/siteConfig";

export function ValueProposition() {
  return (
    <section className="py-20 md:py-28 bg-card relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-menta-green/5 to-menta-blue/5 pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-6 text-center relative">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-6"
          data-testid="text-value-title"
        >
          {siteConfig.valueProposition.title}
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-muted-foreground text-base md:text-lg leading-relaxed"
          data-testid="text-value-description"
        >
          {siteConfig.valueProposition.description}
        </motion.p>
      </div>
    </section>
  );
}
