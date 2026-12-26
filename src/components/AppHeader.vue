<script setup>
import { ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { NAV, DOWNLOAD_URL, asset } from '../site'

const open = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => { open.value = false })
</script>

<template>
  <header class="topbar">
    <div class="container header-inner">
      <RouterLink to="/" class="brand" aria-label="猛贰录屏 首页">
        <img :src="asset('brand/cloud-hand-mark.png')" width="46" height="46" alt="猛贰录屏商标（云朵手指）" />
        <span class="brand-text"><strong>猛贰录屏</strong><small>MENGER SCREEN RECORDER</small></span>
      </RouterLink>
      <button class="menu-toggle" type="button" :aria-expanded="open" aria-label="打开或关闭导航菜单" @click="open = !open">☰</button>
      <nav class="main-nav" :class="{ open }" aria-label="主导航">
        <RouterLink v-for="item in NAV" :key="item.to" :to="item.to">{{ item.label }}</RouterLink>
        <a class="btn btn-primary btn-sm nav-download" :href="DOWNLOAD_URL" download>下载 Windows 版</a>
      </nav>
    </div>
  </header>
</template>