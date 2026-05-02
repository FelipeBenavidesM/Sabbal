import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/forms/ContactForm";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Gestión Patrimonial",
  description:
    "Posesión efectiva, planificación hereditaria y regularización de bienes raíces en Puerto Montt y la Región de Los Lagos. Expertos en derecho sucesorio.",
};

const processSteps = [
  {
    num: "01",
    title: "Diagnóstico Inicial",
    desc: "Recopilación de certificados de defunción, matrimonio y títulos de propiedad para evaluar el estado legal del patrimonio.",
  },
  {
    num: "02",
    title: "Ingreso y Gestión",
    desc: "Tramitación de la Posesión Efectiva ante el Registro Civil o Tribunales, gestionando inventarios valorados.",
  },
  {
    num: "03",
    title: "Obligaciones Tributarias",
    desc: "Cálculo y declaración del impuesto a las herencias ante el SII para obtener el certificado de exención o pago.",
  },
  {
    num: "04",
    title: "Inscripción Final",
    desc: "Registro de los nuevos propietarios en el Conservador de Bienes Raíces respectivo para consolidar el dominio.",
  },
];

const serviceOptions = [
  "Posesión Efectiva",
  "Planificación Sucesoria",
  "Regularización de Terrenos",
  "Inscripción CBR",
  "Impuesto Herencia",
  "Otro trámite patrimonial",
];

export default function GestionPatrimonialPage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────── */}
      <header className="relative pt-36 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-[#f2f3ff]">
        <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-14 items-center">
            <Reveal>
              <div className="max-w-xl">
                <span className="inline-block py-1 px-4 bg-[#dae2fd] text-[#45464d] rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                  Área Civil &amp; Sucesoria
                </span>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-headline font-extrabold text-[#131b2e] tracking-tight leading-[1.1] mb-8">
                  Gestión Patrimonial
                </h1>
                <p className="text-lg md:text-xl text-[#45464d] max-w-xl leading-relaxed mb-10">
                  Protegemos el legado de su familia mediante la regularización
                  integral de activos y herencias. Expertos en derecho sucesorio con
                  enfoque exclusivo en la Región de Los Lagos.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link
                    href="#contacto"
                    className="bg-[#7a5900] hover:bg-[#715300] text-white px-8 py-4 rounded-lg font-headline font-bold text-base transition-all shadow-lg"
                  >
                    Explorar Servicios
                  </Link>
                  <Link
                    href="#proceso"
                    className="border border-[#c6c6cd]/50 text-[#131b2e] px-8 py-4 rounded-lg font-headline font-bold text-base hover:bg-white transition-all"
                  >
                    Ver Nuestro Proceso
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div className="relative">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCr5Q8rlmG1TRcPHAkunvmQdFcVNVyiYQtQFYXbZ8M1VwVxRpHLQLN3rFdbBf3oGDIVrbrUs1nzmV5eQZYRrL1GuwOfln1J7x-mhg6c3IBaFgPRC8gwg5WH0tD-JkjxYDUK09yznSu-5lU51xgMevWeI_xR7zMHJsKNnP8ihIaQBuylQbmvIDT4ASz6INBUeZJVlSFzJrWDv9YfyY9L84gWYAoFds3dm2fYSaNMIxrjo9MoBQyeuIhvwJHkM7NakEZWR4F1a9LaGtYZ"
                    alt="Oficina con vista al paisaje del sur de Chile"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-white p-7 rounded-xl shadow-xl hidden lg:block max-w-xs">
                  <p className="text-[#7a5900] font-bold text-3xl mb-1">15+ Años</p>
                  <p className="text-[#45464d] text-sm leading-snug">
                    De experiencia en regularización de bienes raíces en el sur de
                    Chile.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#f2f3ff]/60 -z-10 opacity-50 pointer-events-none" />
      </header>

      {/* ── SERVICES BENTO ───────────────────────────────── */}
      <section className="py-24 bg-[#f2f3ff]" id="servicios">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <Reveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#131b2e] font-headline mb-5">
                Soluciones Estratégicas
              </h2>
              <div className="h-1.5 w-16 bg-[#7a5900] mx-auto rounded-full" />
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Posesión Efectiva */}
            <Reveal className="md:col-span-8">
              <div className="bg-white p-10 rounded-2xl shadow-sm h-full">
                <div className="w-12 h-12 bg-[#dae2fd] rounded-xl flex items-center justify-center mb-8">
                  <span className="material-symbols-outlined text-[#7a5900]">gavel</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-[#131b2e] font-headline">
                  Posesión Efectiva
                </h3>
                <p className="text-[#45464d] leading-relaxed max-w-2xl mb-8">
                  Gestionamos el reconocimiento legal de los herederos ante el
                  Registro Civil o Tribunales de Justicia. Especialistas tanto en
                  herencias intestadas como testamentarias, asegurando una
                  transición de propiedad sin contratiempos.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-medium text-[#131b2e]">
                  {[
                    "Redacción de Testamentos",
                    "Trámites ante SII",
                    "Inscripciones en CBR",
                    "Pago de Impuesto Herencia",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[#7a5900] text-lg">
                        check_circle
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Planificación Hereditaria */}
            <Reveal delay={100} className="md:col-span-4">
              <div className="bg-[#131b2e] p-10 rounded-2xl shadow-sm text-white h-full flex flex-col">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-8">
                  <span
                    className="material-symbols-outlined text-[#f4bf48]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    account_balance
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-4 font-headline">
                  Planificación Hereditaria
                </h3>
                <p className="text-slate-300 leading-relaxed mb-8 flex-1">
                  Anticípese a conflictos familiares mediante estructuras legales
                  que protegen sus activos para las próximas generaciones.
                </p>
                <div className="mt-auto">
                  <Link
                    href="#contacto"
                    className="text-[#f4bf48] font-bold inline-flex items-center gap-2 hover:gap-4 transition-all text-sm"
                  >
                    Consultar estrategia
                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* Gestión Bienes Raíces */}
            <Reveal delay={150} className="md:col-span-12">
              <div className="bg-white overflow-hidden rounded-2xl shadow-sm grid md:grid-cols-2">
                <div className="p-10 md:p-14 flex flex-col justify-center">
                  <div className="w-12 h-12 bg-[#e2e7ff] rounded-xl flex items-center justify-center mb-8">
                    <span className="material-symbols-outlined text-[#7a5900]">domain</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-[#131b2e] font-headline">
                    Gestión de Bienes Raíces
                  </h3>
                  <p className="text-[#45464d] leading-relaxed mb-7">
                    Regularizamos títulos de dominio, subdivisión de predios rurales
                    y saneamiento de propiedades en toda la Región de Los Lagos.
                    Nuestra cercanía local garantiza agilidad en conservadores y
                    municipalidades.
                  </p>
                  <div>
                    <span className="text-xs font-bold text-[#7a5900] tracking-widest uppercase">
                      Especialidad Regional
                    </span>
                    <p className="text-sm text-[#45464d] mt-2 italic">
                      Enfoque en terrenos de alta plusvalía y parcelaciones rurales.
                    </p>
                  </div>
                </div>
                <div className="h-64 md:h-auto relative">
                  <Image
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDk4CMgo3kgDKCnlGu_T5InkcS6GLdZfrJS-MAn58hcxeLH5Wv0uhr82Q7ynYo0Q_etZPseEZAFZr9kDNk4j2TaONS04NkZl5j7CYtAVhhWatFaiuJ_2DNCKeTh6ErMsvCwWJ0JeMUho2M9fEFo6_6TsxW2rTDQMnRPmbPhxE8qrtH-YHZiQFKmy_CY-Thb8F4j5sbc7mSse8R5rRRC_IvZ2La0DwyjF_H0iqnw0huUir5IjRmCzZnAd3kW8AfaiFKQHftbZCf5ymjZ"
                    alt="Planos legales en escritorio"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── PROCESS ──────────────────────────────────────── */}
      <section className="py-24 bg-white" id="proceso">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <div className="max-w-2xl">
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#131b2e] font-headline mb-4">
                  El Camino a la Regularidad
                </h2>
                <p className="text-lg text-[#45464d]">
                  Un proceso transparente y riguroso diseñado para su tranquilidad.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {processSteps.map((step, i) => (
              <Reveal key={step.num} delay={i * 100}>
                <div className="relative group">
                  <span className="text-6xl font-black text-[#e2e7ff] absolute -top-8 -left-4 z-0 group-hover:text-[#dae2fd] transition-colors select-none">
                    {step.num}
                  </span>
                  <div className="relative z-10 pt-4">
                    <h4 className="text-lg font-bold mb-3 text-[#131b2e] font-headline">
                      {step.title}
                    </h4>
                    <p className="text-[#45464d] text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUOTE ────────────────────────────────────────── */}
      <section className="py-24 bg-[#131b2e] text-white overflow-hidden relative">
        <div className="max-w-4xl mx-auto px-6 md:px-8 text-center relative z-10">
          <Reveal>
            <span
              className="material-symbols-outlined text-[#f4bf48] text-5xl mb-7 block"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              format_quote
            </span>
            <blockquote className="text-2xl md:text-3xl font-headline font-semibold italic leading-snug mb-10">
              "La verdadera herencia no es solo el activo material, sino la
              tranquilidad de saber que el futuro de los suyos está legalmente
              resguardado."
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="w-10 h-px bg-[#7a5900]" />
              <cite className="not-italic font-bold tracking-widest text-[#f4bf48] uppercase text-xs">
                Visión Institucional SABBAL
              </cite>
              <div className="w-10 h-px bg-[#7a5900]" />
            </div>
          </Reveal>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/5 rounded-full pointer-events-none" />
      </section>

      {/* ── CONTACT ──────────────────────────────────────── */}
      <section className="py-24 bg-[#f2f3ff]" id="contacto">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <Reveal>
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-5">
              <div className="md:col-span-2 bg-[#131b2e] p-10 md:p-14 text-white">
                <h2 className="text-3xl font-bold mb-4 font-headline">
                  Inicie su trámite hoy
                </h2>
                <p className="text-slate-400 mb-10 leading-relaxed">
                  Complete el formulario y un especialista senior en Gestión
                  Patrimonial se contactará en menos de 24 horas hábiles.
                </p>
                <div className="space-y-7">
                  <div className="flex items-start gap-4">
                    <span className="material-symbols-outlined text-[#b48608]">location_on</span>
                    <div>
                      <p className="font-bold text-sm mb-1">Ubicación</p>
                      <p className="text-slate-400 text-sm">{siteConfig.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="material-symbols-outlined text-[#b48608]">mail</span>
                    <div>
                      <p className="font-bold text-sm mb-1">Email</p>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="text-slate-400 text-sm hover:text-white transition-colors"
                      >
                        {siteConfig.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="md:col-span-3 p-10 md:p-14">
                <ContactForm
                  defaultService="Posesión Efectiva"
                  serviceOptions={serviceOptions}
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="bg-white py-6 border-t border-[#c6c6cd]/20">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <Link
            href="/"
            className="text-[#45464d] hover:text-[#131b2e] text-sm font-medium transition-colors flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-base">arrow_back</span>
            Volver al inicio
          </Link>
        </div>
      </div>
    </>
  );
}
