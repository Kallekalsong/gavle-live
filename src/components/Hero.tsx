import { useState } from 'react';
import { Calendar, MapPin } from 'lucide-react';
import { SearchBox } from './SearchBox';
import { capitalize } from '@/lib/format';

export default function Hero() {
  const [today] = useState(() => capitalize(new Date().toLocaleDateString('sv-SE', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })));

  return (
    <section className="hero" aria-label="Välkommen">
      <div className="container hero-inner">
        <p className="hero-eyebrow"><MapPin size={15} aria-hidden="true" /> Gävle, Sverige</p>
        <h1 className="hero-title">
          Välkommen till <span className="hero-accent">Gävle Live</span>
        </h1>
        <p className="hero-lead">
          Din samlade lokal informationsplattform. Aktuellt väder från SMHI, kommande event, trafikläge och nyheter från Gävle och regionen.
        </p>
        <div className="hero-meta">
          <span><Calendar size={16} aria-hidden="true" /> {today}</span>
        </div>
        <div className="hero-search"><SearchBox placeholder="Sök event, nyheter, sidor…" /></div>
      </div>
    </section>
  );
}
