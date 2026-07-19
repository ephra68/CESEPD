'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { FileText, Calendar, AlertCircle, ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MainLayout } from '@/components/layout/main-layout';
import { SectionWrapper, Container, SectionTitle } from '@/components/ui/section-wrapper';
import { PageHero } from '@/components/ui/page-hero';
import { CardSkeleton } from '@/components/ui/skeleton';
import { usePublications } from '@/hooks/use-publications';

export default function PublicationsPage() {
  const { data: publications, isLoading, error } = usePublications();

  return (
    <MainLayout>
      <PageHero
        title="Publications"
        subtitle="Études, rapports et analyses de nos experts"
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
              <p className="text-muted-foreground">Impossible de charger les publications</p>
              <Button variant="outline" className="mt-4" onClick={() => window.location.reload()}>
                Réessayer
              </Button>
            </div>
          ) : (publications && publications.length > 0) ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {publications.map((pub, index) => (
                <motion.div
                  key={pub.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group bg-card border border-border rounded-xl overflow-hidden card-hover"
                >
                  {pub.image ? (
                    <div className="aspect-video bg-gradient-to-br from-primary/10 to-primary/5 relative overflow-hidden">
                      <Image
                        src={pub.image}
                        alt={`Couverture de la publication : ${pub.title}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    </div>
                  ) : (
                    <div className="aspect-video bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                      <ImageIcon className="h-12 w-12 text-primary/30" />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                      <FileText className="h-3 w-3" />
                      <span>{pub.publication_type}</span>
                      {pub.publication_date && (
                        <>
                          <span>•</span>
                          <Calendar className="h-3 w-3" />
                          <span>{new Date(pub.publication_date).toLocaleDateString('fr-FR')}</span>
                        </>
                      )}
                    </div>
                    <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                      {pub.title}
                    </h3>
                    {pub.description && (
                      <p className="text-sm text-muted-foreground line-clamp-3">{pub.description}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Aucune publication pour le moment</p>
            </div>
          )}
        </Container>
      </SectionWrapper>
    </MainLayout>
  );
}