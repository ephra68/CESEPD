import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>CESEPD</h3>
            <p>
              Cabinet d'Étude en Suivi et Évaluation<br />
              de Projet de Développement
            </p>
          </div>

          <div className="footer-links">
            <h4>Liens rapides</h4>
            <Link to="/a-propos">À propos</Link>
            <Link to="/services">Services</Link>
            <Link to="/equipe">Équipe</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className="footer-links">
            <h4>Ressources</h4>
            <Link to="/publications">Publications</Link>
            <Link to="/actualites">Actualités</Link>
            <Link to="/opportunites">Opportunités</Link>
            <Link to="/formations">Formations</Link>
          </div>

          <div className="footer-contact">
            <h4>Contact</h4>
            <p>Email: contact@cesepd.com</p>
            <p>Tél: +235 XX XX XX XX</p>
            <p>N'Djaména, Tchad</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} CESEPD. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}