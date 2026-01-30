import { Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight, Home } from "lucide-react";

const Confirmation = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-20 lg:pt-24 flex items-center justify-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-lg mx-auto text-center">
            {/* Success Icon */}
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6 animate-fade-in">
              <CheckCircle2 className="w-10 h-10 text-green-600" />
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 animate-slide-up">
              Demande envoyée !
            </h1>

            <p className="text-lg text-muted-foreground mb-8 animate-slide-up" style={{ animationDelay: "0.1s" }}>
              Merci pour votre confiance. Votre demande de livraison a été enregistrée avec succès. 
              Notre équipe vous contactera dans les plus brefs délais pour confirmer les détails.
            </p>

            {/* What's Next */}
            <div className="bg-secondary rounded-xl p-6 mb-8 text-left animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <h3 className="font-semibold text-foreground mb-4">Que se passe-t-il ensuite ?</h3>
              <ol className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-sm font-medium shrink-0">1</span>
                  <span className="text-muted-foreground">Notre équipe examine votre demande</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-sm font-medium shrink-0">2</span>
                  <span className="text-muted-foreground">Nous vous contactons pour confirmer les détails et le tarif</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-sm font-medium shrink-0">3</span>
                  <span className="text-muted-foreground">Un chauffeur est assigné à votre livraison</span>
                </li>
              </ol>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: "0.3s" }}>
              <Link to="/">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  <Home className="w-4 h-4 mr-2" />
                  Retour à l'accueil
                </Button>
              </Link>
              <Link to="/demande">
                <Button variant="default" size="lg" className="w-full sm:w-auto">
                  Nouvelle demande
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Confirmation;
