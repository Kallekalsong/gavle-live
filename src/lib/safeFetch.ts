// Resilient fetch helper with timeout + retry for our own data and public APIs.

export interface SafeFetchOptions extends RequestInit {
  timeoutMs?: number;
  retries?: number;
}

export async function safeFetch(url: string, options: SafeFetchOptions = {}): Promise<Response> {
  const { timeoutMs = 12000, retries = 1, ...init } = options;
  let lastError: unknown;

  for (let attempt = 0; attempt <= retries; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    // merge caller signal
    const callerSignal = init.signal;
    const onAbort = () => controller.abort();
    if (callerSignal) {
      if (callerSignal.aborted) controller.abort();
      else callerSignal.addEventListener('abort', onAbort, { once: true });
    }
    try {
      const res = await fetch(url, { ...init, signal: controller.signal });
      clearTimeout(timer);
      if (callerSignal) callerSignal.removeEventListener('abort', onAbort);
      if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText} for ${url}`);
      return res;
    } catch (err) {
      clearTimeout(timer);
      if (callerSignal) callerSignal.removeEventListener('abort', onAbort);
      lastError = err;
      if (attempt < retries) await new Promise((r) => setTimeout(r, 400 * (attempt + 1)));
    }
  }
  throw lastError instanceof Error ? lastError : new Error(`Failed to fetch ${url}`);
}

export async function fetchJson<T>(url: string, options: SafeFetchOptions = {}): Promise<T> {
  const res = await safeFetch(url, { headers: { Accept: 'application/json', ...(options.headers ?? {}) }, ...options });
  return (await res.json()) as T;
}

/** Build a URL relative to the Vite base (works on GitHub Pages sub-path). */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : base + '/';
  const p = path.startsWith('/') ? path.slice(1) : path;
  return normalizedBase + p;
}
