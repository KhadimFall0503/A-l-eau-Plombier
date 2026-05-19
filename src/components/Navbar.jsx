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
      className="sticky top-0 z-50"
      style={{
        // 🔥 BLEUS INVERSÉS ICI
        background: "linear-gradient(135deg,#0047c8,#003faf)",
        boxShadow: "0 4px 24px rgba(0,63,175,.3)",
        fontFamily: "Aptos, sans-serif",
      }}
    >
      {/* TOP BAR */}
      <div
        className="hidden md:flex items-center justify-between px-6 py-1.5 text-xs font-medium"
        style={{ background: "#001e5e" }}
      >
        <div className="text-white/60 flex gap-4">
          <span>📍 Intervention à domicile</span>
          <span>🕒 24h/24 - 7j/7</span>
        </div>

        <span className="text-green-400 flex items-center gap-1 font-semibold">
          ● Disponible maintenant
        </span>
      </div>

      {/* MAIN NAV */}
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* LOGO */}
        <a href="#" className="flex items-center gap-3 no-underline group">
          <div
            className="w-14 h-14 rounded-xl flex items-center justify-center"
            style={{
              background: "rgba(255,255,255,.15)",
              border: "1.5px solid rgba(255,255,255,.2)",
            }}
          >
            <img
              src={logo}
              alt="A l'eau Plombier"
              className="w-10 h-10 object-contain group-hover:scale-110 transition-transform duration-300"
            />
          </div>

          <div className="leading-tight">
            <div className="text-xl font-black text-white">
              A l'eau <span className="text-blue-300">Plombier</span>
            </div>

            <div className="text-xs text-white/40 tracking-widest">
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
              className={`text-sm font-semibold px-3.5 py-2 rounded-lg no-underline transition-all ${
                active === href
                  ? "text-white bg-white/15"
                  : "text-white/70 hover:text-white hover:bg-white/10"
              }`}
            >
              {label}
            </a>
          ))}
        </div>

        {/* PHONE + MENU */}
        <div className="flex items-center gap-2">

          {/* PHONE */}
          <a
            href="tel:783020956"
            className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl text-white font-bold no-underline"
            style={{
              background: "rgba(255,255,255,.15)",
              border: "1.5px solid rgba(255,255,255,.25)",
            }}
          >
            <Phone className="w-4 h-4" />
            78 302 09 56
          </a>

          {/* BURGER */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg border border-white/20 text-white"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-80" : "max-h-0"
        }`}
        style={{
          background: "#001e5e",
          fontFamily: "Aptos, sans-serif",
        }}
      >
        <div className="px-4 py-3 flex flex-col gap-1">
          {links.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={`px-3 py-2 rounded-lg no-underline ${
                active === href
                  ? "text-white bg-white/10"
                  : "text-white/70 hover:bg-white/10"
              }`}
            >
              {label}
            </a>
          ))}

          <a
            href="tel:783020956"
            className="mt-2 flex justify-center items-center gap-2 py-3 rounded-xl text-white font-bold no-underline"
            style={{ background: "#0047c8" }}
          >
            <Phone className="w-4 h-4" />
            78 302 09 56
          </a>
        </div>
      </div>
    </nav>
  );
}