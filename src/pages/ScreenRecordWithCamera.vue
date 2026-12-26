<script setup>
import { RouterLink } from 'vue-router'
import { usePageHead } from '../usePageHead'
import { SITE_URL, asset } from '../site'
import CtaBand from '../components/CtaBand.vue'

usePageHead({
  title: '录屏怎么带摄像头？圆形 Facecam 美颜小窗设置教程',
  description: '电脑录屏怎么把摄像头画面录进去？教程：打开猛贰录屏 Facecam 小窗，调整圆形人像位置、20/30/40% 大小、镜像、磨皮与提亮 0–100，录制中也可开关，并解决找不到摄像头的问题。',
  path: '/guides/screen-record-with-camera-facecam',
  keywords: '录屏带摄像头,电脑录屏摄像头,录屏人像小窗,录屏美颜,Facecam,录屏怎么加人脸,录屏摄像头设置,摄像头画中画',
  schema: [
    { '@context': 'https://schema.org', '@type': 'HowTo', name: '录屏怎么带摄像头：使用圆形 Facecam 小窗', totalTime: 'PT2M', step: [
      { '@type': 'HowToStep', name: '打开 Facecam', text: '在猛贰录屏主界面找到「Facecam 小窗」，把开关打开。' },
      { '@type': 'HowToStep', name: '打开小窗设置', text: '点击「小窗设置」调整：拖动位置、20/30/40% 缩放、镜像、磨皮与提亮强度 0–100。' },
      { '@type': 'HowToStep', name: '开始录制', text: '摆好小窗后点击开始录制。录制中也可以开关 Facecam；F10 暂停、F9 停止。' },
    ] },
    { '@context': 'https://schema.org', '@type': 'Article', headline: '录屏怎么带摄像头？圆形 Facecam 美颜小窗设置教程', url: SITE_URL + '/guides/screen-record-with-camera-facecam', inLanguage: 'zh-CN', datePublished: '2026-12-26', dateModified: '2026-12-26', author: { '@type': 'Organization', name: '猛贰录屏' } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: '首页', item: SITE_URL + '/' }, { '@type': 'ListItem', position: 2, name: '录屏教程', item: SITE_URL + '/guides' }, { '@type': 'ListItem', position: 3, name: '录屏怎么带摄像头', item: SITE_URL + '/guides/screen-record-with-camera-facecam' }] },
  ],
})
</script>

<template>
  <section class="page-hero">
    <div class="container">
      <nav class="breadcrumb" aria-label="面包屑导航"><RouterLink to="/">首页</RouterLink> / <RouterLink to="/guides">录屏教程</RouterLink> / 带摄像头</nav>
      <span class="eyebrow">FACECAM GUIDE</span>
      <h1>录屏怎么带摄像头？圆形 Facecam 美颜小窗设置教程</h1>
      <p>录课、产品演示或游戏解说时，一个圆形人像小窗能让观众更容易跟上你的讲解。猛贰录屏内置可选摄像头小窗，不需要再装一套导播软件。</p>
    </div>
  </section>
  <article class="section">
    <div class="container prose" style="max-width:900px">
      <h2>为什么用圆形 Facecam 小窗？</h2>
      <p>相比方方正正的摄像头画面，圆形小窗占的面积更小，不会挡住教程里的操作界面。把它放在角落，还能让讲解者始终出现在画面里，提升视频的信任感和互动感。</p>

      <h2>开启 Facecam 并调整：一步步</h2>
      <ol>
        <li><strong>打开 Facecam 开关：</strong>在猛贰录屏主界面的「录制内容」下找到「Facecam 小窗」，把开关打开。首次使用如果摄像头可用，软件会自动从 OBS 设备列表选择第一个可用摄像头，无需手动填设备 ID。</li>
        <li><strong>调整位置：</strong>点击旁边的「小窗设置」，可以拖动圆形小窗到画面的角落，或设置位置。</li>
        <li><strong>大小：</strong>可选 20% / 30% / 40%，按画面内容决定占用面积；不想挡住关键内容就选小一点。</li>
        <li><strong>镜像：</strong>如果希望像照镜子一样动作一致，可以打开镜像；需要文字或手势方向正确则按实际测试决定。</li>
        <li><strong>美颜：</strong>磨皮和提亮各支持 0–100 强度。先轻一点使用，保持自然、不糊脸。</li>
        <li><strong>开始录制：</strong>调整好后点录制。录制中 Facecam 也能开关；F10 暂停/继续，F9 停止。</li>
      </ol>
      <div class="shot" style="max-width:780px;margin:26px 0"><img :src="asset('screenshots/facecam-demo.webp')" width="960" height="540" loading="lazy" alt="猛贰录屏的圆形 Facecam 美颜摄像头小窗" /></div>

      <h2>找到摄像头 / 没有摄像头怎么办？</h2>
      <ul>
        <li>摄像头需要先被 Windows 识别；如果是外接 USB 摄像头，请确认插紧、驱动正常。</li>
        <li>软件启动时会尝试自动发现摄像头。找不到时会有提示：“未找到摄像头设备，可关闭 Facecam 继续录屏”。关掉 Facecam 开关就能继续录屏。</li>
        <li>录屏过程中摄像头被占用、掉线？可以先结束录制、释放摄像头，再重新打开 Facecam 或重启软件。</li>
        <li>Windows 的隐私设置需要允许应用访问摄像头；如果权限被关闭，请到系统设置里打开。</li>
      </ul>

      <h2>录屏带摄像头的常见问题</h2>
      <h3>可以录像时不显示自己，只留声音吗？</h3>
      <p>可以，把 Facecam 开关关掉，只开「麦克风旁白」录声音即可。</p>
      <h3>Facecam 能放在什么位置？</h3>
      <p>小窗可拖动到画面上你想放的位置；如果挡住了字幕或演示内容，可以缩小到 20% 并移到角落。</p>
      <h3>录别人出现在摄像头里需要注意什么？</h3>
      <p>录制含他人面部、会议或共享屏幕的内容前，请先取得必要同意，遵守隐私相关法律法规。</p>

      <p style="margin-top:26px">相关教程：<RouterLink to="/guides/screen-record-with-sound">录屏怎么录声音</RouterLink> · <RouterLink to="/guides/how-to-screen-record-windows">Windows 电脑怎么录屏</RouterLink> · <RouterLink to="/guides/record-edit-and-share">录完怎么剪辑分享</RouterLink></p>
      <p><RouterLink class="btn btn-primary btn-lg" to="/download">下载猛贰录屏 Windows 安装包 →</RouterLink></p>
    </div>
  </article>
  <CtaBand title="让讲解者也出现在画面里。" text="下载猛贰录屏，试用圆形 Facecam 美颜小窗与清晰的麦克风旁白录制。" />
</template>