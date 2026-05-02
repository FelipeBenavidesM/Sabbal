"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

const serviceDropdown = [
  {
    href: "/servicios/laboral-familia",
    label: "Laboral & Familia",
    icon: "groups",
    desc: "Defensa laboral, divorcios y derecho familiar",
  },
  {
    href: "/servicios/gestion-patrimonial",
    label: "Gestión Patrimonial",
    icon: "account_balance",
    desc: "Posesión efectiva y planificación hereditaria",
  },
  {
    href: "/servicios/inmobiliario-terrenos",
    label: "Inmobiliario & Terrenos",
    icon: "potted_plant",
    desc: "Subdivisiones, corretaje y saneamiento de títulos",
  },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#131b2e]/95 shadow-[0_4px_24px_rgba(0,0,0,0.2)]"
          : "bg-[#131b2e]/90"
      } backdrop-blur-xl`}
    >
      <div className="flex justify-between items-center px-6 md:px-8 py-5 max-w-7xl mx-auto">
        {/* Logo */}
        <Link
          href="/"
          className="text-xl font-black text-white tracking-tighter font-headline hover:text-white/90 transition-colors"
        >
          SABBAL Limitada
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">

          {/* Servicios dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setServicesOpen(!servicesOpen)}
              className="flex items-center gap-1 font-headline text-sm tracking-tight uppercase font-bold text-white/75 hover:text-white transition-colors"
            >
              Servicios
              <span
                className="material-symbols-outlined text-base transition-transform duration-200"
                style={{ transform: servicesOpen ? "rotate(180deg)" : "rotate(0deg)" }}
              >
                expand_more
              </span>
            </button>

            {/* Dropdown panel */}
            {servicesOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-72 bg-[#0f172a] border border-white/10 rounded-xl shadow-2xl overflow-hidden">
                <div className="p-2">
                  {serviceDropdown.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setServicesOpen(false)}
                      className="flex items-start gap-3 px-4 py-3 rounded-lg hover:bg-white/5 transition-colors group"
                    >
                      <div className="w-8 h-8 bg-[#b48608]/15 rounded-lg flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#b48608]/25 transition-colors">
                        <span className="material-symbols-outlined text-[#b48608] text-base">
                          {item.icon}
                        </span>
                      </div>
                      <div>
                        <p className="text-white text-sm font-bold font-headline">
                          {item.label}
                        </p>
                        <p className="text-white/40 text-xs mt-0.5 leading-snug">
                          {item.desc}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
                <div className="border-t border-white/5 px-4 py-3">
                  <Link
                    href="/#servicios"
                    onClick={() => setServicesOpen(false)}
                    className="text-[#b48608] text-xs font-bold uppercase tracking-widest hover:text-[#f4bf48] transition-colors flex items-center gap-1"
                  >
                    Ver todos los servicios
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/#nosotros"
            className="font-headline text-sm tracking-tight uppercase font-bold text-white/75 hover:text-white transition-colors"
          >
            Nosotros
          </Link>
          <Link
            href="/#contacto"
            className="font-headline text-sm tracking-tight uppercase font-bold text-white/75 hover:text-white transition-colors"
          >
            Contacto
          </Link>

          <Link
            href="/#contacto"
            className="bg-[#7a5900] hover:bg-[#715300] text-white px-6 py-2.5 rounded-lg font-headline text-sm font-bold uppercase tracking-wider transition-all active:scale-95"
          >
            Asesoría Legal
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-white p-1"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined">
            {mobileOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#131b2e] border-t border-white/5 px-6 py-5 flex flex-col gap-1">

          {/* Servicios accordion */}
          <button
            onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
            className="flex items-center justify-between w-full font-headline text-sm tracking-widest uppercase font-bold text-white/75 hover:text-white transition-colors py-3"
          >
            Servicios
            <span
              className="material-symbols-outlined text-base transition-transform duration-200"
              style={{ transform: mobileServicesOpen ? "rotate(180deg)" : "rotate(0deg)" }}
            >
              expand_more
            </span>
          </button>

          {mobileServicesOpen && (
            <div className="pl-3 border-l border-white/10 mb-2 flex flex-col gap-1">
              {serviceDropdown.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => { setMobileOpen(false); setMobileServicesOpen(false); }}
                  className="flex items-center gap-3 py-2.5 text-white/60 hover:text-white transition-colors"
                >
                  <span className="material-symbols-outlined text-[#b48608] text-base">
                    {item.icon}
                  </span>
                  <span className="text-sm font-medium">{item.label}</span>
                </Link>
              ))}
            </div>
          )}

          <Link
            href="/#nosotros"
            onClick={() => setMobileOpen(false)}
            className="font-headline text-sm tracking-widest uppercase font-bold text-white/75 hover:text-white transition-colors py-3"
          >
            Nosotros
          </Link>
          <Link
            href="/#contacto"
            onClick={() => setMobileOpen(false)}
            className="font-headline text-sm tracking-widest uppercase font-bold text-white/75 hover:text-white transition-colors py-3"
          >
            Contacto
          </Link>

          <Link
            href="/#contacto"
            onClick={() => setMobileOpen(false)}
            className="bg-[#7a5900] text-white px-6 py-3 rounded-lg font-headline text-sm font-bold uppercase tracking-wider text-center mt-3 transition-all"
          >
            Asesoría Legal
          </Link>
        </div>
      )}
    </nav>
  );
}
