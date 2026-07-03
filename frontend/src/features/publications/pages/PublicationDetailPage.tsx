import { useParams, Link } from 'react-router-dom';
import { usePublication } from '../hooks/usePublications';

export default function PublicationDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: publication, isLoading, isError } = usePublication(slug!);

  if (isLoading) return <div className="container py-12 text-center">Chargement…</div>;
  if (isError || !publication) return <div className="container py-12 text-center">Publication introuvable.</div>;

  return (
    <div className="page-detail">
      <section className="page-hero">
        <div className="container">
          <Link to="/publications" className="back-link">← Retour aux publications</Link>
          <h1>{publication.title}</h1>
          <p className="text-muted">{publication.type} • {publication.published_at && new Date(publication.published_at).toLocaleDateString('fr-FR')}</p>
        </div>
      </section>
      <section className="section">
        <div className="container content-rich">
          <p>{publication.description}</p>
          <div dangerouslySetInnerHTML={{ __html: publication.content }} />
        </div>
      </section>
    </div>
  );
}