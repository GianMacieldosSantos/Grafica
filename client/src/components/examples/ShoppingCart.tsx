import { useState } from "react";
import ShoppingCart, { CartItem } from "../ShoppingCart";
import { Button } from "@/components/ui/button";
import businessCardsImage from "@assets/generated_images/Business_cards_product_image_d74c4f9e.png";

export default function ShoppingCartExample() {
  const [isOpen, setIsOpen] = useState(true);
  const [items] = useState<CartItem[]>([
    {
      id: "1",
      name: "Cartão de Visita Premium",
      price: 89.90,
      quantity: 2,
      image: businessCardsImage,
    },
  ]);

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>Open Cart</Button>
      <ShoppingCart
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        items={items}
        onUpdateQuantity={(id, qty) => console.log(`Update ${id} to ${qty}`)}
        onRemoveItem={(id) => console.log(`Remove ${id}`)}
        onCheckout={() => console.log("Checkout")}
      />
    </div>
  );
}
