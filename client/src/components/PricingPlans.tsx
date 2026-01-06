import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/siteConfig";

export function PricingPlans() {
  const scrollToContact = () => {
    const element = document.querySelector("#contacto");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="planes" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4" data-testid="text-pricing-title">
            Nuestros Planes
          </h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto">
            Elige el plan que mejor se adapte a las necesidades de tu marca
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {siteConfig.plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card
                className={`h-full relative overflow-visible ${
                  plan.highlighted
                    ? "ring-2 ring-menta-green shadow-xl md:-translate-y-4"
                    : ""
                }`}
                data-testid={`card-plan-${plan.id}`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-menta-green text-white px-4 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                    <Star className="h-3 w-3 fill-current" />
                    Recomendado
                  </div>
                )}
                
                <CardHeader className="pb-4">
                  <CardTitle className="text-xl md:text-2xl font-bold text-center" data-testid={`text-plan-name-${plan.id}`}>
                    {plan.name}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-menta-green/10 flex items-center justify-center">
                          <Check className="h-3 w-3 text-menta-green" />
                        </div>
                        <span className="text-sm text-muted-foreground" data-testid={`text-feature-${plan.id}-${featureIndex}`}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button
                    onClick={scrollToContact}
                    className={`w-full ${
                      plan.highlighted
                        ? "bg-menta-green hover:bg-menta-green/90 text-white"
                        : ""
                    }`}
                    variant={plan.highlighted ? "default" : "outline"}
                    data-testid={`button-select-plan-${plan.id}`}
                  >
                    Consultar
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
