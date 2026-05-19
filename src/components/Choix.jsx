import { Wrench, CheckCircle } from "lucide-react";
import bgPlombier from "../assets/plombier.jpeg";

export default function ChooseSection() {
  return (
    <section
      className="py-20 px-6 bg-gray-50 w-full"
      style={{ fontFamily: "Aptos, sans-serif" }}
    >
      <div className="w-full grid md:grid-cols-2 gap-0 shadow-2xl overflow-hidden">

        {/* 🟦 LEFT CARD */}
        <div className="relative p-10 text-white">

          <img
            src={bgPlombier}
            alt="Plombier"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-blue-900/80" />

          <div className="relative z-10">
            <h2 className="text-2xl md:text-3xl font-black leading-tight">
              Choisissez <br />
              A l’eau <span className="text-blue-200">Plombier</span>
            </h2>

            <p className="mt-4 text-white/80 leading-relaxed">
              Un service de plomberie fiable, rapide et disponible 24h/24.
              Intervention professionnelle à domicile.
            </p>

            <div className="mt-6 space-y-3 text-white/90">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-blue-200" />
                Intervention rapide
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-blue-200" />
                Prix transparents
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-blue-200" />
                Travail garanti
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-blue-200" />
                Disponible 24h/24
              </div>
            </div>
          </div>
        </div>

        {/* ⚪ RIGHT CARD */}
        <div className="bg-white p-10 border-l border-gray-200">

          <div className="flex items-center gap-2 text-blue-600 font-bold">
            <Wrench className="w-5 h-5" />
            Services professionnels
          </div>

          <h2 className="text-2xl md:text-3xl font-black mt-3 text-gray-900">
            Nos interventions
          </h2>

          <p className="mt-4 text-gray-600 leading-relaxed">
            Nous intervenons sur tous types de problèmes de plomberie avec une équipe qualifiée.
          </p>

          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-2 text-gray-700">
              <CheckCircle className="w-4 h-4 text-blue-500" />
              Réparation de fuites
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <CheckCircle className="w-4 h-4 text-blue-500" />
              Débouchage WC et tuyaux
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <CheckCircle className="w-4 h-4 text-blue-500" />
              Installation sanitaire
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <CheckCircle className="w-4 h-4 text-blue-500" />
              Dépannage urgent
            </div>
          </div>

          <button className="mt-8 w-full py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition">
            Demander une intervention
          </button>
        </div>

      </div>
    </section>
  );
}