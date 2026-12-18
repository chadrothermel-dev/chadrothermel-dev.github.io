/**
 * Cloudflare Worker: Privacy-respecting edge visitor logger for chadrothermel-dev.github.io
 * Stores IP, City/Region/Country, ISP/Company (asOrganization), Browser/OS, Referrer, UTM, and events in D1.
 */

const ALLOWED_ORIGINS = new Set([
  'https://chadrothermel-dev.github.io',
  'http://localhost:5173',
  'http://127.0.0.1:4173',
  'http://127.0.0.1:5173',
]);

function corsHeaders(origin) {
  const allowed = origin && ALLOWED_ORIGINS.has(origin) ? origin : 'https://chadrothermel-dev.github.io';
  return {
    'Access-Control-Allow-Origin': allowed,
    'Access-Control-Allow-Credentials': 'true',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
}

function parseUserAgent(ua) {
  if (!ua) return { browser: 'Unknown', os: 'Unknown', device: 'Unknown' };

  let browser = 'Other';
  if (ua.includes('Edg/')) browser = 'Edge';
  else if (ua.includes('OPR/') || ua.includes('Opera')) browser = 'Opera';
  else if (ua.includes('Chrome/') && !ua.includes('Edg/')) browser = 'Chrome';
  else if (ua.includes('Firefox/')) browser = 'Firefox';
  else if (ua.includes('Safari/') && !ua.includes('Chrome/')) browser = 'Safari';
  else if (ua.includes('LinkedInApp')) browser = 'LinkedIn In-App';

  let os = 'Other';
  if (ua.includes('Windows NT')) os = 'Windows';
  else if (ua.includes('Mac OS X') && !ua.includes('iPhone') && !ua.includes('iPad')) os = 'macOS';
  else if (ua.includes('iPhone') || ua.includes('iPad')) os = 'iOS';
  else if (ua.includes('Android')) os = 'Android';
  else if (ua.includes('Linux')) os = 'Linux';

  const device = /Mobi|Android|iPhone|iPad/i.test(ua) ? 'Mobile/Tablet' : 'Desktop';
  return { browser, os, device };
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderDashboard(rows) {
  const uniqueIps = new Set(rows.map((r) => r.ip).filter(Boolean)).size;
  const pageViews = rows.filter((r) => r.event_type === 'page_view').length;
  const interactions = rows.length - pageViews;

  const tableRows = rows
    .map(
      (r) => `
      <tr>
        <td class="mono">${escapeHtml(r.created_at.replace('T', ' ').slice(0, 19))} UTC</td>
        <td class="mono highlight">${escapeHtml(r.ip || '—')}</td>
        <td>${escapeHtml(r.asn_org || '—')}</td>
        <td>${escapeHtml([r.city, r.region, r.country].filter(Boolean).join(', ') || '—')}</td>
        <td>${escapeHtml(`${r.browser} / ${r.os} (${r.device})`)}</td>
        <td><span class="badge">${escapeHtml(r.event_type || 'page_view')}</span> ${escapeHtml(r.path || '/')}</td>
        <td class="muted">${escapeHtml(r.utm_source ? `utm:${r.utm_source}` : '')} ${escapeHtml(r.referrer || 'Direct')}</td>
      </tr>`
    )
    .join('');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Portfolio Visitor Telemetry</title>
  <style>
    body { font-family: Inter, system-ui, sans-serif; background: #060b16; color: #e2e8f0; margin: 0; padding: 24px; }
    h1 { font-size: 20px; margin: 0 0 16px; color: #f8fafc; }
    .cards { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 20px; }
    .card { background: #0f172a; border: 1px solid #1e293b; border-radius: 12px; padding: 14px 18px; min-width: 150px; }
    .card .val { font-size: 22px; font-weight: 700; color: #38bdf8; font-family: ui-monospace, monospace; }
    .card .lbl { font-size: 12px; color: #94a3b8; margin-top: 4px; }
    .wrap { overflow-x: auto; border: 1px solid #1e293b; border-radius: 12px; background: #0b1222; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; text-align: left; }
    th, td { padding: 10px 12px; border-bottom: 1px solid #1e293b; vertical-align: top; }
    th { background: #0f172a; color: #94a3b8; font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; }
    tr:hover td { background: rgba(56, 189, 248, 0.05); }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; white-space: nowrap; }
    .highlight { color: #34d399; }
    .muted { color: #94a3b8; max-width: 260px; word-break: break-word; }
    .badge { display: inline-block; padding: 2px 7px; border-radius: 6px; font-size: 11px; font-family: ui-monospace, monospace; background: rgba(56, 189, 248, 0.14); color: #7dd3fc; border: 1px solid rgba(56, 189, 248, 0.3); }
  </style>
</head>
<body>
  <h1>chadrothermel-dev.github.io — Visitor Telemetry (Latest ${rows.length})</h1>
  <div class="cards">
    <div class="card"><div class="val">${uniqueIps}</div><div class="lbl">Unique IPs</div></div>
    <div class="card"><div class="val">${pageViews}</div><div class="lbl">Page Views</div></div>
    <div class="card"><div class="val">${interactions}</div><div class="lbl">Interactions</div></div>
  </div>
  <div class="wrap">
    <table>
      <thead>
        <tr>
          <th>Timestamp</th>
          <th>IP Address</th>
          <th>ISP / Company</th>
          <th>Location</th>
          <th>Browser / OS</th>
          <th>Event &amp; Path</th>
          <th>Referrer / UTM</th>
        </tr>
      </thead>
      <tbody>${tableRows || '<tr><td colspan="7">No visits recorded yet.</td></tr>'}</tbody>
    </table>
  </div>
</body>
</html>`;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin');

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    if (request.method === 'POST' && url.pathname === '/hit') {
      let body = {};
      try {
        body = await request.json();
      } catch {
        // Ignore malformed body
      }

      const ua = request.headers.get('User-Agent') || '';
      const { browser, os, device } = parseUserAgent(ua);
      const cf = request.cf || {};
      const ip = request.headers.get('CF-Connecting-IP') || '';

      await env.DB.prepare(
        `INSERT INTO visits (
          created_at, ip, city, region, country, asn_org,
          browser, os, device, user_agent, referrer, utm_source,
          path, event_type, screen
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
        .bind(
          new Date().toISOString(),
          ip,
          cf.city || '',
          cf.region || '',
          cf.country || '',
          cf.asOrganization || '',
          browser,
          os,
          device,
          ua.slice(0, 400),
          String(body.referrer || '').slice(0, 300),
          String(body.utm_source || '').slice(0, 100),
          String(body.path || '/').slice(0, 200),
          String(body.event_type || 'page_view').slice(0, 60),
          String(body.screen || '').slice(0, 40)
        )
        .run();

      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json', ...corsHeaders(origin) },
      });
    }

    if (request.method === 'GET' && url.pathname === '/stats') {
      const authHeader = request.headers.get('Authorization') || '';
      const bearer = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';
      const key = url.searchParams.get('key') || bearer;

      if (!env.ADMIN_TOKEN || key !== env.ADMIN_TOKEN) {
        return new Response('Unauthorized', { status: 401 });
      }

      const { results } = await env.DB.prepare(
        `SELECT * FROM visits ORDER BY id DESC LIMIT 200`
      ).all();

      if (url.searchParams.get('format') === 'json') {
        return new Response(JSON.stringify(results, null, 2), {
          headers: { 'Content-Type': 'application/json' },
        });
      }

      return new Response(renderDashboard(results || []), {
        headers: { 'Content-Type': 'text/html; charset=utf-8' },
      });
    }

    return new Response('Not Found', { status: 404 });
  },
};
