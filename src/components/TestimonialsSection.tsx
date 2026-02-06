import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";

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
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-20 bg-muted/30" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-accent font-semibold mb-2">ILS NOUS ONT FAIT CONFIANCE</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Témoignages de nos clients satisfaits
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto mt-3 rounded-full" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card rounded-2xl p-6 shadow-md border border-border hover:shadow-lg transition-all duration-300 relative"
            >
              <Quote className="w-8 h-8 text-accent/20 absolute top-4 right-4" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4 italic">
                "{t.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                  <span className="text-accent font-bold text-sm">{t.name.charAt(0)}</span>
                </div>
                <p className="font-semibold text-card-foreground text-sm">{t.name}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
