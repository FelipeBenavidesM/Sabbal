import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/forms/ContactForm";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Derecho Laboral & Familia",
  description:
    "Defensa especializada en derecho laboral y familiar en Puerto Montt. Despidos injustificados, divorcios, pensiones de alimentos y mediación familiar.",
};

const laboralServices = [
  {
    icon: "work_history",
    title: "Defensa Laboral",
    items: [
      "Despidos injustificados",
      "Accidentes del trabajo",
      "Tutela de derechos fundamentales",
      "Negociación colectiva",
    ],
  },
  {
    icon: "family_restroom",
    title: "Derecho de Familia",
    items: [
      "Divorcios (mutuo acuerdo / culposo)",
      "Pensiones de alimentos",
      "Cuidado personal y visitas",
      "Régimen de comunicación",
    ],
  },
  {
    icon: "handshake",
    title: "Mediación",
    items: [
      "Acuerdos extrajudiciales",
      "Resolución de conflictos laborales",
      "Negociación de convenios familiares",
      "Mediación previa obligatoria",
    ],
  },
];

const faqs = [
  {
    q: "¿Qué documentos necesito para iniciar un divorcio?",
    a: "Principalmente requiere el certificado de matrimonio, certificados de nacimiento de hijos si los hubiere, y el acta de cese de convivencia si el matrimonio fue posterior al 2004. En nuestra primera cita le entregaremos un listado detallado según su caso particular.",
  },
  {
    q: "¿Cuál es el plazo para demandar por despido injustificado?",
    a: "El plazo general es de 60 días hábiles contados desde la separación del trabajador. Este plazo puede suspenderse si se interpone un reclamo ante la Inspección del Trabajo, pero nunca podrá exceder los 90 días hábiles totales.",
  },
  {
    q: "¿Es obligatoria la mediación en casos de alimentos?",
    a: "Sí, la mediación es un trámite previo y obligatorio en materias de familia como alimentos, cuidado personal y relación directa y regular (visitas) antes de presentar una demanda ante el Tribunal de Familia.",
  },
];

const serviceOptions = [
  "Despido Injustificado",
  "Divorcio",
  "Pensión de Alimentos",
  "Accidente Laboral",
  "Tutela de Derechos",
  "Otro trámite laboral / familiar",
];

export default function LaboralFamiliaPage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────── */}
      <header className="relative pt-36 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-[#f2f3ff]">
        <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-14 items-center">
            <Reveal>
              <div className="max-w-xl">
                <span className="inline-block py-1 px-4 bg-[#dae2fd] text-[#45464d] rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                  Área de Práctica Especializada
                </span>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-headline font-extrabold text-[#131b2e] tracking-tight leading-[1.1] mb-8">
                  Derecho Laboral <br />
                  &amp;{" "}
                  <span className="text-[#7a5900]">Familia</span>
                </h1>
                <p className="text-lg md:text-xl text-[#45464d] max-w-xl leading-relaxed mb-10">
                  Defensa especializada y estratégica en Puerto Montt. Protegemos
                  sus derechos laborales y su patrimonio familiar con la integridad
                  que su caso requiere.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link
                    href="#contacto"
                    className="bg-[#7a5900] hover:bg-[#715300] text-white px-8 py-4 rounded-lg font-headline font-bold text-base transition-all shadow-lg"
                  >
                    Iniciar Consulta Gratis
                  </Link>
                  <Link
                    href="#servicios"
                    className="border border-[#c6c6cd]/50 text-[#131b2e] px-8 py-4 rounded-lg font-headline font-bold text-base hover:bg-white transition-all"
                  >
                    Explorar Servicios
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div className="relative">
                <div className="aspect-[4/5] rounded-xl overflow-hidden shadow-2xl">
                  <Image
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZnKspZ5QEu_3WL2l6E2ZCzKETKku_Z2kvHcZVK-f0cl42G00GC5KoE70B9XZCCTK9kXYc6D9i3dIvH-9cIT_H4xOnxOHA89B7NXlixBbX2RJW0-673F6L1f8CmgAIFil-t__AKUJxk8yi_-_Te-oPGIjfS1_qhdtomFDzpyo52c1STBycNp-NbX7UeZk2hkO4GWFalIcfE9uyvFAtd5LfrYxUv6xJQN03IX3uAqqk3reLajk1v8uRkXNcwaHQyzDgnvRVJHQqpvTO"
                    alt="Oficina legal en Puerto Montt"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl hidden lg:block max-w-[220px]">
                  <p className="text-[#7a5900] font-headline font-extrabold text-3xl mb-1">15+</p>
                  <p className="text-sm font-medium text-[#45464d] leading-snug">
                    Años litigando en tribunales de la zona sur.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#dae2fd]/20 -skew-x-12 transform translate-x-1/2 pointer-events-none" />
      </header>

      {/* ── SERVICES GRID ────────────────────────────────── */}
      <section className="py-24 bg-white" id="servicios">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <Reveal>
            <div className="mb-16 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-headline font-bold text-[#131b2e] mb-3">
                Especialidades del Servicio
              </h2>
              <div className="h-1 w-16 bg-[#7a5900]" />
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {laboralServices.map((svc, i) => (
              <Reveal key={svc.title} delay={i * 100}>
                <div className="p-9 rounded-xl bg-[#f2f3ff] hover:bg-white hover:shadow-lg transition-all duration-500 group h-full">
                  <div className="w-14 h-14 bg-white rounded-lg flex items-center justify-center mb-7 group-hover:bg-[#7a5900] transition-colors duration-300">
                    <span className="material-symbols-outlined text-[#7a5900] text-3xl group-hover:text-white transition-colors">
                      {svc.icon}
                    </span>
                  </div>
                  <h3 className="text-xl font-headline font-bold text-[#131b2e] mb-5">
                    {svc.title}
                  </h3>
                  <ul className="space-y-3 text-[#45464d]">
                    {svc.items.map((item) => (
                      <li key={item} className="flex items-center gap-3 text-sm">
                        <span className="material-symbols-outlined text-[#7a5900] text-base">
                          check_circle
                        </span>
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

      {/* ── TRUST / STATS ────────────────────────────────── */}
      <section className="py-24 bg-[#131b2e] text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <Reveal>
              <div>
                <h2 className="text-3xl md:text-5xl font-headline font-bold mb-6 leading-tight">
                  Presencia Sólida en los Tribunales de Puerto Montt
                </h2>
                <p className="text-lg text-slate-300 mb-10 leading-relaxed">
                  Nuestra trayectoria no se basa en promesas, sino en resultados
                  cuantificables ante los tribunales locales. Conocemos la
                  jurisprudencia de la zona sur y cómo aplicarla para su beneficio.
                </p>
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <p className="text-[#f4bf48] font-headline font-bold text-4xl mb-2">95%</p>
                    <p className="text-sm text-slate-400 uppercase tracking-widest font-semibold">
                      Tasa de Éxito Laboral
                    </p>
                  </div>
                  <div>
                    <p className="text-[#f4bf48] font-headline font-bold text-4xl mb-2">500+</p>
                    <p className="text-sm text-slate-400 uppercase tracking-widest font-semibold">
                      Casos de Familia Resueltos
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_tfFKgOcOrL-CoFBxStRDurAd5jloxWMHt2ATb2YWQarpMCzj84QSOTF5kR25ThfUIeTJK7VPX-bgbQgidbqdvSvQd3Pld3k0WDeVEtkc10bWeNs0p_Tfj5UHOPBRnG4bj30ZVn4ne9hjZ4uVO4n5_xQYxy6frysppQECcMpl5QRaSWwh432J1fLoOLzCtIg1ZHgqfSoJfOVI3WlTzNaPTTchMtqQNzkIZKtVtI0fMzhnXs3vMgnjZcP_iYx5ams-dta8k1PLdQ2A"
                  alt="Firma de documentos legales"
                  width={700}
                  height={400}
                  className="w-full h-64 md:h-80 object-cover opacity-80"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────── */}
      <section className="py-24 bg-[#faf8ff]">
        <div className="max-w-3xl mx-auto px-6 md:px-8">
          <Reveal>
            <h2 className="text-3xl font-headline font-bold text-center text-[#131b2e] mb-14">
              Preguntas Frecuentes
            </h2>
          </Reveal>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <Reveal key={i} delay={i * 80}>
                <details className="group bg-white rounded-xl shadow-sm overflow-hidden">
                  <summary className="flex justify-between items-center p-6 cursor-pointer list-none">
                    <span className="font-headline font-bold text-[#131b2e] text-sm md:text-base pr-4">
                      {faq.q}
                    </span>
                    <span className="material-symbols-outlined text-[#7a5900] transition-transform duration-300 group-open:rotate-180 shrink-0">
                      expand_more
                    </span>
                  </summary>
                  <div className="px-6 pb-6 text-[#45464d] leading-relaxed text-sm">
                    {faq.a}
                  </div>
                </details>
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
                  Agende su Asesoría
                </h2>
                <p className="text-slate-400 text-base mb-10 leading-relaxed">
                  Uno de nuestros abogados especialistas en Puerto Montt lo
                  contactará en menos de 24 horas para analizar su situación.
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
                      <a href={`mailto:${siteConfig.email}`} className="text-slate-400 text-sm hover:text-white transition-colors">
                        {siteConfig.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full lg:w-3/5 p-10 lg:p-16">
                <ContactForm
                  defaultService="Despido Injustificado"
                  serviceOptions={serviceOptions}
                  showPhone={true}
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── BREADCRUMB / Back ────────────────────────────── */}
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
