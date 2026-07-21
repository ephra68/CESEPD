'use client';

import { motion } from 'framer-motion';
import { AlertCircle, Building2, Globe } from 'lucide-react';

import { MainLayout } from '@/components/layout/main-layout';
import { SectionWrapper, Container, SectionTitle } from '@/components/ui/section-wrapper';
import { PageHero } from '@/components/ui/page-hero';
import { Skeleton } from '@/components/ui/skeleton';
import { usePartners } from '@/hooks/use-partners';
import { Button } from '@/components/ui/button';

export default function PartenairesPage() {
  const { data: partners, isLoading, error } = usePartners();

  return (
    <MainLayout>
      <PageHero
        title="Nos Partenaires"
        subtitle="Ils nous font confiance et nous accompagnent dans notre mission"
      />
      <SectionWrapper className="section-padding">
        <Container>

          {isLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <Skeleton key={i} className="w-full h-32 rounded-xl" />
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <p className="text-muted-foreground">Impossible de charger les partenaires</p>
              <Button variant="outline" className="mt-4" onClick={() => window.location.reload()}>
                Réessayer
              </Button>
            </div>
          ) : (partners && partners.length > 0) ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
              {partners.map((partner: any, index: number) => (
                <motion.div
                  key={partner.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="group"
                >
                  <div
                    className="relative h-36 rounded-2xl flex flex-col items-center justify-center gap-2 border-2 bg-white transition-all duration-300 hover:shadow-xl hover:-translate-y-1 overflow-hidden p-4"
                    style={{ borderColor: partner.color || '#e5e7eb' }}
                  >
                    {/* Bande de couleur en bas */}
                    <div
                      className="absolute bottom-0 left-0 right-0 h-2 opacity-70"
                      style={{ backgroundColor: partner.color || '#e5e7eb' }}
                    />

                    {/* Icône */}
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${partner.color || '#e5e7eb'}15` }}
                    >
                      <Building2
                        className="h-6 w-6"
                        style={{ color: partner.color || '#6b7280' }}
                      />
                    </div>

                    {/* Acronyme */}
                    <span
                      className="text-3xl font-extrabold tracking-tight"
                      style={{ color: partner.color || '#374151' }}
                    >
                      {partner.acronym || partner.name}
                    </span>

                    {/* Type d'organisation */}
                    <span className="text-[10px] text-muted-foreground uppercase tracking-wider text-center leading-tight">
                      {partner.type || ''}
                    </span>

                    {/* Nom complet */}
                    {partner.name !== partner.acronym && (
                      <span className="text-xs text-muted-foreground/70 text-center leading-tight">
                        {partner.name}
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Globe className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-muted-foreground">Aucun partenaire pour le moment</p>
            </div>
          )}
        </Container>
      </SectionWrapper>
    </MainLayout>
  );
}
