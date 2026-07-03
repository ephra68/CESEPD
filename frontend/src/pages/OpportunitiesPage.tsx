import { Link } from 'react-router-dom';
import { useOpportunities } from '../features/opportunities/hooks/useOpportunities';
import { truncate } from '../utils';

export default function OpportunitiesPage() {
  const { data, isLoading } = useOpportunities();

  return (
    <div className="page-opportunities">
      <section className="page-hero">
        <div className="container">
          <h1>Opportunités</h1>
          <p className="lead">Emplois, stages et appels d'offres</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {isLoading ? (
            <div className="text-center py-12">Chargement…</div>
          ) : (
            <div className="grid-2">
              {data?.data?.map((opp) => (
                <Link
                  key={opp.id}
                  to={`/opportunites/${opp.slug}`}
                  className="card card-hover"
                >
                  <div className="card-header">
                    <span className="badge">{opp.type}</span>
                    <span className={`badge badge-${opp.status}`}>{opp.status}</span>
                  </div>
                  <h3>{opp.title}</h3>
                  <p>{truncate(opp.description, 150)}</p>
                  <div className="card-footer">
                    {opp.location && <span>{opp.location}</span>}
                    {opp.deadline && (
                      <span>Date limite: {new Date(opp.deadline).toLocaleDateString('fr-FR')}</span>
                    )}
                  </div>
                </Link>
              ))}
              {(!data?.data || data.data.length === 0) && (
                <p className="text-center col-span-2">Aucune opportunité pour le moment.</p>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}