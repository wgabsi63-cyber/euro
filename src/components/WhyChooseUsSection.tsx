import { Zap, Headphones, ShieldCheck, Users } from "lucide-react";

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
    description: "Une équipe certifiée, vous avez l'assurance que vos colis sont entre de bonnes mains du début à la fin.",
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="py-20 bg-muted/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-accent font-semibold mb-2">Pourquoi Nous Choisir</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            ExpressLivraison
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto mt-3" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="bg-card rounded-2xl p-6 shadow-md border border-border hover:shadow-xl hover:border-accent/30 transition-all duration-300 text-center"
            >
              <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <reason.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-card-foreground mb-2">
                {reason.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
