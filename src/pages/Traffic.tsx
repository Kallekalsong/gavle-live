import { Link } from 'react-router-dom';
import { ArrowLeft, AlertTriangle, Info, Clock, MapPin, ExternalLink, KeyRound, CheckCircle2 } from 'lucide-react';
import { LoadingState, ErrorState, EmptyState } from '@/components/ui/states';
import { useTraffic } from '@/lib/queries';
import { formatDateTime } from '@/lib/format';
import { TRAFIKVERKET_KEY_SIGNUP_URL } from '@/lib/sources';
import type { TrafficIncident } from '@/types';

const sevClass = (s: TrafficIncident['severity']) => (s === 'alert' ? 'badge-error' : s === 'warning' ? 'badge-warning' : 'badge-info');

function IncidentCard({ item }: { item: TrafficIncident }) {
  return (
    <article className={`card incident-card ${item.severity}`}>
      <div className="event-page-top">
        <span className={`badge ${sevClass(item.severity)}`}>{item.severity === 'alert' ? <AlertTriangle size={12} aria-hidden="true" /> : <Info size={12} aria-hidden="true" />} {item.severity === 'alert' ? 'Allvarlig' : item.severity === 'warning' ? 'Varning' : 'Info'}</span>
        {item.roadNumber && <span className="badge badge-muted">Väg {item.roadNumber}</span>}
        {item.messageType && <span className="badge badge-muted">{item.messageType}</span>}
      </div>
      <h3 className="incident-title">{item.title}</h3>
      {item.location && <p className="incident-location"><MapPin size={15} aria-hidden="true" /> {item.location}</p>}
      {item.description && <p className="incident-desc">{item.description}</p>}
      <div className="incident-meta">
        {item.startTime && <span><Clock size={13} aria-hidden="true" /> {formatDateTime(item.startTime)}</span>}
        {item.endTime && <span>– {formatDateTime(item.endTime)}</span>}
        {item.updatedAt && <span>Uppdaterad {formatDateTime(item.updatedAt)}</span>}
      </div>
      {item.webLink && <a className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start' }} href={item.webLink} target="_blank" rel="noopener noreferrer">Läs mer <ExternalLink size={13} aria-hidden="true" /></a>}
      <p className="source-note">Källa: {item.source}</p>
    </article>
  );
}

export default function TrafficPage() {
  const { data, isLoading, isError, error, refetch } = useTraffic();
  const incidents = data?.incidents ?? [];

  return (
    <div className="page traffic-page">
      <div className="container">
        <nav aria-label="Brödsmula"><Link to="/" className="back-link"><ArrowLeft size={16} aria-hidden="true" /> Till startsidan</Link></nav>

        <header className="page-header">
          <h1>Trafikinformation</h1>
          <p>Väg- och banläggningar samt trafikhändelser i Gävle och regionen från Trafikverket. Vi visar aldrig påhittade incidenter.</p>
        </header>

        <div className="events-source-info">
          <Info size={18} aria-hidden="true" />
          <p>
            Aktuell information hämtas från <a href="https://www.trafikverket.se" target="_blank" rel="noopener noreferrer">Trafikverkets öppna data</a>. Kontrollera alltid <a href="https://www.trafikverket.se/trafikinformation/" target="_blank" rel="noopener noreferrer">Trafikverket trafikinformation</a> inför resan. Stopp, köer och realtid i kollektivtrafiken finns hos <a href="https://www.x-trafik.se" target="_blank" rel="noopener noreferrer">X-Trafik</a>.
          </p>
        </div>

        {isLoading && <LoadingState message="Hämtar trafikinformation…" rows={3} />}
        {isError && <ErrorState title="Trafikinformation kunde inte hämtas" message={error instanceof Error ? error.message : 'Okänt fel'} onRetry={() => refetch()} />}

        {!isLoading && !isError && data && (
          <>
            {!data.hasApiKey && (
              <div className="card key-notice" role="note">
                <KeyRound size={22} aria-hidden="true" />
                <div>
                  <h2>Trafikdata kräver en kostnadsfri API-nyckel</h2>
                  <p>
                    Trafikverkets öppna data kräver registrering. <strong>Vi visar inga påhittade trafikhändelser.</strong> För att visa verkliga störningar:
                  </p>
                  <ol>
                    <li>Skapa ett kostnadsfritt konto på <a href={TRAFIKVERKET_KEY_SIGNUP_URL} target="_blank" rel="noopener noreferrer">data.trafikverket.se</a>.</li>
                    <li>Begär en API-nyckel ("authenticationkey").</li>
                    <li>Sätt nyckeln som GitHub Secret <code>TRAFIKVERKET_API_KEY</code> i repot (Settings → Secrets and variables → Actions), eller miljövariabeln <code>TRAFIKVERKET_API_KEY</code> lokalt.</li>
                    <li>Bygg om sidan. Nyckeln hålls på servern i CI och exponeras inte i webbläsaren.</li>
                  </ol>
                  <p className="source-note">Under tiden, använd <a href="https://www.trafikverket.se/trafikinformation/" target="_blank" rel="noopener noreferrer">Trafikverkets egna trafikkarta</a> för aktuellt läge.</p>
                </div>
              </div>
            )}

            {data.hasApiKey && data.ok && incidents.length === 0 && (
              <EmptyState title="Inga kända trafikstörningar" message="Trafikverket rapporterar för tillfället inga aktuella händelser som matchar urvalet. Se alltid Trafikverkets karta för realtid." />
            )}

            {data.hasApiKey && !data.ok && (
              <ErrorState title="Trafikverket svarade inte" message={data.error ?? 'Kunde inte hämta trafikdata.'} onRetry={() => refetch()} />
            )}

            {!data.hasApiKey && incidents.length === 0 && (
              <EmptyState title="Inga trafikhändelser att visa" message="När en API-nyckel är konfigurerad visas verkliga störningar här. Ingen data hittas = ingen data visas." />
            )}

            {incidents.length > 0 && (
              <div className="grid grid-auto" style={{ marginTop: 'var(--space-6)' }}>
                {incidents.map((i) => <IncidentCard key={i.id} item={i} />)}
              </div>
            )}

            {/* Official real-time links */}
            <section className="weather-section" aria-labelledby="official-heading">
              <h2 id="official-heading" className="section-title">Officiell realtidstrafik</h2>
              <div className="grid grid-auto">
                {(data.officialLinks ?? []).map((l) => (
                  <a key={l.url} className="card official-link" href={l.url} target="_blank" rel="noopener noreferrer">
                    <ExternalLink size={18} aria-hidden="true" /> <span>{l.name}</span>
                  </a>
                ))}
              </div>
            </section>

            {data.hasApiKey && data.ok && <p className="source-note" style={{ marginTop: 'var(--space-6)', display: 'flex', alignItems: 'center', gap: 6 }}><CheckCircle2 size={14} aria-hidden="true" /> Trafikverket anslutet. Senast uppdaterad {formatDateTime(data.generatedAt)}.</p>}
          </>
        )}
      </div>
    </div>
  );
}
