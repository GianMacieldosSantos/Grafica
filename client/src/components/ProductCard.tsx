import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  id: string;
  name: string;
  price: number | string;
  image: string;
  category?: string;
  onAddToCart?: () => void;
  onClick?: () => void;
}

export default function ProductCard({
  id,
  name,
  price,
  image,
  category,
  onAddToCart,
  onClick,
}: ProductCardProps) {
  const numPrice = typeof price === 'string' ? parseFloat(price) : price;
  
  return (
    <Card
      className="overflow-hidden hover-elevate transition-all duration-300 hover:shadow-lg cursor-pointer"
      onClick={onClick}
      data-testid={`card-product-${id}`}
    >
      <div className="aspect-square overflow-hidden bg-muted">
        <img
          src={image}
          alt={name}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>
      <CardContent className="p-4">
        {category && (
          <Badge variant="secondary" className="mb-2" data-testid={`badge-category-${id}`}>
            {category}
          </Badge>
        )}
        <h3 className="font-semibold text-lg mb-2" data-testid={`text-product-name-${id}`}>
          {name}
        </h3>
        <p className="text-2xl font-bold text-accent" data-testid={`text-price-${id}`}>
          R$ {numPrice.toFixed(2)}
        </p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button
          variant="default"
          className="w-full bg-accent hover:bg-accent text-accent-foreground"
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart?.();
          }}
          data-testid={`button-add-to-cart-${id}`}
        >
          Adicionar ao Carrinho
        </Button>
      </CardFooter>
    </Card>
  );
}
