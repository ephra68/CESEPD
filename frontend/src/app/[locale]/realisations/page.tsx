'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { FolderOpen, MapPin, Calendar, AlertCircle, ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MainLayout } from '@/components/layout/main-layout';
import { SectionWrapper, Container, SectionTitle } from '@/components/ui/section-wrapper';
import { PageHero } from '@/components/ui/page-hero';
import { CardSkeleton } from '@/components/ui/skeleton';
import { useProjects } from '@/hooks/use-projects';
import { Lightbox } from '@/components/features/lightbox';
import { useState } from 'react';

export default function RealisationsPage() {
  const { data: projects, isLoading, error } = useProjects();
  const [lightboxImages, setLightboxImages] = useState<string[]>([]);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  return (
    <MainLayout>
      <PageHero
        title="Nos Réalisations"
        subtitle="Découvrez nos projets et interventions à travers le monde"
        breadcrumbs={[{ label: 'Accueil', href: '/fr' }, { label: 'Réalisations' }]}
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
              <p className="text-muted-foreground">Impossible de charger les réalisations</p>
              <Button variant="outline" className="mt-4" onClick={() => window.location.reload()}>
                Réessayer
              </Button>
            </div>
          ) : (projects && projects.length > 0) ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group bg-card border border-border rounded-xl overflow-hidden card-hover"
                >
                  {project.image ? (
                    <div
                      className="aspect-video bg-gradient-to-br from-primary/10 to-primary/5 relative overflow-hidden cursor-pointer"
                      onClick={() => {
                        setLightboxImages([project.image!]);
                        setIsLightboxOpen(true);
                      }}
                    >
                      <Image
                        src={project.image}
                        alt={`Photo du projet : ${project.title}`}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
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
                      <FolderOpen className="h-3 w-3" />
                      <span className="capitalize">{project.status}</span>
                    </div>
                    <h3 className="font-semibold text-lg mb-3 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    {project.description && (
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{project.description}</p>
                    )}
                    <div className="space-y-2 text-xs text-muted-foreground">
                      {project.location && (
                        <div className="flex items-center gap-2">
                          <MapPin className="h-3 w-3" />
                          <span>{project.location}</span>
                        </div>
                      )}
                      {project.start_date && (
                        <div className="flex items-center gap-2">
                          <Calendar className="h-3 w-3" />
                          <span>{new Date(project.start_date).toLocaleDateString('fr-FR')}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Aucune réalisation pour le moment</p>
            </div>
          )}
        </Container>
      </SectionWrapper>

      {/* Lightbox */}
      <Lightbox
        images={lightboxImages}
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
      />
    </MainLayout>
  );
}