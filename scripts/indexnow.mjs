import fs from 'node:fs'
import path from 'node:path'

// IndexNow requires the key to live in a public URL named /<key>.txt.
// The key file is in public/, so Vite copies it to dist/ and the live site root.
const root = process.cwd()
const publicDir = path.join(root, 'public')
const keyFiles = fs.readdirSync(publicDir).filter((name) => /^[a-f0-9]{8,128}\.txt$/i.test(name))
const validKeyFiles = keyFiles.filter((name) => {
  const body = fs.readFileSync(path.join(publicDir, name), 'utf8').trim()
  return body === name.replace(/\.txt$/i, '')
})
for (const name of keyFiles.filter((name) => !validKeyFiles.includes(name))) {
  console.warn(`Ignoring ${name}: its content does not match the filename (not a valid IndexNow key file).`)
}
if (validKeyFiles.length !== 1) {
  console.error('Expected exactly one valid IndexNow key file (filename == content) in public/, found:', validKeyFiles)
  process.exit(1)
}
const keyFile = validKeyFiles[0]
const key = keyFile.replace(/\.txt$/i, '')
const keyLocation = `https://mengpc.com/${keyFile}`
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
