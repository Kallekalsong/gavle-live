import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';

export function SearchBox({
  placeholder = 'Sök i Gävle Live…',
  className = '',
  compact = false,
}: {
  placeholder?: string;
  className?: string;
  compact?: boolean;
}) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : '/search');
  }

  return (
    <form role="search" onSubmit={onSubmit} className={`search-box ${compact ? 'compact' : ''} ${className}`}>
      <label htmlFor={compact ? 'header-search' : 'hero-search'} className="sr-only">Sök</label>
      <Search size={18} aria-hidden="true" className="search-icon" />
      <input
        id={compact ? 'header-search' : 'hero-search'}
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        aria-label="Sök"
      />
      <button type="submit" className="search-submit" aria-label="Sök">Sök</button>
    </form>
  );
}
