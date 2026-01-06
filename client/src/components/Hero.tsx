import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/siteConfig";

export function Hero() {
  const scrollToContact = () => {
    const element = document.querySelector("#contacto");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-20 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-menta-green/5 via-transparent to-menta-blue/5 pointer-events-none" />
      <div className="absolute top-1/4 -right-32 w-96 h-96 bg-menta-green/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -left-32 w-96 h-96 bg-menta-blue/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-menta-green/10 text-menta-green text-sm font-medium mb-6"
            >
              <Sparkles className="h-4 w-4" />
              <span data-testid="text-tagline">{siteConfig.tagline}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6"
              data-testid="text-hero-headline"
            >
              <span className="text-foreground">PENSAMOS</span>{" "}
              <span className="text-menta-green">DISTINTO</span>
              <span className="text-foreground">,</span>{" "}
              <br className="hidden lg:block" />
              <span className="text-foreground">CREAMOS</span>{" "}
              <span className="text-menta-blue">MEJOR</span>
              <span className="text-foreground">.</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mb-6"
            >
              <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-4" data-testid="text-hero-subheadline">
                {siteConfig.heroSubheadline}
              </h2>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-xl" data-testid="text-hero-description">
                {siteConfig.heroDescription}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Button
                size="lg"
                onClick={scrollToContact}
                className="bg-menta-green hover:bg-menta-green/90 text-white font-semibold px-8 group"
                data-testid="button-hero-cta"
              >
                {siteConfig.heroCta}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-menta-green via-menta-blue to-menta-terracotta rounded-3xl opacity-20 blur-2xl" />
              <div className="relative bg-gradient-to-br from-menta-green/20 via-menta-blue/20 to-menta-terracotta/20 rounded-3xl p-8 backdrop-blur-sm border border-white/10">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { color: "bg-menta-blue", label: "Estrategia" },
                    { color: "bg-menta-green", label: "Creatividad" },
                    { color: "bg-menta-terracotta", label: "Diseño" },
                    { color: "bg-gradient-to-br from-menta-green to-menta-blue", label: "Resultados" },
                  ].map((item, index) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      className={`${item.color} aspect-square rounded-2xl flex items-center justify-center text-white font-semibold text-sm md:text-base shadow-lg`}
                    >
                      {item.label}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
