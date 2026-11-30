import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { EmptyState } from './ui/states';
import { formatDate, relativeTime } from '@/lib/format';
import type { NewsItem } from '@/types';

export default function NewsWidget({ news, limit = 4 }: { news: NewsItem[]; limit?: number }) {
  if (!news || news.length === 0) {
    return <EmptyState title="Inga nyheter just nu" message="Nyhetsflödena kunde inte laddas. Försök igen senare." />;
  }

  return (
    <div className="news-widget">
      <ul className="news-list">
        {news.slice(0, limit).map((item) => (
          <li key={item.id} className="news-item">
            <a className="news-card" href={item.link} target="_blank" rel="noopener noreferrer">
              <div className="news-meta">
                <span className="badge badge-muted">{item.source}</span>
                {item.pubDate && <time dateTime={item.pubDate}>{formatDate(item.pubDate, { day: 'numeric', month: 'short', year: 'numeric' })} · {relativeTime(item.pubDate)}</time>}
              </div>
              <h4 className="news-title">{item.title}</h4>
              {item.excerpt && <p className="news-excerpt">{item.excerpt}</p>}
              <span className="news-read">Läs mer <ExternalLink size={14} aria-hidden="true" /></span>
            </a>
          </li>
        ))}
      </ul>
      <Link to="/news" className="widget-link">Alla nyheter <ArrowRight size={15} aria-hidden="true" /></Link>
    </div>
  );
}
