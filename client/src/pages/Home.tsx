import { useLocation } from "wouter";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import { CreditCard, FileText, FolderOpen, ShoppingBag } from "lucide-react";

import businessCardsImage from "@assets/generated_images/Business_cards_product_image_d74c4f9e.png";
import flyersImage from "@assets/generated_images/Flyers_and_brochures_product_15ea8f18.png";
import foldersImage from "@assets/generated_images/Folder_brochures_product_image_3503c065.png";
import bagsImage from "@assets/generated_images/Paper_bags_product_image_05f0a129.png";

const services = [
  {
    icon: CreditCard,
    title: "Cartões de Visita",
    description: "Cartões profissionais com acabamento premium em diversos papéis e formatos.",
    image: businessCardsImage,
  },
  {
    icon: FileText,
    title: "Panfletos",
    description: "Impressão de panfletos coloridos e chamativos para suas campanhas de marketing.",
    image: flyersImage,
  },
  {
    icon: FolderOpen,
    title: "Folders",
    description: "Folders dobráveis com excelente qualidade para apresentar seus serviços.",
    image: foldersImage,
  },
  {
    icon: ShoppingBag,
    title: "Sacolas de Papel",
    description: "Sacolas personalizadas e ecológicas para sua marca com impressão de alta qualidade.",
    image: bagsImage,
  },
];

export default function Home() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen">
      <Hero onCtaClick={() => setLocation("/contato")} />

      <section id="servicos" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Nossos Serviços
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Oferecemos soluções completas em impressão gráfica para empresas e profissionais
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <ServiceCard
                key={service.title}
                {...service}
                onLearnMore={() => setLocation("/loja")}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
