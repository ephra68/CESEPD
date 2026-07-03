import { Link } from 'react-router-dom';
import { useServices } from '../features/services/hooks/useServices';
import { truncate } from '../utils';
import { PageHero } from '../components/sections';
import { Section, Card, CardBody, CardTitle, Spinner } from '../components/ui';

export default function ServicesPage() {
  const { data, isLoading } = useServices();

  return (
    <div className="page-services">
      <PageHero
        title="Nos Services"
        subtitle="Découvrez l'ensemble de nos prestations"
        breadcrumb={[{ label: 'Accueil', href: '/' }, { label: 'Services', href: '/services' }]}
      />

      <Section>
        {isLoading ? (
          <div className="flex justify-center py-12">
            <Spinner size="lg" />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data?.data?.map((service) => (
                <Link key={service.id} to={`/services/${service.slug}`} className="block no-underline">
                  <Card hover className="h-full">
                    <CardTitle>{service.title}</CardTitle>
                    <CardBody>{truncate(service.description, 150)}</CardBody>
                  </Card>
                </Link>
              ))}
              {(!data?.data || data.data.length === 0) && (
                <p className="text-center col-span-3 text-[var(--text-secondary)] py-12">
                  Aucun service disponible pour le moment.
                </p>
              )}
            </div>
          </>
        )}
      </Section>
    </div>
  );
}