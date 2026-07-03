import { useParams, Link } from 'react-router-dom';
import { useOpportunity } from '../hooks/useOpportunities';

export default function OpportunityDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: opportunity, isLoading, isError } = useOpportunity(slug!);

  if (isLoading) return <div className="container py-12 text-center">Chargement…</div>;
  if (isError || !opportunity) return <div className="container py-12 text-center">Opportunité introuvable.</div>;

  return (
    <div className="page-detail">
      <section className="page-hero">
        <div className="container">
          <Link to="/opportunites" className="back-link">← Retour aux opportunités</Link>
          <h1>{opportunity.title}</h1>
          <p className="text-muted">
            {opportunity.type} • {opportunity.status}
            {opportunity.deadline && ` • Date limite: ${new Date(opportunity.deadline).toLocaleDateString('fr-FR')}`}
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container content-rich">
          <p>{opportunity.description}</p>
          <div dangerouslySetInnerHTML={{ __html: opportunity.content }} />
        </div>
      </section>
    </div>
  );
}