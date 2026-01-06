import { motion } from "framer-motion";
import { ArrowLeft, FileText } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Blog() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-md"
      >
        <div className="w-20 h-20 rounded-2xl bg-menta-green/10 flex items-center justify-center mx-auto mb-6">
          <FileText className="h-10 w-10 text-menta-green" />
        </div>
        
        <h1 className="text-3xl font-bold text-foreground mb-4" data-testid="text-blog-title">
          Blog
        </h1>
        
        <p className="text-muted-foreground mb-8" data-testid="text-blog-coming-soon">
          Próximamente compartiremos artículos, tips y recursos sobre marketing digital y branding.
        </p>
        
        <Link href="/">
          <Button className="bg-menta-green hover:bg-menta-green/90 text-white" data-testid="button-back-home">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver al inicio
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}
