'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, BarChart3, LineChart, Map, ClipboardCheck, FileText, GraduationCap, HeadphonesIcon, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MainLayout } from '@/components/layout/main-layout';
import { SectionWrapper, Container } from '@/components/ui/section-wrapper';
import { SERVICES_LIST } from '@/lib/constants';
import { useService } from '@/hooks/use-services';

const iconMap: Record<string, React.ElementType> = {
  BarChart3, LineChart, Map, ClipboardCheck, FileText, GraduationCap, HeadphonesIcon,
};

export default function ServiceDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const { data: serviceResponse, isLoading, error } = useService(slug);
  const service = serviceResponse?.data;

  if (isLoading) {
    return (
      <MainLayout>
        <section className="pt-32 pb-20">
          <Container>
            <div className="animate-pulse space-y-4">
              <div className="h-12 bg-gray-200 rounded w-3/4"></div>
              <div className="h-6 bg-gray-200 rounded w-full"></div>
              <div className="h-6 bg-gray-200 rounded w-2/3"></div>
            </div>
          </Container>
        </section>
      </MainLayout>
    );
  }

  if (error || !service) {
    return (
      <MainLayout>
        <section className="pt-32 pb-20">
          <Container>
            <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold">Service non trouvé</h1>
            <p className="text-muted-foreground mt-2">Impossible de charger les détails du service</p>
            <Link href="/services">
              <Button variant="outline" className="mt-4">
                Retour aux services <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </Container>
        </section>
      </MainLayout>
    );
  }

  const Icon = service ? (iconMap[service.icon] || BarChart3) : BarChart3;

  if (!service) {
    return (
      <MainLayout>
        <section className="pt-32 pb-20">
          <Container>
            <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold">Service non trouvé</h1>
            <p className="text-muted-foreground mt-2">Impossible de charger les détails du service</p>
            <Link href="/services">
              <Button variant="outline" className="mt-4">
                Retour aux services <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </Container>
        </section>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-primary overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary-900" />
        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center mb-6">
              <Icon className="h-7 w-7 text-green-400" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white text-balance">
              {service.name}
            </h1>
            <p className="mt-4 text-lg text-gray-300 max-w-3xl leading-relaxed">
              {service.description}
            </p>
          </motion.div>
        </Container>
      </section>

      <section className="section-padding">
        <Container>
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Methodology */}
              {service.methodology && service.methodology.length > 0 && (
                <SectionWrapper>
                  <h2 className="text-2xl font-bold mb-6">Méthodologie</h2>
                  <div className="space-y-4">
                    {service.methodology.map((item: string, index: number) => (
                      <div key={index} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5 shrink-0" />
                        <span className="text-muted-foreground">{item}</span>
                      </div>
                    ))}
                  </div>
                </SectionWrapper>
              )}

              {/* Cas d'usage */}
              {service.use_cases && service.use_cases.length > 0 && (
                <SectionWrapper>
                  <h2 className="text-2xl font-bold mb-6">Cas d'usage</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {service.use_cases.map((item: string, index: number) => (
                      <div key={index} className="bg-secondary rounded-lg p-4">
                        <p className="text-sm font-medium">{item}</p>
                      </div>
                    ))}
                  </div>
                </SectionWrapper>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Tools */}
              {service.tools && service.tools.length > 0 && (
                <SectionWrapper>
                  <div className="bg-card border border-border rounded-xl p-6">
                    <h3 className="font-semibold mb-4">Outils utilisés</h3>
                    <div className="flex flex-wrap gap-2">
                      {service.tools.map((tool: string) => (
                        <span
                          key={tool}
                          className="px-3 py-1.5 bg-secondary text-sm rounded-full text-muted-foreground"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </SectionWrapper>
              )}

              {/* CTA */}
              <SectionWrapper>
                <div className="bg-primary/5 border border-primary/10 rounded-xl p-6">
                  <h3 className="font-semibold mb-2">Intéressé par ce service ?</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Contactez-nous pour discuter de votre projet.
                  </p>
                  <Link href={`/contact?service=${slug}`}>
                    <Button className="w-full">
                      Demander un devis <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </SectionWrapper>

              {/* Autres services */}
              <SectionWrapper>
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="font-semibold mb-4">Autres services</h3>
                  <div className="space-y-3">
                    {SERVICES_LIST.filter((s) => s.slug !== slug).slice(0, 4).map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        {service.title}
                      </Link>
                    ))}
                  </div>
                </div>
              </SectionWrapper>
            </div>
          </div>
        </Container>
      </section>
    </MainLayout>
  );
}
