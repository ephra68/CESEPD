import { useParams, Link } from 'react-router-dom';
import { useService } from '../hooks/useServices';

export default function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: service, isLoading, isError } = useService(slug!);

  if (isLoading) return <div className="container py-12 text-center">Chargement…</div>;
  if (isError || !service) return <div className="container py-12 text-center">Service introuvable.</div>;

  return (
    <div className="page-detail">
      <section className="page-hero">
        <div className="container">
          <Link to="/services" className="back-link">← Retour aux services</Link>
          <h1>{service.title}</h1>
        </div>
      </section>
      <section className="section">
        <div className="container content-rich">
          <p>{service.description}</p>
        </div>
      </section>
    </div>
  );
}