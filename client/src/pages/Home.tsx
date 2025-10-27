import { useLocation } from "wouter";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { CreditCard, FileText, FolderOpen, ShoppingBag } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import { useProducts } from "@/hooks/useProducts";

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

const imageMap: Record<string, string> = {
  "/assets/business-cards.png": businessCardsImage,
  "/assets/flyers.png": flyersImage,
  "/assets/folders.png": foldersImage,
  "/assets/bags.png": bagsImage,
};

export default function Home() {
  const [, setLocation] = useLocation();
  const { addItem } = useCart();
  const { toast } = useToast();
  const { data: allProducts, isLoading } = useProducts();

  const featuredProducts = allProducts?.slice(0, 4) || [];

  const handleAddToCart = (product: any) => {
    addItem({
      id: product.id,
      name: product.name,
      price: parseFloat(product.price),
      image: imageMap[product.image] || businessCardsImage,
    });
    toast({
      title: "Produto adicionado!",
      description: `${product.name} foi adicionado ao carrinho.`,
    });
  };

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

      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Produtos em Destaque
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Confira nossos produtos mais populares com os melhores preços
            </p>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full" />
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  image={imageMap[product.image] || businessCardsImage}
                  category={product.category}
                  onAddToCart={() => handleAddToCart(product)}
                  onClick={() => setLocation(`/produto/${product.id}`)}
                />
              ))}
            </div>
          )}

          <div className="text-center">
            <Button
              size="lg"
              variant="default"
              onClick={() => setLocation("/loja")}
              data-testid="button-ver-todos"
            >
              Ver Todos os Produtos
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
