import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const dist = path.join(root, 'dist')
function fileEnv(key) {
  const f = path.join(root, '.env')
  if (!fs.existsSync(f)) return ''
  const line = fs.readFileSync(f, 'utf8').split(/\r?\n/).find((l) => l.trim().startsWith(key + '='))
  return line ? line.slice(line.indexOf('=') + 1).trim().replace(/^['"]|['"]$/g, '') : ''
}
const env = (k) => process.env[k] || fileEnv(k)
const siteUrl = (env('VITE_SITE_URL') || 'https://mengpc.com').replace(/\/+$/, '')
const basePath = new URL(siteUrl).pathname.replace(/\/+$/, '') + '/'
const pageList = [
  ['', '1.0', 'daily'], ['features', '0.9', 'weekly'], ['guides', '0.9', 'weekly'],
  ['guides/how-to-screen-record-windows', '0.8', 'monthly'], ['guides/screen-record-with-sound', '0.8', 'monthly'],
  ['guides/screen-record-with-camera-facecam', '0.8', 'monthly'], ['guides/record-edit-and-share', '0.8', 'monthly'],
  ['guides/how-to-choose-screen-recorder', '0.8', 'monthly'], ['guides/web-screen-recorder-without-install', '0.8', 'monthly'],
  ['guides/self-media-screen-recording', '0.8', 'monthly'], ['cloud-editing', '0.9', 'weekly'],
  ['guides/game-screen-recording', '0.8', 'monthly'],
  ['guides/course-recording', '0.8', 'monthly'],
  ['guides/meeting-recording', '0.8', 'monthly'],
  ['guides/watermark-free-screen-recording', '0.8', 'monthly'],
  ['guides/free-screen-recorder-windows', '0.9', 'monthly'],
  ['guides/screen-recording-quality-fps', '0.8', 'monthly'],
  ['guides/screen-recording-lag-fix', '0.8', 'monthly'],
  ['download', '0.9', 'weekly'], ['faq', '0.8', 'monthly'], ['privacy', '0.3', 'yearly'], ['terms', '0.3', 'yearly'],
]
const lastmod = new Date().toISOString().slice(0, 10)
const urls = pageList.map(([p, priority, freq]) =>
  `  <url>\n    <loc>${siteUrl}/${p}${p ? '' : ''}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`).join('\n')
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`)
fs.writeFileSync(path.join(dist, 'site.webmanifest'), JSON.stringify({
  name: '猛贰录屏', short_name: '猛贰录屏', description: 'Windows 高清录屏 + 云盘 + 云剪辑',
  start_url: basePath, scope: basePath, display: 'standalone', background_color: '#071720', theme_color: '#071720',
  icons: [{ src: basePath + 'apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
}, null, 2))
// Optional webmaster verification meta injection (Bing msvalidate.01, Google site-verification).
const bing = env('BING_SITE_VERIFICATION')
const google = env('GOOGLE_SITE_VERIFICATION')
for (const name of fs.readdirSync(dist).filter((n) => n.endsWith('.html'))) {
  let html = fs.readFileSync(path.join(dist, name), 'utf8')
  if (bing && !html.includes('name="msvalidate.01"')) html = html.replace('</head>', `<meta name="msvalidate.01" content="${bing}">\n</head>`)
  if (google && !html.includes('name="google-site-verification"')) html = html.replace('</head>', `<meta name="google-site-verification" content="${google}">\n</head>`)
  fs.writeFileSync(path.join(dist, name), html)
}
fs.writeFileSync(path.join(dist, '404.html'), `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>页面未找到 - 猛贰录屏</title><style>body{font-family:"Microsoft YaHei",sans-serif;background:#071720;color:#e9f6fa;display:grid;place-items:center;min-height:100vh;margin:0}div{text-align:center;padding:24px}h1{font-size:64px;margin:0;color:#ff6a48}p{color:#a9c5cf}a{color:#fff;background:#ff5a36;padding:12px 24px;border-radius:999px;text-decoration:none;display:inline-block;margin-top:14px}</style></head><body><div><h1>404</h1><p>这个页面不在地图上，回到首页继续看看吧。</p><a href="${basePath}">返回猛贰录屏首页</a></div></body></html>`)
console.log('SEO files written:', siteUrl, 'pages', pageList.length, 'verification', Boolean(bing || google))
