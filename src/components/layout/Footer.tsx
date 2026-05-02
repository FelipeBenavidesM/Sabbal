import Link from "next/link";
import { siteConfig } from "@/lib/config";

const footerServices = [
  { label: "Derecho Laboral", href: "/servicios/laboral-familia" },
  { label: "Gestión Inmobiliaria", href: "/servicios/inmobiliario-terrenos" },
  { label: "Posesión Efectiva", href: "/servicios/gestion-patrimonial" },
  { label: "Subdivisiones", href: "/servicios/inmobiliario-terrenos" },
];

export function Footer() {
  return (
    <footer className="bg-[#131b2e] w-full pt-16 pb-8 font-body">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/5">
          {/* Brand */}
          <div className="md:col-span-1">
            <span className="text-xl font-bold text-white mb-3 block font-headline">
              SABBAL Limitada
            </span>
            <p className="text-[#45464d] text-sm leading-relaxed">
              Soluciones legales e inmobiliarias con base en el sur de Chile.
              Excelencia y compromiso regional.
            </p>
          </div>

          {/* Services */}
          <div>
            <h5 className="text-white font-bold mb-5 font-headline uppercase text-xs tracking-widest">
              Servicios
            </h5>
            <ul className="space-y-3">
              {footerServices.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="text-[#45464d] hover:text-white text-sm transition-colors"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h5 className="text-white font-bold mb-5 font-headline uppercase text-xs tracking-widest">
              Contacto
            </h5>
            <ul className="space-y-4 text-[#45464d] text-sm">
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-[#b48608] text-base mt-0.5">
                  location_on
                </span>
                <span>{siteConfig.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[#b48608] text-base">
                  mail
                </span>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-white transition-colors"
                >
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h5 className="text-white font-bold mb-5 font-headline uppercase text-xs tracking-widest">
              Legal
            </h5>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/privacidad"
                  className="text-[#45464d] hover:text-white text-sm transition-colors"
                >
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link
                  href="/terminos"
                  className="text-[#45464d] hover:text-white text-sm transition-colors"
                >
                  Términos de Servicio
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <p className="text-[#45464d] text-xs text-center mt-8">
          © {new Date().getFullYear()} SABBAL Limitada. Puerto Montt, Región de
          Los Lagos, Chile. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
