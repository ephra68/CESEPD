'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Calendar, MapPin, Users, AlertCircle, Clock, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MainLayout } from '@/components/layout/main-layout';
import { SectionWrapper, Container, SectionTitle } from '@/components/ui/section-wrapper';
import { CardSkeleton } from '@/components/ui/skeleton';
import { useTrainings } from '@/hooks/use-trainings';
import { PageHero } from '@/components/ui/page-hero';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function FormationsPage() {
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'fr';
  const { data: trainings, isLoading, error } = useTrainings();

  return (
    <MainLayout>
      <PageHero
        title="Formations"
        subtitle="Renforcez vos capacités avec nos programmes de formation certifiants"
        breadcrumbs={[{ label: 'Accueil', href: '/fr' }, { label: 'Formations' }]}
      />

      <SectionWrapper className="section-padding">
        <Container>
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <CardSkeleton key={i} />
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <p className="text-muted-foreground">Impossible de charger les formations</p>
              <Button variant="outline" className="mt-4" onClick={() => window.location.reload()}>
                Réessayer
              </Button>
            </div>
          ) : (trainings && trainings.length > 0) ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {trainings.map((training, index) => (
                <motion.div
                  key={training.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group bg-card border border-border rounded-xl overflow-hidden card-hover"
                >
                  {training.image && (
                    <div className="aspect-video bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center relative">
                      <Image src={training.image} alt={`Formation: ${training.title}`} fill className="object-cover" sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="font-semibold text-lg mb-3 group-hover:text-primary transition-colors">
                      {training.title}
                    </h3>
                    {training.description && (
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{training.description}</p>
                    )}
                    <div className="space-y-2 text-xs text-muted-foreground mb-4">
                      {training.start_date && (
                        <div className="flex items-center gap-2">
                          <Calendar className="h-3 w-3" />
                          <span>
                            {new Date(training.start_date).toLocaleDateString('fr-FR', {
                              day: 'numeric', month: 'long', year: 'numeric'
                            })}
                            {training.end_date && (
                              <> - {new Date(training.end_date).toLocaleDateString('fr-FR', {
                                day: 'numeric', month: 'long', year: 'numeric'
                              })}</>
                            )}
                          </span>
                        </div>
                      )}
                      {training.location && (
                        <div className="flex items-center gap-2">
                          <MapPin className="h-3 w-3" />
                          <span>{training.location}</span>
                        </div>
                      )}
                      {training.max_participants && (
                        <div className="flex items-center gap-2">
                          <Users className="h-3 w-3" />
                          <span>{training.max_participants} places disponibles</span>
                        </div>
                      )}
                    </div>
                    <Link href={`/${locale}/contact`}>
                      <Button size="sm" className="w-full bg-primary hover:bg-primary/90">
                        <ExternalLink className="mr-2 h-3 w-3" />
                        S'inscrire
                      </Button>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Aucune formation disponible pour le moment</p>
            </div>
          )}
        </Container>
      </SectionWrapper>
    </MainLayout>
  );
}