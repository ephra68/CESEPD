import { Link } from 'react-router-dom';
import { useNewsList } from '../features/news/hooks/useNews';
import { truncate } from '../utils';

export default function NewsPage() {
  const { data, isLoading } = useNewsList();

  return (
    <div className="page-news">
      <section className="page-hero">
        <div className="container">
          <h1>Actualités</h1>
          <p className="lead">Les dernières nouvelles du cabinet</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {isLoading ? (
            <div className="text-center py-12">Chargement…</div>
          ) : (
            <div className="grid-3">
              {data?.data?.map((item) => (
                <Link
                  key={item.id}
                  to={`/actualites/${item.slug}`}
                  className="card card-hover"
                >
                  <h3>{item.title}</h3>
                  <p>{truncate(item.summary, 120)}</p>
                  <span className="card-meta">
                    {new Date(item.published_at || item.created_at).toLocaleDateString('fr-FR')}
                  </span>
                </Link>
              ))}
              {(!data?.data || data.data.length === 0) && (
                <p className="text-center col-span-3">Aucune actualité pour le moment.</p>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}