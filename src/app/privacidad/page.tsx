import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description: "Política de privacidad de SABBAL Limitada.",
};

export default function PrivacidadPage() {
  return (
    <div className="pt-36 pb-24 bg-[#faf8ff] min-h-screen">
      <div className="max-w-3xl mx-auto px-6 md:px-8">
        <Link
          href="/"
          className="text-[#45464d] hover:text-[#131b2e] text-sm font-medium transition-colors flex items-center gap-2 mb-10"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          Volver al inicio
        </Link>

        <h1 className="text-4xl font-headline font-extrabold text-[#131b2e] mb-3">
          Política de Privacidad
        </h1>
        <p className="text-[#45464d] mb-10">Última actualización: {new Date().getFullYear()}</p>

        <div className="prose prose-slate max-w-none space-y-6 text-[#45464d] leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-[#131b2e] mb-3">1. Información que recopilamos</h2>
            <p>
              SABBAL Limitada recopila únicamente la información que usted nos
              proporciona voluntariamente a través de nuestro formulario de contacto:
              nombre completo, correo electrónico, número de teléfono (opcional) y
              descripción de su consulta.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-[#131b2e] mb-3">2. Uso de la información</h2>
            <p>
              La información recopilada se utiliza exclusivamente para responder a su
              consulta legal y establecer comunicación con usted. No compartimos ni
              vendemos sus datos a terceros.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-[#131b2e] mb-3">3. Seguridad</h2>
            <p>
              Adoptamos medidas técnicas y organizativas razonables para proteger su
              información personal. Sin embargo, ningún método de transmisión por
              Internet es 100% seguro.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-[#131b2e] mb-3">4. Contacto</h2>
            <p>
              Para ejercer sus derechos de acceso, rectificación o eliminación de sus
              datos, contáctenos a{" "}
              <a
                href="mailto:contacto@sabbal.cl"
                className="text-[#7a5900] underline"
              >
                contacto@sabbal.cl
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
