import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Truck, Clock, Shield } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary/90" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left animate-slide-up">
            <div className="inline-flex items-center gap-2 bg-accent/20 text-accent px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Shield className="w-4 h-4" />
              Service de confiance depuis 2010
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
              Livraison rapide et fiable en{" "}
              <span className="gradient-text">France & Europe</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-primary-foreground/80 mb-8 max-w-xl mx-auto lg:mx-0">
              Confiez vos colis à nos chauffeurs professionnels. 
              Service express, suivi en temps réel et satisfaction garantie.
            </p>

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

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-primary-foreground/10">
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-accent">15k+</div>
                <div className="text-sm text-primary-foreground/60">Livraisons/an</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-accent">98%</div>
                <div className="text-sm text-primary-foreground/60">Satisfaction</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-accent">24h</div>
                <div className="text-sm text-primary-foreground/60">Délai moyen</div>
              </div>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="hidden lg:grid gap-4" style={{ animationDelay: "0.2s" }}>
            <div className="glass-card rounded-2xl p-6 animate-float">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center">
                  <Truck className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Flotte dédiée</h3>
                  <p className="text-sm text-muted-foreground">Nos propres chauffeurs employés pour une qualité garantie</p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 animate-float" style={{ animationDelay: "1s" }}>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Livraison express</h3>
                  <p className="text-sm text-muted-foreground">Options de livraison le jour même ou J+1</p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 animate-float" style={{ animationDelay: "2s" }}>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center">
                  <Shield className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">100% sécurisé</h3>
                  <p className="text-sm text-muted-foreground">Vos colis sont assurés et suivis en temps réel</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 50L48 55C96 60 192 70 288 70C384 70 480 60 576 55C672 50 768 50 864 55C960 60 1056 70 1152 72.5C1248 75 1344 70 1392 67.5L1440 65V100H1392C1344 100 1248 100 1152 100C1056 100 960 100 864 100C768 100 672 100 576 100C480 100 384 100 288 100C192 100 96 100 48 100H0V50Z" fill="hsl(var(--background))"/>
        </svg>
      </div>
    </section>
  );
}
