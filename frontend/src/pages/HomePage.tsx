import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useServices } from '../features/services/hooks/useServices';
import { useNewsList } from '../features/news/hooks/useNews';
import { useProjects } from '../features/projects/hooks/useProjects';
import { truncate } from '../utils';
import {
  HeroSection,
  StatsSection,
  ExpertiseGrid,
  CTASection,
} from '../components/sections';
import { Section, Card, CardBody, CardMeta, Button } from '../components/ui';

const defaultExpertises = [
  {
    icon: '📊',
    title: 'Suivi-Évaluation',
    description: 'Conception de systèmes de suivi, évaluations de projets et programmes de développement.',
    href: '/services',
  },
  {
    icon: '🔬',
    title: 'Études & Recherches',
    description: 'Études de base, enquêtes, analyses approfondies pour éclairer la prise de décision.',
    href: '/services',
  },
  {
    icon: '📈',
    title: 'Analyse de Données',
    description: 'Traitement statistique, data visualisation et interprétation des données complexes.',
    href: '/services',
  },
  {
    icon: '📱',
    title: 'Enquêtes Numériques',
    description: 'Collecte mobile de données, enquêtes CAPI, CAWI, CATI avec outils modernes.',
    href: '/services',
  },
  {
    icon: '🗺️',
    title: 'SIG & Cartographie',
    description: 'Systèmes d\'information géographique pour la visualisation et l\'analyse spatiale.',
    href: '/services',
  },
  {
    icon: '🎓',
    title: 'Formation & Renforcement',
    description: 'Renforcement des capacités, assistance technique et transfert de compétences.',
    href: '/services',
  },
];

const stats = [
  { value: '15+', label: "Années d'expérience" },
  { value: '200+', label: 'Projets réalisés' },
  { value: '50+', label: 'Experts consultants' },
  { value: '20+', label: "Pays d'intervention" },
];

export default function HomePage() {
  const { data: servicesData } = useServices({ per_page: 6 });
  const { data: newsData } = useNewsList({ per_page: 3 });
  const { data: projectsData } = useProjects({ per_page: 3 });

  const news = newsData?.data || [];
  const projects = projectsData?.data || [];

  return (
    <div className="page-home">
      {/* Hero Section */}
      <HeroSection
        title="L'expertise au service du développement durable"
        subtitle="Cabinet de conseil en suivi-évaluation, études et recherche pour les projets de développement"
        ctaPrimary={{ label: 'Découvrir nos services', href: '#expertises' }}
        ctaSecondary={{ label: 'Nous contacter', href: '/contact' }}
      />

      {/* Stats Section */}
      <StatsSection stats={stats} variant="alt" />

      {/* About Section */}
      <Section
        title="Qui sommes-nous ?"
        subtitle="Un cabinet d'expertise dédié au développement durable"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-lg text-[var(--text-secondary)] leading-[var(--leading-relaxed)] mb-6">
              CESEPD est un cabinet spécialisé dans le suivi et l'évaluation
              de projets de développement. Nous accompagnons les organisations
              dans la gestion efficace de leurs programmes et projets.
            </p>
            <p className="text-lg text-[var(--text-secondary)] leading-[var(--leading-relaxed)] mb-8">
              Notre équipe d'experts met à votre disposition une expertise
              reconnue pour maximiser l'impact de vos interventions.
            </p>
            <Button variant="primary" size="md" href="/a-propos">
              En savoir plus sur le CESEPD →
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white border border-[var(--color-neutral-200)] rounded-[var(--radius-lg)] p-6 text-center"
              >
                <span className="block text-3xl font-bold text-[var(--color-primary-500)] mb-1">
                  {stat.value}
                </span>
                <span className="text-sm text-[var(--text-secondary)]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Expertise Grid */}
      <ExpertiseGrid
        expertises={defaultExpertises}
      />

      {/* Why Choose Us */}
      <Section
        title="Pourquoi choisir CESEPD ?"
        subtitle="Ce qui nous distingue des autres cabinets de conseil"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: '🏆',
              title: 'Expertise Reconnue',
              description: "Une équipe de consultants seniors issus des meilleures institutions internationales.",
            },
            {
              icon: '🎯',
              title: 'Approche Sur Mesure',
              description: "Des solutions adaptées à chaque contexte et chaque budget.",
            },
            {
              icon: '📋',
              title: 'Impact Mesurable',
              description: "Des résultats concrets, documentés et vérifiables sur le terrain.",
            },
          ].map((item) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="text-center"
            >
              <div className="text-5xl mb-4" aria-hidden="true">{item.icon}</div>
              <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-3">
                {item.title}
              </h3>
              <p className="text-[var(--text-secondary)] leading-[var(--leading-normal)]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Projects */}
      {projects.length > 0 && (
        <Section
          title="Réalisations récentes"
          subtitle="Découvrez nos derniers projets"
          variant="alt"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Link key={project.id} to={`/realisations/${project.slug}`} className="block no-underline">
                <Card hover className="h-full">
                  <CardBody>
                    <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">
                      {project.title}
                    </h3>
                    <p className="text-[var(--text-secondary)] text-sm leading-[var(--leading-normal)]">
                      {truncate(project.description, 120)}
                    </p>
                  </CardBody>
                  {project.location && (
                    <CardMeta>{project.location}</CardMeta>
                  )}
                </Card>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button variant="secondary" href="/realisations">
              Voir toutes les réalisations →
            </Button>
          </div>
        </Section>
      )}

      {/* News */}
      {news.length > 0 && (
        <Section
          title="Actualités"
          subtitle="Les dernières nouvelles du cabinet"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {news.map((item) => (
              <Link key={item.id} to={`/actualites/${item.slug}`} className="block no-underline">
                <Card hover className="h-full">
                  <CardBody>
                    <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-[var(--text-secondary)] text-sm leading-[var(--leading-normal)]">
                      {truncate(item.summary, 120)}
                    </p>
                  </CardBody>
                  <CardMeta>
                    {new Date(item.published_at || item.created_at).toLocaleDateString('fr-FR', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </CardMeta>
                </Card>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button variant="secondary" href="/actualites">
              Voir toutes les actualités →
            </Button>
          </div>
        </Section>
      )}

      {/* CTA */}
      <CTASection
        title="Prêt à collaborer avec le CESEPD ?"
        subtitle="Contactez-nous pour discuter de votre projet et découvrir comment nous pouvons vous accompagner."
        ctaPrimary={{ label: 'Contactez-nous', href: '/contact' }}
        ctaSecondary={{ label: 'Demander une consultation', href: '/contact' }}
      />
    </div>
  );
}