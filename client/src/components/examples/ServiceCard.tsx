import ServiceCard from "../ServiceCard";
import { CreditCard } from "lucide-react";
import businessCardsImage from "@assets/generated_images/Business_cards_product_image_d74c4f9e.png";

export default function ServiceCardExample() {
  return (
    <div className="max-w-sm">
      <ServiceCard
        icon={CreditCard}
        title="Cartões de Visita"
        description="Cartões de visita profissionais com acabamento de qualidade premium."
        image={businessCardsImage}
        onLearnMore={() => console.log("Learn more clicked")}
      />
    </div>
  );
}
