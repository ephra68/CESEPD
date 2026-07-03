import { Link } from 'react-router-dom';
import { useProjects } from '../features/projects/hooks/useProjects';
import { truncate } from '../utils';

export default function ProjectsPage() {
  const { data, isLoading } = useProjects();

  return (
    <div className="page-projects">
      <section className="page-hero">
        <div className="container">
          <h1>Réalisations</h1>
          <p className="lead">Nos projets et réalisations</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {isLoading ? (
            <div className="text-center py-12">Chargement…</div>
          ) : (
            <div className="grid-3">
              {data?.data?.map((project) => (
                <Link
                  key={project.id}
                  to={`/realisations/${project.slug}`}
                  className="card card-hover"
                >
                  <span className="badge">{project.status}</span>
                  <h3>{project.title}</h3>
                  <p>{truncate(project.description, 120)}</p>
                  <span className="card-meta">{project.location}</span>
                </Link>
              ))}
              {(!data?.data || data.data.length === 0) && (
                <p className="text-center col-span-3">Aucune réalisation pour le moment.</p>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}