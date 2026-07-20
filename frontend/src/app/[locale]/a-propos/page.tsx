'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Award, Globe, Target, AlertCircle, Users, User, Shield, Lightbulb, Eye, Clock, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MainLayout } from '@/components/layout/main-layout';
import { SectionWrapper, Container, SectionTitle } from '@/components/ui/section-wrapper';
import { StatCardSkeleton, TeamCardSkeleton } from '@/components/ui/skeleton';
import { useStats } from '@/hooks/use-stats';
import { useTeam } from '@/hooks/use-team';
import { VALUES } from '@/lib/constants';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const iconMap: Record<string, React.ElementType> = {
  Shield, Award, Lightbulb, User, Eye, Target,
};

export default function AProposPage() {
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'fr';
  const { data: stats, isLoading: statsLoading, error: statsError } = useStats();
  const { data: team, isLoading: teamLoading, error: teamError } = useTeam();

  return (
    <MainLayout>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-primary overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary-900" />
        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white text-balance mb-6">
              À propos du CESEPD
            </h1>
            <p className="text-lg text-gray-300 max-w-3xl leading-relaxed">
              Cabinet d'Étude en Suivi et Évaluation de Projet de Développement
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Historique */}
      <SectionWrapper className="section-padding">
        <Container>
          <div className="max-w-4xl mx-auto">
            <SectionTitle
              title="Notre histoire"
              subtitle="Plus de 15 ans d'engagement au service du développement"
            />
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Fondé il y a plus de 15 ans au Tchad, le <strong>Cabinet d'Étude en Suivi et Évaluation de Projet de Développement (CESEPD)</strong> est né de la conviction que la mesure rigoureuse de l'impact est essentielle à l'efficacité des programmes de développement.
              </p>
              <p>
                Depuis sa création, le CESEPD a accompagné plus de 200 projets dans une vingtaine de pays d'Afrique centrale et occidentale, travaillant avec les principales agences des Nations Unies, des ONG internationales, des gouvernements et des institutions de financement du développement.
              </p>
              <p>
                Notre équipe, composée de consultants seniors aux profils complémentaires, combine une expertise technique de pointe avec une connaissance approfondie des réalités locales. Cette double compétence nous permet de concevoir des solutions adaptées, contextualisées et durables.
              </p>
              <p>
                Aujourd'hui, le CESEPD est reconnu comme un acteur de référence dans le domaine du suivi-évaluation en Afrique francophone, intervenant dans des secteurs aussi variés que la santé, l'éducation, la sécurité alimentaire, le développement rural, l'eau et l'assainissement, et la gouvernance.
              </p>
            </div>
          </div>
        </Container>
      </SectionWrapper>

      {/* Mission & Vision */}
      <SectionWrapper className="section-padding bg-secondary/50">
        <Container>
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">Notre Mission</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Le CESEPD accompagne les organisations dans la mesure de leur impact et l'amélioration de leurs programmes de développement, en fournissant des données fiables, des analyses rigoureuses et des recommandations actionnables.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Nous combinons expertise technique et connaissance approfondie des contextes locaux pour fournir des solutions sur mesure, ancrées dans la réalité du terrain.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Globe className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">Notre Vision</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Devenir le cabinet de référence en suivi-évaluation en Afrique centrale et occidentale, reconnu pour la qualité de ses analyses et l'impact de ses interventions.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Nous aspirons à un monde où chaque projet de développement est mesuré, évalué et amélioré en continu, maximisant ainsi son impact sur les communautés.
              </p>
            </motion.div>
          </div>
        </Container>
      </SectionWrapper>

      {/* Stats */}
      <SectionWrapper className="section-padding">
        <Container>
          <SectionTitle
            title="Nos chiffres clés"
            subtitle="Plus de 15 ans d'expérience au service du développement"
          />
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

      {/* Valeurs (6 valeurs complètes) */}
      <SectionWrapper className="section-padding bg-secondary/50">
        <Container>
          <SectionTitle
            title="Nos valeurs"
            subtitle="Des principes qui guident chacune de nos actions"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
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
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </SectionWrapper>

      {/* Équipe dirigeante */}
      <SectionWrapper className="section-padding">
        <Container>
          <SectionTitle
            title="Notre équipe dirigeante"
            subtitle="Des leaders expérimentés au service de votre réussite"
          />
          {teamLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <TeamCardSkeleton key={i} />
              ))}
            </div>
          ) : teamError ? (
            <div className="text-center py-12">
              <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <p className="text-muted-foreground">Impossible de charger l'équipe</p>
            </div>
          ) : (team && team.length > 0) ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.slice(0, 4).map((member, index) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center mx-auto mb-4 relative overflow-hidden">
                    {member.image ? (
                      <Image
                        src={member.image}
                        alt={`Portrait de ${member.first_name} ${member.last_name} - ${member.position}`}
                        fill
                        className="rounded-full object-cover"
                        sizes="96px"
                      />
                    ) : (
                      <User className="h-10 w-10 text-primary/30" />
                    )}
                  </div>
                  <h3 className="font-semibold text-lg">
                    {member.first_name} {member.last_name}
                  </h3>
                  <p className="text-sm text-primary mb-2">{member.position}</p>
                  {member.expertise && (
                    <p className="text-xs text-muted-foreground line-clamp-2">{member.expertise}</p>
                  )}
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Aucun membre dans l'équipe pour le moment</p>
            </div>
          )}

          <div className="text-center mt-12">
            <Link href={`/${locale}/equipe`}>
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Voir toute l'équipe
              </Button>
            </Link>
          </div>
        </Container>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper className="section-padding text-center bg-gradient-to-br from-primary-900 via-primary to-primary-900 text-white">
        <Container>
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">
            Prêt à collaborer avec nous ?
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
            Contactez-nous dès aujourd'hui pour discuter de votre projet et découvrir comment notre expertise peut vous aider.
          </p>
          <Link href={`/${locale}/contact`}>
            <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg">
              Contactez-nous
            </Button>
          </Link>
        </Container>
      </SectionWrapper>
    </MainLayout>
  );
}