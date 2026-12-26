// Minimal Worker: serve the official ByteDance/Toutiao verification file at its exact
// .html URL without the Workers Static Assets auto-trailing-slash 307 redirect.
// All other requests continue to be served by the built vite-ssg assets.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Safety net in case the zone-level Redirect Rule does not run first.
    if (url.hostname === 'www.mengpc.com') {
      url.protocol = 'https:';
      url.hostname = 'mengpc.com';
      return Response.redirect(url.toString(), 301);
    }

    if (url.pathname === '/ByteDanceVerify.html') {
      return new Response('dVti30d8g4O1z8aYD/KI', {
        status: 200,
        headers: {
          'content-type': 'text/html; charset=utf-8',
          'cache-control': 'no-store',
        },
      });
    }

    return env.ASSETS.fetch(request);
  },
};