import { Phone } from "lucide-react";
import img1 from "../assets/about.jpeg";

export default function About() {
  return (
    <section
      id="about"
      className="w-full py-28 bg-linear-to-b from-slate-50 to-white"
      style={{ fontFamily: "Aptos, sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT (TON TEXTE ORIGINAL) */}
        <div>

          <h2 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight">
            La force derrière <br />
            <span className="text-blue-600">A l’eau Plombier</span>
          </h2>

          <p className="mt-6 text-gray-600 leading-relaxed">
            Chez <strong>A l’eau Plombier</strong>, nous mettons à votre service
            une équipe de plombiers expérimentés capables d’intervenir rapidement
            et efficacement sur tous types de problèmes de plomberie.
          </p>

          <p className="mt-4 text-gray-600 leading-relaxed">
            Grâce à une organisation optimisée et des équipements modernes,
            nous garantissons des interventions rapides, propres et durables,
            souvent dès la première visite.
          </p>

          <p className="mt-4 text-gray-600 leading-relaxed">
            Notre priorité est simple : vous offrir un service fiable,
            transparent et conforme aux normes professionnelles.
          </p>

          {/* CTA */}
          <a
            href="tel:783020956"
            className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white font-bold shadow-md hover:bg-blue-700 hover:-translate-y-1 transition"
          >
            <Phone className="w-4 h-4" />
            Appeler maintenant
          </a>
        </div>

        {/* RIGHT IMAGE (VERSION PLUS MODERNE) */}
        <div className="relative">

          {/* MAIN IMAGE */}
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img
              src={img1}
              alt="Plombier"
              className="w-full h-130 object-cover hover:scale-105 transition duration-700"
            />
          </div>

          {/* FLOATING BADGE 1 */}
          <div className="absolute -top-5 -left-5 bg-white/80 backdrop-blur-md border border-white/40 shadow-lg rounded-2xl px-4 py-3">
            <p className="text-xs font-bold text-slate-700">Rapide</p>
            <p className="text-xs text-slate-500">Intervention</p>
          </div>

          {/* FLOATING BADGE 2 */}
          <div className="absolute bottom-6 -right-5 bg-white/80 backdrop-blur-md border border-white/40 shadow-lg rounded-2xl px-4 py-3">
            <p className="text-xs font-bold text-slate-700">24h/24</p>
            <p className="text-xs text-slate-500">Disponible</p>
          </div>

        </div>
      </div>
    </section>
  );
}