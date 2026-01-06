import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X, Palette, Globe, Share2, Target, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { siteConfig, type Service, type ServiceColor } from "@/lib/siteConfig";

const serviceIcons: Record<string, typeof Palette> = {
  branding: Palette,
  web: Globe,
  redes: Share2,
  estrategia: Target,
  leads: Users,
};

const colorClasses: Record<ServiceColor, string> = {
  blue: "bg-menta-blue",
  green: "bg-menta-green",
  terracotta: "bg-menta-terracotta",
};

export function ServicesGrid() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const scrollToContact = () => {
    setSelectedService(null);
    setTimeout(() => {
      const element = document.querySelector("#contacto");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 300);
  };

  return (
    <section id="servicios" className="py-20 md:py-28 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4" data-testid="text-services-title">
            Nuestros Servicios
          </h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto">
            Soluciones integrales para impulsar tu presencia digital
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.services.map((service, index) => {
            const Icon = serviceIcons[service.id] || Palette;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`${colorClasses[service.color]} aspect-square rounded-2xl p-6 md:p-8 flex flex-col items-center justify-center text-white cursor-pointer relative group shadow-lg`}
                  onClick={() => setSelectedService(service)}
                  data-testid={`card-service-${service.id}`}
                >
                  <Icon className="h-12 w-12 md:h-16 md:w-16 mb-4 opacity-90" />
                  <h3 className="text-xl md:text-2xl font-bold text-center mb-2" data-testid={`text-service-title-${service.id}`}>
                    {service.title}
                  </h3>
                  <p className="text-sm md:text-base text-center opacity-90 mb-4" data-testid={`text-service-question-${service.id}`}>
                    {service.question}
                  </p>
                  
                  <Button
                    size="icon"
                    variant="outline"
                    className="absolute bottom-4 right-4 bg-white/20 border-white/30 text-white hover:bg-white/30"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedService(service);
                    }}
                    data-testid={`button-expand-${service.id}`}
                    aria-label={`Ver más sobre ${service.title}`}
                  >
                    <Plus className="h-5 w-5" />
                  </Button>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedService && (
          <Dialog open={!!selectedService} onOpenChange={() => setSelectedService(null)}>
            <DialogContent className="max-w-2xl" data-testid={`modal-service-${selectedService.id}`}>
              <DialogHeader>
                <div className="flex items-center gap-4 mb-2">
                  <div className={`w-12 h-12 rounded-xl ${colorClasses[selectedService.color]} flex items-center justify-center`}>
                    {(() => {
                      const Icon = serviceIcons[selectedService.id] || Palette;
                      return <Icon className="h-6 w-6 text-white" />;
                    })()}
                  </div>
                  <DialogTitle className="text-2xl font-bold" data-testid="text-modal-title">
                    {selectedService.title}
                  </DialogTitle>
                </div>
                <DialogDescription className="text-base leading-relaxed text-muted-foreground" data-testid="text-modal-description">
                  {selectedService.description}
                </DialogDescription>
              </DialogHeader>
              
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <Button
                  onClick={scrollToContact}
                  className={`flex-1 ${colorClasses[selectedService.color]} hover:opacity-90 text-white`}
                  data-testid="button-modal-contact"
                >
                  Solicitar información
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setSelectedService(null)}
                  className="flex-1"
                  data-testid="button-modal-close"
                >
                  Cerrar
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </AnimatePresence>
    </section>
  );
}
