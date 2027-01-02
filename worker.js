const REMOVED_PRIVATE_SCREENSHOTS = new Set([
  '/screenshots/screenshot-annotated.webp',
  '/screenshots/facecam.webp',
  '/screenshots/playback.webp',
  '/screenshots/settings.webp',
]);
// Cloudflare Worker for mengpc.com: verification files, www redirect, and own-domain downloads.
const verificationFiles = {
  "/google30568a9615270688.html": "google-site-verification: google30568a9615270688.html",
  '/ByteDanceVerify.html': 'dVti30d8g4O1z8aYD/KI',
  '/baidu_verify_codeva-IEzug1LQdO.html': '59bf944ee7486645776c98a08b4e6ad0',
  '/baidu_verify_codeva-6AfG4aWQ4A.html': '7e4181684353d45934650d23db0620d3',
};
const RELEASE_BASE = 'https://github.com/wuzhiguoyy/menger-screen-recording-vue/releases/download/v0.8.2/';
const DOWNLOAD_FILES = new Set([
  'MengErRecorder-Setup-0.8.2.exe',
  'MengErRecorder-Setup-0.8.2.exe.sha256',
]);
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    // Same-origin JSON proxy for the public app version policy. The website reads this
    // dynamically, so a release policy change does not require editing a version number.
    if (url.pathname === '/api/app-version') {
      try {
        const upstream = await fetch('https://nebu.nat100.top/menger/api/app/version?platform=windows-x64', {
          headers: { accept: 'application/json' },
          cf: { cacheTtl: 60, cacheEverything: true },
        });
        if (!upstream.ok) return new Response(JSON.stringify({ error: 'version_unavailable' }), { status: 502, headers: { 'content-type': 'application/json; charset=utf-8' } });
        const body = await upstream.text();
        return new Response(body, { status: 200, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=60, stale-while-revalidate=300' } });
      } catch (e) {
        return new Response(JSON.stringify({ error: 'version_unavailable' }), { status: 502, headers: { 'content-type': 'application/json; charset=utf-8' } });
      }
    }
    if (REMOVED_PRIVATE_SCREENSHOTS.has(url.pathname)) return new Response('Not Found', { status: 404, headers: { 'cache-control': 'no-store' } });
    if (Object.prototype.hasOwnProperty.call(verificationFiles, url.pathname)) {
      return new Response(verificationFiles[url.pathname], { status: 200, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
    }
    if (url.hostname === 'www.mengpc.com') {
      url.protocol = 'https:'; url.hostname = 'mengpc.com';
      return Response.redirect(url.toString(), 301);
    }
    if (url.pathname.startsWith('/menger/api/downloads/')) {
      const target = 'https://nebu.nat100.top' + url.pathname + url.search;
      return fetch(new Request(target, request));
    }
    if (url.pathname.startsWith('/downloads/')) {
      const name = url.pathname.slice('/downloads/'.length);
      if (DOWNLOAD_FILES.has(name)) {
        if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'GET, HEAD' } });
        const headers = new Headers();
        const range = request.headers.get('Range');
        if (range) headers.set('Range', range);
        let upstream;
        try {
          upstream = await fetch(RELEASE_BASE + name, { method: request.method, headers, redirect: 'follow' });
        } catch (e) {
          return new Response('Download temporarily unavailable. Please retry from https://mengpc.com/download', { status: 502 });
        }
        if (!upstream.ok && upstream.status !== 206) return upstream;
        const out = new Headers(upstream.headers);
        out.delete('set-cookie');
        if (request.method === 'GET') out.set('content-disposition', 'attachment; filename="' + name + '"');
        return new Response(upstream.body, { status: upstream.status, headers: out });
      }
    }
    return env.ASSETS.fetch(request);
  },
};
