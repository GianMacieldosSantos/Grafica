import { useState, useMemo } from "react";
import { useLocation } from "wouter";
import ProductCard from "@/components/ProductCard";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import { useProducts } from "@/hooks/useProducts";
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

const imageMap: Record<string, string> = {
  "/assets/business-cards.png": businessCardsImage,
  "/assets/flyers.png": flyersImage,
  "/assets/folders.png": foldersImage,
  "/assets/bags.png": bagsImage,
};

export default function Shop() {
  const [, setLocation] = useLocation();
  const { addItem } = useCart();
  const { toast } = useToast();
  const { data: allProducts, isLoading } = useProducts();
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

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

  const filteredProducts = useMemo(() => {
    if (!allProducts) return [];
    return allProducts.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === "all" || product.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [allProducts, searchTerm, categoryFilter]);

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

        {isLoading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full" />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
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

            {filteredProducts.length === 0 && (
              <div className="text-center py-16">
                <p className="text-lg text-muted-foreground">
                  Nenhum produto encontrado com os filtros selecionados.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
