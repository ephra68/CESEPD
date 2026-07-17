import Link from 'next/link';

export default function LocaleNotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0A1F44] via-[#1e3a5f] to-[#0A1F44]">
      <div className="text-center px-4">
        <h1 className="text-8xl md:text-9xl font-bold text-white/20">404</h1>
        <h2 className="text-2xl md:text-3xl font-bold text-white mt-4">
          Page non trouvée
        </h2>
        <p className="mt-4 text-lg text-gray-300 max-w-md mx-auto">
          La page que vous recherchez n'existe pas ou a été déplacée.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center px-8 py-3 text-lg font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors"
          >
            Retour à l'accueil
          </Link>
        </div>
      </div>
    </div>
  );
}