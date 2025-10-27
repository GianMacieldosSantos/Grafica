import { useState, lazy, Suspense } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider, useCart } from "@/contexts/CartContext";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ShoppingCart from "@/components/ShoppingCart";
import WhatsAppButton from "@/components/WhatsAppButton";
import Home from "@/pages/Home";

const Shop = lazy(() => import("@/pages/Shop"));
const ProductDetail = lazy(() => import("@/pages/ProductDetail"));
const Contact = lazy(() => import("@/pages/Contact"));
const NotFound = lazy(() => import("@/pages/not-found"));

function AppContent() {
  const [cartOpen, setCartOpen] = useState(false);
  const { items, totalItems, updateQuantity, removeItem } = useCart();

  return (
    <div className="flex flex-col min-h-screen">
      <Header cartItemCount={totalItems} onCartClick={() => setCartOpen(true)} />
      
      <main className="flex-1">
        <Suspense fallback={
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          </div>
        }>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/loja" component={Shop} />
            <Route path="/produto/:id" component={ProductDetail} />
            <Route path="/contato" component={Contact} />
            <Route component={NotFound} />
          </Switch>
        </Suspense>
      </main>

      <Footer />
      
      <ShoppingCart
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={items}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        onCheckout={() => {
          console.log("Proceeding to checkout...");
          setCartOpen(false);
        }}
      />

      <WhatsAppButton phoneNumber="5511999999999" />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <CartProvider>
          <AppContent />
        </CartProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
