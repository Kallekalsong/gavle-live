import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 760 }}>
        <nav aria-label="Brödsmula"><Link to="/" className="back-link"><ArrowLeft size={16} aria-hidden="true" /> Till startsidan</Link></nav>
        <header className="page-header">
          <h1>Integritetspolicy</h1>
          <p>Hur Gävle Live hanterar data.</p>
        </header>

        <article className="prose">
          <h2>Ingen inloggning eller registrering</h2>
          <p>Gävle Live kräver inget konto. Vi samlar inte in personuppgifter om dig.</p>

          <h2>Kakor</h2>
          <p>
            Vi använder <strong>inga spårningskakor</strong> och inga analyssystem. Din valda tema (ljust/mörkt läge)
            sparas lokalt i din webbläsare (<code>localStorage</code>) och lämnar aldrig din enhet. Du kan rensa
            denna data när som helst i webbläsarens inställningar.
          </p>

          <h2>Externa källor</h2>
          <p>
            Sajten hämtar information från offentliga tjänster: SMHI (väder), Gefle Dagblad, Gävle kommun,
            P4 Gävleborg / Sveriges Radio (nyheter & event) och Trafikverket (trafik). När du besöker länkar till
            dessa externa webbplatser gäller deras egna integritetspolicyer. Bilder kan hämtas från källans servrar.
          </p>

          <h2>Server-sidig hämtning</h2>
          <p>
            Nyheter, event och trafik samlas in server-sidan (GitHub Actions) och publiceras som statisk JSON.
            Eventuella API-nycklar (t.ex. Trafikverket) sparas säkert som GitHub Secrets och exponeras inte i
            webbkoden.
          </p>

          <h2>Kontakt</h2>
          <p>
            Har du frågor om integritet? Öppna ett ärende i projektets GitHub-repo. Se <Link to="/about">Om oss</Link> för datakällor.
          </p>
        </article>
      </div>
    </div>
  );
}
