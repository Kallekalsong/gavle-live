import { Link } from 'react-router-dom';
import { CalendarDays, MapPin, ArrowRight, BadgeCheck } from 'lucide-react';
import { EmptyState } from './ui/states';
import { formatDateShort } from '@/lib/format';
import type { LocalEvent } from '@/types';

function EventCardBody({ event }: { event: LocalEvent }) {
  const inner = (
    <>
      <div className="event-date">
        <CalendarDays size={18} aria-hidden="true" />
        <span>{event.date ? formatDateShort(event.date) : (event.dateText ? 'Se källa' : 'Datum okänt')}</span>
      </div>
      <div className="event-body">
        <h4 className="event-title">{event.title}</h4>
        {event.location && <p className="event-location"><MapPin size={14} aria-hidden="true" /> {event.location}</p>}
        {event.dateText && <p className="event-time">{event.dateText}</p>}
      </div>
      <span className="event-verified" title={event.verification === 'verified' ? 'Verifierad källa' : 'Manuellt kurerat'}>
        <BadgeCheck size={15} aria-hidden="true" /> {event.verification === 'verified' ? 'Verifierat' : 'Kurerat'}
      </span>
    </>
  );
  if (!event.link) return <div className="event-card">{inner}</div>;
  return <a className="event-card" href={event.link} target="_blank" rel="noopener noreferrer">{inner}</a>;
}

export default function EventsWidget({ events, limit = 4 }: { events: LocalEvent[]; limit?: number }) {
  if (!events || events.length === 0) {
    return <EmptyState title="Inga kommande event just nu" message="Kom tillbaka snart. Event hämtas från Gävle kommuns kalender." action={<Link className="btn btn-secondary btn-sm" to="/events">Till eventkalendern</Link>} />;
  }

  return (
    <div className="events-widget">
      <ul className="event-list">
        {events.slice(0, limit).map((event) => (
          <li key={event.id} className="event-item">
            <EventCardBody event={event} />
          </li>
        ))}
      </ul>
      <Link to="/events" className="widget-link">Alla event <ArrowRight size={15} aria-hidden="true" /></Link>
    </div>
  );
}
