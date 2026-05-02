import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/forms/ContactForm";
import { services, siteConfig, whatsappUrl } from "@/lib/config";

export const metadata: Metadata = {
  title: "SABBAL Limitada | Soluciones Legales e Inmobiliarias en Puerto Montt",
  description: siteConfig.description,
};

export default function HomePage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section
        className="relative min-h-[820px] flex items-center overflow-hidden bg-[#0f172a]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(15,23,42,0.92) 0%, rgba(15,23,42,0.65) 55%, rgba(15,23,42,0.4) 100%), url('https://lh3.googleusercontent.com/aida-public/AB6AXuDVKtlO5blYYn9aoWt6hFCHiUmALV2e1TVjnHSIiff2qG9b7WTsYMwTz6fRPvvVCK-dQbwYy9GgZGzZ6PrTuEtMBp2FuaqVFcvsWZLH9OBj1fxZ3Y-8hK1Q7RdcAtsrX-lc_iXYsYSM-dfz7s93ItqbERFf7zKY4tXFxMaLjmA_Bf6EjquvO04Hvr-Y4V4SGwnXLTBd66vLgcY7wiE4z8xAWZwe6q4uZOGlLpc5psDMsosk14alGXGabxgK--tn25MciP18ZoRywROt')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 w-full py-32">
          <div className="max-w-4xl p-8 md:p-12 rounded-3xl border border-white/10 backdrop-blur-md bg-[#131b2e]/30">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#7a5900]/15 text-[#f4bf48] border border-[#7a5900]/30 text-xs font-bold uppercase tracking-widest mb-8 font-headline">
              Puerto Montt, Región de Los Lagos
            </span>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light text-white font-headline leading-[1.1] tracking-tighter mb-6">
              Protección Legal y Patrimonial Integral en Puerto Montt.
            </h1>

            <div className="flex flex-wrap gap-6 mb-10 text-white/70 text-sm font-medium border-y border-white/10 py-4">
              {[
                { icon: "shield", label: "Defensa Legal" },
                { icon: "home", label: "Terrenos & Propiedades" },
                { icon: "groups", label: "Derecho Familiar" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#f4bf48] text-xl">
                    {item.icon}
                  </span>
                  <span className="tracking-wide uppercase">{item.label}</span>
                </div>
              ))}
            </div>

            <p className="text-xl text-white/60 font-light leading-relaxed mb-12 max-w-3xl">
              En SABBAL te ofrecemos defensa especializada en derecho laboral y
              familiar, divorcios y gestión de propiedades en el sur de Chile.
              Asegura tu futuro con nosotros.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-6">
              <Link
                href="/#contacto"
                className="bg-[#b48608] hover:bg-[#926d06] text-white px-10 py-5 rounded-lg font-headline text-sm font-bold uppercase tracking-widest transition-all shadow-2xl w-full sm:w-auto text-center"
              >
                Agendar Consultoría
              </Link>
              <Link
                href="/#servicios"
                className="text-white/80 font-headline text-sm font-bold uppercase tracking-widest border-b-2 border-transparent hover:border-[#f4bf48] hover:text-white transition-all py-1"
              >
                Nuestros Servicios
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES BENTO GRID ──────────────────────────── */}
      <section className="py-32 md:py-40 bg-[#f2f3ff]" id="servicios">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <Reveal>
            <div className="mb-20 text-center md:text-left">
              <h2 className="text-4xl md:text-5xl font-extrabold text-[#131b2e] font-headline tracking-tighter mb-4">
                Áreas de Especialidad
              </h2>
              <div className="w-16 h-1.5 bg-[#b48608] mb-5 hidden md:block" />
              <p className="text-[#45464d] max-w-2xl text-lg md:text-xl font-light">
                Un enfoque multidisciplinario diseñado para resolver los desafíos
                legales complejos de la zona sur con excelencia y precisión técnica.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* Card 1 — Laboral & Familia */}
            <Reveal delay={0} className="md:col-span-2">
              <Link href="/servicios/laboral-familia" className="block h-full">
                <div className="h-full bg-white p-10 md:p-12 rounded-2xl shadow-sm border border-transparent bento-card group relative overflow-hidden cursor-pointer">
                  <div className="flex justify-between items-start mb-8">
                    <div className="p-4 bg-[#131b2e] text-white rounded-xl shadow-lg">
                      <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>groups</span>
                    </div>
                    <span className="text-[#b48608] font-extrabold text-xs uppercase tracking-[0.2em]">
                      Especialidad Legal
                    </span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-extrabold mb-4 font-headline text-[#131b2e] tracking-tight">
                    Laboral &amp; Familia
                  </h3>
                  <p className="text-[#45464d] text-lg mb-10 max-w-lg leading-relaxed">
                    Especialistas en la resolución de conflictos humanos y
                    contractuales con enfoque estratégico y firme ante tribunales.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {["Defensa Laboral", "Derecho Familiar", "Divorcios"].map((t) => (
                      <div
                        key={t}
                        className="bg-[#f2f3ff] px-5 py-3 rounded-full border border-[#c6c6cd]/20 group-hover:border-[#b48608]/30 transition-colors flex items-center justify-center"
                      >
                        <p className="font-bold text-xs text-[#131b2e] uppercase tracking-wider">
                          {t}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Link>
            </Reveal>

            {/* Card 2 — Gestión Patrimonial */}
            <Reveal delay={100}>
              <Link href="/servicios/gestion-patrimonial" className="block h-full">
                <div className="h-full bg-[#0f172a] p-10 md:p-12 rounded-2xl text-white group bento-card gold-glow border border-[#b48608]/20 relative overflow-hidden cursor-pointer flex flex-col">
                  <div className="p-4 bg-[#b48608] text-white rounded-xl shadow-lg w-fit mb-8">
                    <span className="material-symbols-outlined text-3xl">account_balance</span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-extrabold mb-4 font-headline tracking-tight">
                    Gestión Patrimonial
                  </h3>
                  <p className="text-white/60 text-lg mb-10 leading-relaxed">
                    Protección y regularización estratégica de activos hereditarios
                    en toda la Región de Los Lagos.
                  </p>
                  <div className="mt-auto flex items-center gap-3 text-[#b48608] group-hover:translate-x-2 transition-transform duration-300">
                    <span className="font-black text-xs uppercase tracking-[0.15em]">
                      Posesión efectiva
                    </span>
                    <span className="material-symbols-outlined text-xl">arrow_right_alt</span>
                  </div>
                  <div className="absolute -right-10 -bottom-10 opacity-[0.03] rotate-12">
                    <span className="material-symbols-outlined text-[200px]">balance</span>
                  </div>
                </div>
              </Link>
            </Reveal>

            {/* Card 3 — Inmobiliario */}
            <Reveal delay={150} className="md:col-span-3">
              <Link href="/servicios/inmobiliario-terrenos" className="block">
                <div className="bg-white p-10 md:p-12 rounded-2xl shadow-sm border border-transparent bento-card cursor-pointer">
                  <div className="grid md:grid-cols-5 gap-10 md:gap-16 items-center">
                    <div className="md:col-span-3">
                      <div className="p-4 bg-[#b48608]/10 text-[#b48608] rounded-xl w-fit mb-7">
                        <span className="material-symbols-outlined text-3xl">potted_plant</span>
                      </div>
                      <h3 className="text-4xl md:text-5xl font-extrabold mb-5 font-headline text-[#131b2e] tracking-tighter">
                        Inmobiliario &amp; Terrenos
                      </h3>
                      <p className="text-[#45464d] text-lg md:text-xl mb-10 font-light leading-relaxed">
                        Expertos en la geografía y normativa legal técnica de terrenos
                        rurales y urbanos en el sur de Chile. Resolvemos desde la compra
                        hasta la subdivisión.
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-10">
                        {[
                          "Subdivisiones de terreno",
                          "Corretaje de propiedades",
                          "Saneamiento de títulos",
                          "Juicios de Precario",
                        ].map((item) => (
                          <div key={item} className="flex items-center gap-4 group/item">
                            <div className="w-2.5 h-2.5 rounded-full bg-[#b48608] group-hover/item:scale-125 transition-transform shadow-[0_0_8px_rgba(180,134,8,0.4)] shrink-0" />
                            <span className="text-[#131b2e] font-bold text-base group-hover/item:text-[#b48608] transition-colors">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="md:col-span-2 rounded-2xl overflow-hidden h-72 md:h-96 shadow-2xl relative">
                      <div className="absolute inset-0 bg-[#b48608]/10 mix-blend-multiply z-10" />
                      <Image
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCM-_S7IW_waveM2VyvBmz9rXyD8sS1NFxgdxduJ5Te8TMyZUEXd7yuOcxTMzu7RuIGhn96b-WY1QBYJzbJ8hEXu88BjYx8MMU6YlgKBJ5m1cIq4RTuzZcgAzfXVg1kuVYRQmIjrG9PWcnUQsoZ6-2eayDfoNS43vQ9-Fte8LOtUG2-eg3URIE7k0AxblAfrjJkuxGCfbLZtDaGRHi7IoGVXUtqh5kPDVFLmijXr6jFTlIZDjWjQEeycUYrZaVoAlRgFjRqu_eq6yUk"
                        alt="Campo en el sur de Chile"
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 40vw"
                      />
                    </div>
                  </div>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── WHY SABBAL ───────────────────────────────────── */}
      <section className="py-28 md:py-32 bg-white" id="nosotros">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <Reveal>
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#131b2e] font-headline tracking-tighter mb-4">
                Por qué elegir SABBAL
              </h2>
              <div className="w-20 h-1 bg-[#b48608] mx-auto" />
            </div>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-12 md:gap-16">
            {[
              {
                icon: "location_on",
                title: "Enfoque Local",
                desc: "Conocimiento profundo de las dinámicas legales y comerciales de Puerto Montt y la Región de Los Lagos.",
                delay: 0,
              },
              {
                icon: "architecture",
                title: "Multidisciplinario",
                desc: "Integramos visión legal, técnica y comercial para ofrecer soluciones completas en un solo lugar.",
                delay: 100,
              },
              {
                icon: "visibility",
                title: "Transparencia",
                desc: "Comunicación constante y reportes detallados sobre el estado de sus trámites y juicios.",
                delay: 200,
              },
            ].map((item) => (
              <Reveal key={item.title} delay={item.delay}>
                <div className="text-center px-4">
                  <div className="text-[#b48608] mb-6">
                    <span className="material-symbols-outlined text-5xl">{item.icon}</span>
                  </div>
                  <h4 className="text-xl font-bold mb-3 font-headline text-[#131b2e]">
                    {item.title}
                  </h4>
                  <p className="text-[#45464d] leading-relaxed">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA STRIP ────────────────────────────────────── */}
      <section className="py-20 px-6 md:px-8 bg-[#f2f3ff]">
        <Reveal>
          <div className="max-w-5xl mx-auto bg-[#131b2e] rounded-3xl p-10 md:p-20 text-center relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-2xl md:text-4xl lg:text-5xl font-extrabold text-white font-headline mb-6 tracking-tighter">
                ¿Listo para regularizar su situación legal?
              </h2>
              <p className="text-[#7c839b] text-lg mb-10 max-w-2xl mx-auto">
                Nuestro equipo de expertos en Puerto Montt está listo para
                asesorarle hoy mismo.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/#contacto"
                  className="bg-[#b48608] hover:bg-[#926d06] text-white px-10 py-4 rounded-lg font-headline text-sm font-bold uppercase tracking-widest transition-all shadow-xl"
                >
                  Hablar con un Abogado
                </Link>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-white/20 hover:border-[#b48608] text-white px-10 py-4 rounded-lg font-headline text-sm font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  WhatsApp
                </a>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-56 h-56 bg-[#b48608]/10 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-40 h-40 border border-white/5 rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />
          </div>
        </Reveal>
      </section>

      {/* ── CONTACT FORM ─────────────────────────────────── */}
      <section className="py-24 bg-[#f2f3ff]" id="contacto">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <Reveal>
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden grid md:grid-cols-5">
              {/* Left panel */}
              <div className="md:col-span-2 bg-[#131b2e] p-10 md:p-14 text-white">
                <h2 className="text-3xl font-bold mb-4 font-headline">
                  Inicie su consulta hoy
                </h2>
                <p className="text-[#7c839b] text-base mb-10 leading-relaxed">
                  Complete el formulario y un especialista se contactará con usted
                  en menos de 24 horas hábiles.
                </p>
                <div className="space-y-7">
                  <div className="flex items-start gap-4">
                    <span className="material-symbols-outlined text-[#b48608] shrink-0 mt-0.5">
                      location_on
                    </span>
                    <div>
                      <p className="font-bold text-sm mb-1">Ubicación</p>
                      <p className="text-[#45464d] text-sm">{siteConfig.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="material-symbols-outlined text-[#b48608] shrink-0 mt-0.5">
                      mail
                    </span>
                    <div>
                      <p className="font-bold text-sm mb-1">Email</p>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="text-[#45464d] text-sm hover:text-white transition-colors"
                      >
                        {siteConfig.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="material-symbols-outlined text-[#b48608] shrink-0 mt-0.5">
                      schedule
                    </span>
                    <div>
                      <p className="font-bold text-sm mb-1">Horario</p>
                      <p className="text-[#45464d] text-sm">Lun–Vie: 9:00 – 18:00</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Form */}
              <div className="md:col-span-3 p-10 md:p-14">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
