import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer 
      id="contact"
      className="bg-[#071a3a] text-white pt-16 pb-8" 
      style={{ fontFamily: "Aptos, sans-serif" }}
    >
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">

        {/* LEFT - BRAND */}
        <div>
          <h2 className="text-2xl font-black">
            A l’eau <span className="text-blue-400">Plombier</span>
          </h2>

          <p className="text-white/60 mt-4 leading-relaxed">
            Service de plomberie rapide, fiable et disponible 24h/24.
            Intervention à domicile pour particuliers et entreprises.
          </p>

          <div className="mt-5 text-sm text-white/50">
            ✔ Travail garanti <br />
            ✔ Intervention rapide <br />
            ✔ Devis transparent
          </div>
        </div>

        {/* CENTER - CONTACT */}
        <div>
          <h3 className="text-lg font-bold mb-4 text-blue-300">
            Contact rapide
          </h3>

          <div className="space-y-4 text-sm">

            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-blue-400" />
              <span>78 302 09 56</span>
            </div>

            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-blue-400" />
              <span>tallabdourahmanekch9@gmail.com</span>
            </div>

            <div className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-blue-400" />
              <span>Pikine, Dakar</span>
            </div>

            <div className="flex items-center gap-3">
              <Clock className="w-4 h-4 text-blue-400" />
              <span>24h / 24 - 7j / 7</span>
            </div>

          </div>
        </div>

        {/* RIGHT - CALL TO ACTION */}
        <div>
          <h3 className="text-lg font-bold mb-4 text-blue-300">
            Intervention urgente
          </h3>

          <p className="text-white/60 text-sm leading-relaxed">
            Une fuite ou un problème urgent ? Appelez-nous immédiatement,
            un plombier est prêt à intervenir rapidement.
          </p>

          <a
            href="tel:783020956"
            className="inline-flex items-center justify-center gap-2 mt-6 px-5 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-bold transition"
          >
            <Phone className="w-4 h-4" />
            Appeler maintenant
          </a>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="mt-12 border-t border-white/10 pt-6 text-center text-white/40 text-sm">
        © {new Date().getFullYear()} A l’eau Plombier. Tous droits réservés.
      </div>
    </footer>
  );
}