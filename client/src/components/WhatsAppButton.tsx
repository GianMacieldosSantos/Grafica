import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface WhatsAppButtonProps {
  phoneNumber: string;
  message?: string;
}

export default function WhatsAppButton({
  phoneNumber,
  message = "Olá! Gostaria de saber mais sobre os serviços da Gráfica Bento.",
}: WhatsAppButtonProps) {
  const handleClick = () => {
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <Button
      size="icon"
      className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg bg-[#25D366] hover:bg-[#20BD5A] text-white z-50 animate-in fade-in slide-in-from-bottom-8 duration-500"
      onClick={handleClick}
      data-testid="button-whatsapp"
    >
      <MessageCircle className="h-7 w-7" />
      <span className="sr-only">Contato via WhatsApp</span>
    </Button>
  );
}
