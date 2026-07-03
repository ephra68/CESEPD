import { motion } from 'framer-motion';
import Button from '../ui/Button';

interface HeroSectionProps {
  title: string;
  subtitle: string;
  ctaPrimary?: { label: string; href: string };
  ctaSecondary?: { label: string; href: string };
  backgroundImage?: string;
}

export default function HeroSection({
  title,
  subtitle,
  ctaPrimary = { label: 'Découvrir nos services', href: '#expertises' },
  ctaSecondary = { label: 'Nous contacter', href: '/contact' },
  backgroundImage,
}: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      {backgroundImage ? (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110"
            style={{ backgroundImage: `url(${backgroundImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-primary-900)] via-[var(--color-primary-900)]/80 to-transparent opacity-70" />
        </>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary-900)] via-[var(--color-primary-700)] to-[var(--color-primary-500)]" />
      )}

      {/* Decorative grid pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-[var(--container-xl)] mx-auto px-4 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0, ease: 'easeOut' }}
          className="text-[var(--text-h1-mobile)] md:text-[var(--text-h1)] font-bold leading-[var(--leading-tight)] text-white mb-6 max-w-4xl mx-auto"
        >
          {title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-[var(--leading-relaxed)]"
        >
          {subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button variant="green" size="lg" href={ctaPrimary.href}>
            {ctaPrimary.label}
          </Button>
          <Button variant="outline-white" size="lg" href={ctaSecondary.href}>
            {ctaSecondary.label}
          </Button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <svg
            width="24"
            height="40"
            viewBox="0 0 24 40"
            fill="none"
            className="opacity-50"
          >
            <rect x="1" y="1" width="22" height="38" rx="11" stroke="white" strokeWidth="2" />
            <circle cx="12" cy="14" r="3" fill="white" />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}