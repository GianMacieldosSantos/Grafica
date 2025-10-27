import { useState } from "react";
import { useLocation, useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Minus, Plus, ArrowLeft } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import { useProduct } from "@/hooks/useProducts";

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

export default function ProductDetail() {
  const [, params] = useRoute("/produto/:id");
  const [, setLocation] = useLocation();
  const { addItem } = useCart();
  const { toast } = useToast();
  const { data: product, isLoading } = useProduct(params?.id);

  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedFinish, setSelectedFinish] = useState("");

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Produto não encontrado</h1>
          <Button onClick={() => setLocation("/loja")}>Voltar à Loja</Button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product.id,
        name: product.name,
        price: parseFloat(product.price),
        image: imageMap[product.image] || businessCardsImage,
      });
    }
    toast({
      title: "Produto adicionado!",
      description: `${quantity}x ${product.name} adicionado ao carrinho.`,
    });
  };

  return (
    <div className="min-h-screen py-12 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <Button
          variant="ghost"
          className="mb-6"
          onClick={() => setLocation("/loja")}
          data-testid="button-back"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Voltar à Loja
        </Button>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <div>
            <div className="aspect-square rounded-lg overflow-hidden bg-muted mb-4">
              <img
                src={imageMap[product.image] || businessCardsImage}
                alt={product.name}
                className="w-full h-full object-cover"
                data-testid="img-product"
              />
            </div>
          </div>

          <div>
            <Badge className="mb-4" variant="secondary" data-testid="badge-category">
              {product.category}
            </Badge>
            <h1 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-product-name">
              {product.name}
            </h1>
            <p className="text-4xl font-bold text-accent mb-6" data-testid="text-product-price">
              R$ {parseFloat(product.price).toFixed(2)}
            </p>

            <Card className="mb-6">
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-2">Descrição</h3>
                <p className="text-muted-foreground" data-testid="text-description">
                  {product.description}
                </p>
              </CardContent>
            </Card>

            <div className="space-y-4 mb-6">
              <div>
                <Label htmlFor="size" className="mb-2 block">Tamanho</Label>
                <Select value={selectedSize} onValueChange={setSelectedSize}>
                  <SelectTrigger id="size" data-testid="select-size">
                    <SelectValue placeholder="Selecione o tamanho" />
                  </SelectTrigger>
                  <SelectContent>
                    {product.sizes?.map((size: string) => (
                      <SelectItem key={size} value={size}>
                        {size}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="finish" className="mb-2 block">Acabamento</Label>
                <Select value={selectedFinish} onValueChange={setSelectedFinish}>
                  <SelectTrigger id="finish" data-testid="select-finish">
                    <SelectValue placeholder="Selecione o acabamento" />
                  </SelectTrigger>
                  <SelectContent>
                    {product.finishes?.map((finish: string) => (
                      <SelectItem key={finish} value={finish}>
                        {finish}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="quantity" className="mb-2 block">Quantidade</Label>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    data-testid="button-decrease-quantity"
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="text-xl font-semibold w-12 text-center" data-testid="text-quantity">
                    {quantity}
                  </span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(quantity + 1)}
                    data-testid="button-increase-quantity"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            <Button
              size="lg"
              className="w-full bg-accent hover:bg-accent text-accent-foreground"
              onClick={handleAddToCart}
              data-testid="button-add-to-cart"
            >
              Adicionar ao Carrinho
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
