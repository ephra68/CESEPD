import { useParams, Link } from 'react-router-dom';
import { useProject } from '../hooks/useProjects';

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: project, isLoading, isError } = useProject(slug!);

  if (isLoading) return <div className="container py-12 text-center">Chargement…</div>;
  if (isError || !project) return <div className="container py-12 text-center">Projet introuvable.</div>;

  return (
    <div className="page-detail">
      <section className="page-hero">
        <div className="container">
          <Link to="/realisations" className="back-link">← Retour aux réalisations</Link>
          <h1>{project.title}</h1>
          <p className="text-muted">{project.location} • {project.status}</p>
        </div>
      </section>
      <section className="section">
        <div className="container content-rich">
          <p>{project.description}</p>
          <div dangerouslySetInnerHTML={{ __html: project.content }} />
        </div>
      </section>
    </div>
  );
}