import { Link } from 'react-router-dom';
import { Sun, CalendarDays, Car, Newspaper, ShieldCheck, RefreshCw } from 'lucide-react';

const SOURCES = [
  { icon: Sun, title: 'Väder – SMHI', text: 'Officiell väderdata från SMHI Open Data: aktuella observationer och prognos för Gävle. Kostnadsfri, ingen nyckel krävs.', link: 'https://opendata.smhi.se/apidoc/', linkLabel: 'SMHI Open Data' },
  { icon: Newspaper, title: 'Nyheter – RSS', text: 'Lokala nyheter samlade från offentliga RSS-flöden hos Gefle Dagblad, Gävle kommun och P4 Gävleborg (Sveriges Radio). Källa och datum anges.', link: 'https://www.gd.se', linkLabel: 'Gefle Dagblad' },
  { icon: CalendarDays, title: 'Event – Gävle kommun', text: 'Kommande event från Gävle kommuns officiella evenemangskalender. Verifierade event särskiljs från manuellt kurerat innehåll.', link: 'https://www.gavle.se/evenemang/', linkLabel: 'Gävle kommun Evenemang' },
  { icon: Car, title: 'Trafik – Trafikverket', text: 'Trafikhändelser och störningar från Trafikverkets öppna data. Kräver en kostnadsfri API-nyckel. Vi visar aldrig påhittade incidenter.', link: 'https://data.trafikverket.se/', linkLabel: 'Trafikverket öppna data' },
];

export default function AboutPage() {
  return (
    <div className="page about-page">
      <div className="container">
        <header className="page-header">
          <h1>Om Gävle Live</h1>
          <p>En oberoende, professionell lokal informationsplattform för Gävle och regionen.</p>
        </header>

        <div className="about-layout">
          <article className="prose">
            <h2>Vad är Gävle Live?</h2>
            <p>
              Gävle Live samlar relevant lokal information på ett enkelt och användarvänligt sätt: aktuellt väder,
              kommande evenemang, trafikläge och lokala nyheter. Målet är en snabb, tillgänglig och vänlig
              översikt för både invånare och besökare i Gävle.
            </p>

            <h2>Vårt löfte om ärlighet</h2>
            <p>
              Vi <strong>presenterar aldrig påhittad information som live-data</strong>. All väderdata kommer från SMHI,
              nyheter och event från offentliga källor, och trafikinformation från Trafikverket. När en källa är
              otillgänglig visas ett tydligt meddelande istället för påhittat innehåll. Manuellt kurerat innehåll
              märks ut som sådant.
            </p>

            <h2>Datakällor</h2>
            <ul className="source-list">
              <li><strong>SMHI Open Data</strong> – väderobservationer och prognos (kostnadsfri). <a href="https://opendata.smhi.se/apidoc/" target="_blank" rel="noopener noreferrer">Dokumentation</a></li>
              <li><strong>Gefle Dagblad</strong> – nyhets-RSS. <a href="https://www.gd.se" target="_blank" rel="noopener noreferrer">gd.se</a></li>
              <li><strong>Gävle kommun</strong> – nyhets-RSS och evenemangskalender. <a href="https://www.gavle.se" target="_blank" rel="noopener noreferrer">gavle.se</a></li>
              <li><strong>P4 Gävleborg (Sveriges Radio)</strong> – nyhets-RSS. <a href="https://www.sverigesradio.se/nyheter/p4-gavleborg" target="_blank" rel="noopener noreferrer">sverigesradio.se</a></li>
              <li><strong>Trafikverket</strong> – trafikhändelser via öppna data (kostnadsfri API-nyckel). <a href="https://data.trafikverket.se/" target="_blank" rel="noopener noreferrer">data.trafikverket.se</a></li>
            </ul>

            <h2>Teknik</h2>
            <p>
              Gävle Live är byggd med React, TypeScript och Vite, och publiceras som en statisk webbplats på
              GitHub Pages. Data hämtas server-sidan i CI (GitHub Actions) där möjligt för cachelagring och för att
              skydda eventuella API-nycklar, samt direkt i webbläsaren för väder från SMHI. Ingen inloggning,
              ingen registrering, ingen spårning.
            </p>

            <h2>Tillgänglighet &amp; integritet</h2>
            <p>
              Sajten är responsiv, stödjer ljust och mörkt läge, synlig fokusmarkering och minskad rörelse vid behov.
              Se <Link to="/privacy">integritetspolicyn</Link> för detaljer om datahantering.
            </p>
          </article>

          <aside className="about-aside">
            <div className="card">
              <ShieldCheck size={22} aria-hidden="true" style={{ color: 'var(--color-accent-strong)' }} />
              <h3>Verifierade källor</h3>
              <p>Vi länkar alltid till originalet hos källan så att du kan kontrollera informationen själv.</p>
            </div>
            <div className="card">
              <RefreshCw size={22} aria-hidden="true" style={{ color: 'var(--color-accent-strong)' }} />
              <h3>Automatisk uppdatering</h3>
              <p>Väder uppdateras kontinuerligt. Nyheter, event och trafik uppdateras automatiskt i bygget.</p>
            </div>
          </aside>
        </div>

        <section className="section" aria-labelledby="sources-heading">
          <h2 id="sources-heading" className="section-title">Vad vi erbjuder</h2>
          <div className="grid grid-2">
            {SOURCES.map(({ icon: Icon, title, text, link, linkLabel }) => (
              <article key={title} className="card">
                <Icon size={22} aria-hidden="true" style={{ color: 'var(--color-accent-strong)', marginBottom: 'var(--space-3)' }} />
                <h3>{title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', margin: 'var(--space-2) 0 var(--space-3)' }}>{text}</p>
                <a href={link} target="_blank" rel="noopener noreferrer">{linkLabel}</a>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
