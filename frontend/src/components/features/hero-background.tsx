'use client';

import { useMemo } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

// Positions prédéfinies pour les particules (déterministes)
const PARTICLE_CONFIGS = [
  { left: 5, top: 12, dur: 3.2, delay: 0.3 },
  { left: 15, top: 45, dur: 4.1, delay: 1.2 },
  { left: 25, top: 78, dur: 3.7, delay: 0.8 },
  { left: 35, top: 22, dur: 5.0, delay: 2.1 },
  { left: 45, top: 65, dur: 3.5, delay: 1.5 },
  { left: 55, top: 15, dur: 4.3, delay: 0.4 },
  { left: 62, top: 85, dur: 3.9, delay: 2.8 },
  { left: 70, top: 35, dur: 4.7, delay: 1.1 },
  { left: 78, top: 55, dur: 3.3, delay: 3.2 },
  { left: 85, top: 10, dur: 5.2, delay: 0.6 },
  { left: 90, top: 72, dur: 3.8, delay: 2.4 },
  { left: 8, top: 90, dur: 4.0, delay: 1.8 },
  { left: 32, top: 38, dur: 3.6, delay: 0.9 },
  { left: 48, top: 48, dur: 4.5, delay: 2.6 },
  { left: 68, top: 28, dur: 3.4, delay: 1.4 },
  { left: 18, top: 60, dur: 4.2, delay: 3.5 },
  { left: 52, top: 92, dur: 3.1, delay: 0.7 },
  { left: 75, top: 18, dur: 4.8, delay: 2.0 },
  { left: 95, top: 42, dur: 3.9, delay: 1.9 },
  { left: 40, top: 8, dur: 4.4, delay: 0.2 },
];

/**
 * HeroBackground - Arrière-plan avec photo réelle pour la section hero.
 */
export function HeroBackground() {
  const particles = useMemo(() => PARTICLE_CONFIGS, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Photo d'arrière-plan réelle */}
      <Image
        src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1932&auto=format&fit=crop"
        alt="Vue aérienne de N'Djamena - consulting au Tchad"
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />

      {/* Overlay sombre pour lisibilité du texte */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A1F44]/95 via-[#0A1F44]/90 to-[#0A1F44]/90" />
      
      {/* Overlay supplémentaire de texture */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F44]/80 via-transparent to-transparent" />

      {/* Cercles lumineux décoratifs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(34,197,94,0.15) 0%, transparent 70%)',
        }}
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.6, 1, 0.6],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(59,130,246,0.1) 0%, transparent 70%)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
      />

      {/* Particules lumineuses subtiles */}
      <div className="absolute inset-0 opacity-20">
        {particles.map((p, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-green-400 rounded-full"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: p.dur,
              repeat: Infinity,
              delay: p.delay,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>
    </div>
  );
}
