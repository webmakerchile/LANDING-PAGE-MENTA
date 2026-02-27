import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-foreground text-background py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <img 
              src="/menta-logo.png" 
              alt="Menta" 
              className="h-14 w-auto object-contain mb-4"
              data-testid="img-footer-logo"
            />
            <p className="text-background/70 text-sm leading-relaxed">
              Agencia de marketing digital especializada en transformar ideas en experiencias digitales excepcionales.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-semibold mb-4">Enlaces</h4>
            <ul className="space-y-2">
              {siteConfig.navigation.map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => scrollToSection(item.href)}
                    className="text-background/70 hover:text-menta-green transition-colors text-sm"
                    data-testid={`link-footer-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-semibold mb-4">Servicios</h4>
            <ul className="space-y-2">
              {siteConfig.services.map((service) => (
                <li key={service.id}>
                  <button
                    onClick={() => scrollToSection("#servicios")}
                    className="text-background/70 hover:text-menta-green transition-colors text-sm"
                    data-testid={`link-footer-service-${service.id}`}
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="font-semibold mb-4">Contacto</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-menta-green flex-shrink-0" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-background/70 hover:text-menta-green transition-colors text-sm"
                  data-testid="link-footer-email"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-menta-green flex-shrink-0" />
                <span className="text-background/70 text-sm">Santiago, Chile</span>
              </li>
            </ul>
          </motion.div>
        </div>

        <div className="border-t border-background/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-background/50 text-sm" data-testid="text-copyright">
              {currentYear} Menta Agencia. Todos los derechos reservados.
            </p>
            <p className="text-background/50 text-sm" data-testid="text-credits">
              {siteConfig.footer.credit}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
