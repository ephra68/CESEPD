import { Link } from 'react-router-dom';
import { usePublications } from '../features/publications/hooks/usePublications';
import { truncate } from '../utils';

export default function PublicationsPage() {
  const { data, isLoading } = usePublications();

  return (
    <div className="page-publications">
      <section className="page-hero">
        <div className="container">
          <h1>Publications</h1>
          <p className="lead">Rapports, articles et études</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {isLoading ? (
            <div className="text-center py-12">Chargement…</div>
          ) : (
            <div className="grid-3">
              {data?.data?.map((pub) => (
                <Link
                  key={pub.id}
                  to={`/publications/${pub.slug}`}
                  className="card card-hover"
                >
                  <span className="badge">{pub.type}</span>
                  <h3>{pub.title}</h3>
                  <p>{truncate(pub.description, 120)}</p>
                  <span className="card-meta">
                    {pub.published_at && new Date(pub.published_at).toLocaleDateString('fr-FR')}
                  </span>
                </Link>
              ))}
              {(!data?.data || data.data.length === 0) && (
                <p className="text-center col-span-3">Aucune publication pour le moment.</p>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}