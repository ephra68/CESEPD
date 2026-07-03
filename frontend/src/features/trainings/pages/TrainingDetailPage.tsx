import { useParams, Link } from 'react-router-dom';
import { useTraining } from '../hooks/useTrainings';

export default function TrainingDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: training, isLoading, isError } = useTraining(slug!);

  if (isLoading) return <div className="container py-12 text-center">Chargement…</div>;
  if (isError || !training) return <div className="container py-12 text-center">Formation introuvable.</div>;

  return (
    <div className="page-detail">
      <section className="page-hero">
        <div className="container">
          <Link to="/formations" className="back-link">← Retour aux formations</Link>
          <h1>{training.title}</h1>
          <p className="text-muted">{training.mode} {training.duration && `• ${training.duration}`}</p>
        </div>
      </section>
      <section className="section">
        <div className="container content-rich">
          <p>{training.description}</p>
          <div dangerouslySetInnerHTML={{ __html: training.content }} />
        </div>
      </section>
    </div>
  );
}