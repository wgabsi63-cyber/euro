import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Loader2, MapPin, Package, Calendar, Phone, User, Mail } from "lucide-react";

const deliverySchema = z.object({
  clientName: z.string().min(2, "Le nom doit contenir au moins 2 caractères").max(100),
  clientPhone: z.string().min(10, "Numéro de téléphone invalide").max(20),
  clientEmail: z.string().email("Email invalide").optional().or(z.literal("")),
  pickupAddress: z.string().min(5, "Adresse de collecte requise").max(500),
  deliveryAddress: z.string().min(5, "Adresse de livraison requise").max(500),
  itemType: z.string().min(1, "Type d'article requis"),
  itemSize: z.string().optional(),
  itemWeight: z.string().optional(),
  requestedDate: z.string().min(1, "Date souhaitée requise"),
  requestedTime: z.string().optional(),
  clientNotes: z.string().max(1000).optional(),
});

type DeliveryFormData = z.infer<typeof deliverySchema>;

const itemTypes = [
  { value: "documents", label: "Documents" },
  { value: "colis_petit", label: "Petit colis (< 5kg)" },
  { value: "colis_moyen", label: "Colis moyen (5-20kg)" },
  { value: "colis_grand", label: "Grand colis (> 20kg)" },
  { value: "palette", label: "Palette" },
  { value: "fragile", label: "Article fragile" },
  { value: "autre", label: "Autre" },
];

export function DeliveryRequestForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<DeliveryFormData>({
    resolver: zodResolver(deliverySchema),
  });

  const onSubmit = async (data: DeliveryFormData) => {
    setIsSubmitting(true);
    try {
      const { error } = await supabase.from("delivery_requests").insert({
        client_name: data.clientName,
        client_phone: data.clientPhone,
        client_email: data.clientEmail || null,
        pickup_address: data.pickupAddress,
        delivery_address: data.deliveryAddress,
        item_type: data.itemType,
        item_size: data.itemSize || null,
        item_weight: data.itemWeight || null,
        requested_date: data.requestedDate,
        requested_time: data.requestedTime || null,
        client_notes: data.clientNotes || null,
      });

      if (error) throw error;

      navigate("/confirmation");
    } catch (error) {
      console.error("Error submitting delivery request:", error);
      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors de l'envoi de votre demande. Veuillez réessayer.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Get minimum date (today)
  const today = new Date().toISOString().split("T")[0];

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {/* Client Information */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
          <User className="w-5 h-5 text-accent" />
          Vos coordonnées
        </h3>
        
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="clientName">Nom complet *</Label>
            <Input
              id="clientName"
              placeholder="Jean Dupont"
              {...register("clientName")}
              className={errors.clientName ? "border-destructive" : ""}
            />
            {errors.clientName && (
              <p className="text-sm text-destructive">{errors.clientName.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="clientPhone">Téléphone *</Label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="clientPhone"
                type="tel"
                placeholder="06 12 34 56 78"
                className={`pl-10 ${errors.clientPhone ? "border-destructive" : ""}`}
                {...register("clientPhone")}
              />
            </div>
            {errors.clientPhone && (
              <p className="text-sm text-destructive">{errors.clientPhone.message}</p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="clientEmail">Email (optionnel)</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              id="clientEmail"
              type="email"
              placeholder="jean.dupont@email.com"
              className="pl-10"
              {...register("clientEmail")}
            />
          </div>
          {errors.clientEmail && (
            <p className="text-sm text-destructive">{errors.clientEmail.message}</p>
          )}
        </div>
      </div>

      {/* Addresses */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
          <MapPin className="w-5 h-5 text-accent" />
          Adresses
        </h3>

        <div className="space-y-2">
          <Label htmlFor="pickupAddress">Adresse de collecte *</Label>
          <Textarea
            id="pickupAddress"
            placeholder="Numéro, rue, code postal, ville"
            rows={2}
            {...register("pickupAddress")}
            className={errors.pickupAddress ? "border-destructive" : ""}
          />
          {errors.pickupAddress && (
            <p className="text-sm text-destructive">{errors.pickupAddress.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="deliveryAddress">Adresse de livraison *</Label>
          <Textarea
            id="deliveryAddress"
            placeholder="Numéro, rue, code postal, ville"
            rows={2}
            {...register("deliveryAddress")}
            className={errors.deliveryAddress ? "border-destructive" : ""}
          />
          {errors.deliveryAddress && (
            <p className="text-sm text-destructive">{errors.deliveryAddress.message}</p>
          )}
        </div>
      </div>

      {/* Package Details */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
          <Package className="w-5 h-5 text-accent" />
          Détails du colis
        </h3>

        <div className="grid sm:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="itemType">Type d'article *</Label>
            <Select onValueChange={(value) => setValue("itemType", value)}>
              <SelectTrigger className={errors.itemType ? "border-destructive" : ""}>
                <SelectValue placeholder="Sélectionner" />
              </SelectTrigger>
              <SelectContent>
                {itemTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.itemType && (
              <p className="text-sm text-destructive">{errors.itemType.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="itemSize">Dimensions (optionnel)</Label>
            <Input
              id="itemSize"
              placeholder="Ex: 30x20x15 cm"
              {...register("itemSize")}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="itemWeight">Poids (optionnel)</Label>
            <Input
              id="itemWeight"
              placeholder="Ex: 5 kg"
              {...register("itemWeight")}
            />
          </div>
        </div>
      </div>

      {/* Schedule */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
          <Calendar className="w-5 h-5 text-accent" />
          Date souhaitée
        </h3>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="requestedDate">Date de collecte *</Label>
            <Input
              id="requestedDate"
              type="date"
              min={today}
              {...register("requestedDate")}
              className={errors.requestedDate ? "border-destructive" : ""}
            />
            {errors.requestedDate && (
              <p className="text-sm text-destructive">{errors.requestedDate.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="requestedTime">Créneau horaire (optionnel)</Label>
            <Select onValueChange={(value) => setValue("requestedTime", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Indifférent" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="matin">Matin (8h-12h)</SelectItem>
                <SelectItem value="apres-midi">Après-midi (14h-18h)</SelectItem>
                <SelectItem value="soir">Soir (18h-20h)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Additional Notes */}
      <div className="space-y-2">
        <Label htmlFor="clientNotes">Instructions particulières (optionnel)</Label>
        <Textarea
          id="clientNotes"
          placeholder="Code d'accès, étage, instructions spéciales..."
          rows={3}
          {...register("clientNotes")}
        />
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        variant="hero"
        size="xl"
        className="w-full"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Envoi en cours...
          </>
        ) : (
          "Envoyer ma demande"
        )}
      </Button>

      <p className="text-sm text-muted-foreground text-center">
        * Champs obligatoires. Nous vous contacterons dans les plus brefs délais.
      </p>
    </form>
  );
}
