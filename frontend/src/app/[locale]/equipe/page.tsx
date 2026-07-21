'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Users, Mail, AlertCircle, FileText } from 'lucide-react';
import { LinkedInIcon } from '@/components/ui/social-icons';
import { Button } from '@/components/ui/button';
import { MainLayout } from '@/components/layout/main-layout';
import { SectionWrapper, Container, SectionTitle } from '@/components/ui/section-wrapper';
import { TeamCardSkeleton } from '@/components/ui/skeleton';
import { useTeam } from '@/hooks/use-team';
import { PageHero } from '@/components/ui/page-hero';

export default function EquipePage() {
  const { data: team, isLoading, error } = useTeam();

  return (
    <MainLayout>
      <PageHero
        title="Notre Équipe"
        subtitle="Des experts passionnés au service de votre réussite"
        breadcrumbs={[{ label: 'Accueil', href: '/fr' }, { label: 'Équipe' }]}
      />

      <SectionWrapper className="section-padding">
        <Container>
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <TeamCardSkeleton key={i} />
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <p className="text-muted-foreground">Impossible de charger l'équipe</p>
              <Button variant="outline" className="mt-4" onClick={() => window.location.reload()}>
                Réessayer
              </Button>
            </div>
          ) : (team && team.length > 0) ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((member, index) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group bg-card border border-border rounded-xl overflow-hidden card-hover"
                >
                  <div className="aspect-square bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center relative overflow-hidden">
                    {member.image ? (
                      <Image src={member.image} alt={`${member.first_name} ${member.last_name} - ${member.position}`} fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
                    ) : (
                      <Users className="h-16 w-16 text-primary/30" />
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold text-lg mb-1">
                      {member.first_name} {member.last_name}
                    </h3>
                    <p className="text-sm text-primary mb-2">{member.position}</p>
                    {member.expertise && (
                      <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{member.expertise}</p>
                    )}
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Mail className="h-3 w-3" />
                        <a href={`mailto:${member.email}`} className="hover:text-primary transition-colors">
                          {member.email}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border">
                      <a
                        href={`mailto:${member.email}`}
                        className="flex items-center gap-1 text-xs text-primary hover:text-primary/80 transition-colors"
                      >
                        <Mail className="h-3 w-3" />
                        Contacter
                      </a>
                      <span className="text-muted-foreground">·</span>
                      <a
                        href="#"
                        className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
                        title="Télécharger le CV"
                      >
                        <FileText className="h-3 w-3" />
                        CV
                      </a>
                      <span className="text-muted-foreground">·</span>
                      <a
                        href="#"
                        className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
                        title="Profil LinkedIn"
                      >
                        <LinkedInIcon className="h-3 w-3" />
                        LinkedIn
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Aucun membre dans l'équipe pour le moment</p>
            </div>
          )}
        </Container>
      </SectionWrapper>
    </MainLayout>
  );
}