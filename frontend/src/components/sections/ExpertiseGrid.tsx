import { motion } from 'framer-motion';
import Section from '../ui/Section';
import Card from '../ui/Card';
import Button from '../ui/Button';

interface Expertise {
  icon: string;
  title: string;
  description: string;
  href?: string;
}

interface ExpertiseGridProps {
  title?: string;
  subtitle?: string;
  expertises: Expertise[];
}

export default function ExpertiseGrid({
  title = 'Nos Expertises',
  subtitle = 'Un accompagnement complet dans les domaines clés du développement',
  expertises,
}: ExpertiseGridProps) {
  return (
    <Section id="expertises" title={title} subtitle={subtitle} variant="alt">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {expertises.map((expertise, index) => (
          <motion.div
            key={expertise.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
          >
            <Card variant="expertise" hover className="h-full flex flex-col">
              <div className="text-5xl mb-4" aria-hidden="true">
                {expertise.icon}
              </div>
              <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-3">
                {expertise.title}
              </h3>
              <p className="text-[var(--text-secondary)] leading-[var(--leading-normal)] flex-1">
                {expertise.description}
              </p>
              {expertise.href && (
                <div className="mt-4">
                  <Button variant="ghost" size="sm" href={expertise.href}>
                    En savoir plus →
                  </Button>
                </div>
              )}
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}