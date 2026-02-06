import deliveryAbout from "@/assets/delivery-about.png";

export function AboutSection() {
  return (
    <section className="py-24 pt-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Qui Sommes-nous
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto mt-3" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mt-12">
          {/* Image */}
          <div className="flex justify-center">
            <img
              src={deliveryAbout}
              alt="Notre équipe de livraison"
              className="rounded-2xl shadow-xl max-h-[450px] object-cover"
            />
          </div>

          {/* Content */}
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Notre entreprise de Livraison
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Est reconnue pour le savoir-faire de ses livreurs ainsi que par la diversité de ses services adaptables à tous les besoins.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              La gamme des prestations qu'on met à la disposition de nos chers clients a été bien élaborée et étudiée pour répondre aux différentes attentes en assurant toujours sécurité et flexibilité pour chaque projet de livraison.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-card rounded-xl p-6 border border-border text-center">
                <div className="text-4xl font-bold text-accent mb-1">+15</div>
                <div className="text-sm text-muted-foreground">Années d'expérience</div>
              </div>
              <div className="bg-card rounded-xl p-6 border border-border text-center">
                <div className="text-4xl font-bold text-accent mb-1">15k</div>
                <div className="text-sm text-muted-foreground">Clients satisfaits</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
