import { Link } from 'react-router-dom';
import { useTrainings } from '../features/trainings/hooks/useTrainings';
import { truncate } from '../utils';

export default function TrainingsPage() {
  const { data, isLoading } = useTrainings();

  return (
    <div className="page-trainings">
      <section className="page-hero">
        <div className="container">
          <h1>Formations</h1>
          <p className="lead">Nos programmes de formation</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {isLoading ? (
            <div className="text-center py-12">Chargement…</div>
          ) : (
            <div className="grid-3">
              {data?.data?.map((training) => (
                <Link
                  key={training.id}
                  to={`/formations/${training.slug}`}
                  className="card card-hover"
                >
                  <span className="badge">{training.mode}</span>
                  <h3>{training.title}</h3>
                  <p>{truncate(training.description, 120)}</p>
                  <div className="card-meta">
                    {training.duration && <span>Durée: {training.duration}</span>}
                  </div>
                </Link>
              ))}
              {(!data?.data || data.data.length === 0) && (
                <p className="text-center col-span-3">Aucune formation pour le moment.</p>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}