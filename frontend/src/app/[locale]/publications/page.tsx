'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { FileText, Calendar, AlertCircle, Download, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MainLayout } from '@/components/layout/main-layout';
import { SectionWrapper, Container, SectionTitle } from '@/components/ui/section-wrapper';
import { CardSkeleton } from '@/components/ui/skeleton';
import { usePublications } from '@/hooks/use-publications';
import { PageHero } from '@/components/ui/page-hero';
import { useState } from 'react';

export default function PublicationsPage() {
  const { data: publications, isLoading, error } = usePublications();
  const [filterType, setFilterType] = useState<string>('');

  const types = publications ? [...new Set(publications.map(p => p.publication_type))] : [];
  const filtered = filterType ? publications?.filter(p => p.publication_type === filterType) : publications;

  return (
    <MainLayout>
      <PageHero
        title="Publications"
        subtitle="Études, rapports et analyses de nos experts"
        breadcrumbs={[
          { label: 'Accueil', href: '/fr' },
          { label: 'Publications' },
        ]}
      />

      <SectionWrapper className="section-padding">
        <Container>
          {/* Filtres */}
          {types.length > 0 && (
            <div className="flex flex-wrap items-center gap-3 mb-8">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <button
                onClick={() => setFilterType('')}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  !filterType ? 'bg-primary text-white' : 'bg-secondary text-muted-foreground hover:bg-secondary/80'
                }`}
              >
                Toutes
              </button>
              {types.map(type => (
                <button
                  key={type}
                  onClick={() => setFilterType(type)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    filterType === type ? 'bg-primary text-white' : 'bg-secondary text-muted-foreground hover:bg-secondary/80'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          )}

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
          ) : (filtered && filtered.length > 0) ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((pub, index) => (
                <motion.div
                  key={pub.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group bg-card border border-border rounded-xl overflow-hidden card-hover"
                >
                  {pub.image && (
                    <div className="aspect-video bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center relative">
                      <Image src={pub.image} alt={`Publication: ${pub.title}`} fill className="object-cover" sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" />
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
                      <p className="text-sm text-muted-foreground line-clamp-3 mb-4">{pub.description}</p>
                    )}
                    {pub.file_path && (
                      <a
                        href={pub.file_path}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary/80 transition-colors"
                      >
                        <Download className="h-3 w-3" />
                        Télécharger le document
                      </a>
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