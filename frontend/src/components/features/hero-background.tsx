'use client';

import { motion } from 'framer-motion';

/**
 * HeroBackground - Arrière-plan visuel pour la section hero de l'accueil.
 * Utilise un motif SVG géométrique élégant + dégradés.
 * Quand une vraie photo sera fournie, remplacer le SVG par une image next/image.
 */
export function HeroBackground() {
  return (
    <div className="absolute inset-0 bg-[#0A1F44]">
      {/* Dégradé principal */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A1F44] via-[#1e3a5f] to-[#0A1F44]" />

      {/* Motif SVG géométrique subtil */}
      <div className="absolute inset-0 opacity-[0.08]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hero-grid" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
              <circle cx="40" cy="40" r="1.5" fill="white" />
              <circle cx="0" cy="0" r="1" fill="white" opacity="0.5" />
              <circle cx="80" cy="0" r="1" fill="white" opacity="0.5" />
              <circle cx="0" cy="80" r="1" fill="white" opacity="0.5" />
              <circle cx="80" cy="80" r="1" fill="white" opacity="0.5" />
              <line x1="0" y1="40" x2="80" y2="40" stroke="white" strokeWidth="0.3" opacity="0.2" />
              <line x1="40" y1="0" x2="40" y2="80" stroke="white" strokeWidth="0.3" opacity="0.2" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-grid)" />
        </svg>
      </div>

      {/* Cercles lumineux décoratifs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-[0.12]"
        style={{
          background: 'radial-gradient(circle, rgba(31, 138, 76, 0.4) 0%, transparent 70%)',
        }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.12, 0.18, 0.12],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full opacity-[0.08]"
        style={{
          background: 'radial-gradient(circle, rgba(45, 90, 142, 0.3) 0%, transparent 70%)',
        }}
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.08, 0.14, 0.08],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />

      {/* Lignes de connexion décoratives */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.04]"
        viewBox="0 0 1440 900"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <line x1="200" y1="100" x2="600" y2="700" stroke="white" strokeWidth="1" />
        <line x1="600" y1="700" x2="1200" y2="300" stroke="white" strokeWidth="1" />
        <line x1="1200" y1="300" x2="800" y2="100" stroke="white" strokeWidth="1" />
        <line x1="800" y1="100" x2="200" y2="100" stroke="white" strokeWidth="1" />
      </svg>
    </div>
  );
}