import { Package, Zap, Globe, Building2 } from "lucide-react";

const services = [
  {
    icon: Zap,
    title: "Livraison Express",
    description: "Livraison le jour même ou J+1 pour vos envois urgents. Idéal pour les documents importants et colis prioritaires.",
  },
  {
    icon: Package,
    title: "Transport de Colis",
    description: "Transport sécurisé de colis de toutes tailles. Emballage professionnel et manipulation avec soin.",
  },
  {
    icon: Building2,
    title: "Service B2B",
    description: "Solutions logistiques sur mesure pour les entreprises. Contrats dédiés et facturation mensuelle.",
  },
  {
    icon: Globe,
    title: "Livraison Européenne",
    description: "Réseau étendu couvrant la France et l'Europe. Délais optimisés et tarifs compétitifs.",
  },
];

export function ServicesSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Nos Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Une gamme complète de solutions de livraison adaptées à vos besoins
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-card rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-border hover:border-accent/30"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <service.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-card-foreground mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
