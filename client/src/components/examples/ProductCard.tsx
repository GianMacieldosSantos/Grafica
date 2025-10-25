import ProductCard from "../ProductCard";
import businessCardsImage from "@assets/generated_images/Business_cards_product_image_d74c4f9e.png";

export default function ProductCardExample() {
  return (
    <div className="max-w-sm">
      <ProductCard
        id="1"
        name="Cartão de Visita Premium"
        price={89.90}
        image={businessCardsImage}
        category="Cartões"
        onAddToCart={() => console.log("Added to cart")}
        onClick={() => console.log("Product clicked")}
      />
    </div>
  );
}
