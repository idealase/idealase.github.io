import type { APIRoute } from 'astro';
import { publicManifest } from '../lib/sites';

// Read by the shared <sandford-bar> header on every listed site.
export const GET: APIRoute = () =>
  new Response(JSON.stringify(publicManifest(), null, 1), {
    headers: { 'Content-Type': 'application/json' },
  });
