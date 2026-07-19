'use client';

import { ArrowLeft, AlertCircle, BarChart3, LineChart, Map, ClipboardCheck, FileText, GraduationCap, HeadphonesIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MainLayout } from '@/components/layout/main-layout';
import { SectionWrapper, Container, SectionTitle } from '@/components/ui/section-wrapper';
import { useServices } from '@/hooks/use-services';
import Link from 'next/link';
import { useParams } from 'next/navigation';

const iconMap: Record<string, React.ElementType> = {
  BarChart3,
  LineChart,
  Map,
  ClipboardCheck,
  FileText,
  GraduationCap,
  HeadphonesIcon,
};

export default function ServiceDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const { data: services, isLoading, error } = useServices();

  const service = services?.find(s => s.slug === slug);

  if (isLoading) {
    return (
      <MainLayout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-muted-foreground">Chargement du service...</p>
          </div>
        </div>
      </MainLayout>
    );
  }

  if (error || !service) {
    return (
      <MainLayout>
        <SectionWrapper className="section-padding">
          <Container>
            <div className="text-center py-12">
              <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <h1 className="text-2xl font-bold mb-4">Service non trouvé</h1>
              <p className="text-muted-foreground mb-6">
                Le service que vous recherchez n'existe pas ou a été supprimé.
              </p>
              <Link href="/services">
                <Button>
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Retour aux services
                </Button>
              </Link>
            </div>
          </Container>
        </SectionWrapper>
      </MainLayout>
    );
  }

  const Icon = service.icon ? iconMap[service.icon] : null;

  return (
    <MainLayout>
      <SectionWrapper className="section-padding">
        <Container>
          <Link href="/services" className="inline-block mb-6">
            <Button variant="ghost">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour aux services
            </Button>
          </Link>

          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              {Icon && (
                <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Icon className="h-10 w-10 text-primary" />
                </div>
              )}
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{service.name}</h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                {service.description}
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl p-8 md:p-12">
              <SectionTitle
                title="Ce que nous proposons"
                subtitle="Des solutions adaptées à vos besoins"
              />
              <div className="prose prose-lg max-w-none mt-6">
                <p className="text-muted-foreground leading-relaxed">
                  Notre service de {service.name.toLowerCase()} vous accompagne dans toutes les étapes de votre projet.
                  Notre équipe d'experts met à votre disposition son savoir-faire et son expérience pour garantir
                  des résultats de qualité.
                </p>
                <ul className="mt-6 space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-600 mt-2 shrink-0" />
                    <span className="text-muted-foreground">Expertise technique reconnue</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-600 mt-2 shrink-0" />
                    <span className="text-muted-foreground">Approche personnalisée et sur mesure</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-600 mt-2 shrink-0" />
                    <span className="text-muted-foreground">Accompagnement continu</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-600 mt-2 shrink-0" />
                    <span className="text-muted-foreground">Rapports détaillés et actionnables</span>
                  </li>
                </ul>
              </div>

              <div className="mt-12 text-center">
                <Link href="/contact">
                  <Button size="lg" className="bg-primary hover:bg-primary/90">
                    Nous contacter pour ce service
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </SectionWrapper>
    </MainLayout>
  );
}