'use client';

import { motion } from 'framer-motion';
import { Users, Mail, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MainLayout } from '@/components/layout/main-layout';
import { SectionWrapper, Container, SectionTitle } from '@/components/ui/section-wrapper';
import { TeamCardSkeleton } from '@/components/ui/skeleton';
import { useTeam } from '@/hooks/use-team';

export default function EquipePage() {
  const { data: team, isLoading, error } = useTeam();

  return (
    <MainLayout>
      <SectionWrapper className="section-padding">
        <Container>
          <SectionTitle
            title="Notre Équipe"
            subtitle="Des experts passionnés au service de votre réussite"
          />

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
                  <div className="aspect-square bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                    {member.image ? (
                      <img src={member.image} alt={`${member.first_name} ${member.last_name}`} className="w-full h-full object-cover" />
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
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Mail className="h-3 w-3" />
                      <a href={`mailto:${member.email}`} className="hover:text-primary transition-colors">
                        {member.email}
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

