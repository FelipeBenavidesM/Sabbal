import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f2f3ff] pt-20">
      <div className="text-center px-6">
        <p className="text-[#b48608] font-headline font-extrabold text-8xl mb-4">404</p>
        <h1 className="text-3xl font-headline font-bold text-[#131b2e] mb-4">
          Página no encontrada
        </h1>
        <p className="text-[#45464d] mb-10 max-w-md">
          La página que busca no existe o fue movida.
        </p>
        <Link
          href="/"
          className="bg-[#7a5900] hover:bg-[#715300] text-white px-8 py-4 rounded-lg font-headline font-bold transition-all inline-block"
        >
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}
