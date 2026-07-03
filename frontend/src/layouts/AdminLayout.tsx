import { Outlet, Link, NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';

const sidebarItems = [
  { label: 'Tableau de bord', path: '/admin/dashboard', icon: '📊' },
  { label: 'Services', path: '/admin/services', icon: '🔧' },
  { label: 'Consultants', path: '/admin/consultants', icon: '👥' },
  { label: 'Publications', path: '/admin/publications', icon: '📄' },
  { label: 'Actualités', path: '/admin/news', icon: '📰' },
  { label: 'Projets', path: '/admin/projects', icon: '📁' },
  { label: 'Formations', path: '/admin/trainings', icon: '🎓' },
  { label: 'Opportunités', path: '/admin/opportunities', icon: '💼' },
  { label: 'Témoignages', path: '/admin/testimonials', icon: '⭐' },
  { label: 'Partenaires', path: '/admin/partners', icon: '🤝' },
  { label: 'Galerie', path: '/admin/gallery', icon: '🖼️' },
  { label: 'Messages', path: '/admin/contacts', icon: '✉️' },
  { label: 'Utilisateurs', path: '/admin/users', icon: '👤' },
  { label: 'Paramètres', path: '/admin/settings', icon: '⚙️' },
];

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    navigate('/login');
  };

  return (
    <div className="admin-layout">
      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="admin-sidebar-header">
          <Link to="/admin/dashboard" className="admin-logo">
            CESEPD Admin
          </Link>
        </div>
        <nav className="admin-nav">
          {sidebarItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `admin-nav-link ${isActive ? 'active' : ''}`
              }
              onClick={() => setSidebarOpen(false)}
            >
              <span className="admin-nav-icon">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="admin-sidebar-footer">
          <Link to="/" className="admin-nav-link">
            ← Retour au site
          </Link>
          <button onClick={handleLogout} className="admin-logout-btn">
            Déconnexion
          </button>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <button
            className="admin-menu-btn"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            ☰
          </button>
          <h2>Administration</h2>
        </header>
        <div className="admin-content">
          <Outlet />
        </div>
      </div>

      {sidebarOpen && (
        <div
          className="admin-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}