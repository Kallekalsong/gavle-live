import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="page state" style={{ minHeight: '60vh', display: 'grid', placeItems: 'center', paddingTop: 'var(--space-12)' }}>
      <div>
        <Compass className="state-icon" aria-hidden="true" style={{ width: 56, height: 56 }} />
        <p className="state-title" style={{ fontSize: '1.6rem' }}>Sidan hittades inte</p>
        <p className="state-message">Länken kan vara fel eller sidan har flyttats.</p>
        <div className="state-action"><Link className="btn btn-primary" to="/">Till startsidan</Link></div>
      </div>
    </div>
  );
}
