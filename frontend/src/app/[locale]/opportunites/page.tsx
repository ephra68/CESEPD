'use client';

import { motion } from 'framer-motion';
import { Briefcase, MapPin, Calendar, AlertCircle, ExternalLink, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MainLayout } from '@/components/layout/main-layout';
import { SectionWrapper, Container, SectionTitle } from '@/components/ui/section-wrapper';
import { CardSkeleton } from '@/components/ui/skeleton';
import { useOpportunities } from '@/hooks/use-opportunities';
import { PageHero } from '@/components/ui/page-hero';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import type { Opportunity } from '@/types';

export default function OpportunitesPage() {
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'fr';
  const { data: opportunities, isLoading, error } = useOpportunities();
  const [selectedOpp, setSelectedOpp] = useState<Opportunity | null>(null);

  return (
    <MainLayout>
      <PageHero
        title="Opportunités"
        subtitle="Rejoignez notre équipe ou collaborez avec nous"
        breadcrumbs={[{ label: 'Accueil', href: '/fr' }, { label: 'Opportunités' }]}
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
              <p className="text-muted-foreground">Impossible de charger les opportunités</p>
              <Button variant="outline" className="mt-4" onClick={() => window.location.reload()}>
                Réessayer
              </Button>
            </div>
          ) : (opportunities && opportunities.length > 0) ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {opportunities.map((opp, index) => (
                <motion.div
                  key={opp.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group bg-card border border-border rounded-xl overflow-hidden card-hover cursor-pointer"
                  onClick={() => setSelectedOpp(selectedOpp?.id === opp.id ? null : opp)}
                >
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                      <Briefcase className="h-3 w-3" />
                      <span className="capitalize">{opp.type === 'job' ? 'Emploi' : opp.type === 'internship' ? 'Stage' : opp.type === 'consultancy' ? 'Consultance' : 'Partenariat'}</span>
                    </div>
                    <h3 className="font-semibold text-lg mb-3 group-hover:text-primary transition-colors">
                      {opp.title}
                    </h3>
                    {opp.description && (
                      <p className={`text-sm text-muted-foreground ${selectedOpp?.id === opp.id ? '' : 'line-clamp-3'} mb-4`}>
                        {opp.description}
                      </p>
                    )}
                    <div className="space-y-2 text-xs text-muted-foreground">
                      {opp.location && (
                        <div className="flex items-center gap-2">
                          <MapPin className="h-3 w-3" />
                          <span>{opp.location}</span>
                        </div>
                      )}
                      {opp.deadline && (
                        <div className="flex items-center gap-2">
                          <Calendar className="h-3 w-3" />
                          <span>Date limite: {new Date(opp.deadline).toLocaleDateString('fr-FR')}</span>
                        </div>
                      )}
                    </div>
                    {selectedOpp?.id === opp.id && (
                      <div className="mt-4 pt-4 border-t border-border">
                        <Link href={`/${locale}/contact`}>
                          <Button size="sm" className="w-full bg-primary hover:bg-primary/90">
                            <ExternalLink className="mr-2 h-3 w-3" />
                            Postuler
                          </Button>
                        </Link>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Aucune opportunité disponible pour le moment</p>
            </div>
          )}
        </Container>
      </SectionWrapper>
    </MainLayout>
  );
}