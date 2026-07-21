'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/ui/logo';
import { SITE_CONFIG } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { SearchDialog } from '@/components/features/search-dialog';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';
import { NavDropdown } from '@/components/ui/nav-dropdown';


export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        'bg-white/95 backdrop-blur-md border-b border-border shadow-sm'
      )}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Logo
            variant="default"
            size="sm"
          />

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {[
              { href: '/', label: 'Accueil' },
              { href: '/a-propos', label: 'À propos' },
              { 
                label: 'Services',
                children: [
                  { href: '/services/suivi-evaluation', label: 'Suivi-Évaluation' },
                  { href: '/services/analyse-donnees', label: 'Analyse de Données' },
                  { href: '/services/sig-cartographie', label: 'SIG & Cartographie' },
                  { href: '/services/enquetes', label: 'Enquêtes Numériques' },
                  { href: '/services/etudes', label: 'Études & Recherches' },
                  { href: '/services/formation', label: 'Formation' },
                  { href: '/services/assistance-technique', label: 'Assistance Technique' },
                  { href: '/services', label: '→ Voir tous les services', highlight: true },
                ]
              },
              { href: '/realisations', label: 'Réalisations' },
              { 
                label: 'Ressources',
                children: [
                  { href: '/publications', label: 'Publications' },
                  { href: '/formations', label: 'Formations' },
                  { href: '/opportunites', label: 'Opportunités' },
                ]
              },
              { href: '/equipe', label: 'Équipe' },
              { href: '/temoignages', label: 'Témoignages' },
              { href: '/partenaires', label: 'Partenaires' },
              { href: '/contact', label: 'Contact' },
            ].map((link) => {
              if ('children' in link) {
                const isActive = link.children?.some(c => pathname === c.href);
                return (
                  <NavDropdown
                    key={link.label}
                    label={link.label}
                    isActive={isActive || false}
                    isHome={isHome && !isOpen}
                  >
                    {link.children?.map(child => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={cn(
                          'block px-4 py-2 text-sm rounded-md transition-colors',
                          pathname === child.href
                            ? 'text-primary bg-primary/5'
                            : 'text-foreground hover:bg-accent',
                          child.highlight && 'font-semibold border-t border-border mt-1 pt-2'
                        )}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </NavDropdown>
                );
              }
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'px-2.5 py-2 text-sm font-medium rounded-md transition-all duration-200',
                    pathname === link.href
                      ? 'text-primary bg-primary/5'
                      : isHome && !isOpen
                        ? 'text-white/90 hover:text-white hover:bg-white/10'
                        : 'text-muted-foreground hover:text-primary hover:bg-accent'
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center space-x-3">
            <LanguageSwitcher />

            <button
              onClick={() => setIsSearchOpen(true)}
              className={cn(
                'p-2 rounded-md transition-colors',
                isHome && !isOpen ? 'text-white hover:bg-white/10' : 'text-muted-foreground hover:bg-accent'
              )}
              aria-label="Rechercher"
            >
              <Search className="h-5 w-5" />
            </button>
            <Link href="/contact">
              <Button
                variant={isHome && !isOpen ? 'outline' : 'default'}
                className={cn(
                  isHome && !isOpen && 'border-white text-white hover:bg-white hover:text-primary'
                )}
              >
                Nous contacter
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={cn(
              'lg:hidden p-2 rounded-md transition-colors',
              isHome && !isOpen ? 'text-white' : 'text-foreground'
            )}
            aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-white border-b border-border overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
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
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    'block px-3 py-2.5 rounded-md text-base font-medium transition-colors',
                    pathname === link.href
                      ? 'text-primary bg-primary/5'
                      : 'text-muted-foreground hover:text-primary hover:bg-accent'
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    setIsSearchOpen(true);
                  }}
                  className="flex items-center w-full px-3 py-2.5 text-base font-medium text-muted-foreground hover:text-primary hover:bg-accent rounded-md transition-colors"
                >
                  <Search className="h-5 w-5 mr-2" />
                  Rechercher
                </button>
                <Link href="/contact" onClick={() => setIsOpen(false)}>
                  <Button className="w-full mt-2">Nous contacter</Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Dialog */}
      <SearchDialog isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </header>
  );
}
