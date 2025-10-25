import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Printing_press_hero_background_190a41ea.png";

interface HeroProps {
  onCtaClick?: () => void;
}

export default function Hero({ onCtaClick }: HeroProps) {
  return (
    <section className="relative w-full min-h-[600px] md:min-h-[700px] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div 
        className="absolute inset-0" 
        style={{ background: 'linear-gradient(to right, #086DA8 0%, rgba(8, 109, 168, 0.85) 40%, rgba(0, 0, 0, 0.5) 70%, rgba(0, 0, 0, 0.3) 100%)' }}
      />

      <div className="relative z-10 container mx-auto px-4 md:px-6 text-center text-white">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          Imprimindo Confiança
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-150">
          Qualidade profissional em cada impressão. Cartões de visita, panfletos, folders e muito mais.
        </p>
        <Button
          size="lg"
          variant="outline"
          className="text-lg px-8 py-6 bg-background/10 backdrop-blur-md border-white/30 text-white hover:bg-background/20"
          onClick={onCtaClick}
          data-testid="button-cta-orcamento"
        >
          Peça seu Orçamento
        </Button>
      </div>
    </section>
  );
}
