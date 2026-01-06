import { motion } from "framer-motion";
import { Lightbulb, BarChart3, Megaphone } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export function AgencyDescription() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-6" data-testid="text-agency-title">
              {siteConfig.agencyDescription.title}
            </h2>
            
            <div className="space-y-4">
              {siteConfig.agencyDescription.paragraphs.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-muted-foreground text-base md:text-lg leading-relaxed"
                  data-testid={`text-agency-paragraph-${index}`}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid grid-cols-1 gap-6"
          >
            {[
              {
                icon: Lightbulb,
                title: "Creatividad",
                description: "Ideas frescas y originales que destacan tu marca",
                color: "bg-menta-green",
              },
              {
                icon: BarChart3,
                title: "Análisis",
                description: "Métricas y datos para optimizar resultados",
                color: "bg-menta-blue",
              },
              {
                icon: Megaphone,
                title: "Estrategia",
                description: "Planes personalizados para cada negocio",
                color: "bg-menta-terracotta",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="flex items-start gap-4 p-6 rounded-xl bg-card border border-border"
                data-testid={`card-capability-${index}`}
              >
                <div className={`${item.color} w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <item.icon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
