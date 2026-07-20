'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import {
  BarChart3, LineChart, Map, ClipboardCheck, FileText, GraduationCap,
  HeadphonesIcon, Shield, Award, Lightbulb, Eye, ChevronRight,
  ArrowRight, Users, Globe, Briefcase, AlertCircle, User,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MainLayout } from '@/components/layout/main-layout';
import { SectionWrapper, Container, SectionTitle } from '@/components/ui/section-wrapper';
import { HeroBackground } from '@/components/features/hero-background';
import { SITE_CONFIG, VALUES } from '@/lib/constants';
import { useServices } from '@/hooks/use-services';
import { useStats } from '@/hooks/use-stats';
import { useTestimonials } from '@/hooks/use-testimonials';
import { usePartners } from '@/hooks/use-partners';
import { ServiceCardSkeleton, StatCardSkeleton, CardSkeleton, Skeleton } from '@/components/ui/skeleton';
import { usePathname } from 'next/navigation';

const iconMap: Record<string, React.ElementType> = {
  BarChart3, LineChart, Map, ClipboardCheck, FileText, GraduationCap, HeadphonesIcon,
  Shield, Award, Lightbulb, Eye,
};

export default function HomePage() {
  const pathname = usePathname();
  const { data: services, isLoading: servicesLoading, error: servicesError } = useServices();
  const { data: stats, isLoading: statsLoading, error: statsError } = useStats();
  const { data: testimonials, isLoading: testimonialsLoading, error: testimonialsError } = useTestimonials();
  const { data: partners, isLoading: partnersLoading, error: partnersError } = usePartners();

  const isLoading = servicesLoading || statsLoading || testimonialsLoading || partnersLoading;
  const hasError = servicesError || statsError || testimonialsError || partnersError;

  // Extraire la locale depuis le pathname (ex: /fr/ -> fr)
  const locale = pathname.split('/')[1] || 'fr';

  return (
    <MainLayout>
      {/* ============================================================
          HERO SECTION
      ============================================================ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Hero Background avec motif décoratif */}
        <HeroBackground />

        <Container className="relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight text-balance max-w-5xl mx-auto">
              {SITE_CONFIG.fullName.split("d'Étude")[0]}
              <span className="block text-green-400 mt-2">
                d'Étude en Suivi et Évaluation
              </span>
              <span className="block text-xl sm:text-2xl md:text-3xl font-normal text-gray-300 mt-4">
                {SITE_CONFIG.slogan}
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="mt-8 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
          >
            Cabinet de conseil tchadien spécialisé dans le suivi-évaluation de projets,
            l'analyse de données, la cartographie SIG et le renforcement des capacités.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href={`/${locale}/services`}>
              <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg shadow-xl shadow-green-900/30">
                Découvrir nos services
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href={`/${locale}/contact`}>
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 hover:text-white px-8 py-6 text-lg"
              >
                Nous contacter
              </Button>
            </Link>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-white/50"
            >
              <ChevronRight className="h-6 w-6 rotate-90" />
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* ============================================================
          STATS SECTION
      ============================================================ */}
      <SectionWrapper className="section-padding bg-secondary/50">
        <Container>
          {statsLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[...Array(4)].map((_, i) => (
                <StatCardSkeleton key={i} />
              ))}
            </div>
          ) : statsError ? (
            <div className="text-center py-12">
              <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <p className="text-muted-foreground">Impossible de charger les statistiques</p>
              <Button variant="outline" className="mt-4" onClick={() => window.location.reload()}>
                Réessayer
              </Button>
            </div>
          ) : stats ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: stats.years_experience, suffix: '+', label: "Années d'expérience" },
                { value: stats.projects_completed, suffix: '+', label: 'Projets réalisés' },
                { value: stats.consultants, suffix: '+', label: 'Experts consultants' },
                { value: stats.countries, suffix: '+', label: "Pays d'intervention" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                    {stat.value}
                    <span className="text-green-600">{stat.suffix}</span>
                  </div>
                  <p className="text-sm md:text-base text-muted-foreground">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          ) : null}
        </Container>
      </SectionWrapper>

      {/* ============================================================
          PRÉSENTATION
      ============================================================ */}
      <SectionWrapper className="section-padding">
        <Container>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-balance">
                Qui sommes-nous ?
              </h2>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                Le <strong>CESEPD</strong> est un cabinet de conseil tchadien spécialisé
                dans le suivi-évaluation de projets de développement. Depuis plus de 15 ans,
                nous accompagnons les organisations internationales, les ONG, les gouvernements
                et les institutions de développement dans la mesure de leur impact et
                l'amélioration de leurs programmes.
              </p>
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                Notre équipe pluridisciplinaire combine expertise technique et connaissance
                approfondie des contextes locaux pour fournir des solutions sur mesure,
                ancrées dans la réalité du terrain.
              </p>
              <Link href={`/${locale}/a-propos`}>
                <Button variant="link" className="mt-6 text-primary p-0 h-auto text-lg">
                  En savoir plus sur le CESEPD <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary/5 to-primary/10 flex items-center justify-center overflow-hidden">
                <Image
                  src="/images/logo/logo.png"
                  alt="Logo CESEPD - Cabinet d'Étude en Suivi et Évaluation"
                  width={300}
                  height={90}
                  className="object-contain opacity-80"
                  priority
                  sizes="(max-width: 768px) 200px, 300px"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-green-600/10 rounded-full blur-2xl" />
            </div>
          </div>
        </Container>
      </SectionWrapper>

      {/* ============================================================
          NOS EXPERTISES
      ============================================================ */}
      <SectionWrapper className="section-padding bg-secondary/50">
        <Container>
          <SectionTitle
            title="Nos expertises"
            subtitle="Des compétences complètes pour répondre à tous vos besoins en suivi-évaluation et développement"
          />
          {servicesLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <ServiceCardSkeleton key={i} />
              ))}
            </div>
          ) : servicesError ? (
            <div className="text-center py-12">
              <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <p className="text-muted-foreground">Impossible de charger les services</p>
              <Button variant="outline" className="mt-4" onClick={() => window.location.reload()}>
                Réessayer
              </Button>
            </div>
          ) : services && services.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.slice(0, 6).map((service: any, index: number) => {
                const Icon = iconMap[service.icon] || BarChart3;
                return (
                  <motion.div
                    key={service.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link href={`/${locale}/services/${service.slug}`}>
                      <div className="group h-full bg-card border border-border rounded-xl p-6 card-hover cursor-pointer">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <h3 className="text-lg font-semibold mb-2">{service.name}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {service.description}
                        </p>
                        <div className="mt-4 flex items-center text-sm font-medium text-primary">
                          En savoir plus <ArrowRight className="ml-1 h-3 w-3" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Aucun service disponible pour le moment</p>
            </div>
          )}
        </Container>
      </SectionWrapper>

      {/* ============================================================
          POURQUOI CHOISIR CESEPD
      ============================================================ */}
      <SectionWrapper className="section-padding">
        <Container>
          <SectionTitle
            title="Pourquoi choisir le CESEPD ?"
            subtitle="Ce qui nous distingue et fait notre force"
          />
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: 'Expertise Reconnue',
                description: "Une équipe de consultants seniors issus des meilleures institutions internationales, avec une expérience terrain éprouvée.",
              },
              {
                icon: Users,
                title: 'Approche Sur Mesure',
                description: "Des solutions adaptées à chaque contexte et chaque budget, avec une écoute attentive de vos besoins spécifiques.",
              },
              {
                icon: Globe,
                title: 'Impact Mesurable',
                description: "Des résultats concrets, documentés et vérifiables, avec un suivi rigoureux de l'impact de nos interventions.",
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                    <Icon className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </SectionWrapper>

      {/* ============================================================
          TÉMOIGNAGES
      ============================================================ */}
      <SectionWrapper className="section-padding bg-secondary/50">
        <Container>
          <SectionTitle
            title="Ce que disent nos partenaires"
            subtitle="La confiance de nos clients est notre plus belle récompense"
          />
          {testimonialsLoading ? (
            <div className="grid md:grid-cols-3 gap-8">
              {[...Array(3)].map((_, i) => (
                <CardSkeleton key={i} />
              ))}
            </div>
          ) : testimonialsError ? (
            <div className="text-center py-12">
              <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <p className="text-muted-foreground">Impossible de charger les témoignages</p>
              <Button variant="outline" className="mt-4" onClick={() => window.location.reload()}>
                Réessayer
              </Button>
            </div>
          ) : testimonials && testimonials.length > 0 ? (
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial: any, index: number) => (
                <motion.div
                  key={testimonial.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative"
                >
                  <div className="bg-card border border-border rounded-xl p-6 h-full">
                    <div className="text-green-600 text-4xl font-serif leading-none mb-2">&ldquo;</div>
                    <p className="text-muted-foreground leading-relaxed mb-6 italic">
                      {testimonial.content}
                    </p>
                    <div className="flex items-center gap-3 border-t border-border pt-4">
                      {testimonial.image ? (
                        <Image
                          src={testimonial.image}
                          alt={`Portrait ${testimonial.name}`}
                          width={40}
                          height={40}
                          className="w-10 h-10 rounded-full object-cover"
                          sizes="40px"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                          <User className="h-5 w-5 text-primary/40" />
                        </div>
                      )}
                      <div>
                        <p className="font-semibold text-sm">{testimonial.name}</p>
                        <p className="text-xs text-muted-foreground">{testimonial.position}</p>
                        <p className="text-xs text-green-600 font-medium">{testimonial.organization}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Aucun témoignage pour le moment</p>
            </div>
          )}
        </Container>
      </SectionWrapper>

      {/* ============================================================
          PARTENAIRES
      ============================================================ */}
      <SectionWrapper className="section-padding">
        <Container>
          <SectionTitle
            title="Nos partenaires"
            subtitle="Ils nous font confiance"
          />
          {partnersLoading ? (
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
              {[...Array(8)].map((_, i) => (
                <Skeleton key={i} className="w-32 h-16 rounded-lg" />
              ))}
            </div>
          ) : partnersError ? (
            <div className="text-center py-12">
              <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <p className="text-muted-foreground">Impossible de charger les partenaires</p>
              <Button variant="outline" className="mt-4" onClick={() => window.location.reload()}>
                Réessayer
              </Button>
            </div>
          ) : partners && partners.length > 0 ? (
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
              {partners.map((partner: any, index: number) => (
                <motion.div
                  key={partner.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="grayscale hover:grayscale-0 transition-all duration-300"
                >
                  <div className="w-32 h-16 bg-secondary rounded-lg flex items-center justify-center px-4">
                    <span className="text-sm font-semibold text-muted-foreground text-center">
                      {partner.name}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Aucun partenaire pour le moment</p>
            </div>
          )}
        </Container>
      </SectionWrapper>

      {/* ============================================================
          VALEURS
      ============================================================ */}
      <SectionWrapper className="section-padding bg-primary text-white">
        <Container>
          <SectionTitle
            title="Nos valeurs"
            subtitle="Des principes qui guident chacune de nos actions"
            className="text-white"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {VALUES.map((value: any, index: number) => {
              const Icon = iconMap[value.icon] || Shield;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-7 w-7 text-green-400" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                  <p className="text-sm text-gray-300 leading-relaxed">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </SectionWrapper>

      {/* ============================================================
          CTA FINAL
      ============================================================ */}
      <SectionWrapper className="section-padding text-center bg-gradient-to-br from-primary-900 via-primary to-primary-900 text-white">
        <Container>
          <h2 className="text-3xl md:text-4xl font-bold text-balance">
            Prêt à collaborer avec le CESEPD ?
          </h2>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
            Contactez-nous dès aujourd'hui pour discuter de votre projet et découvrir
            comment notre expertise peut vous aider à mesurer et améliorer votre impact.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href={`/${locale}/contact`}>
              <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg">
                Contactez-nous
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href={`/${locale}/services`}>
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 px-8 py-6 text-lg"
              >
                Découvrir nos services
              </Button>
            </Link>
          </div>
        </Container>
      </SectionWrapper>
    </MainLayout>
  );
}