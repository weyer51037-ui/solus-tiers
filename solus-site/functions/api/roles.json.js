// Serves your Google Sheet data at /api/roles.json, the address the mod already uses.
// Set SHEET_URL in Cloudflare: Settings > Variables and secrets (your Apps Script web app link).
export async function onRequest({ env }) {
  if (!env.SHEET_URL) return new Response('SHEET_URL is not set', { status: 500 });
  const r = await fetch(env.SHEET_URL, { redirect: 'follow', cf: { cacheTtl: 30, cacheEverything: true } });
  return new Response(await r.text(), {
    status: r.status,
    headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*', 'cache-control': 'public, max-age=30' }
  });
}
