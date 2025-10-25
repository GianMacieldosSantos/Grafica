import { useState } from "react";
import { useLocation } from "wouter";
import ProductCard from "@/components/ProductCard";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

import businessCardsImage from "@assets/generated_images/Business_cards_product_image_d74c4f9e.png";
import flyersImage from "@assets/generated_images/Flyers_and_brochures_product_15ea8f18.png";
import foldersImage from "@assets/generated_images/Folder_brochures_product_image_3503c065.png";
import bagsImage from "@assets/generated_images/Paper_bags_product_image_05f0a129.png";

const allProducts = [
  { id: "1", name: "Cartão de Visita Premium", price: 89.90, image: businessCardsImage, category: "Cartões" },
  { id: "2", name: "Cartão de Visita Econômico", price: 59.90, image: businessCardsImage, category: "Cartões" },
  { id: "3", name: "Panfleto A5 Colorido", price: 149.90, image: flyersImage, category: "Panfletos" },
  { id: "4", name: "Panfleto A4 Frente e Verso", price: 199.90, image: flyersImage, category: "Panfletos" },
  { id: "5", name: "Folder Triplo", price: 199.90, image: foldersImage, category: "Folders" },
  { id: "6", name: "Folder Duplo Premium", price: 159.90, image: foldersImage, category: "Folders" },
  { id: "7", name: "Sacola Kraft Personalizada", price: 259.90, image: bagsImage, category: "Sacolas" },
  { id: "8", name: "Sacola Papel Branco", price: 229.90, image: bagsImage, category: "Sacolas" },
];

export default function Shop() {
  const [, setLocation] = useLocation();
  const { addItem } = useCart();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const handleAddToCart = (product: typeof allProducts[0]) => {
    addItem(product);
    toast({
      title: "Produto adicionado!",
      description: `${product.name} foi adicionado ao carrinho.`,
    });
  };

  const filteredProducts = allProducts.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "all" || product.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen py-12 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Nossa Loja</h1>
          <p className="text-lg text-muted-foreground">
            Explore nossa linha completa de produtos gráficos
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar produtos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
              data-testid="input-search"
            />
          </div>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-full md:w-[200px]" data-testid="select-category">
              <SelectValue placeholder="Categoria" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas</SelectItem>
              <SelectItem value="Cartões">Cartões</SelectItem>
              <SelectItem value="Panfletos">Panfletos</SelectItem>
              <SelectItem value="Folders">Folders</SelectItem>
              <SelectItem value="Sacolas">Sacolas</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
              onAddToCart={() => handleAddToCart(product)}
              onClick={() => setLocation(`/produto/${product.id}`)}
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-lg text-muted-foreground">
              Nenhum produto encontrado com os filtros selecionados.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
