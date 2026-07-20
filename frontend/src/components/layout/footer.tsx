'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin, ArrowUp } from 'lucide-react';
import { LinkedInIcon, FacebookIcon, YouTubeIcon } from '@/components/ui/social-icons';
import { Logo } from '@/components/ui/logo';
import { SITE_CONFIG, SERVICES_LIST } from '@/lib/constants';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-primary-950 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-16">
          {/* Brand */}
          <div className="space-y-4">
            <Logo variant="white" size="sm" />
            <p className="text-sm text-muted-foreground leading-relaxed">
              {SITE_CONFIG.fullName}
            </p>
            <p className="text-sm text-muted-foreground italic">
              &ldquo;{SITE_CONFIG.slogan}&rdquo;
            </p>
            {/* Social links */}
            <div className="flex space-x-3 pt-2">
                <a
                href={SITE_CONFIG.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                aria-label="Facebook"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                aria-label="YouTube"
              >
                <YouTubeIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Liens rapides</h4>
            <ul className="space-y-2.5">
              {[
                { href: '/', label: 'Accueil' },
                { href: '/a-propos', label: 'À propos' },
                { href: '/services', label: 'Services' },
                { href: '/realisations', label: 'Réalisations' },
                { href: '/equipe', label: 'Équipe' },
                { href: '/publications', label: 'Publications' },
                { href: '/formations', label: 'Formations' },
                { href: '/opportunites', label: 'Opportunités' },
                { href: '/temoignages', label: 'Témoignages' },
                { href: '/partenaires', label: 'Partenaires' },
                { href: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Nos services</h4>
            <ul className="space-y-2.5">
              {SERVICES_LIST.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-sm text-gray-300 hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-green-400 mt-0.5 shrink-0" />
                <span className="text-sm text-gray-300">{SITE_CONFIG.address}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-green-400 shrink-0" />
                <span className="text-sm text-gray-300">{SITE_CONFIG.phone}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-green-400 shrink-0" />
                <span className="text-sm text-gray-300">{SITE_CONFIG.email}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. Tous droits réservés.
          </p>
          <div className="flex items-center space-x-4 text-sm text-gray-400">
            <Link href="/" className="hover:text-white transition-colors">
              Accueil
            </Link>
            <span>&middot;</span>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
            <button
              onClick={scrollToTop}
              className="ml-4 p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
              aria-label="Retour en haut"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}