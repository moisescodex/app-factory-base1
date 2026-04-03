import { MessageCircle } from "lucide-react";
import Link from "next/link";

interface WhatsAppButtonProps {
  label?: string;
  className?: string;
}

export function WhatsAppButton({ label = "Falar com a Equipe pelo WhatsApp", className = "" }: WhatsAppButtonProps) {
  return (
    <Link
      href="https://wa.me/5500000000000" // Placeholder number
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-medium tracking-tight text-white bg-green-600 rounded-full shadow-[0_4px_14px_0_rgba(22,163,74,0.39)] hover:bg-green-500 hover:shadow-[0_6px_20px_rgba(22,163,74,0.23)] hover:-translate-y-1 transition-all duration-300 ${className}`}
    >
      <MessageCircle className="w-5 h-5 flex-shrink-0" />
      <span>{label}</span>
    </Link>
  );
}
