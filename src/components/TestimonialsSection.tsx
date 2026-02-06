import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Marie Dupont",
    text: "Une très bonne expérience avec ExpressLivraison. Professionnels et ponctuels, j'étais très satisfaite du service !",
    rating: 5,
  },
  {
    name: "Pierre Martin",
    text: "Entreprise professionnelle et sérieuse. Merci à toute l'équipe pour leur efficacité et leur gentillesse.",
    rating: 5,
  },
  {
    name: "Sophie Bernard",
    text: "Une bonne équipe, rapide et soigneuse. Je recommande vivement pour toute livraison urgente.",
    rating: 5,
  },
  {
    name: "Laurent Petit",
    text: "Service impeccable du début à la fin. Mes colis sont toujours arrivés en parfait état. Très professionnel.",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-accent font-semibold mb-2">ILS NOUS ONT FAIT CONFIANCE</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Témoignages de nos clients satisfaits
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto mt-3" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-card rounded-2xl p-6 shadow-md border border-border hover:shadow-lg transition-shadow"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                "{t.text}"
              </p>
              <p className="font-semibold text-card-foreground">{t.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
