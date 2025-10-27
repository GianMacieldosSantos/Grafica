import { SiWhatsapp } from "react-icons/si";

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
    <button
      onClick={handleClick}
      data-testid="button-whatsapp"
      className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg bg-[#25D366] hover:bg-[#20BD5A] text-white z-[9999] flex items-center justify-center transition-colors duration-200"
      aria-label="Contato via WhatsApp"
    >
      <SiWhatsapp className="h-7 w-7" />
    </button>
  );
}
