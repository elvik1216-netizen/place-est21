import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";

const navLinks = [
  { href: "/about", label: "О нас" },
  { href: "/services", label: "Услуги" },
  { href: "/shop", label: "Магазин" },
  { href: "/franchise", label: "Франшиза" },
  { href: "/contacts", label: "Контакты" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();
  const isHome = location === "/";

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  const scrolled_or_not_home = scrolled || !isHome;

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled_or_not_home ? "bg-[#0b0a09]/96 backdrop-blur-md" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-16 lg:h-20">

        {/* LOGO — белый на тёмном, тёмный на светлом */}
        <Link href="/" className="flex items-center">
          <img
            src={scrolled_or_not_home ? "/logo_white_new.png" : "/logo_white_new.png"}
            alt="Pláce EST21"
            className="h-7 lg:h-8 w-auto"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-[10px] tracking-[0.2em] uppercase font-medium transition-colors duration-200
                ${location === link.href ? "text-[#6b6560]" : "text-[#f4f1ea]/75 hover:text-white"}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex">
          <a
            href="https://n562357.yclients.com/company/531431/personal/menu?o="
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] tracking-[0.2em] uppercase px-5 py-2.5 border border-[#f4f1ea]/35 text-[#f4f1ea] hover:bg-[#f4f1ea] hover:text-[#0b0a09] transition-all duration-300 font-medium"
          >
            Записаться
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-white p-2 flex flex-col gap-1.5"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 origin-center ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 origin-center ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#0b0a09] border-t border-white/10">
          <nav className="flex flex-col px-6 py-6 gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs tracking-[0.2em] uppercase font-medium
                  ${location === link.href ? "text-[#6b6560]" : "text-[#f4f1ea]/75"}`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://n562357.yclients.com/company/531431/personal/menu?o="
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 text-[10px] tracking-[0.2em] uppercase px-5 py-3 border border-[#f4f1ea]/35 text-[#f4f1ea] text-center font-medium"
            >
              Записаться
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
