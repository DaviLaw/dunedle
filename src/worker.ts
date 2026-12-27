interface D1PreparedStatementLike {
  bind(...values: unknown[]): D1PreparedStatementLike;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
  first<T = Record<string, unknown>>(): Promise<T | null>;
}

interface D1DatabaseLike {
  prepare(query: string): D1PreparedStatementLike;
}

interface AssetsFetcherLike {
  fetch(request: Request): Promise<Response>;
}

interface WorkerEnv {
  DB: D1DatabaseLike;
  ASSETS: AssetsFetcherLike;
}

type ValidMode = 'classic' | 'quote' | 'portrait';

const VALID_MODES = new Set<ValidMode>(['classic', 'quote', 'portrait']);
const DATE_KEY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function getServerUtcDate(): string {
  return new Date().toISOString().slice(0, 10);
}

function jsonResponse(
  body: unknown,
  status = 200,
  cacheControl = 'no-store'
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': cacheControl,
    },
  });
}

async function handleGetSolves(url: URL, env: WorkerEnv): Promise<Response> {
  const requestedDate = url.searchParams.get('date');
  const dateKey = requestedDate ?? getServerUtcDate();

  if (!DATE_KEY_PATTERN.test(dateKey)) {
    return jsonResponse(
      { error: 'Invalid date parameter. Expected YYYY-MM-DD.' },
      400
    );
  }

  const { results } = await env.DB.prepare(
    'SELECT mode, count FROM daily_solves WHERE date = ?'
  )
    .bind(dateKey)
    .all<{ mode: string; count: number }>();

  const counts: Record<ValidMode, number> = {
    classic: 0,
    quote: 0,
    portrait: 0,
  };

  for (const row of results) {
    if (
      row.mode === 'classic' ||
      row.mode === 'quote' ||
      row.mode === 'portrait'
    ) {
      counts[row.mode] = Number(row.count) || 0;
    }
  }

  return jsonResponse(counts, 200, 'public, max-age=15');
}

async function handlePostSolve(
  request: Request,
  env: WorkerEnv
): Promise<Response> {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ error: 'Invalid JSON body.' }, 400);
  }

  const mode =
    payload && typeof payload === 'object' && 'mode' in payload
      ? (payload as { mode: unknown }).mode
      : null;

  if (typeof mode !== 'string' || !VALID_MODES.has(mode as ValidMode)) {
    return jsonResponse(
      { error: 'Invalid mode. Expected "classic", "quote", or "portrait".' },
      400
    );
  }

  // Always use server UTC date — never trust client clock/date
  const serverUtcDate = getServerUtcDate();

  const row = await env.DB.prepare(
    'INSERT INTO daily_solves (date, mode, count) VALUES (?, ?, 1) ON CONFLICT(date, mode) DO UPDATE SET count = count + 1 RETURNING count'
  )
    .bind(serverUtcDate, mode)
    .first<{ count: number }>();

  return jsonResponse({ count: Number(row?.count) || 1 }, 200, 'no-store');
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/solves') {
      try {
        if (request.method === 'GET') {
          return await handleGetSolves(url, env);
        }
        if (request.method === 'POST') {
          return await handlePostSolve(request, env);
        }
        return jsonResponse({ error: 'Method not allowed.' }, 405);
      } catch (err) {
        console.error('D1 /api/solves error:', err);
        return jsonResponse({ error: 'Internal server error.' }, 500);
      }
    }

    if (url.pathname.startsWith('/api/')) {
      return jsonResponse({ error: 'Not found.' }, 404);
    }

    return env.ASSETS.fetch(request);
  },
};
