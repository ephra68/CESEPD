import { Link } from 'react-router-dom';
import { useConsultants } from '../features/consultants/hooks/useConsultants';
import { truncate } from '../utils';

export default function ConsultantsPage() {
  const { data, isLoading } = useConsultants();

  return (
    <div className="page-consultants">
      <section className="page-hero">
        <div className="container">
          <h1>Notre Équipe</h1>
          <p className="lead">Des experts passionnés à votre service</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {isLoading ? (
            <div className="text-center py-12">Chargement…</div>
          ) : (
            <div className="grid-3">
              {data?.data?.map((consultant) => (
                <Link
                  key={consultant.id}
                  to={`/equipe/${consultant.slug}`}
                  className="card card-hover"
                >
                  <h3>{consultant.name}</h3>
                  <p className="text-muted">{consultant.title}</p>
                  <p>{truncate(consultant.bio, 120)}</p>
                </Link>
              ))}
              {(!data?.data || data.data.length === 0) && (
                <p className="text-center col-span-3">Aucun membre pour le moment.</p>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}