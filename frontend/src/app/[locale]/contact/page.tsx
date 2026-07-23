'use client';

import { motion } from 'framer-motion';
import { useState, useRef } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  AlertCircle,
  CheckCircle,
  MessageCircle,
  ChevronRight,
  Home,
  Building2,
  Clock3,
  BadgeCheck,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MainLayout } from '@/components/layout/main-layout';
import { Container } from '@/components/ui/section-wrapper';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { useContact } from '@/hooks/use-contact';
import { useServices } from '@/hooks/use-services';
import { SITE_CONFIG } from '@/lib/constants';
import { LinkedInIcon, FacebookIcon, YouTubeIcon } from '@/components/ui/social-icons';

const REQUEST_TYPES = [
  { value: 'devis', label: 'Devis' },
  { value: 'information', label: 'Information' },
  { value: 'partenariat', label: 'Partenariat' },
  { value: 'autre', label: 'Autre' },
] as const;

const CONTACT_CARDS = [
  {
    icon: Mail,
    color: 'text-blue-400',
    bg: 'bg-blue-500/20',
    title: 'Email',
    value: SITE_CONFIG.email,
    href: `mailto:${SITE_CONFIG.email}`,
  },
  {
    icon: Phone,
    color: 'text-green-400',
    bg: 'bg-green-500/20',
    title: 'Téléphone',
    value: SITE_CONFIG.phone,
    href: `tel:${SITE_CONFIG.phone}`,
  },
  {
    icon: MessageCircle,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/20',
    title: 'WhatsApp',
    value: SITE_CONFIG.whatsapp,
    href: `https://wa.me/${SITE_CONFIG.whatsapp?.replace(/[^0-9]/g, '')}`,
  },
  {
    icon: MapPin,
    color: 'text-red-400',
    bg: 'bg-red-500/20',
    title: 'Adresse',
    value: SITE_CONFIG.address,
    href: null,
  },
  {
    icon: Clock,
    color: 'text-amber-400',
    bg: 'bg-amber-500/20',
    title: "Heures d'ouverture",
    value: 'Lun - Ven: 8h00 - 17h00',
    href: null,
  },
];

const SOCIAL_LINKS = [
  {
    label: 'LinkedIn',
    href: SITE_CONFIG.social.linkedin,
    icon: LinkedInIcon,
    bg: 'hover:bg-[#0A66C2]/30',
  },
  {
    label: 'Facebook',
    href: SITE_CONFIG.social.facebook,
    icon: FacebookIcon,
    bg: 'hover:bg-[#1877F2]/30',
  },
  {
    label: 'YouTube',
    href: SITE_CONFIG.social.youtube,
    icon: YouTubeIcon,
    bg: 'hover:bg-[#FF0000]/30',
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    service: '',
    message: '',
    requestType: 'devis',
  });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [focused, setFocused] = useState<string | null>(null);
  const { mutate: submitContact, isPending, isSuccess, error, reset } = useContact();
  const { data: services } = useServices();
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, subject: true, message: true });

    const enrichedData = {
      ...formData,
      message: `[Type de demande: ${REQUEST_TYPES.find((rt) => rt.value === formData.requestType)?.label || formData.requestType}]\n\n${formData.message}`,
    };
    const { requestType, ...submitData } = enrichedData;
    submitContact(submitData);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (!touched[name]) {
      setTouched((prev) => ({ ...prev, [name]: true }));
    }
  };

  const handleBlur = (name: string) => {
    setFocused(null);
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleFocus = (name: string) => {
    setFocused(name);
  };

  const isValid = (field: string, value: string): boolean => {
    if (field === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    if (field === 'name') return value.trim().length >= 2;
    if (field === 'subject') return value.trim().length >= 3;
    if (field === 'message') return value.trim().length >= 10;
    return true;
  };

  const getBorderClass = (field: string, value: string): string => {
    if (!touched[field]) return 'border-white/20 hover:border-white/40';
    if (!value && ['name', 'email', 'subject', 'message'].includes(field)) {
      return 'border-red-400/60 shadow-[0_0_0_1px_rgba(248,113,113,0.3)]';
    }
    if (
      value &&
      ['name', 'email', 'subject', 'message'].includes(field) &&
      isValid(field, value)
    ) {
      return 'border-green-400/60 shadow-[0_0_0_1px_rgba(74,222,128,0.3)]';
    }
    if (
      value &&
      ['name', 'email', 'subject', 'message'].includes(field) &&
      !isValid(field, value)
    ) {
      return 'border-red-400/60 shadow-[0_0_0_1px_rgba(248,113,113,0.3)]';
    }
    return 'border-white/20 focus:border-white/50';
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, x: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const },
    },
    hover: {
      y: -4,
      scale: 1.02,
      transition: { duration: 0.25 },
    },
  };

  const formItemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <MainLayout>
      {/* ========== HERO WITH BACKGROUND IMAGE ========== */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&fit=crop"
            alt=""
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A1F44]/95 via-[#0A1F44]/85 to-[#0A1F44]/95" />
        </div>
        <div
          className="absolute inset-0 z-[1] opacity-[0.03]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 25% 25%, white 1px, transparent 1px), radial-gradient(circle at 75% 75%, white 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Breadcrumb
              items={[{ label: 'Accueil', href: '/' }, { label: 'Contact' }]}
            />
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white text-balance mb-4 tracking-tight">
                  Contactez-<span className="text-green-400">nous</span>
                </h1>
                <p className="text-lg text-gray-300 max-w-2xl leading-relaxed">
                  Nous sommes à votre écoute pour discuter de vos projets. Remplissez le
                  formulaire ci-dessous et nous vous répondrons dans les plus brefs délais.
                </p>
              </div>
              {/* Response time badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="shrink-0"
              >
                <div className="inline-flex items-center gap-3 px-5 py-3 bg-green-500/15 border border-green-400/30 rounded-2xl backdrop-blur-sm">
                  <div className="relative">
                    <Clock3 className="h-6 w-6 text-green-400" />
                    <motion.div
                      className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full"
                      animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                    />
                  </div>
                  <div>
                    <p className="text-xs text-green-300/80 font-medium uppercase tracking-wider">
                      Temps de réponse
                    </p>
                    <p className="text-2xl font-bold text-white leading-tight">
                      {'< 24'}<span className="text-green-400">h</span>
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* ========== MAIN CONTENT ========== */}
      <section className="relative py-16 lg:py-24 bg-gradient-to-b from-[#0A1F44] via-[#0d2857] to-[#0A1F44]">
        <Container>
          <div className="grid lg:grid-cols-5 gap-10 lg:gap-16">
            {/* ===== LEFT SIDE - FORM (60% - 3/5 columns) ===== */}
            <motion.div
              className="lg:col-span-3"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6 }}
            >
              {isSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-green-500/10 border border-green-400/30 rounded-2xl p-10 text-center backdrop-blur-sm"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{
                      type: 'spring',
                      stiffness: 200,
                      damping: 15,
                      delay: 0.2,
                    }}
                    className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6"
                  >
                    <CheckCircle className="h-10 w-10 text-green-400" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-white mb-3">
                    Message envoyé avec succès !
                  </h3>
                  <p className="text-gray-300 text-lg mb-6">
                    Nous vous répondrons dans les plus brefs délais.
                  </p>
                  <Button
                    onClick={() => {
                      reset();
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        subject: '',
                        service: '',
                        message: '',
                        requestType: 'devis',
                      });
                      setTouched({});
                    }}
                    variant="outline"
                    className="border-green-400/40 text-green-400 hover:bg-green-500/10"
                  >
                    Envoyer un autre message
                  </Button>
                </motion.div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-red-500/10 border border-red-400/30 text-red-300 px-5 py-4 rounded-xl text-sm flex items-start gap-3"
                    >
                      <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold">Erreur d'envoi</p>
                        <p>
                          Une erreur est survenue. Veuillez réessayer ou nous contacter
                          directement par email.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="space-y-5"
                  >
                    {/* Name & Email row */}
                    <motion.div
                      variants={formItemVariants}
                      className="grid sm:grid-cols-2 gap-5"
                    >
                      {/* Name */}
                      <div className="relative">
                        <label
                          htmlFor="name"
                          className={`absolute left-4 transition-all duration-200 pointer-events-none z-10 ${
                            focused === 'name' || formData.name
                              ? '-top-2.5 text-xs text-green-400 bg-[#0d2857] px-2'
                              : 'top-3.5 text-sm text-gray-400'
                          }`}
                        >
                          Nom complet <span className="text-red-400">*</span>
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          onFocus={() => handleFocus('name')}
                          onBlur={() => handleBlur('name')}
                          className={`w-full px-4 py-3.5 pt-4 bg-white/5 border rounded-xl text-white placeholder-transparent outline-none transition-all duration-200 ${getBorderClass(
                            'name',
                            formData.name
                          )}`}
                          placeholder="Jean Dupont"
                          autoComplete="name"
                        />
                        {touched.name && !formData.name && (
                          <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                            <AlertCircle className="h-3 w-3" /> Ce champ est requis
                          </p>
                        )}
                      </div>

                      {/* Email */}
                      <div className="relative">
                        <label
                          htmlFor="email"
                          className={`absolute left-4 transition-all duration-200 pointer-events-none z-10 ${
                            focused === 'email' || formData.email
                              ? '-top-2.5 text-xs text-green-400 bg-[#0d2857] px-2'
                              : 'top-3.5 text-sm text-gray-400'
                          }`}
                        >
                          Email <span className="text-red-400">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          onFocus={() => handleFocus('email')}
                          onBlur={() => handleBlur('email')}
                          className={`w-full px-4 py-3.5 pt-4 bg-white/5 border rounded-xl text-white placeholder-transparent outline-none transition-all duration-200 ${getBorderClass(
                            'email',
                            formData.email
                          )}`}
                          placeholder="jean@exemple.com"
                          autoComplete="email"
                        />
                        {touched.email &&
                          formData.email &&
                          !isValid('email', formData.email) && (
                            <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                              <AlertCircle className="h-3 w-3" /> Format email invalide
                            </p>
                          )}
                        {touched.email && !formData.email && (
                          <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                            <AlertCircle className="h-3 w-3" /> Ce champ est requis
                          </p>
                        )}
                      </div>
                    </motion.div>

                    {/* Phone & Service row */}
                    <motion.div
                      variants={formItemVariants}
                      className="grid sm:grid-cols-2 gap-5"
                    >
                      {/* Phone */}
                      <div className="relative">
                        <label
                          htmlFor="phone"
                          className={`absolute left-4 transition-all duration-200 pointer-events-none z-10 ${
                            focused === 'phone' || formData.phone
                              ? '-top-2.5 text-xs text-green-400 bg-[#0d2857] px-2'
                              : 'top-3.5 text-sm text-gray-400'
                          }`}
                        >
                          Téléphone
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          onFocus={() => handleFocus('phone')}
                          onBlur={() => handleBlur('phone')}
                          className="w-full px-4 py-3.5 pt-4 bg-white/5 border border-white/20 rounded-xl text-white placeholder-transparent outline-none transition-all duration-200 focus:border-white/50 hover:border-white/40"
                          placeholder="+235 12 34 56 78"
                          autoComplete="tel"
                        />
                      </div>

                      {/* Service Selector */}
                      <div className="relative">
                        <label
                          htmlFor="service"
                          className={`absolute left-4 transition-all duration-200 pointer-events-none z-10 ${
                            focused === 'service' || formData.service
                              ? '-top-2.5 text-xs text-green-400 bg-[#0d2857] px-2'
                              : 'top-3.5 text-sm text-gray-400'
                          }`}
                        >
                          Service concerné
                        </label>
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          onFocus={() => handleFocus('service')}
                          onBlur={() => handleBlur('service')}
                          className="w-full px-4 py-3.5 pt-4 bg-white/5 border border-white/20 rounded-xl text-white outline-none transition-all duration-200 focus:border-white/50 hover:border-white/40 appearance-none cursor-pointer"
                          style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='%239ca3af' viewBox='0 0 16 16'%3E%3Cpath d='M8 10.5l-4-4h8z'/%3E%3C/svg%3E")`,
                            backgroundRepeat: 'no-repeat',
                            backgroundPosition: 'right 12px center',
                          }}
                        >
                          <option value="" className="bg-[#0A1F44] text-white">
                            Sélectionner un service
                          </option>
                          {services?.map((service) => (
                            <option
                              key={service.slug}
                              value={service.slug}
                              className="bg-[#0A1F44] text-white"
                            >
                              {service.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </motion.div>

                    {/* Request Type - Radio buttons */}
                    <motion.div variants={formItemVariants}>
                      <label className="block text-sm font-medium text-gray-300 mb-3">
                        Type de demande
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {REQUEST_TYPES.map((rt) => (
                          <label
                            key={rt.value}
                            className={`relative flex items-center justify-center gap-2 px-4 py-3 rounded-xl border cursor-pointer transition-all duration-200 ${
                              formData.requestType === rt.value
                                ? 'border-green-400/60 bg-green-500/10 text-white shadow-[0_0_15px_rgba(34,197,94,0.15)]'
                                : 'border-white/15 bg-white/5 text-gray-400 hover:border-white/30 hover:bg-white/10'
                            }`}
                          >
                            <input
                              type="radio"
                              name="requestType"
                              value={rt.value}
                              checked={formData.requestType === rt.value}
                              onChange={handleChange}
                              className="sr-only"
                            />
                            <span
                              className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                                formData.requestType === rt.value
                                  ? 'border-green-400'
                                  : 'border-white/30'
                              }`}
                            >
                              {formData.requestType === rt.value && (
                                <span className="w-2 h-2 rounded-full bg-green-400" />
                              )}
                            </span>
                            <span className="text-sm font-medium">{rt.label}</span>
                          </label>
                        ))}
                      </div>
                    </motion.div>

                    {/* Subject */}
                    <motion.div variants={formItemVariants} className="relative">
                      <label
                        htmlFor="subject"
                        className={`absolute left-4 transition-all duration-200 pointer-events-none z-10 ${
                          focused === 'subject' || formData.subject
                            ? '-top-2.5 text-xs text-green-400 bg-[#0d2857] px-2'
                            : 'top-3.5 text-sm text-gray-400'
                        }`}
                      >
                        Sujet <span className="text-red-400">*</span>
                      </label>
                      <input
                        id="subject"
                        name="subject"
                        type="text"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        onFocus={() => handleFocus('subject')}
                        onBlur={() => handleBlur('subject')}
                        className={`w-full px-4 py-3.5 pt-4 bg-white/5 border rounded-xl text-white placeholder-transparent outline-none transition-all duration-200 ${getBorderClass(
                          'subject',
                          formData.subject
                        )}`}
                        placeholder="Demande de devis pour un projet"
                      />
                      {touched.subject && !formData.subject && (
                        <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                          <AlertCircle className="h-3 w-3" /> Ce champ est requis
                        </p>
                      )}
                    </motion.div>

                    {/* Message */}
                    <motion.div variants={formItemVariants} className="relative">
                      <label
                        htmlFor="message"
                        className={`absolute left-4 transition-all duration-200 pointer-events-none z-10 ${
                          focused === 'message' || formData.message
                            ? '-top-2.5 text-xs text-green-400 bg-[#0d2857] px-2'
                            : 'top-3.5 text-sm text-gray-400'
                        }`}
                      >
                        Message <span className="text-red-400">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        onFocus={() => handleFocus('message')}
                        onBlur={() => handleBlur('message')}
                        className={`w-full px-4 py-3.5 pt-6 bg-white/5 border rounded-xl text-white placeholder-transparent outline-none transition-all duration-200 resize-none ${getBorderClass(
                          'message',
                          formData.message
                        )}`}
                        placeholder="Décrivez votre projet ou votre besoin..."
                      />
                      {touched.message && !formData.message && (
                        <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                          <AlertCircle className="h-3 w-3" /> Ce champ est requis
                        </p>
                      )}
                      {touched.message &&
                        formData.message &&
                        !isValid('message', formData.message) && (
                          <p className="mt-1.5 text-xs text-amber-400 flex items-center gap-1">
                            <AlertCircle className="h-3 w-3" /> Minimum 10 caractères
                          </p>
                        )}
                    </motion.div>

                    {/* Submit button */}
                    <motion.div variants={formItemVariants}>
                      <button
                        type="submit"
                        disabled={isPending}
                        className="group relative w-full py-4 px-6 rounded-xl font-semibold text-white text-lg overflow-hidden transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                        style={{
                          background:
                            'linear-gradient(135deg, #22c55e 0%, #16a34a 50%, #15803d 100%)',
                        }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                        <span className="relative z-10 flex items-center justify-center gap-2">
                          {isPending ? (
                            <>
                              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                              Envoi en cours...
                            </>
                          ) : (
                            <>
                              <Send className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                              Envoyer le message
                            </>
                          )}
                        </span>
                      </button>
                    </motion.div>
                  </motion.div>
                </form>
              )}
            </motion.div>

            {/* ===== RIGHT SIDE - INFO CARDS (40% - 2/5 columns) ===== */}
            <motion.div
              className="lg:col-span-2"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-30px' }}
            >
              {/* Glassmorphism info cards */}
              <div className="space-y-4">
                {CONTACT_CARDS.map((card) => (
                  <motion.div
                    key={card.title}
                    variants={cardVariants}
                    whileHover="hover"
                    className="group relative backdrop-blur-md bg-white/[0.06] border border-white/[0.12] rounded-2xl p-5 transition-all duration-300 hover:bg-white/[0.1] hover:border-white/[0.25] hover:shadow-[0_8px_32px_rgba(0,0,0,0.3)] cursor-default"
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-12 h-12 rounded-xl ${card.bg} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300`}
                      >
                        <card.icon className={`h-5 w-5 ${card.color}`} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-gray-400 uppercase tracking-wider font-medium mb-1">
                          {card.title}
                        </p>
                        {card.href ? (
                          <a
                            href={card.href}
                            target={
                              card.href.startsWith('http') ? '_blank' : undefined
                            }
                            rel={
                              card.href.startsWith('http')
                                ? 'noopener noreferrer'
                                : undefined
                            }
                            className="text-white font-semibold text-sm hover:text-green-400 transition-colors truncate block"
                          >
                            {card.value}
                          </a>
                        ) : (
                          <p className="text-white font-semibold text-sm">
                            {card.value}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-white/[0.04] to-transparent rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  </motion.div>
                ))}
              </div>

              {/* Response time compact badge for mobile */}
              <motion.div
                variants={cardVariants}
                className="mt-4 lg:hidden backdrop-blur-md bg-green-500/[0.08] border border-green-400/20 rounded-2xl p-5 flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center shrink-0">
                  <Clock3 className="h-5 w-5 text-green-400" />
                </div>
                <div>
                  <p className="text-xs text-green-300/80 uppercase tracking-wider font-medium">
                    Temps de réponse
                  </p>
                  <p className="text-xl font-bold text-white">{'< 24h'}</p>
                </div>
              </motion.div>

              {/* Social media section */}
              <motion.div variants={cardVariants} className="mt-6">
                <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">
                  Suivez-nous
                </h3>
                <div className="flex gap-3">
                  {SOCIAL_LINKS.map((social) => (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -3, scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-12 h-12 rounded-xl bg-white/[0.06] border border-white/[0.12] backdrop-blur-md flex items-center justify-center text-gray-300 hover:text-white transition-all duration-300 ${social.bg} hover:border-white/30 hover:shadow-lg`}
                      aria-label={social.label}
                    >
                      <social.icon className="h-5 w-5" />
                    </motion.a>
                  ))}
                </div>
              </motion.div>

              {/* Quality badge */}
              <motion.div variants={cardVariants} className="mt-6">
                <div className="backdrop-blur-md bg-white/[0.04] border border-white/[0.1] rounded-2xl p-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-green-500/15 flex items-center justify-center shrink-0">
                      <BadgeCheck className="h-5 w-5 text-green-400" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Engagement qualité
                      </p>
                      <p className="text-xs text-gray-400 mt-0.5">
                        Réponse garantie en moins de 24 heures ouvrées
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* ========== MAP SECTION ========== */}
      <section className="relative py-16 bg-[#091a3a]">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
              Nous <span className="text-green-400">trouver</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Notre bureau est situé au cœur de N'Djamena, facilement accessible.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
          >
            <div className="bg-[#0d1f3c] h-80 flex items-center justify-center relative overflow-hidden">
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                  backgroundSize: '40px 40px',
                }}
              />
              <div className="relative z-10 text-center">
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
                  className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4"
                >
                  <MapPin className="h-8 w-8 text-green-400" />
                </motion.div>
                <p className="text-white font-semibold text-lg">
                  {SITE_CONFIG.address}
                </p>
                <p className="text-gray-400 text-sm mt-1">N'Djamena, Tchad</p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE_CONFIG.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white text-sm font-medium hover:bg-white/20 hover:border-white/30 transition-all duration-300"
                >
                  <MapPin className="h-4 w-4" />
                  Ouvrir dans Google Maps
                </a>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* ========== CTA SECTION ========== */}
      <section className="relative py-16 bg-gradient-to-t from-[#0A1F44] to-[#091a3a]">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center backdrop-blur-md bg-white/[0.03] border border-white/[0.08] rounded-3xl p-10 lg:p-14"
          >
            <Building2 className="h-10 w-10 text-green-400 mx-auto mb-4" />
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
              Un projet en tête ?
            </h2>
            <p className="text-gray-400 max-w-lg mx-auto mb-6">
              Notre équipe d'experts est prête à vous accompagner. Contactez-nous
              dès aujourd'hui pour discuter de vos besoins.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-500 text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-[0_0_25px_rgba(34,197,94,0.3)]"
              >
                <Mail className="h-5 w-5" />
                {SITE_CONFIG.email}
              </a>
              <a
                href={`tel:${SITE_CONFIG.phone}`}
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 border border-white/20 text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300"
              >
                <Phone className="h-5 w-5" />
                {SITE_CONFIG.phone}
              </a>
            </div>
          </motion.div>
        </Container>
      </section>
    </MainLayout>
  );
}
