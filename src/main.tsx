import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from './App';
import { ThemeProvider } from './theme/ThemeContext';

// styles
import './styles/global.css';
import './styles/header.css';
import './styles/footer.css';
import './styles/hero.css';
import './styles/dashboard.css';
import './styles/search.css';
import './styles/weather-page.css';
import './styles/events-page.css';
import './styles/traffic-page.css';
import './styles/news-page.css';
import './styles/about-page.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 5 * 60_000,
      retry: 1,
    },
  },
});

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Failed to find root element');

createRoot(rootElement).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </QueryClientProvider>
  </StrictMode>,
);
