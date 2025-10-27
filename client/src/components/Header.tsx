import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import logoImage from "@assets/freepik__background__76122_1761415144078.png";

interface HeaderProps {
  cartItemCount?: number;
  onCartClick?: () => void;
}

export default function Header({ cartItemCount = 0, onCartClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Serviços", path: "/#servicos" },
    { label: "Loja", path: "/loja" },
    { label: "Contato", path: "/contato" },
  ];

  const isActive = (path: string) => {
    if (path === "/") return location === "/";
    if (path.startsWith("/#")) return location === "/";
    return location === path;
  };

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur supports-[backdrop-filter]:bg-[#086DA8]/95" style={{ backgroundColor: 'rgba(8, 109, 168, 0.95)' }}>
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" data-testid="link-home">
          <div className="flex items-center p-2 cursor-pointer">
            <img 
              src={logoImage} 
              alt="Gráfica Bento Logo"
              decoding="async"
              className="h-14 w-14 md:h-16 md:w-16 object-contain"
            />
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-2 flex-1 justify-end mr-4">
          {navItems.map((item) => (
            <Link key={item.path} href={item.path} data-testid={`link-${item.label.toLowerCase()}`}>
              <Button
                variant="ghost"
                className="text-base rounded-full transition-all duration-300 text-white hover:text-white hover:bg-white/20 focus-visible:ring-0 focus-visible:ring-offset-0"
              >
                {item.label}
              </Button>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="relative text-white hover:text-white hover:bg-white/20 rounded-full transition-all duration-300"
            onClick={onCartClick}
            aria-label="Abrir carrinho de compras"
            data-testid="button-cart"
          >
            <ShoppingCart className="h-5 w-5" />
            {cartItemCount > 0 && (
              <Badge
                variant="destructive"
                className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
                data-testid="badge-cart-count"
              >
                {cartItemCount}
              </Badge>
            )}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-white hover:text-white hover:bg-white/20 rounded-full transition-all duration-300"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/20" style={{ backgroundColor: 'rgba(8, 109, 168, 0.95)' }}>
          <nav className="container mx-auto flex flex-col p-4 gap-2">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-base rounded-full transition-all duration-300 text-white hover:text-white hover:bg-white/20"
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid={`button-mobile-${item.label.toLowerCase()}`}
                >
                  {item.label}
                </Button>
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
