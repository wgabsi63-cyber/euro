import { ClipboardList, UserCheck, Truck, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const steps = [
  {
    icon: ClipboardList,
    step: "01",
    title: "Demande en ligne",
    description: "Remplissez notre formulaire simple avec les détails de votre livraison.",
  },
  {
    icon: UserCheck,
    step: "02",
    title: "Confirmation",
    description: "Notre équipe valide votre demande et vous attribue un chauffeur.",
  },
  {
    icon: Truck,
    step: "03",
    title: "Enlèvement",
    description: "Notre chauffeur récupère votre colis à l'adresse indiquée.",
  },
  {
    icon: CheckCircle2,
    step: "04",
    title: "Livraison",
    description: "Votre colis est livré en toute sécurité à destination.",
  },
];

export function HowItWorksSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-20 bg-primary relative overflow-hidden" ref={ref}>
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-accent font-semibold mb-2">Notre Processus</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-4">
            Comment ça marche ?
          </h2>
          <p className="text-lg text-primary-foreground/70 max-w-2xl mx-auto">
            Un processus simple et transparent en 4 étapes
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative"
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[60%] w-full h-0.5 bg-primary-foreground/10" />
              )}

              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-primary-foreground/10 backdrop-blur-sm rounded-2xl shadow-lg flex items-center justify-center border border-primary-foreground/10">
                    <step.icon className="w-9 h-9 text-accent" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center text-xs font-bold text-accent-foreground shadow-md">
                    {step.step}
                  </div>
                </div>
                <h3 className="text-lg font-bold text-primary-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-primary-foreground/60 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
