import { Link } from 'react-router-dom';

const stats = [
  { label: 'Services', count: 0, link: '/admin/services', color: '#3b82f6' },
  { label: 'Consultants', count: 0, link: '/admin/consultants', color: '#10b981' },
  { label: 'Publications', count: 0, link: '/admin/publications', color: '#f59e0b' },
  { label: 'Actualités', count: 0, link: '/admin/news', color: '#ef4444' },
  { label: 'Projets', count: 0, link: '/admin/projects', color: '#8b5cf6' },
  { label: 'Formations', count: 0, link: '/admin/trainings', color: '#ec4899' },
  { label: 'Opportunités', count: 0, link: '/admin/opportunities', color: '#14b8a6' },
  { label: 'Messages', count: 0, link: '/admin/contacts', color: '#f97316' },
];

export default function DashboardPage() {
  return (
    <div className="admin-dashboard">
      <h1>Tableau de bord</h1>
      <p className="text-muted">Bienvenue dans l'administration CESEPD</p>

      <div className="stats-grid">
        {stats.map((stat) => (
          <Link key={stat.label} to={stat.link} className="stat-card">
            <div className="stat-card-header" style={{ borderLeftColor: stat.color }}>
              <span className="stat-card-label">{stat.label}</span>
              <span className="stat-card-count">{stat.count}</span>
            </div>
          </Link>
        ))}
      </div>

      <div className="admin-quick-links">
        <h2>Actions rapides</h2>
        <div className="quick-links-grid">
          <Link to="/admin/services" className="quick-link">Gérer les services</Link>
          <Link to="/admin/news" className="quick-link">Publier une actualité</Link>
          <Link to="/admin/projects" className="quick-link">Ajouter un projet</Link>
          <Link to="/admin/opportunities" className="quick-link">Publier une opportunité</Link>
        </div>
      </div>
    </div>
  );
}