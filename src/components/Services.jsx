import { useRef } from "react";
import {
  Droplets,
  Wrench,
  Hammer,
  Settings,
} from "lucide-react";

import img1 from "../assets/fuite.jpg";
import img2 from "../assets/canal.jpg";
import img3 from "../assets/installation.jpg";
import img4 from "../assets/reparation.jpg";
import img6 from "../assets/plombier.jpeg";

const services = [
  {
    icon: Droplets,
    title: "Fuite d’eau",
    desc: "Nous détectons rapidement toutes les fuites d’eau, visibles ou cachées, afin de limiter les dégâts et préserver votre installation.",
    img: img1,
  },
  {
    icon: Wrench,
    title: "Canalisations",
    desc: "Débouchage et entretien complet des canalisations pour assurer un écoulement fluide.",
    img: img2,
  },
  {
    icon: Wrench,
    title: "Installation sanitaire",
    desc: "Installation professionnelle de vos équipements sanitaires.",
    img: img3,
  },
  {
    icon: Hammer,
    title: "Réparation générale",
    desc: "Réparation rapide et efficace avec solutions durables.",
    img: img4,
  },
  {
    icon: Settings,
    title: "Maintenance",
    desc: "Entretien préventif complet de votre plomberie.",
    img: img6,
  },
];

export default function Services() {
  const scrollRef = useRef(null);

  const scroll = (dir) => {
    if (!scrollRef.current) return;

    scrollRef.current.scrollBy({
      left: dir === "left" ? -360 : 360,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="services"
      className="py-24 bg-slate-50"
      style={{ fontFamily: "Aptos, sans-serif" }}
    >
      {/* HEADER */}
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-black text-blue-600">
          Nos services de plomberie
        </h2>

        <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
          Des interventions rapides et professionnelles pour tous vos besoins en plomberie,
          avec des solutions fiables et durables adaptées à chaque situation.
        </p>
      </div>

      {/* CONTROLS */}
      <div className="max-w-6xl mx-auto px-6 mt-10 flex justify-end gap-2">
        <button
          onClick={() => scroll("left")}
          className="w-10 h-10 rounded-full bg-white shadow-sm border border-gray-100 hover:bg-gray-100 transition"
        >
          ←
        </button>

        <button
          onClick={() => scroll("right")}
          className="w-10 h-10 rounded-full bg-white shadow-sm border border-gray-100 hover:bg-gray-100 transition"
        >
          →
        </button>
      </div>

      {/* CAROUSEL */}
      <div
        ref={scrollRef}
        className="mt-6 max-w-6xl mx-auto px-6 flex gap-6 overflow-x-auto scroll-smooth no-scrollbar"
      >
        {services.map((s, i) => {
          const Icon = s.icon;

          return (
            <div
              key={i}
              className="min-w-[320px] bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden hover:shadow-xl transition duration-300"
            >
              {/* IMAGE */}
              <div className="h-52 overflow-hidden">
                <img
                  src={s.img}
                  alt={s.title}
                  className="w-full h-full object-cover hover:scale-105 transition duration-500"
                />
              </div>

              {/* CONTENT */}
              <div className="p-5">

                <div className="flex items-center gap-2 text-blue-600">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="font-bold text-lg text-gray-900">
                    {s.title}
                  </h3>
                </div>

                <p className="text-sm text-gray-600 mt-3 leading-relaxed">
                  {s.desc}
                </p>

              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}