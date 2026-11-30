import { Link } from 'react-router-dom';
import { OFFICIAL_LINKS } from '@/lib/sources';

const SECTIONS = [
  { to: '/weather', label: 'Väder' },
  { to: '/events', label: 'Event' },
  { to: '/traffic', label: 'Trafik' },
  { to: '/news', label: 'Nyheter' },
];

const YEAR = new Date().getFullYear();

export default function Footer() {
  const year = YEAR;
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="brand footer-brand-link">
            <span className="brand-mark" aria-hidden="true">GL</span>
            <span>Gävle Live</span>
          </Link>
          <p>En oberoende, professionell lokal informationsplattform för Gävle och regionen. Väder, event, trafik och nyheter samlat på ett ställe.</p>
          <p className="footer-source-note">Väderdata från SMHI Open Data. Nyheter och event från offentliga källor. Trafikdata från Trafikverket.</p>
        </div>

        <nav className="footer-col" aria-label="Sektioner">
          <h2 className="footer-heading">Sektioner</h2>
          <ul>
            {SECTIONS.map((s) => <li key={s.to}><Link to={s.to}>{s.label}</Link></li>)}
            <li><Link to="/about">Om oss</Link></li>
            <li><Link to="/privacy">Integritetspolicy</Link></li>
          </ul>
        </nav>

        <nav className="footer-col" aria-label="Officiella källor">
          <h2 className="footer-heading">Officiella källor</h2>
          <ul>
            {OFFICIAL_LINKS.map((l) => (
              <li key={l.url}><a href={l.url} target="_blank" rel="noopener noreferrer">{l.name}</a></li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="container footer-bottom">
        <p>© {year} Gävle Live. Alla rättigheter reserverade.</p>
        <p>Ingen inloggning. Ingen registrering. Inga kakor för spårning.</p>
      </div>
    </footer>
  );
}
