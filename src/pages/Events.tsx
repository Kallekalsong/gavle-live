import { Link } from 'react-router-dom';
import { ArrowLeft, CalendarDays, MapPin, ExternalLink, BadgeCheck, Info } from 'lucide-react';
import { LoadingState, ErrorState, EmptyState } from '@/components/ui/states';
import { useEvents } from '@/lib/queries';
import { upcomingFirst } from '@/lib/events';
import { formatDate, formatDateShort } from '@/lib/format';
import type { LocalEvent } from '@/types';

function EventCard({ event }: { event: LocalEvent }) {
  return (
    <article className="card event-page-card fade-in">
      <div className="event-page-top">
        <span className="badge badge-info"><CalendarDays size={13} aria-hidden="true" /> {event.date ? formatDateShort(event.date) : 'Se källa'}</span>
        <span className={`badge ${event.verification === 'verified' ? 'badge-success' : 'badge-muted'}`}>
          <BadgeCheck size={12} aria-hidden="true" /> {event.verification === 'verified' ? 'Verifierad källa' : 'Manuellt kurerat'}
        </span>
      </div>
      <h3 className="event-page-title">{event.title}</h3>
      {event.dateText && <p className="event-page-time">{event.dateText}</p>}
      {event.location && <p className="event-page-location"><MapPin size={15} aria-hidden="true" /> {event.location}</p>}
      {event.excerpt && <p className="event-page-excerpt">{event.excerpt}</p>}
      {event.publishedAt && <p className="event-page-published">Publicerad {formatDate(event.publishedAt, { day: 'numeric', month: 'short', year: 'numeric' })}</p>}
      {event.link && (
        <a className="btn btn-secondary btn-sm event-source-link" href={event.link} target="_blank" rel="noopener noreferrer">
          Läs hos källan <ExternalLink size={14} aria-hidden="true" />
        </a>
      )}
      <p className="source-note">Källa: {event.source}</p>
    </article>
  );
}

export default function EventsPage() {
  const { data, isLoading, isError, error, refetch } = useEvents();
  const events = data ? upcomingFirst(data.events) : [];
  const curated = data?.curated ?? [];

  return (
    <div className="page events-page">
      <div className="container">
        <nav aria-label="Brödsmula"><Link to="/" className="back-link"><ArrowLeft size={16} aria-hidden="true" /> Till startsidan</Link></nav>

        <header className="page-header">
          <h1>Kommande evenemang</h1>
          <p>Verifierade event från Gävle kommuns officiella kalender. Datum, platser och källor anges när de är tillgängliga hos källan.</p>
        </header>

        <div className="events-source-info">
          <Info size={18} aria-hidden="true" />
          <p>
            Event hämtas automatiskt från <a href="https://www.gavle.se/evenemang/" target="_blank" rel="noopener noreferrer">Gävle kommuns evenemangskalender</a>. <strong>Verifierat</strong> = från officiell källefeed; <strong>Manuellt kurerat</strong> = tillagt av redaktionen. Kontrollera alltid detaljer hos källan. Kommunen har också en egen kalender på <a href="https://www.gavle.se/evenemang/" target="_blank" rel="noopener noreferrer">gavle.se/evenemang</a> och <a href="https://www.visitgavle.se" target="_blank" rel="noopener noreferrer">Visit Gävle</a>.
          </p>
        </div>

        {isLoading && <LoadingState message="Hämtar event…" rows={3} />}
        {isError && <ErrorState title="Event kunde inte hämtas" message={error instanceof Error ? error.message : 'Okänt fel'} onRetry={() => refetch()} />}

        {!isLoading && !isError && (
          <>
            {events.length === 0 ? (
              <EmptyState title="Inga kommande event hittades" message="Kalendern kan tillfälligt vara tom. Kolla kommunens egen kalender för aktuella event." action={<a className="btn btn-secondary btn-sm" href="https://www.gavle.se/evenemang/" target="_blank" rel="noopener noreferrer">Gävle kommun – Evenemang</a>} />
            ) : (
              <div className="grid grid-auto">
                {events.map((e) => <EventCard key={e.id} event={e} />)}
              </div>
            )}

            {curated.length > 0 && (
              <section className="curated-section" aria-labelledby="curated-heading">
                <h2 id="curated-heading" className="section-title">Manuellt kurerat</h2>
                <p className="section-subtitle">Följande event är tillagda av redaktionen och är inte hämtade från en automatisk källefeed.</p>
                <div className="grid grid-auto">{curated.map((e) => <EventCard key={e.id} event={e} />)}</div>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  );
}
