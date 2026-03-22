import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center bg-black px-6 text-center">
      <h1 className="text-6xl font-extrabold text-white">404</h1>
      <p className="mt-4 text-lg text-neutral-400">
        Este negocio no existe o el link es incorrecto.
      </p>
      <Link
        href="/"
        className="mt-8 px-6 py-3 rounded-full bg-white text-black font-semibold text-sm transition-transform active:scale-95"
      >
        Volver al inicio
      </Link>
    </div>
  );
}
