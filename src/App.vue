<script setup>
import { useHead } from '@unhead/vue'
import { RouterView } from 'vue-router'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import { onMounted, onBeforeUnmount } from 'vue'
import { SITE_URL } from './site'
import { installDownloadTracking } from './downloadTracking'

useHead({
  htmlAttrs: { lang: 'zh-CN' },
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        '@id': SITE_URL + '/#organization',
        name: '猛贰录屏',
        url: SITE_URL + '/',
        logo: SITE_URL + '/brand/cloud-hand-logo.png',
        sameAs: ['https://gitee.com/wuzhiguo/menger-screen-recording'],
      }),
    },
  ],
})
onMounted(() => { window.__stopDownloadTracking = installDownloadTracking() })
onBeforeUnmount(() => { if (window.__stopDownloadTracking) window.__stopDownloadTracking() })
</script>

<template>
  <a class="skip-link" href="#main-content">跳到主要内容</a>
  <AppHeader />
  <main id="main-content">
    <RouterView />
  </main>
  <AppFooter />
</template>