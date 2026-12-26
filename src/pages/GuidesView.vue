<script setup>
import { RouterLink } from 'vue-router'
import { usePageHead } from '../usePageHead'
import { guides } from '../content'
import { SITE_URL } from '../site'
import CtaBand from '../components/CtaBand.vue'

const guideSchema = {
  '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Windows 录屏教程', url: SITE_URL + '/guides', inLanguage: 'zh-CN',
  hasPart: guides.map((g) => ({ '@type': 'Article', headline: g.title, url: SITE_URL + g.to, description: g.desc })),
}
usePageHead({
  title: 'Windows 录屏教程 - 电脑怎么录屏、录声音、带摄像头、剪辑分享｜猛贰录屏',
  description: 'Windows 电脑怎么录屏？这里整理 Windows 10/11 录屏教程：自带录屏怎么用、怎么录系统声音和麦克风、怎么加圆形摄像头人像、录完怎么剪辑与分享、录屏软件怎么选。',
  path: '/guides',
  keywords: 'Windows录屏教程,电脑怎么录屏,Windows怎么录屏,电脑录屏怎么录声音,录屏带摄像头,录屏怎么剪辑,录屏软件推荐,录屏软件怎么选',
  schema: [guideSchema, { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: '首页', item: SITE_URL + '/' }, { '@type': 'ListItem', position: 2, name: '录屏教程', item: SITE_URL + '/guides' }] }],
})
</script>

<template>
  <section class="page-hero">
    <div class="container">
      <nav class="breadcrumb" aria-label="面包屑导航"><RouterLink to="/">首页</RouterLink> / 录屏教程</nav>
      <span class="eyebrow">RECORDING GUIDES</span>
      <h1>Windows 录屏教程：从怎么录，到怎么剪</h1>
      <p>第一次在 Windows 上录屏？不知道系统自带录屏怎么开、录出来的视频为什么没声音、怎样把摄像头画面叠进去？下面这些教程从实际使用出发，一步步讲清楚。</p>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="feature-grid">
        <RouterLink v-for="g in guides" :key="g.to" :to="g.to" class="feature-card">
          <div class="icon-chip">{{ g.tag }}</div>
          <h2 style="font-size:21px;margin:0 0 8px;color:var(--ink)">{{ g.title }}</h2>
          <p>{{ g.desc }}</p>
          <p style="margin-top:12px;color:var(--accent);font-weight:700">阅读教程 →</p>
        </RouterLink>
      </div>
    </div>
  </section>
  <section class="section white">
    <div class="container prose" style="max-width:900px">
      <h2>用对关键词，找到你要的答案</h2>
      <p>如果你是第一次搜索，下面几个问题大概能代表多数人的需求：</p>
      <ul>
        <li><RouterLink to="/guides/how-to-screen-record-windows">Windows 11 怎么录屏</RouterLink>：系统自带 Game Bar 在哪里，怎么录全屏？</li>
        <li><RouterLink to="/guides/screen-record-with-sound">电脑录屏怎么录声音</RouterLink>：系统声音和麦克风能同时录吗？</li>
        <li><RouterLink to="/guides/screen-record-with-camera-facecam">录屏怎么带摄像头</RouterLink>：圆形人像小窗和 Facecam 美颜怎么开？</li>
        <li><RouterLink to="/guides/record-edit-and-share">录完的视频怎么剪辑</RouterLink>：不用装剪辑软件，在线剪完怎么分享？</li>
        <li><RouterLink to="/guides/how-to-choose-screen-recorder">录屏软件怎么选</RouterLink>：帧率、声音、摄像头、云盘、隐私要看哪些点？</li>
      </ul>
      <p>想直接试用，可以<RouterLink to="/download">下载猛贰录屏 Windows 安装包</RouterLink>；也可以先看<RouterLink to="/features">完整功能</RouterLink>。</p>
    </div>
  </section>
  <CtaBand />
</template>