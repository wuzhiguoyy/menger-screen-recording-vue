import fs from 'node:fs'
import path from 'node:path'

// IndexNow requires the key to live in a public URL named /<key>.txt.
// The key file is in public/, so Vite copies it to dist/ and the live site root.
const root = process.cwd()
const publicDir = path.join(root, 'public')
const keyFiles = fs.readdirSync(publicDir).filter((name) => /^[a-f0-9]{32}\.txt$/i.test(name))
if (keyFiles.length !== 1) {
  console.error('Expected exactly one 32-hex IndexNow key file in public/, found:', keyFiles)
  process.exit(1)
}
const key = keyFiles[0].replace(/\.txt$/i, '')
const keyLocation = `https://mengpc.com/${keyFiles[0]}`
const sitemapFile = path.join(root, 'dist', 'sitemap.xml')
if (!fs.existsSync(sitemapFile)) {
  console.error('dist/sitemap.xml not found. Run the build first.')
  process.exit(1)
}
const sitemap = fs.readFileSync(sitemapFile, 'utf8')
let urlList = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim()).filter(Boolean)
// Default: submit homepage + all guides (reliable first batch); --all submits every sitemap URL.
if (!process.argv.includes('--all')) {
  urlList = urlList.filter((u) => u === 'https://mengpc.com/' || u === 'https://mengpc.com/guides' || u.startsWith('https://mengpc.com/guides/'))
}
if (!urlList.length) {
  console.error('No URLs to submit.')
  process.exit(1)
}
const endpoint = 'https://api.indexnow.org/indexnow'
const response = await fetch(endpoint, {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: 'mengpc.com', key, keyLocation, urlList }),
  signal: AbortSignal.timeout(30000),
})
console.log(`IndexNow ${response.status} ${response.statusText}; submitted ${urlList.length} URLs; keyLocation=${keyLocation}`)
for (const url of urlList) console.log(' -', url)
if (!response.ok) {
  console.error((await response.text()).slice(0, 500))
  process.exit(1)
}
