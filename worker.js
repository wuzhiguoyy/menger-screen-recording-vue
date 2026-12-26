// Tiny Worker for verification files and www canonicalization.
// Workers Static Assets would 307 .html URLs to extensionless paths; search-engine
// ownership files must be served as-is at their exact .html URL (HTTP 200).
const verificationFiles = {
  '/ByteDanceVerify.html': 'dVti30d8g4O1z8aYD/KI',
  '/baidu_verify_codeva-IEzug1LQdO.html': '59bf944ee7486645776c98a08b4e6ad0',
  '/baidu_verify_codeva-6AfG4aWQ4A.html': '7e4181684353d45934650d23db0620d3',
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (Object.prototype.hasOwnProperty.call(verificationFiles, url.pathname)) {
      return new Response(verificationFiles[url.pathname], {
        status: 200,
        headers: {
          'content-type': 'text/html; charset=utf-8',
          'cache-control': 'no-store',
        },
      });
    }

    // Safety net in case the zone-level Redirect Rule does not run first.
    if (url.hostname === 'www.mengpc.com') {
      url.protocol = 'https:';
      url.hostname = 'mengpc.com';
      return Response.redirect(url.toString(), 301);
    }

    return env.ASSETS.fetch(request);
  },
};