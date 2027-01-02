import fs from 'node:fs'
import path from 'node:path'

// Single source of truth: the public app version policy, not a number in the website source.
// Run automatically by `npm/pnpm build`; if the network is unavailable, keep the previous snapshot.
const root = process.cwd()
const outFile = path.join(root, 'src', 'app-meta.generated.json')
const apiUrl = process.env.APP_VERSION_API || 'https://nebu.nat100.top/menger/api/app/version?platform=windows-x64'
const downloadUrl = process.env.APP_DOWNLOAD_URL || 'https://nebu.nat100.top/menger-site/downloads/MengErRecorder-Setup.exe'

let previous = null
try { previous = JSON.parse(fs.readFileSync(outFile, 'utf8')) } catch { /* first build */ }

try {
  const response = await fetch(apiUrl, { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(20000) })
  if (!response.ok) throw new Error(`version API HTTP ${response.status}`)
  const payload = await response.json()
  const policy = payload?.policy
  if (!policy?.latest_version || !policy?.download_sha256) throw new Error('version API returned no latest_version/download_sha256')

  let sizeBytes = Number(previous?.sizeBytes || 0)
  try {
    const head = await fetch(downloadUrl, { method: 'HEAD', signal: AbortSignal.timeout(20000) })
    const length = Number(head.headers.get('content-length') || 0)
    if (head.ok && length > 0) sizeBytes = length
  } catch (error) {
    console.warn('[app-meta] download HEAD failed; keeping previous size:', error.message)
  }
  if (!sizeBytes) throw new Error('could not determine installer size')

  const next = {
    version: policy.latest_version,
    sha256: policy.download_sha256,
    downloadName: policy.download_name || previous?.downloadName || 'MengErRecorder-Setup.exe',
    downloadUrl,
    sizeBytes,
    fetchedAt: new Date().toISOString(),
    source: apiUrl,
  }
  fs.writeFileSync(outFile, JSON.stringify(next, null, 2) + '\n', 'utf8')
  console.log(`[app-meta] v${next.version} ${sizeBytes} bytes sha256=${next.sha256.slice(0, 12)}…`)
} catch (error) {
  if (!previous?.version) throw error
  console.warn('[app-meta] sync failed; using last generated snapshot:', error.message)
}
