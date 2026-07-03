import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="page-404">
      <section className="section">
        <div className="container text-center py-12">
          <h1 className="text-404">404</h1>
          <h2>Page introuvable</h2>
          <p>La page que vous cherchez n'existe pas ou a été déplacée.</p>
          <Link to="/" className="btn btn-primary mt-4">
            Retour à l'accueil
          </Link>
        </div>
      </section>
    </div>
  );
}