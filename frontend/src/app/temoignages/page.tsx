'use client';

import { motion } from 'framer-motion';
import { Quote, AlertCircle, UserRound } from 'lucide-react';
import Image from 'next/image';
import { MainLayout } from '@/components/layout/main-layout';
import { SectionWrapper, Container, SectionTitle } from '@/components/ui/section-wrapper';
import { PageHero } from '@/components/ui/page-hero';
import { CardSkeleton } from '@/components/ui/skeleton';
import { useTestimonials } from '@/hooks/use-testimonials';


export default function TemoignagesPage() {
  const { data: testimonials, isLoading, error } = useTestimonials();

  return (
    <MainLayout>
      <PageHero
        title="Témoignages"
        subtitle="Ce que disent nos partenaires et clients"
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
              <p className="text-muted-foreground">Impossible de charger les témoignages</p>
              <button
                onClick={() => window.location.reload()}
                className="mt-4 px-4 py-2 border border-border rounded-lg hover:bg-accent transition-colors"
              >
                Réessayer
              </button>
            </div>
          ) : (testimonials && testimonials.length > 0) ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card border border-border rounded-xl p-6 h-full"
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <Quote className="h-8 w-8 text-green-600" />
                    <div className="flex items-center gap-3 shrink-0">
                      {testimonial.image ? (
                        <div className="w-12 h-12 rounded-full overflow-hidden bg-secondary flex items-center justify-center">
                          <Image
                            src={testimonial.image}
                            alt={`Portrait ${testimonial.name}`}
                            width={48}
                            height={48}
                            className="w-full h-full object-cover"
                            sizes="48px"
                          />
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                          <UserRound className="h-6 w-6 text-primary/60" />
                        </div>
                      )}
                    </div>
                  </div>

                  <p className="text-muted-foreground leading-relaxed mb-6 italic">
                    "{testimonial.content}"
                  </p>

                  <div className="border-t border-border pt-4">
                    <p className="font-semibold text-sm">{testimonial.name}</p>
                    {testimonial.position && (
                      <p className="text-xs text-muted-foreground">{testimonial.position}</p>
                    )}
                    {testimonial.organization && (
                      <p className="text-xs text-green-600 font-medium mt-1">{testimonial.organization}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Aucun témoignage pour le moment</p>
            </div>
          )}
        </Container>
      </SectionWrapper>
    </MainLayout>
  );
}