import { MessageCircle } from "lucide-react";

export default function WhatshAppButton() {
  const phoneNumber = "221783020956"; // change si besoin (code pays + numéro)

  const message = "Bonjour, j'aimerais un devis pour une intervention plomberie.";

  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-3 rounded-full shadow-lg transition hover:scale-105"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="text-sm font-semibold">WhatshApp</span>
    </a>
  );
}