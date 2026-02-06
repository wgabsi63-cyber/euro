import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export function CTASection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-24 bg-accent relative overflow-hidden" ref={ref}>
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent-foreground rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-foreground rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-accent-foreground mb-6">
            Prêt à expédier votre colis ?
          </h2>
          <p className="text-lg text-accent-foreground/80 mb-8">
            Obtenez une réponse rapide de notre équipe. Service professionnel et tarifs compétitifs.
          </p>
          <Link to="/demande">
            <Button
              size="xl"
              className="group bg-primary text-primary-foreground font-bold hover:bg-primary/90 shadow-xl hover:shadow-2xl"
            >
              Faire une demande maintenant
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
