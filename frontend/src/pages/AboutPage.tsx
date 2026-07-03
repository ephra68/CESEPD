import { PageHero } from '../components/sections';
import { Section, Card, CardBody, CardTitle, Button } from '../components/ui';

export default function AboutPage() {
  return (
    <div className="page-about">
      <PageHero
        title="À propos de CESEPD"
        subtitle="Cabinet d'Étude en Suivi et Évaluation de Projet de Développement"
        breadcrumb={[{ label: 'Accueil', href: '/' }, { label: 'À propos', href: '/a-propos' }]}
      />

      <Section title="Qui sommes-nous ?">
        <div className="max-w-3xl mx-auto">
          <div className="content-rich">
            <p className="text-lg leading-[var(--leading-relaxed)] text-[var(--text-secondary)]">
              CESEPD est un cabinet de conseil spécialisé dans le suivi et l'évaluation
              de projets de développement. Fort d'une équipe d'experts passionnés,
              nous accompagnons les organisations publiques, privées et la société civile
              dans la gestion axée sur les résultats.
            </p>
          </div>
        </div>
      </Section>

      <Section title="Notre Mission" variant="alt">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-lg leading-[var(--leading-relaxed)] text-[var(--text-secondary)]">
            Contribuer à l'amélioration de la performance des projets et programmes
            de développement à travers des services de suivi-évaluation de qualité,
            adaptés aux contextes locaux et aux standards internationaux.
          </p>
        </div>
      </Section>

      <Section title="Nos Valeurs">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'Excellence', description: 'Rigueur méthodologique et qualité dans toutes nos interventions.', icon: '⭐' },
            { title: 'Intégrité', description: 'Transparence, honnêteté et éthique professionnelle irréprochable.', icon: '🤝' },
            { title: 'Impact', description: 'Engagement pour des résultats concrets et durables sur le terrain.', icon: '🌍' },
          ].map((value) => (
            <Card key={value.title} hover className="text-center">
              <div className="text-4xl mb-4" aria-hidden="true">{value.icon}</div>
              <CardTitle>{value.title}</CardTitle>
              <CardBody>{value.description}</CardBody>
            </Card>
          ))}
        </div>
      </Section>

      <Section variant="alt" className="text-center">
        <h2 className="text-[var(--text-h2-mobile)] md:text-[var(--text-h2)] font-bold text-[var(--text-primary)] mb-4">
          Notre Équipe
        </h2>
        <p className="text-lg text-[var(--text-secondary)] mb-8 max-w-xl mx-auto">
          Découvrez les experts qui composent notre cabinet.
        </p>
        <Button variant="primary" size="lg" href="/equipe">
          Voir l'équipe →
        </Button>
      </Section>
    </div>
  );
}