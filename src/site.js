export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://mengpc.com').replace(/\/+$/, '')
export const BASE = import.meta.env.BASE_URL || '/'
export const asset = (path) => BASE.replace(/\/$/, '/') + String(path).replace(/^\//, '')
export const canonical = (path = '/') => new URL(String(path).replace(/^\//, ''), SITE_URL + '/').toString()
export const absUrl = (path = '/') => SITE_URL + '/' + String(path).replace(/^\//, '')

export const DOWNLOAD_FILE = 'downloads/MengErRecorder-Setup-0.8.2.exe'
export const DOWNLOAD_URL = SITE_URL + '/' + DOWNLOAD_FILE
export const DOWNLOAD_NAME = 'MengErRecorder-Setup-0.8.2.exe'
export const DOWNLOAD_SIZE = '约 152 MB'
export const DOWNLOAD_SHA256 = 'C3A9D22241A2238287CC73CE1582FA4C06BC6C9BA690FB0B386FEA02042BCB16'

export const NAV = [
  { to: '/', label: '首页' },
  { to: '/features', label: '功能' },
  { to: '/cloud-editing', label: '云剪辑' },
  { to: '/guides', label: '教程' },
  { to: '/download', label: '下载' },
  { to: '/faq', label: '常见问题' },
]