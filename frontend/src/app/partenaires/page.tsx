'use client';

import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';
import Image from 'next/image';

import { MainLayout } from '@/components/layout/main-layout';
import { SectionWrapper, Container, SectionTitle } from '@/components/ui/section-wrapper';
import { PageHero } from '@/components/ui/page-hero';
import { Skeleton } from '@/components/ui/skeleton';
import { usePartners } from '@/hooks/use-partners';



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
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
              {[...Array(8)].map((_, i) => (
                <Skeleton key={i} className="w-32 h-16 rounded-lg" />
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <p className="text-muted-foreground">Impossible de charger les partenaires</p>
              <button
                onClick={() => window.location.reload()}
                className="mt-4 px-4 py-2 border border-border rounded-lg hover:bg-accent transition-colors"
              >
                Réessayer
              </button>
            </div>
          ) : (partners && partners.length > 0) ? (
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
              {partners.map((partner, index) => (
                <motion.div
                  key={partner.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="grayscale hover:grayscale-0 transition-all duration-300"
                >
                  <div className="w-32 h-16 bg-secondary rounded-lg flex items-center justify-center px-4">
                    {partner.logo ? (
                      <Image
                        src={partner.logo}
                        alt={`Logo partenaire ${partner.name}`}
                        width={128}
                        height={64}
                        className="w-full h-full object-contain"
                        sizes="(max-width: 768px) 128px, 128px"
                      />
                    ) : (
                      <span className="text-sm font-semibold text-muted-foreground text-center">
                        {partner.name}
                      </span>
                    )}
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
    </MainLayout>
  );
}