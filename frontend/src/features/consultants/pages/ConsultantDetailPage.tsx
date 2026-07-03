import { useParams, Link } from 'react-router-dom';
import { useConsultant } from '../hooks/useConsultants';

export default function ConsultantDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: consultant, isLoading, isError } = useConsultant(slug!);

  if (isLoading) return <div className="container py-12 text-center">Chargement…</div>;
  if (isError || !consultant) return <div className="container py-12 text-center">Membre introuvable.</div>;

  return (
    <div className="page-detail">
      <section className="page-hero">
        <div className="container">
          <Link to="/equipe" className="back-link">← Retour à l'équipe</Link>
          <h1>{consultant.name}</h1>
          <p className="lead">{consultant.title}</p>
        </div>
      </section>
      <section className="section">
        <div className="container content-rich">
          <p>{consultant.bio}</p>
          {consultant.expertise && consultant.expertise.length > 0 && (
            <>
              <h3>Expertise</h3>
              <ul>
                {consultant.expertise.map((exp, i) => (
                  <li key={i}>{exp}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>
    </div>
  );
}