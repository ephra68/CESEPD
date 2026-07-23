'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { Mail, Phone, MapPin, ArrowUp, Send, ChevronRight, Check } from 'lucide-react';
import { LinkedInIcon, FacebookIcon, YouTubeIcon, TwitterXIcon } from '@/components/ui/social-icons';
import { Logo } from '@/components/ui/logo';
import { SITE_CONFIG, SERVICES_LIST, NAV_LINKS } from '@/lib/constants';

// ──────────────────────────────────────────────────────
// Animated Background Particles
// ──────────────────────────────────────────────────────
function BackgroundParticles() {
  // Generate stable random positions for ~20 particles
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: ((i * 17 + 31) % 100),
    y: ((i * 23 + 7) % 100),
    size: 2 + (i % 3),
    delay: (i * 0.37) % 4,
    duration: 3 + (i % 3) * 1.5,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-white/10"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            opacity: [0.15, 0.45, 0.15],
            scale: [1, 1.8, 1],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

// ──────────────────────────────────────────────────────
// Newsletter Form
// ──────────────────────────────────────────────────────
function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    // Simulate subscription
    setStatus('success');
    setEmail('');
    setTimeout(() => setStatus('idle'), 3000);
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <div className="relative flex-1">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Votre adresse email"
          required
          className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-gray-400 text-sm focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400/50 transition-all"
        />
      </div>
      <motion.button
        type="submit"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`px-4 py-2.5 rounded-lg font-medium text-sm flex items-center gap-2 transition-all ${
          status === 'success'
            ? 'bg-green-500 text-white'
            : 'bg-green-600 hover:bg-green-500 text-white'
        }`}
      >
        {status === 'success' ? (
          <>
            <Check className="h-4 w-4" />
            Inscrit
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            S'abonner
          </>
        )}
      </motion.button>
    </form>
  );
}

// ──────────────────────────────────────────────────────
// Section Header
// ──────────────────────────────────────────────────────
function SectionHeader({ title }: { title: string }) {
  return (
    <div className="mb-5">
      <h4 className="font-semibold text-white text-base">{title}</h4>
      <div className="mt-2 h-0.5 w-10 rounded-full bg-gradient-to-r from-green-400 to-green-600" />
    </div>
  );
}

// ──────────────────────────────────────────────────────
// Social Icon Circle
// ──────────────────────────────────────────────────────
function SocialCircle({
  href,
  label,
  icon: Icon,
  colorClass,
}: {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  colorClass: string;
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      whileHover={{ scale: 1.2, y: -2 }}
      whileTap={{ scale: 0.9 }}
      className={`flex items-center justify-center w-10 h-10 rounded-full text-white transition-shadow hover:shadow-lg ${colorClass}`}
    >
      <Icon className="h-5 w-5" />
    </motion.a>
  );
}

// ──────────────────────────────────────────────────────
// Quick Link Item
// ──────────────────────────────────────────────────────
function QuickLink({ href, label }: { href: string; label: string }) {
  return (
    <motion.li whileHover={{ x: 4 }} transition={{ type: 'spring', stiffness: 300 }}>
      <Link
        href={href}
        className="text-sm text-gray-300 hover:text-green-400 transition-colors flex items-center gap-1.5 group"
      >
        <ChevronRight className="h-3 w-3 text-green-500/50 group-hover:text-green-400 transition-colors" />
        {label}
      </Link>
    </motion.li>
  );
}

// ──────────────────────────────────────────────────────
// Contact Item
// ──────────────────────────────────────────────────────
function ContactItem({
  Icon,
  text,
  colorClass,
}: {
  Icon: typeof MapPin;
  text: string;
  colorClass: string;
}) {
  return (
    <li className="flex items-start gap-3">
      <div className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center ${colorClass}`}>
        <Icon className="h-4 w-4 text-white" />
      </div>
      <span className="text-sm text-gray-300 pt-1.5">{text}</span>
    </li>
  );
}

// ──────────────────────────────────────────────────────
// MAIN FOOTER COMPONENT
// ──────────────────────────────────────────────────────
export function Footer() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });
  const [showBackToTop, setShowBackToTop] = useState(false);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const quickLinks = NAV_LINKS.slice(0, 7);
  const topServices = SERVICES_LIST.slice(0, 6);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' as const },
    },
  };

  return (
    <footer ref={sectionRef} className="relative bg-gradient-to-b from-primary-950 via-primary to-primary-950 text-white overflow-hidden">
      {/* Background Particles */}
      <BackgroundParticles />

      {/* Top Wave Separator */}
      <div className="relative w-full overflow-hidden leading-[0]">
        <svg
          className="relative block w-full h-[60px] md:h-[80px]"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Base wave fill matching the page background above */}
          <path
            d="M0,60 C200,120 400,0 600,60 C800,120 1000,0 1200,60 L1200,120 L0,120 Z"
            className="fill-transparent"
          />
          {/* Gradient wave */}
          <path
            d="M0,30 C200,100 400,-10 600,40 C800,90 1000,-5 1200,50 L1200,120 L0,120 Z"
            className="fill-primary-950"
          />
          {/* Overlay wave for depth */}
          <path
            d="M0,50 C300,0 500,100 800,25 C1000,-20 1100,80 1200,40 L1200,120 L0,120 Z"
            fill="url(#waveGradientFooter)"
          />
          <defs>
            <linearGradient id="waveGradientFooter" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0A1F44" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#0D2A5C" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#0A1F44" stopOpacity="0.8" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ── Newsletter Section ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 p-6 md:p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 text-center"
        >
          <div className="max-w-2xl mx-auto">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
              Restez informé
            </h3>
            <p className="text-sm text-gray-300 mb-5">
              Recevez nos actualités, études et opportunités directement dans votre boîte mail.
            </p>
            <div className="max-w-md mx-auto">
              <NewsletterForm />
            </div>
            <p className="text-xs text-gray-500 mt-3">
              Pas de spam. Vous pouvez vous désabonner à tout moment.
            </p>
          </div>
        </motion.div>

        {/* ── 5-Column Grid ── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-6 pb-12"
        >
          {/* Column 1: Brand */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <div className="space-y-4">
              <Logo variant="white" size="lg" className="mx-auto lg:mx-0" />
              <p className="text-xs text-gray-400 italic text-center lg:text-left leading-relaxed">
                &ldquo;{SITE_CONFIG.slogan}&rdquo;
              </p>
              <p className="text-xs text-muted-foreground text-center lg:text-left leading-relaxed">
                Cabinet de conseil tchadien spécialisé dans le suivi-évaluation,
                l'analyse de données, la cartographie SIG et le renforcement des capacités.
              </p>
              {/* Social Icons */}
              <div className="flex gap-2 justify-center lg:justify-start pt-1">
                <SocialCircle
                  href={SITE_CONFIG.social.linkedin}
                  label="LinkedIn"
                  icon={LinkedInIcon}
                  colorClass="bg-[#0A66C2] hover:bg-[#004182]"
                />
                <SocialCircle
                  href={SITE_CONFIG.social.facebook}
                  label="Facebook"
                  icon={FacebookIcon}
                  colorClass="bg-[#1877F2] hover:bg-[#0D5FC4]"
                />
                <SocialCircle
                  href={SITE_CONFIG.social.twitter}
                  label="Twitter / X"
                  icon={TwitterXIcon}
                  colorClass="bg-[#1DA1F2] hover:bg-[#0C7ABF]"
                />
                <SocialCircle
                  href={SITE_CONFIG.social.youtube}
                  label="YouTube"
                  icon={YouTubeIcon}
                  colorClass="bg-[#FF0000] hover:bg-[#CC0000]"
                />
              </div>
            </div>
          </motion.div>

          {/* Column 2: Quick Links */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <SectionHeader title="Liens rapides" />
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <QuickLink key={link.href} href={link.href} label={link.label} />
              ))}
            </ul>
          </motion.div>

          {/* Column 3: Services */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <SectionHeader title="Nos services" />
            <ul className="space-y-2.5">
              {topServices.map((service) => (
                <QuickLink
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  label={service.title}
                />
              ))}
            </ul>
          </motion.div>

          {/* Column 4: Contact */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <SectionHeader title="Contact" />
            <ul className="space-y-3.5">
              <ContactItem
                Icon={MapPin}
                text={SITE_CONFIG.address}
                colorClass="bg-green-600"
              />
              <ContactItem
                Icon={Phone}
                text={SITE_CONFIG.phone}
                colorClass="bg-blue-600"
              />
              <ContactItem
                Icon={Mail}
                text={SITE_CONFIG.email}
                colorClass="bg-purple-600"
              />
            </ul>
          </motion.div>

          {/* Column 5: Newsletter */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <SectionHeader title="Newsletter" />
            <p className="text-sm text-gray-300 mb-4 leading-relaxed">
              Abonnez-vous pour recevoir nos dernières actualités et offres exclusives.
            </p>
            <NewsletterForm />
          </motion.div>
        </motion.div>

        {/* ── Bottom Bar ── */}
        <div className="border-t border-white/10 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400 order-2 md:order-1">
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. Tous droits réservés.
          </p>
          <nav className="flex items-center gap-5 text-sm text-gray-400 order-1 md:order-2" aria-label="Footer legal links">
            <Link href="/privacy" className="hover:text-green-400 transition-colors">
              Politique de confidentialité
            </Link>
            <span className="text-white/20">|</span>
            <Link href="/terms" className="hover:text-green-400 transition-colors">
              Conditions générales
            </Link>
            <span className="text-white/20">|</span>
            <Link href="/sitemap" className="hover:text-green-400 transition-colors">
              Plan du site
            </Link>
          </nav>
        </div>
      </div>

      {/* ── Floating Back-to-Top Pill ── */}
      <motion.button
        onClick={scrollToTop}
        initial={{ opacity: 0, y: 20 }}
        animate={{
          opacity: showBackToTop ? 1 : 0,
          y: showBackToTop ? 0 : 20,
        }}
        whileHover={{ scale: 1.08, y: -2 }}
        whileTap={{ scale: 0.92 }}
        transition={{ duration: 0.3 }}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-2.5 bg-green-600 text-white rounded-full shadow-lg hover:shadow-green-500/30 hover:bg-green-500 transition-colors"
        aria-label="Retour en haut"
      >
        <ArrowUp className="h-4 w-4" />
        <span className="text-sm font-medium hidden sm:inline">Haut</span>
      </motion.button>
    </footer>
  );
}