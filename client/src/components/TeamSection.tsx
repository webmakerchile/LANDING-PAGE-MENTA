import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { siteConfig } from "@/lib/siteConfig";

export function TeamSection() {
  return (
    <section id="nosotros" className="py-20 md:py-28 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground" data-testid="text-team-title">
            {siteConfig.team.title}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-background rounded-2xl p-8 md:p-12 shadow-lg border border-border">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
              <div className="flex-shrink-0">
                <Avatar className="w-32 h-32 md:w-40 md:h-40 ring-4 ring-menta-green/20">
                  <AvatarFallback className="bg-gradient-to-br from-menta-green to-menta-blue text-white text-3xl md:text-4xl font-bold">
                    M
                  </AvatarFallback>
                </Avatar>
              </div>
              
              <div className="flex-1 text-center md:text-left">
                <div className="mb-4">
                  <Quote className="h-8 w-8 text-menta-green/30 mx-auto md:mx-0" />
                </div>
                
                <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2" data-testid="text-founder-name">
                  Sobre la {siteConfig.team.founder.name}
                </h3>
                
                <p className="text-muted-foreground text-base md:text-lg leading-relaxed" data-testid="text-founder-bio">
                  {siteConfig.team.founder.bio}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-16 text-center"
        >
          <p className="text-lg text-muted-foreground mb-8" data-testid="text-team-cta">
            ¿Trabajamos en tu marca?
          </p>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              const element = document.querySelector("#contacto");
              if (element) {
                element.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="bg-menta-green hover:bg-menta-green/90 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
            data-testid="button-work-together"
          >
            Contáctanos
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
