import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/forms/ContactForm";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Inmobiliario & Terrenos",
  description:
    "Expertos en subdivisiones, corretaje, saneamiento de títulos y juicios de precario en Puerto Montt y la Región de Los Lagos.",
};

const inmobiliariaServices = [
  {
    icon: "splitscreen",
    title: "Subdivisiones de Terreno",
    desc: "Gestión completa del proceso de subdivisión predial, desde el plano hasta la inscripción en el CBR. Conocemos la normativa municipal de toda la Región de Los Lagos.",
    items: ["Subdivisión urbana y rural", "Loteos y parcelaciones", "Permiso DGA para agua", "Planos aprobados por municipio"],
  },
  {
    icon: "real_estate_agent",
    title: "Corretaje de Propiedades",
    desc: "Intermediación profesional en la compraventa de terrenos y propiedades en el sur de Chile con asesoría legal integrada.",
    items: ["Compraventa de terrenos", "Tasaciones referenciales", "Due diligence legal", "Escrituración notarial"],
  },
  {
    icon: "fact_check",
    title: "Saneamiento de Títulos",
    desc: "Regularización de propiedades con títulos defectuosos o inscripciones incompletas mediante los mecanismos legales vigentes.",
    items: ["Ley de Saneamiento 16.741", "Prescripción adquisitiva", "Aclaración de escrituras", "Fusión de roles SII"],
  },
  {
    icon: "gavel",
    title: "Juicios de Precario",
    desc: "Defensa y ejercicio de acciones posesorias para recuperar o consolidar el dominio de propiedades ocupadas sin título.",
    items: ["Acción de precario", "Querella de amparo", "Denuncia de obra nueva", "Interdictos posesorios"],
  },
];

const serviceOptions = [
  "Subdivisión de Terreno",
  "Corretaje de Propiedad",
  "Saneamiento de Títulos",
  "Juicio de Precario",
  "Regularización DFL2",
  "Otro trámite inmobiliario",
];

export default function InmobiliarioTerrenosPage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────── */}
      <header
        className="relative pt-36 pb-20 md:pt-48 md:pb-32 overflow-hidden"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(15,23,42,0.88) 0%, rgba(15,23,42,0.55) 60%, rgba(15,23,42,0.3) 100%), url('https://lh3.googleusercontent.com/aida-public/AB6AXuCM-_S7IW_waveM2VyvBmz9rXyD8sS1NFxgdxduJ5Te8TMyZUEXd7yuOcxTMzu7RuIGhn96b-WY1QBYJzbJ8hEXu88BjYx8MMU6YlgKBJ5m1cIq4RTuzZcgAzfXVg1kuVYRQmIjrG9PWcnUQsoZ6-2eayDfoNS43vQ9-Fte8LOtUG2-eg3URIE7k0AxblAfrjJkuxGCfbLZtDaGRHi7IoGVXUtqh5kPDVFLmijXr6jFTlIZDjWjQEeycUYrZaVoAlRgFjRqu_eq6yUk')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
          <Reveal>
            <div className="max-w-3xl">
              <span className="inline-block py-1 px-4 bg-[#b48608]/15 text-[#f4bf48] border border-[#b48608]/30 rounded-full text-xs font-bold uppercase tracking-widest mb-7">
                Especialidad Inmobiliaria
              </span>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-headline font-extrabold text-white tracking-tight leading-[1.1] mb-8">
                Inmobiliario <br />
                &amp; Terrenos
              </h1>
              <p className="text-lg md:text-xl text-white/65 max-w-2xl leading-relaxed mb-10">
                Expertos en la geografía y normativa legal técnica de terrenos
                rurales y urbanos en el sur de Chile. Resolvemos desde la compra
                hasta la subdivisión, con conocimiento profundo del territorio
                regional.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="#contacto"
                  className="bg-[#b48608] hover:bg-[#926d06] text-white px-8 py-4 rounded-lg font-headline font-bold text-base transition-all shadow-xl"
                >
                  Consultar Ahora
                </Link>
                <Link
                  href="#servicios"
                  className="border border-white/25 hover:border-[#b48608] text-white px-8 py-4 rounded-lg font-headline font-bold text-base transition-all"
                >
                  Ver Servicios
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </header>

      {/* ── SERVICES ─────────────────────────────────────── */}
      <section className="py-24 bg-white" id="servicios">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <Reveal>
            <div className="mb-16 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-headline font-bold text-[#131b2e] mb-3">
                Servicios Inmobiliarios
              </h2>
              <div className="h-1 w-16 bg-[#b48608]" />
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {inmobiliariaServices.map((svc, i) => (
              <Reveal key={svc.title} delay={i * 80}>
                <div className="p-9 rounded-2xl bg-[#f2f3ff] hover:bg-white hover:shadow-lg transition-all duration-500 group h-full border border-transparent hover:border-[#b48608]/20">
                  <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-7 group-hover:bg-[#b48608] transition-colors duration-300 shadow-sm">
                    <span className="material-symbols-outlined text-[#b48608] text-2xl group-hover:text-white transition-colors">
                      {svc.icon}
                    </span>
                  </div>
                  <h3 className="text-xl font-headline font-bold text-[#131b2e] mb-3">
                    {svc.title}
                  </h3>
                  <p className="text-[#45464d] text-sm leading-relaxed mb-6">
                    {svc.desc}
                  </p>
                  <ul className="space-y-2">
                    {svc.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-[#45464d]">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#b48608] shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── REGIONAL EXPERTISE ───────────────────────────── */}
      <section className="py-24 bg-[#f2f3ff]">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid md:grid-cols-2 gap-14 items-center">
            <Reveal>
              <div className="rounded-2xl overflow-hidden shadow-2xl relative h-80 md:h-[500px]">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCM-_S7IW_waveM2VyvBmz9rXyD8sS1NFxgdxduJ5Te8TMyZUEXd7yuOcxTMzu7RuIGhn96b-WY1QBYJzbJ8hEXu88BjYx8MMU6YlgKBJ5m1cIq4RTuzZcgAzfXVg1kuVYRQmIjrG9PWcnUQsoZ6-2eayDfoNS43vQ9-Fte8LOtUG2-eg3URIE7k0AxblAfrjJkuxGCfbLZtDaGRHi7IoGVXUtqh5kPDVFLmijXr6jFTlIZDjWjQEeycUYrZaVoAlRgFjRqu_eq6yUk"
                  alt="Terrenos sur de Chile"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-[#b48608]/10 mix-blend-multiply" />
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div>
                <span className="text-xs font-bold text-[#b48608] tracking-widest uppercase mb-4 block">
                  Conocimiento Local
                </span>
                <h2 className="text-3xl md:text-4xl font-headline font-bold text-[#131b2e] mb-6 leading-tight">
                  Expertos en el Territorio del Sur
                </h2>
                <p className="text-[#45464d] text-lg leading-relaxed mb-8">
                  La Región de Los Lagos tiene características únicas: terrenos con
                  múltiples propietarios históricos, propiedades sin inscripción
                  actualizada y parcelaciones en zonas de alto potencial. Conocemos
                  cada municipio, conservador y norma local.
                </p>
                <div className="space-y-4">
                  {[
                    "Puerto Montt, Puerto Varas y alrededores",
                    "Territorios rurales y parcelaciones",
                    "Zonas costeras e islas del archipiélago",
                    "Normativa de Bienes Nacionales y SAG",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-4">
                      <div className="w-8 h-8 rounded-lg bg-[#b48608]/15 flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-[#b48608] text-base">
                          check
                        </span>
                      </div>
                      <span className="text-[#131b2e] font-medium text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────── */}
      <section className="py-20 bg-[#131b2e] text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "300+", label: "Terrenos regularizados" },
              { value: "15+", label: "Años de experiencia" },
              { value: "10", label: "Municipios atendidos" },
              { value: "98%", label: "Trámites exitosos" },
            ].map((stat, i) => (
              <Reveal key={stat.label} delay={i * 80}>
                <div>
                  <p className="text-[#f4bf48] font-headline font-bold text-4xl md:text-5xl mb-2">
                    {stat.value}
                  </p>
                  <p className="text-slate-400 text-xs uppercase tracking-widest font-semibold">
                    {stat.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ──────────────────────────────────────── */}
      <section className="py-24 bg-[#f2f3ff]" id="contacto">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <Reveal>
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col lg:flex-row">
              <div className="w-full lg:w-2/5 p-10 lg:p-16 bg-[#131b2e] text-white">
                <h2 className="text-3xl font-headline font-bold mb-5">
                  Consulte su Terreno
                </h2>
                <p className="text-slate-400 text-base mb-10 leading-relaxed">
                  Cuéntenos sobre su propiedad y le indicaremos el camino más
                  eficiente para regularizar o gestionar su situación.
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
              <div className="w-full lg:w-3/5 p-10 lg:p-16">
                <ContactForm
                  defaultService="Subdivisión de Terreno"
                  serviceOptions={serviceOptions}
                  showPhone={true}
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
