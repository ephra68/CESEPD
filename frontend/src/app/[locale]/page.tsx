import { redirect } from 'next/navigation';

export default function LocaleHomePage() {
  // Redirige vers l'accueil localisé (ex: /fr, /en)
  redirect('/');
}

