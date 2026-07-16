'use client';

import Link from 'next/link';
import { Home, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary via-primary to-primary-900">
      <div className="text-center px-4">
        <h1 className="text-8xl md:text-9xl font-bold text-white/20">404</h1>
        <h2 className="text-2xl md:text-3xl font-bold text-white mt-4">
          Page non trouvée
        </h2>
        <p className="mt-3 text-lg text-gray-300 max-w-md mx-auto">
          La page que vous recherchez n'existe pas ou a été déplacée.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/">
            <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg">
              <Home className="mr-2 h-5 w-5" />
              Retour à l'accueil
            </Button>
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center px-8 py-3 text-lg font-medium text-white border border-white/30 rounded-lg hover:bg-white/10 transition-colors"
          >
            <ArrowLeft className="mr-2 h-5 w-5" />
            Page précédente
          </button>
        </div>
      </div>
    </div>
  );
}