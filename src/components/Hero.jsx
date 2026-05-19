import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import plombier from "../assets/plombier.jpeg";

export default function Hero() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffset(window.scrollY * 0.3);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="accueil"
      className="relative w-full min-h-[90vh] flex items-center overflow-hidden"
      style={{ fontFamily: "Aptos, sans-serif" }}
    >
      {/* BACKGROUND PARALLAX */}
      <div
        className="absolute inset-0 scale-110"
        style={{
          transform: `translateY(${offset}px)`,
          willChange: "transform",
        }}
      >
        <img
          src={plombier}
          alt="Plombier professionnel"
          className="w-full h-full object-cover"
        />

        {/* OVERLAY FIXÉ (TAILWIND V3) */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-blue-900/80" />
      </div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <div className="max-w-2xl text-white">

          {/* BADGE */}
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs bg-white/10 border border-white/20">
            Intervention plomberie 24h/24 - 7j/7
          </span>

          {/* TITLE */}
          <h1 className="text-3xl md:text-5xl font-black leading-tight mt-4">
            Plombier à <span className="text-blue-300">Domicile</span>
          </h1>

          {/* DESCRIPTION */}
          <p className="mt-5 text-white/75 text-base md:text-lg leading-relaxed">
            Chez A l’eau Plombier, nous garantissons des interventions rapides, propres et professionnelles.
            Un service fiable pour tous vos problèmes de plomberie.
          </p>

          {/* CTA */}
          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            <a
              href="tel:783020956"
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 transition font-bold shadow-lg"
            >
              <Phone className="w-4 h-4" />
              Appeler maintenant
            </a>

            <a
              href="#services"
              className="px-6 py-3 rounded-xl border border-white/30 text-white hover:bg-white/10 transition text-center"
            >
              Voir nos services
            </a>
          </div>

          {/* TRUST */}
          <div className="mt-6 flex flex-wrap gap-3 text-sm text-white/60">
            <span>✔ Déplacement rapide</span>
            <span>✔ Devis abordable</span>
            <span>✔ Travail garanti</span>
          </div>
        </div>
      </div>

      {/* GLOW EFFECT */}
      <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-500/20 blur-[120px] rounded-full" />
    </section>
  );
}