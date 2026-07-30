import { useState, useEffect } from "react";
import { Phone, Menu, X } from "lucide-react";
import logo from "../assets/logo.jpeg";

const links = [
  { href: "#accueil", label: "Accueil" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#realisations", label: "Réalisations" },
  { href: "#Foire", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#accueil");

  useEffect(() => {
    const onScroll = () => {
      const ids = links.map((l) => l.href.replace("#", ""));
      let cur = ids[0];

      ids.forEach((id) => {
        const el = document.getElementById(id);

        if (el && window.scrollY >= el.offsetTop - 80) {
          cur = id;
        }
      });

      setActive(`#${cur}`);
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="sticky top-0 z-50 backdrop-blur-xl border-b border-white/10"
      style={{
        background:
          "linear-gradient(135deg,#0047c8,#003faf)",
        boxShadow:
          "0 10px 35px rgba(0,63,175,.35)",
        fontFamily: "Aptos, sans-serif",
      }}
    >

      {/* TOP BAR */}

      <div
        className="hidden md:flex items-center justify-between px-6 py-2 text-xs font-medium border-b border-white/10"
        style={{
          background: "rgba(0,30,94,.75)",
          backdropFilter: "blur(10px)",
        }}
      >

        <div className="text-white/70 flex gap-5">

          <span> Intervention à domicile</span>

          <span>🕒 24h/24 - 7j/7</span>

        </div>


        <span className="text-green-400 flex items-center gap-2 font-semibold">

          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>

          Disponible maintenant

        </span>

      </div>


      {/* MAIN NAV */}

      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">


        {/* LOGO */}

        <a
          href="#"
          className="flex items-center gap-3 no-underline group"
        >

          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-105"
            style={{
              background: "rgba(255,255,255,.12)",
              border:
                "1px solid rgba(255,255,255,.25)",
              backdropFilter: "blur(15px)",
              boxShadow:
                "0 8px 20px rgba(0,0,0,.15)",
            }}
          >

            <img
              src={logo}
              alt="A l'eau Plombier"
              className="w-10 h-10 object-contain transition-all duration-300 group-hover:scale-110 group-hover:rotate-3"
            />

          </div>


          <div className="leading-tight">

            <div className="text-xl font-black text-white">

              A l'eau{" "}

              <span className="text-cyan-300">
                Plombier
              </span>

            </div>


            <div className="text-xs text-white/50 tracking-widest uppercase">

              Service professionnel

            </div>

          </div>

        </a>



        {/* LINKS DESKTOP */}

        <div className="hidden md:flex items-center gap-1">

          {links.map(({ href, label }) => (

            <a
              key={href}
              href={href}
              className={`relative text-sm font-semibold px-4 py-2 rounded-xl no-underline transition-all duration-300 hover:-translate-y-0.5 ${
                active === href
                  ? "text-white bg-white/15 shadow-lg"
                  : "text-white/75 hover:text-white hover:bg-white/10"
              }`}
            >

              {label}


              {active === href && (

                <span
                  className="absolute left-4 right-4 bottom-0 h-[3px] rounded-full bg-cyan-300"
                ></span>

              )}

            </a>

          ))}

        </div>




        {/* PHONE + MENU */}

        <div className="flex items-center gap-3">


          {/* PHONE */}

          <a
            href="tel:783020956"
            className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full text-white font-bold no-underline transition-all duration-300 hover:scale-105"
            style={{
              background:
                "linear-gradient(135deg,#00b4ff,#0057ff)",
              boxShadow:
                "0 8px 20px rgba(0,87,255,.35)",
            }}
          >

            <Phone className="w-4 h-4" />

            78 302 09 56

          </a>




          {/* BURGER */}

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white transition-all hover:bg-white/20"
          >

            {open ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}

          </button>


        </div>

      </div>




      {/* MOBILE MENU */}

      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          open ? "max-h-96" : "max-h-0"
        }`}
        style={{
          background:
            "rgba(0,30,94,.95)",
          backdropFilter:
            "blur(20px)",
          fontFamily:
            "Aptos, sans-serif",
        }}
      >

        <div className="px-4 py-4 flex flex-col gap-2">

          {links.map(({ href, label }) => (

            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={`px-4 py-3 rounded-xl no-underline transition-all duration-300 ${
                active === href
                  ? "text-white bg-white/15"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >

              {label}

            </a>

          ))}



          <a
            href="tel:783020956"
            className="mt-3 flex justify-center items-center gap-2 py-3 rounded-full text-white font-bold no-underline"
            style={{
              background:
                "linear-gradient(135deg,#00b4ff,#0057ff)",
            }}
          >

            <Phone className="w-4 h-4" />

            78 302 09 56

          </a>


        </div>

      </div>


    </nav>
  );
}