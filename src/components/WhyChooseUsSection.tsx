import { Zap, Headphones, ShieldCheck, Users } from "lucide-react";
import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const reasons = [
  {
    icon: Zap,
    title: "Efficacité",
    description: "Rapides et sécurisés avec une optimisation du temps et des coûts.",
  },
  {
    icon: Headphones,
    title: "Écoute",
    description: "Des livreurs à l'écoute des besoins et des préférences de leurs différents clients.",
  },
  {
    icon: ShieldCheck,
    title: "Fiabilité",
    description: "Une société fiable avec des services et des prestations de qualité à des prix compétitifs.",
  },
  {
    icon: Users,
    title: "Équipe professionnelle",
    description: "Une équipe certifiée, vos colis sont entre de bonnes mains du début à la fin.",
  },
];

export function WhyChooseUsSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-20 bg-background" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-accent font-semibold mb-2">Pourquoi Nous Choisir</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            ExpressLivraison
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto mt-3 rounded-full" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card rounded-2xl p-8 shadow-md border border-border hover:shadow-xl hover:border-accent/30 transition-all duration-300 text-center hover:-translate-y-1"
            >
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-5">
                <reason.icon className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-lg font-bold text-card-foreground mb-3">
                {reason.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
