import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Rss, AlertTriangle } from 'lucide-react';
import { LoadingState, ErrorState, EmptyState } from '@/components/ui/states';
import { useNews } from '@/lib/queries';
import { sortNews } from '@/lib/news';
import { NEWS_SOURCES } from '@/lib/sources';
import { formatDate, relativeTime } from '@/lib/format';

export default function NewsPage() {
  const { data, isLoading, isError, error, refetch } = useNews();
  const [filter, setFilter] = useState<string>('all');

  const allSorted = useMemo(() => sortNews(data?.items ?? []), [data]);
  const sources = data?.sources ?? [];
  const filtered = filter === 'all' ? allSorted : allSorted.filter((n) => n.source === filter);

  return (
    <div className="page news-page">
      <div className="container">
        <nav aria-label="Brödsmula"><Link to="/" className="back-link"><ArrowLeft size={16} aria-hidden="true" /> Till startsidan</Link></nav>

        <header className="page-header">
          <h1>Lokala nyheter</h1>
          <p>Aktuella nyheter från Gävle och regionen. Samlade från offentliga RSS-flöden med källhänvisning och publiceringsdatum.</p>
        </header>

        {/* source filter */}
        <div className="news-filters" role="group" aria-label="Filtrera på källa">
          <button type="button" className={`chip ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>Alla källor</button>
          {sources.filter((s) => s.ok).map((s) => (
            <button key={s.name} type="button" className={`chip ${filter === s.name ? 'active' : ''}`} onClick={() => setFilter(s.name)}>{s.name}</button>
          ))}
        </div>

        {/* source status */}
        {sources.length > 0 && (
          <div className="news-sources" aria-label="Källstatus">
            {sources.map((s) => (
              <span key={s.name} className={`badge ${s.ok ? 'badge-success' : 'badge-warning'}`} title={s.error ?? ''}>
                {s.ok ? s.name + ` (${s.count})` : <><AlertTriangle size={11} aria-hidden="true" /> {s.name} otillgänglig</>}
              </span>
            ))}
          </div>
        )}

        {isLoading && <LoadingState message="Hämtar nyheter…" rows={4} />}
        {isError && <ErrorState title="Nyheter kunde inte hämtas" message={error instanceof Error ? error.message : 'Okänt fel'} onRetry={() => refetch()} />}

        {!isLoading && !isError && (
          filtered.length === 0 ? (
            <EmptyState title="Inga nyheter just nu" message="Inga artiklar hittades. Flödena kan tillfälligt vara otillgängliga." action={<button className="btn btn-secondary btn-sm" onClick={() => refetch()}>Försök igen</button>} />
          ) : (
            <div className="grid grid-auto" style={{ marginTop: 'var(--space-6)' }}>
              {filtered.map((item) => (
                <article key={item.id} className="card news-page-card">
                  <div className="news-meta">
                    <span className="badge badge-muted">{item.source}</span>
                    {item.pubDate && <time dateTime={item.pubDate}>{formatDate(item.pubDate, { day: 'numeric', month: 'long', year: 'numeric' })} · {relativeTime(item.pubDate)}</time>}
                  </div>
                  <h3 className="news-page-title">{item.title}</h3>
                  {item.excerpt && <p className="news-page-excerpt">{item.excerpt}</p>}
                  <a className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start', marginTop: 'auto' }} href={item.link} target="_blank" rel="noopener noreferrer">
                    Läs hos källan <ExternalLink size={13} aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          )
        )}

        <section className="weather-section" aria-labelledby="rss-heading">
          <h2 id="rss-heading" className="section-title"><Rss size={20} aria-hidden="true" style={{ display: 'inline', verticalAlign: '-3px' }} /> Följ via RSS</h2>
          <p className="section-subtitle">Lägg till dessa källor i din RSS-läsare. Ingen inloggning krävs.</p>
          <ul className="rss-list">
            {NEWS_SOURCES.map((s) => (
              <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a> <span className="rss-url">{s.url}</span></li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
