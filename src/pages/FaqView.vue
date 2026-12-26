<script setup>
import { RouterLink } from 'vue-router'
import { usePageHead } from '../usePageHead'
import { faqs } from '../content'
import { SITE_URL } from '../site'
import CtaBand from '../components/CtaBand.vue'

usePageHead({
  title: '常见问题 - 猛贰录屏 Windows 录屏软件 FAQ',
  description: '猛贰录屏常见问题：支持的系统、安装包双击安装、游客 2 分钟限制、登录后无水印、20GB 云盘配额、系统声音与麦克风、Facecam 美颜、截图标注、云剪辑和分享链接。',
  path: '/faq',
  keywords: '猛贰录屏常见问题,录屏软件怎么用,录屏安装包,无水印录屏,20GB云盘,录屏游客限制,系统声音录制,Facecam设置,录屏分享链接,SmartScreen未知发布者',
  schema: [
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: '首页', item: SITE_URL + '/' },
      { '@type': 'ListItem', position: 2, name: '常见问题', item: SITE_URL + '/faq' },
    ] },
  ],
})
</script>

<template>
  <section class="page-hero">
    <div class="container">
      <nav class="breadcrumb" aria-label="面包屑导航"><RouterLink to="/">首页</RouterLink> / 常见问题</nav>
      <span class="eyebrow">FAQ</span>
      <h1>常见问题</h1>
      <p>关于下载、安装、录屏、云盘、隐私和云端剪辑的常见疑问。</p>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="faq-list">
        <details v-for="(f, i) in faqs" :key="f.q" class="faq-item" :open="i === 0">
          <summary>{{ f.q }}</summary><div class="answer">{{ f.a }}</div>
        </details>
      </div>
      <p style="text-align:center;margin-top:30px"><RouterLink class="btn btn-primary btn-lg" to="/download">去下载 Windows 安装包 →</RouterLink></p>
    </div>
  </section>
  <CtaBand />
</template>