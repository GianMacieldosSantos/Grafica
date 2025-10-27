import { Link } from "wouter";
import { MapPin, Phone, Mail, Facebook, Instagram, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="text-white" style={{ backgroundColor: 'rgba(8, 109, 168, 0.95)' }}>
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Gráfica Bento</h3>
            <p className="text-white/80 mb-4">
              Imprimindo confiança há mais de 20 anos. Qualidade e profissionalismo em cada projeto.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Links Rápidos</h3>
            <nav className="flex flex-col gap-2">
              <Link href="/">
                <Button variant="ghost" className="justify-start text-white hover:text-white hover:bg-white/20" data-testid="link-footer-home">
                  Home
                </Button>
              </Link>
              <Link href="/#servicos">
                <Button variant="ghost" className="justify-start text-white hover:text-white hover:bg-white/20" data-testid="link-footer-servicos">
                  Serviços
                </Button>
              </Link>
              <Link href="/loja">
                <Button variant="ghost" className="justify-start text-white hover:text-white hover:bg-white/20" data-testid="link-footer-loja">
                  Loja
                </Button>
              </Link>
              <Link href="/contato">
                <Button variant="ghost" className="justify-start text-white hover:text-white hover:bg-white/20" data-testid="link-footer-contato">
                  Contato
                </Button>
              </Link>
            </nav>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Contato</h3>
            <div className="space-y-3 text-white/90">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <p data-testid="text-address">
                  Rua das Impressões, 123<br />
                  Centro, São Paulo - SP<br />
                  CEP: 01234-567
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <p data-testid="text-phone">(11) 3456-7890</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 flex-shrink-0" />
                <p data-testid="text-email">contato@graficabento.com.br</p>
              </div>
            </div>

            <div className="flex gap-2 mt-6">
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:text-white hover:bg-white/20"
                data-testid="button-facebook"
              >
                <Facebook className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:text-white hover:bg-white/20"
                data-testid="button-instagram"
              >
                <Instagram className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:text-white hover:bg-white/20"
                data-testid="button-linkedin"
              >
                <Linkedin className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-6 text-center text-sm text-white/70">
          <p>&copy; {new Date().getFullYear()} Gráfica Bento. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
