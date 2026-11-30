import { Link } from 'react-router-dom';
import { AlertTriangle, Info, Clock, MapPin, ArrowRight } from 'lucide-react';
import { EmptyState } from './ui/states';
import { formatDateTime } from '@/lib/format';
import type { TrafficIncident } from '@/types';

const sevClass = (s: TrafficIncident['severity']) => (s === 'alert' ? 'badge-error' : s === 'warning' ? 'badge-warning' : 'badge-info');

export default function TrafficWidget({ incidents, limit = 4 }: { incidents: TrafficIncident[]; limit?: number }) {
  if (!incidents || incidents.length === 0) {
    return <EmptyState title="Inga kända trafikstörningar" message="Just nu finns inga rapporterade trafikhändelser att visa. Se alltid Trafikverkets karta för aktuell läge." action={<Link className="btn btn-secondary btn-sm" to="/traffic">Till trafiksidan</Link>} />;
  }

  return (
    <div className="traffic-widget">
      <ul className="traffic-list">
        {incidents.slice(0, limit).map((item) => (
          <li key={item.id} className={`traffic-item ${item.severity}`}>
            <span className="traffic-icon" aria-hidden="true">{item.severity === 'info' ? <Info size={18} /> : <AlertTriangle size={18} />}</span>
            <div className="traffic-body">
              <div className="traffic-head">
                <h4>{item.title}</h4>
                <span className={`badge ${sevClass(item.severity)}`}>{item.severity === 'alert' ? 'Allvarlig' : item.severity === 'warning' ? 'Varning' : 'Info'}</span>
              </div>
              {item.location && <p className="traffic-location"><MapPin size={14} aria-hidden="true" /> {item.location}</p>}
              {item.description && <p className="traffic-desc">{item.description}</p>}
              <p className="traffic-meta">
                {item.roadNumber && <span>Väg {item.roadNumber}</span>}
                {item.startTime && <span><Clock size={13} aria-hidden="true" /> {formatDateTime(item.startTime)}</span>}
                {item.webLink && <a href={item.webLink} target="_blank" rel="noopener noreferrer">Läs mer</a>}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <Link to="/traffic" className="widget-link">Alla trafikhändelser <ArrowRight size={15} aria-hidden="true" /></Link>
    </div>
  );
}
