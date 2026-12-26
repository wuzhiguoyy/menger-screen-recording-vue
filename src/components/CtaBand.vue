<script setup>
import { RouterLink } from 'vue-router'
import { DOWNLOAD_URL } from '../site'
defineProps({
  title: { type: String, default: '准备好，把屏幕录下来了吗？' },
  text: { type: String, default: '下载猛贰录屏 Windows 安装包，双击安装，三分钟开始第一次高清录制。' },
})
</script>

<template>
  <section class="cta-band" aria-label="下载猛贰录屏">
    <div class="container cta-inner">
      <div>
        <h2>{{ title }}</h2>
        <p>{{ text }}</p>
      </div>
      <div class="cta-actions">
        <a class="btn btn-primary btn-lg" :href="DOWNLOAD_URL" download>立即下载 Windows 版</a>
        <RouterLink class="btn btn-ghost btn-lg" to="/faq">先看安装说明</RouterLink>
      </div>
    </div>
  </section>
</template>