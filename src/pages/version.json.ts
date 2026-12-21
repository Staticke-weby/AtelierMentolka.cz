import type { APIRoute } from 'astro';
import { BUILD_ID } from '../lib/site';

/**
 * Verze aktuálního buildu – klient (`src/scripts/main.ts`) ji porovnává s `data-build-id`
 * v HTML a po novém nasazení stránku sám načte znovu (bez nutnosti tvrdého F5).
 */
export const GET: APIRoute = () =>
  new Response(JSON.stringify({ buildId: BUILD_ID }), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
