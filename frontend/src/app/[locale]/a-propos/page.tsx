'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Award, Globe, Target, AlertCircle, Users, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MainLayout } from '@/components/layout/main-layout';
import { SectionWrapper, Container, SectionTitle } from '@/components/ui/section-wrapper';
import { StatCardSkeleton, TeamCardSkeleton } from '@/components/ui/skeleton';
import { useStats } from '@/hooks/use-stats';
import { useTeam } from '@/hooks/use-team';
import Link from 'next/link';

export default function AProposPage() {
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

      {/* Mission & Vision */}
      <SectionWrapper className="section-padding">
        <Container>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <SectionTitle title="Notre Mission" subtitle="" />
              <p className="text-muted-foreground leading-relaxed mb-4">
                Le CESEPD accompagne les organisations dans la mesure de leur impact et l'amélioration de leurs programmes de développement.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Nous combinons expertise technique et connaissance approfondie des contextes locaux pour fournir des solutions sur mesure.
              </p>
            </div>
            <div>
              <SectionTitle title="Notre Vision" subtitle="" />
              <p className="text-muted-foreground leading-relaxed mb-4">
                Devenir le cabinet de référence en suivi-évaluation en Afrique centrale et occidentale.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Nous aspirons à un monde où chaque projet de développement est mesuré, évalué et amélioré en continu.
              </p>
            </div>
          </div>
        </Container>
      </SectionWrapper>

      {/* Stats */}
      <SectionWrapper className="section-padding bg-secondary/50">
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

      {/* Valeurs */}
      <SectionWrapper className="section-padding">
        <Container>
          <SectionTitle
            title="Nos valeurs"
            subtitle="Des principes qui guident chacune de nos actions"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: 'Intégrité',
                description: 'Nous agissons avec transparence et éthique dans toutes nos relations.',
              },
              {
                icon: Target,
                title: 'Excellence',
                description: 'Nous visons la plus haute qualité dans chaque projet que nous réalisons.',
              },
              {
                icon: Globe,
                title: 'Innovation',
                description: 'Nous adoptons les meilleures pratiques et outils pour maximiser l\'impact.',
              },
              {
                icon: Users,
                title: 'Professionnalisme',
                description: 'Notre équipe expérimentée garantit un service de qualité supérieure.',
              },
              {
                icon: Award,
                title: 'Transparence',
                description: 'Nous communiquons clairement et régulièrement avec nos clients.',
              },
              {
                icon: Target,
                title: 'Redevabilité',
                description: 'Nous sommes responsables des résultats et de l\'impact de nos interventions.',
              },
            ].map((value, index) => {
              const Icon = value.icon;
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
      <SectionWrapper className="section-padding bg-secondary/50">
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
            <Link href="/equipe">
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
          <Link href="/contact">
            <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg">
              Contactez-nous
            </Button>
          </Link>
        </Container>
      </SectionWrapper>
    </MainLayout>
  );
}