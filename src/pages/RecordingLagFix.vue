<script setup>
import { RouterLink } from 'vue-router'
import { usePageHead } from '../usePageHead'
import { SITE_URL } from '../site'
import CtaBand from '../components/CtaBand.vue'

const faqs = [
  ['录屏预览很卡，但录出来的文件正常？', '预览卡和录制文件卡是两回事。预览卡可能是截图预览刷新率低或窗口绘制慢；先录制一段并在本地回放，确认文件本身是否掉帧，再分别排查。'],
  ['录屏掉帧通常是什么原因？', '常见原因包括帧率/分辨率对设备过高、CPU/GPU 编码负载大、其他程序抢资源、磁盘空间不足或写入慢、以及摄像头或虚拟摄像头占用。先降一档参数，再逐项关闭排查。'],
  ['录屏声音和画面不同步怎么办？', '先停止录制，关闭高占用程序并降低帧率/分辨率重试；确认声音设备正常、没有蓝牙音频延迟；录完可在云端剪辑里微调。若每次固定延迟，记录延迟大约多少秒有助于定位。'],
]

usePageHead({
  title: '电脑录屏卡顿怎么办？掉帧、音画不同步与预览卡 Windows 排查清单（2026）',
  description: '电脑录屏卡顿、掉帧、音画不同步、录出来不流畅或预览很卡怎么办？先区分预览卡、录制掉帧和回放缓冲卡，再按十步清单排查帧率、分辨率、CPU/GPU、磁盘空间、摄像头与声音设备，附 10 秒最小测试方法，适合 Windows 10/11 录屏用户排查参考。',
  path: '/guides/screen-recording-lag-fix',
  keywords: '电脑录屏卡顿,录屏掉帧,录屏不流畅,录屏音画不同步,录屏模糊,录屏掉帧怎么办,录屏卡怎么解决,Windows录屏卡,录屏帧率,录屏性能',
  schema: [
    { '@context': 'https://schema.org', '@type': 'Article', headline: '电脑录屏卡顿怎么办？掉帧、音画不同步与预览卡 Windows 排查清单', url: SITE_URL + '/guides/screen-recording-lag-fix', inLanguage: 'zh-CN', datePublished: '2027-01-02', dateModified: '2027-01-02', author: { '@type': 'Organization', name: '猛贰录屏' } },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: '首页', item: SITE_URL + '/' }, { '@type': 'ListItem', position: 2, name: '录屏教程', item: SITE_URL + '/guides' }, { '@type': 'ListItem', position: 3, name: '录屏卡顿排查', item: SITE_URL + '/guides/screen-recording-lag-fix' }] },
  ],
})
</script>

<template>
  <section class="page-hero">
    <div class="container">
      <nav class="breadcrumb" aria-label="面包屑导航"><RouterLink to="/">首页</RouterLink> / <RouterLink to="/guides">录屏教程</RouterLink> / 录屏卡顿排查</nav>
      <span class="eyebrow">TROUBLESHOOTING</span>
      <h1>电脑录屏卡顿怎么办？掉帧、音画不同步与预览卡排查清单</h1>
      <p>“录屏很卡”可能指完全不同的事情：录制时人物预览只有几帧、录出来的 MP4 掉帧、回放时一直缓冲，或者声音画面不同步。先分清是哪一种，才能对症下药。</p>
      <p class="hero-note">更新于 2027-01-02 · 适用 Windows 10 / 11 · 以猛贰录屏当前版本为准</p>
    </div>
  </section>
  <article class="section">
    <div class="container prose" style="max-width:900px">
      <div class="panel" style="padding:24px;margin-bottom:24px"><strong>一分钟答案：</strong>先用本地回放确认是“录制文件卡”还是“预览/在线播放卡”。文件卡：先降帧率一档、缩小录制区域、关闭高占用程序并检查磁盘空间；预览卡：检查预览窗口和摄像头；在线播放卡：先下载到本地测试并检查网络。</div>

      <h2>先分清：是哪一种“卡”？</h2>
      <div class="grid-2">
        <div class="panel"><h3>录制时看自己很卡</h3><p>可能是预览截图刷新率低、窗口绘制慢或摄像头本身帧率低；如果录出来的文件流畅，优先查预览，而非编码。</p></div>
        <div class="panel"><h3>录出来的 MP4 卡 / 掉帧</h3><p>回放文件时动作不连贯、跳帧，说明编码、写入或设备性能没跟上。优先降低录制参数并关闭竞争程序。</p></div>
        <div class="panel"><h3>在线播放一直缓冲</h3><p>视频下载/播放时反复停顿，典型是网络带宽低于录屏码率。可直接下载 MP4 到本地验证，或降低视频码率/文件大小。</p></div>
        <div class="panel"><h3>声音和画面不同步</h3><p>可能是设备延迟、蓝牙耳机延迟、资源不足或部分播放器兼容问题。先换本地播放器、换有线设备测试。</p></div>
      </div>

      <h2>10 步排查清单（从最简单开始）</h2>
      <ol>
        <li><strong>本地回放测一遍：</strong>把录好的 MP4 下载到本机再用本地播放器看，排除网络缓冲和播放器问题。</li>
        <li><strong>降一档帧率：</strong>60 → 30，120 → 60；先看是否恢复。帧率与用途的取舍见<RouterLink to="/guides/screen-recording-quality-fps">录屏帧率与画质设置</RouterLink>。</li>
        <li><strong>缩小录制区域：</strong>从全屏改为只录课程窗口。4K 整屏比 1080p 区域带来的编码与写入压力大很多。</li>
        <li><strong>关闭不必要的程序：</strong>游戏、直播、视频会议、另一个录屏软件、浏览器高清视频都可能占用 CPU/GPU/磁盘。</li>
        <li><strong>检查磁盘：</strong>录制磁盘剩余空间要充足；如果系统盘很满或磁盘占用 100%，换到空间更充足的盘。</li>
        <li><strong>关掉不用的摄像头和 Facecam：</strong>摄像头本身帧率、USB 带宽或虚拟摄像头会拖累预览或录制。先关闭 Facecam 试录 10 秒。</li>
        <li><strong>检查音频设备：</strong>蓝牙耳机、外接声卡、系统声音 + 麦克风同时高负载，可能影响稳定性；改用有线设备测试。</li>
        <li><strong>不要同时跑两个录屏：</strong>OBS、会议软件自带录制、另一个录屏工具同时运行会抢编码器和摄像头。</li>
        <li><strong>更新显卡/摄像头驱动与相关软件：</strong>更新后重启，再录 10 秒测试；不要用“来路不明的优化软件”清理驱动。</li>
        <li><strong>做一次最小测试：</strong>只录一个小窗口、30 FPS、不开摄像头和额外声音。如果正常，逐项加回功能，找出是哪一步导致卡。</li>
      </ol>

      <h2>怎样判断是编码跟不上还是网络问题？</h2>
      <ul>
        <li><strong>本地播放流畅、在线平台卡：</strong>多半是网络、平台转码或播放器缓冲。先下载原文件测试，或降低录制文件大小。</li>
        <li><strong>本地播放也掉帧：</strong>问题在录制阶段。降低帧率/分辨率、缩小区域，关闭高占用程序后重录对比。</li>
        <li><strong>只有预览卡、本地文件好：</strong>问题在预览刷新，不影响最终视频；检查是否开了很多预览窗口或摄像头预览占用。</li>
        <li><strong>画面流畅但声音断续：</strong>检查麦克风输入、USB 声卡/蓝牙、电平是否过载，以及是否同时录了系统声音与麦克风。</li>
      </ul>

      <h2>录制前的稳定设置建议</h2>
      <ol>
        <li>先确定发布目的地：发给学生/同事的课程通常 1080p、30 FPS 就够，不必追 60/120 FPS。</li>
        <li>只框选要演示的 PPT/软件窗口，避免把整个桌面和无关弹窗录进去。</li>
        <li>录前重启或关闭不必要的后台程序，插好电源（笔记本不要用节电模式）。</li>
        <li>先用 10 秒试录：确认画面、系统声音、麦克风旁白、Facecam 和文件保存都正常。</li>
        <li>正式录制时不要同时下载大文件、看 4K 视频或运行大型游戏。</li>
      </ol>
      <p>设置选项和步骤可参考<RouterLink to="/guides/how-to-screen-record-windows">Windows 电脑怎么录屏</RouterLink>与<RouterLink to="/guides/screen-record-with-sound">电脑录屏怎么录声音</RouterLink>。</p>

      <h2>录屏卡顿常见问题</h2>
      <h3 v-for="f in faqs" :key="f[0]">{{ f[0] }}</h3>
      <p v-for="f in faqs" :key="f[0] + '-a'">{{ f[1] }}</p>

      <p style="margin-top:24px">接着读：<RouterLink to="/guides/screen-recording-quality-fps">录屏帧率与画质怎么设置</RouterLink> · <RouterLink to="/guides/how-to-screen-record-windows">Windows 电脑怎么录屏</RouterLink> · <RouterLink to="/guides/game-screen-recording">游戏录屏高帧率教程</RouterLink> · <RouterLink to="/download">下载猛贰录屏</RouterLink></p>
      <p><RouterLink class="btn btn-primary btn-lg" to="/download">下载猛贰录屏 Windows 安装包 →</RouterLink></p>
    </div>
  </article>
  <CtaBand title="先测 10 秒，再录正式内容。" text="关闭不用的摄像头和程序，选择合适帧率，通常比追最高画质更稳。" />
</template>
