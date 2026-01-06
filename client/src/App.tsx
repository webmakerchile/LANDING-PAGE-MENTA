import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

// Importamos la Landing Page completa que acabamos de construir
import LandingPage from "@/pages/LandingPage";

// Si aún no tienes creadas estas páginas, puedes comentarlas temporalmente
import Blog from "@/pages/Blog"; 
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      {/* Ruta principal carga nuestra Landing Page */}
      <Route path="/" component={LandingPage} />

      {/* Rutas adicionales */}
      <Route path="/blog" component={Blog} />

      {/* Ruta 404 por defecto */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;