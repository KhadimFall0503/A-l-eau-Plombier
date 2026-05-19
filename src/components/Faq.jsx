import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const faqs = [
  {
    q: "Intervenez-vous en urgence ?",
    a: "Oui, nous intervenons rapidement pour toutes les urgences de plomberie, 24h/24 et 7j/7 selon disponibilité.",
  },
  {
    q: "Est-ce que le devis est payant ?",
    a: "Oui, nous proposons un devis à petit prix avant toute intervention afin de garantir transparence et confiance.",
  },
  {
    q: "Dans quelles zones intervenez-vous ?",
    a: "Nous couvrons principalement Pikine et les environs, avec une intervention rapide selon votre localisation.",
  },
  {
    q: "Quels types de problèmes traitez-vous ?",
    a: "Fuites d’eau, canalisations bouchées, installations sanitaires, réparations générales et entretien complet.",
  },
  {
    q: "Vos plombiers sont-ils certifiés ?",
    a: "Oui, notre équipe est composée de plombiers expérimentés et qualifiés pour garantir un travail conforme aux normes.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="Foire"
      className="w-full py-24 bg-slate-50"
      style={{ fontFamily: "Aptos, sans-serif" }}
    >
      <div className="max-w-5xl mx-auto px-6">

        {/* HEADER */}
        <div className="text-center mb-14">

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 font-semibold text-sm">
            <HelpCircle className="w-4 h-4" />
            Foire aux questions
          </div>

          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mt-4">
            Questions fréquentes
          </h2>

          <p className="text-slate-500 mt-3">
            Trouvez rapidement des réponses aux questions les plus courantes.
          </p>

        </div>

        {/* FAQ LIST */}
        <div className="space-y-3">
          {faqs.map((item, index) => (
            <div
              key={index}
              className="bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md transition overflow-hidden"
            >

              {/* QUESTION */}
              <button
                onClick={() => toggle(index)}
                className="w-full flex items-center justify-between px-5 py-4 text-left"
              >
                <span className="font-semibold text-slate-800">
                  {item.q}
                </span>

                <ChevronDown
                  className={`w-5 h-5 text-slate-500 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* ANSWER */}
              <div
                className={`px-5 pb-4 text-slate-600 text-sm leading-relaxed transition-all duration-300 ${
                  openIndex === index
                    ? "max-h-40 opacity-100"
                    : "max-h-0 opacity-0 overflow-hidden"
                }`}
              >
                {item.a}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}