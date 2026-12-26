<script setup>
import { RouterLink } from 'vue-router'
import { usePageHead } from '../usePageHead'
import { SITE_URL, asset } from '../site'
import CtaBand from '../components/CtaBand.vue'

usePageHead({
  title: '游戏录屏怎么录？Windows 游戏录屏软件推荐与 60/120FPS 教程（2026）',
  description: '游戏录屏怎么录？Windows 10/11 录游戏画面：全屏/指定区域、60 或 120FPS 高帧率、系统声音+麦克风、无水印与录制后剪辑。介绍猛贰录屏的游戏录制设置、性能回退与常见问题。',
  path: '/guides/game-screen-recording',
  keywords: '游戏录屏,游戏录屏怎么录,电脑游戏录屏,游戏录屏软件,游戏录屏软件推荐,Windows游戏录屏,高帧率录屏,60帧录屏,120FPS录屏,游戏录屏无水印,B站游戏录屏,电脑录屏游戏',
  schema: [
    { '@context': 'https://schema.org', '@type': 'HowTo', name: 'Windows 游戏录屏怎么录：用猛贰录屏录制高帧率游戏画面', totalTime: 'PT3M', step: [
      { '@type': 'HowToStep', name: '下载安装', text: '打开 mengpc.com/download 下载 Windows 安装包并安装。' },
      { '@type': 'HowToStep', name: '选游戏画面', text: '选择全屏或框选游戏所在区域，帧率选 60 FPS 或按需选更高；系统声音与麦克风分别按需打开。' },
      { '@type': 'HowToStep', name: '开始录制', text: '点击开始录制，三秒倒计时后录游戏；录制中 F10 暂停，F9 停止，F8 截图。' },
      { '@type': 'HowToStep', name: '剪辑导出', text: '停止上传后到我的录制点剪辑，剪掉等待和失误，导出 1080p MP4。' },
    ] },
    { '@context': 'https://schema.org', '@type': 'Article', headline: '游戏录屏怎么录？Windows 游戏录屏软件推荐与高帧率设置', url: SITE_URL + '/guides/game-screen-recording', inLanguage: 'zh-CN', datePublished: '2026-12-26', dateModified: '2026-12-26', author: { '@type': 'Organization', name: '猛贰录屏' } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: '首页', item: SITE_URL + '/' }, { '@type': 'ListItem', position: 2, name: '录屏教程', item: SITE_URL + '/guides' }, { '@type': 'ListItem', position: 3, name: '游戏录屏', item: SITE_URL + '/guides/game-screen-recording' }] },
  ],
})
</script>

<template>
  <section class="page-hero">
    <div class="container">
      <nav class="breadcrumb" aria-label="面包屑导航"><RouterLink to="/">首页</RouterLink> / <RouterLink to="/guides">录屏教程</RouterLink> / 游戏录屏</nav>
      <span class="eyebrow">GAME RECORDING</span>
      <h1>游戏录屏怎么录？Windows 游戏录屏软件推荐与高帧率设置</h1>
      <p>想录下游戏高光、做游戏攻略发 B站，或者把自己玩的过程留档？游戏录屏除了画面清楚，还要看帧率、系统声音、麦克风和录完能不能剪。</p>
    </div>
  </section>
  <article class="section">
    <div class="container prose" style="max-width:900px">
      <h2>游戏录屏先看 4 件事</h2>
      <ul>
        <li><strong>帧率：</strong>普通攻略视频 30/60 FPS 够用；射击、竞速或高刷游戏录屏可以选更高帧率。帧率越高对显卡/编码能力要求越高。</li>
        <li><strong>声音：</strong>要么录游戏音效，要么同时加麦克风解说；系统声音和麦克风能分别开关最好。</li>
        <li><strong>录制范围：</strong>录整个游戏画面（全屏）或只框选一部分（区域）。</li>
        <li><strong>录制性能：</strong>边玩游戏边录屏，优先选支持硬件编码、可根据设备能力回退的软件。</li>
      </ul>

      <h2>用猛贰录屏录游戏：步骤</h2>
      <ol>
        <li>打开 <RouterLink to="/download">下载页</RouterLink> 下载 Windows 安装包 EXE，双击安装。</li>
        <li>启动游戏并切到游戏窗口或全屏；打开猛贰录屏主界面。</li>
        <li>录制范围选「全屏」（一般录主显示器）或「区域」框出游戏画面。</li>
        <li>帧率选 <strong>60 FPS</strong>，高刷/高性能设备可选更高；如果设备不支持，会自动回退并提示。</li>
        <li>要录游戏声音就打开「系统声音」；想解说就再打开「麦克风旁白」，并看一下电平表。</li>
        <li>点「开始录制」，3 秒倒计时后开始；F10 暂停/继续，F9 停止，F8 可截图。</li>
        <li>停止后上传，到「我的录制」点「剪辑」：剪掉等待、失误，加字幕或圆形 Facecam，再导出 1080p MP4。</li>
      </ol>
      <div class="shot" style="margin:26px 0"><img :src="asset('screenshots/hero-main.webp')" width="1126" height="755" loading="lazy" alt="Windows 游戏录屏软件猛贰录屏主界面：全屏或区域、60FPS、系统声音与麦克风" /></div>

      <h2>高帧率游戏录屏要注意什么？</h2>
      <p>猛贰录屏提供 15–120 FPS 帧率选项，底层使用本机 OBS Studio 33 内核并优先硬件编码。高帧率会消耗更多 GPU/CPU；如果当前设备不能稳定编码，软件会自动回退并提示。建议先录 10–20 秒，检查画面流畅和声音无误，再开始正式录制。</p>

      <h2>游戏录屏软件推荐怎么看？</h2>
      <ul>
        <li>能否稳定录制全屏/区域，是否支持 60/120 FPS 及设备能力回退。</li>
        <li>系统声音和麦克风能否同时录、有没有电平表。</li>
        <li>能不能录像时的圆形摄像头人像（Facecam）和后期的 16:9/9:16 剪辑。</li>
        <li>导出的是什么格式：MP4 H.264 + AAC 的兼容性更好。</li>
        <li>有没有水印、是否要登录、导出是否方便分享；游戏画面是否含隐私也要留意。</li>
      </ul>

      <h2>游戏录屏常见问题</h2>
      <h3>游戏录屏卡顿怎么办？</h3>
      <p>先降低帧率（如 60 降到 30）或关闭高负载画面效果，确认没有多个录制软件同时运行。猛贰录屏在设备能力不足时会自动回退并提示。</p>
      <h3>游戏录屏没有声音怎么办？</h3>
      <p>检查猛贰录屏主界面的「系统声音」是否打开，以及 Windows 输出设备是否正常；如果你在游戏里用的是独占声卡或特殊音频模式，先切回普通模式再试。</p>
      <h3>游戏录屏能发 B站、抖音吗？</h3>
      <p>可以。录屏导出 MP4 后自行上传到对应平台；在云剪辑里可改 16:9 或 9:16 比例、加字幕。猛贰录屏不提供一键发布到 B站/抖音的接口。</p>

      <p style="margin-top:26px">相关教程：<RouterLink to="/guides/screen-record-with-sound">游戏录屏怎么录声音</RouterLink> · <RouterLink to="/guides/how-to-screen-record-windows">Windows 怎么录屏</RouterLink> · <RouterLink to="/guides/record-edit-and-share">录完怎么剪辑分享</RouterLink> · <RouterLink to="/guides/self-media-screen-recording">自媒体录屏与自媒体录屏软件推荐</RouterLink></p>
      <p><RouterLink class="btn btn-primary btn-lg" to="/download">下载猛贰录屏 Windows 安装包 →</RouterLink></p>
    </div>
  </article>
  <CtaBand title="把游戏高光，录成可以分享的片段。" text="下载猛贰录屏，支持 60/120 FPS、系统声音与麦克风、云端剪辑。" />
</template>