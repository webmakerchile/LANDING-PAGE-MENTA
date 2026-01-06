import { motion } from "framer-motion";
import { Building2 } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

const placeholderClients = [
  "Cliente 1",
  "Cliente 2",
  "Cliente 3",
  "Cliente 4",
  "Cliente 5",
  "Cliente 6",
];

export function ClientLogos() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-foreground" data-testid="text-clients-title">
            {siteConfig.clientsSection.title}
          </h2>
        </motion.div>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-6 md:gap-8">
          {placeholderClients.map((client, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="flex items-center justify-center p-4 md:p-6 rounded-xl bg-card border border-border transition-all duration-300 group hover:border-menta-green/30"
              data-testid={`logo-client-${index}`}
            >
              <div className="flex flex-col items-center gap-2 opacity-40 group-hover:opacity-70 transition-opacity">
                <Building2 className="h-8 w-8 md:h-10 md:w-10 text-muted-foreground" />
                <span className="text-xs text-muted-foreground hidden md:block">{client}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
