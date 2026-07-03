import { useParams, Link } from 'react-router-dom';
import { useNewsItem } from '../hooks/useNews';

export default function NewsDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: newsItem, isLoading, isError } = useNewsItem(slug!);

  if (isLoading) return <div className="container py-12 text-center">Chargement…</div>;
  if (isError || !newsItem) return <div className="container py-12 text-center">Actualité introuvable.</div>;

  return (
    <div className="page-detail">
      <section className="page-hero">
        <div className="container">
          <Link to="/actualites" className="back-link">← Retour aux actualités</Link>
          <h1>{newsItem.title}</h1>
          <p className="text-muted">
            {new Date(newsItem.published_at || newsItem.created_at).toLocaleDateString('fr-FR')}
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container content-rich">
          <p className="lead">{newsItem.summary}</p>
          <div dangerouslySetInnerHTML={{ __html: newsItem.content }} />
        </div>
      </section>
    </div>
  );
}