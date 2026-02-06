import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Package, Truck, Shield } from "lucide-react";
import trucksBg from "@/assets/trucks-bg.jpg";
import deliveryHero from "@/assets/delivery-hero.png";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-end overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={trucksBg}
          alt="Flotte de camions de livraison"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/40" />
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-32 pb-40 lg:pb-52">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left animate-slide-up">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-4">
              Livraison à Travers Toute la{" "}
              <span className="text-accent">France & Europe</span>
            </h1>
            <h2 className="text-lg sm:text-xl text-primary-foreground/80 mb-8 max-w-xl mx-auto lg:mx-0">
              Solutions sur mesure pour particuliers et entreprises.
              Service express, suivi en temps réel et satisfaction garantie.
            </h2>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/demande">
                <Button variant="hero" size="xl" className="w-full sm:w-auto group">
                  Demander une livraison
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="heroOutline" size="xl" className="w-full sm:w-auto">
                  Nous contacter
                </Button>
              </Link>
            </div>
          </div>

          {/* Delivery Person Image */}
          <div className="hidden lg:flex justify-end items-end">
            <img
              src={deliveryHero}
              alt="Livreur professionnel"
              className="h-[500px] object-contain drop-shadow-2xl animate-fade-in"
            />
          </div>
        </div>
      </div>

      {/* Overlapping Service Cards */}
      <div className="relative z-20 -mb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-0 rounded-2xl overflow-hidden shadow-xl">
            <div className="bg-accent p-8 text-accent-foreground">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent-foreground/20 rounded-xl flex items-center justify-center shrink-0">
                  <Package className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">Particuliers & Entreprises</h3>
                  <p className="text-sm opacity-90">
                    De multiples services et prestations adaptés à tous vos besoins.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-primary p-8 text-primary-foreground">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-foreground/20 rounded-xl flex items-center justify-center shrink-0">
                  <Truck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">Transport en France</h3>
                  <p className="text-sm opacity-90">
                    Transport sécurisé pour particuliers et entreprises sur tout le territoire.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-primary/90 p-8 text-primary-foreground">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-foreground/20 rounded-xl flex items-center justify-center shrink-0">
                  <Shield className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">Service Emballage</h3>
                  <p className="text-sm opacity-90">
                    Vos colis sont protégés grâce à notre service d'emballage professionnel.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
