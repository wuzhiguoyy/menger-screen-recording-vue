import { useHead } from '@unhead/vue'
import { SITE_URL, canonical } from './site'

/** Page-level SEO: title, description, canonical, OG/Twitter and JSON-LD blocks. */
export function usePageHead({ title, description, path = '/', keywords = '', schema = [] }) {
  const url = canonical(path)
  const image = SITE_URL + '/og-cover.png'
  useHead({
    title,
    meta: [
      { name: 'description', content: description },
      { name: 'keywords', content: keywords },
      { name: 'robots', content: 'index,follow,max-image-preview:large' },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: '猛贰录屏' },
      { property: 'og:locale', content: 'zh_CN' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:image', content: image },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: image },
    ],
    link: [
      { rel: 'canonical', href: url },
      { rel: 'alternate', hreflang: 'zh-CN', href: url },
    ],
    script: schema.map((obj) => ({ type: 'application/ld+json', innerHTML: JSON.stringify(obj) })),
  })
}