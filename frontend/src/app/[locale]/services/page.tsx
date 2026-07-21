'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, BarChart3, LineChart, Map, ClipboardCheck, FileText, GraduationCap, HeadphonesIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MainLayout } from '@/components/layout/main-layout';
import { SectionWrapper, Container, SectionTitle } from '@/components/ui/section-wrapper';
import { PageHero } from '@/components/ui/page-hero';
import { ServiceCardSkeleton } from '@/components/ui/skeleton';
import { useServices } from '@/hooks/use-services';
import { usePathname } from 'next/navigation';
import { AlertCircle } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  BarChart3, LineChart, Map, ClipboardCheck, FileText, GraduationCap, HeadphonesIcon,
};

export default function ServicesPage() {
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'fr';
  const { data: services, isLoading, error } = useServices();

  return (
    <MainLayout>
      <PageHero
        title="Nos Services"
        subtitle="Des solutions complètes en suivi-évaluation, analyse de données et renforcement des capacités"
        breadcrumbs={[{ label: 'Accueil', href: '/fr' }, { label: 'Services' }]}
      />
      <SectionWrapper className="section-padding">
        <Container>

          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <ServiceCardSkeleton key={i} />
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <p className="text-muted-foreground">Impossible de charger les services</p>
              <Button variant="outline" className="mt-4" onClick={() => window.location.reload()}>
                Réessayer
              </Button>
            </div>
          ) : services && services.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, index) => {
                const Icon = service.icon ? (iconMap[service.icon] || BarChart3) : BarChart3;
                return (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link href={`/${locale}/services/${service.slug}`}>
                      <div className="group h-full bg-card border border-border rounded-xl p-6 card-hover cursor-pointer">
                        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg shadow-green-500/20">
                          <Icon className="h-7 w-7 text-white" />
                        </div>
                        <h3 className="text-lg font-semibold mb-2">{service.name}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                          {service.description}
                        </p>
                        <div className="flex items-center text-sm font-medium text-primary">
                          Découvrir ce service <ArrowRight className="ml-1 h-3 w-3" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Aucun service disponible pour le moment</p>
            </div>
          )}
        </Container>
      </SectionWrapper>
    </MainLayout>
  );
}