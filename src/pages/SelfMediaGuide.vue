<script setup>
import { RouterLink } from 'vue-router'
import { usePageHead } from '../usePageHead'
import { SITE_URL, asset } from '../site'
import CtaBand from '../components/CtaBand.vue'

usePageHead({
  title: '自媒体录屏怎么做？知识付费课程、小红书/抖音/B站/公众号录制教程',
  description: '做自媒体、知识付费课程、小红书/抖音/B站/公众号内容，如何把屏幕、系统声音、麦克风讲解和圆形摄像头录清楚？教程讲录课步骤、竖屏 9:16 导出、字幕和分享，并介绍 Windows 录屏软件猛贰录屏。',
  path: '/guides/self-media-screen-recording',
  keywords: '自媒体录屏,知识付费录屏,知识付费课程录制,小红书录屏,抖音录屏,B站录屏,公众号录屏,自媒体视频录制,课程录屏软件,网课录屏,游戏录屏,录制教程,短视频录屏',
  schema: [
    { '@context': 'https://schema.org', '@type': 'Article', headline: '自媒体录屏怎么做？知识付费课程与小红书/抖音/B站/公众号录制教程', url: SITE_URL + '/guides/self-media-screen-recording', inLanguage: 'zh-CN', datePublished: '2026-12-26', dateModified: '2026-12-26', author: { '@type': 'Organization', name: '猛贰录屏' } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: '首页', item: SITE_URL + '/' }, { '@type': 'ListItem', position: 2, name: '录屏教程', item: SITE_URL + '/guides' }, { '@type': 'ListItem', position: 3, name: '自媒体与知识付费录屏', item: SITE_URL + '/guides/self-media-screen-recording' }] },
  ],
})
</script>

<template>
  <section class="page-hero">
    <div class="container">
      <nav class="breadcrumb" aria-label="面包屑导航"><RouterLink to="/">首页</RouterLink> / <RouterLink to="/guides">录屏教程</RouterLink> / 自媒体录屏</nav>
      <span class="eyebrow">CONTENT CREATOR</span>
      <h1>自媒体录屏怎么做？知识付费、小红书、抖音、B站、公众号内容录制教程</h1>
      <p>做自媒体和知识付费课程，最常见的形式就是“屏幕上演示 + 自己的讲解”。录屏的画面稳不稳、声音清不清、能不能快速剪成竖屏，直接影响内容的完播和转化。</p>
    </div>
  </section>
  <article class="section">
    <div class="container prose" style="max-width:900px">
      <h2>先明确：自媒体录屏要录哪些内容？</h2>
      <div class="grid-2">
        <div class="panel"><h3>知识付费课程</h3><p>PPT、软件操作、网页演示，加上你的口播讲解。重点是画面清楚、麦克风旁白干净、文件稳定保存。</p></div>
        <div class="panel"><h3>小红书 / 抖音短视频</h3><p>通常需要竖屏 9:16。录屏后可以在云剪辑里选 9:16 比例、加字幕，导出 30 或 60 FPS。</p></div>
        <div class="panel"><h3>B站 / 公众号教程</h3><p>横屏 16:9 教程、游戏或软件演示，注重清晰度、声音与时长；可加圆形人像。</p></div>
        <div class="panel"><h3>直播 / 录播剪辑</h3><p>录完再剪掉等待、停顿、失误，留下重点片段，是知识付费和课程的常见流程。</p></div>
      </div>

      <h2>用猛贰录屏录一条自媒体视频：6 步</h2>
      <ol>
        <li><strong>准备素材：</strong>先打开要演示的课件、软件或网页，想好主要讲解内容。</li>
        <li><strong>选择录制范围：</strong>全屏或“区域”。做竖屏内容可以先用区域框出接近竖屏的讲解区域，或者录完在云剪辑里改 9:16 比例。</li>
        <li><strong>打开麦克风旁白：</strong>自媒体讲解最怕没声音；确认麦克风旁白打开、电平表有跳动。需要录教程里的软件音效时再打开系统声音。</li>
        <li><strong>可选圆形 Facecam：</strong>知识付费课程加一个圆形人像小窗更有信任感。可调大小、位置、镜像和磨皮/提亮 0–100。</li>
        <li><strong>开始录制：</strong>3 秒倒计时后开始；F10 暂停/继续，F9 停止，F8 截图。</li>
        <li><strong>上传 &amp; 剪辑：</strong>上传到「我的录制」后点“剪辑”，剪掉多余片段、加字幕、调色、选 9:16 并导出。原片保留，成片是新副本。</li>
      </ol>
      <div class="shot" style="margin:26px 0"><img :src="asset('screenshots/cloud-editor.webp')" width="1366" height="995" loading="lazy" alt="猛贰录屏云端剪辑：把录屏剪成自媒体短视频，支持 9:16 比例与字幕" /></div>

      <h2>知识付费录屏：内容和声音怎么做更好？</h2>
      <ul>
        <li><strong>先做一次试录：</strong>录 10 秒播放，确认系统声音、麦克风、画面都正常，避免录了 20 分钟才发现没声音。</li>
        <li><strong>用“麦克风旁白”收口播：</strong>系统声音和麦克风可以独立开关、独立调音量。讲课时戴耳机、关闭外放，减少回声。</li>
        <li><strong>录完再剪：</strong>用云端剪辑的分割/裁头/裁尾删掉准备动作和停顿；用字幕层放大重点；用 9:16 比例做小红书/抖音，16:9 做 B站/网站课程。</li>
        <li><strong>给学员分享链接：</strong>上传后自动生成私密分享链接，可复制发给学员；不需要时可在产品里撤销。</li>
      </ul>

      <h2>小红书 / 抖音竖屏 9:16 怎么做？</h2>
      <p>在云端剪辑中选择 <strong>9:16</strong> 比例，再用“适应”或“填充”决定画面是完整显示还是裁切铺满；可加文本字幕。因为横屏素材改成竖屏会裁掉左右内容，建议录制时把重点放在画面中央，或直接框选竖屏区域录制。导出可选 30 FPS 或 60 FPS，成片是 1080p H.264 MP4。</p>

      <h2>B站 / 公众号 / 视频号怎么用？</h2>
      <p>录好的 16:9 课程、软件演示可以下载 MP4，再上传到你使用的平台。猛贰录屏目前不做“一键发布到小红书/抖音/B站/公众号”的接口，也不会自动上传到第三方平台；但可以帮你完成录屏、云盘保存、剪字幕、改比例和导出成片。</p>

      <h2>录屏有水印吗？</h2>
      <p>注册并登录后录制的视频无水印、不限时长；未登录游客可试录，单次最长 2 分钟且只保留本次会话临时缓存，不能云盘上传和分享。每个账号自动分配 20GB 云盘，上传前按剩余空间校验；云剪辑导出副本也计入配额。</p>

      <h2>自媒体录屏常见问题</h2>
      <h3>自媒体录屏用手机还是电脑？</h3>
      <p>需要录软件操作、课程课件、网页或游戏画面时，用 Windows 电脑录屏更方便：区域更大、键鼠操作顺手，还能剪成 9:16 发小红书或抖音。</p>
      <h3>知识付费课程怎么避免录一半没声音？</h3>
      <p>录前先看「系统声音」「麦克风旁白」开关和实时电平表；先录几秒回放确认。讲解时建议戴耳机。</p>
      <h3>录出来的横屏能发抖音吗？</h3>
      <p>能。在云端剪辑改为 9:16 并选适应/填充，导出 1080p MP4 后上传；横屏转竖屏会裁切或留边，录制时就要注意重点内容放在中间。</p>

      <p style="margin-top:26px">接着看：<RouterLink to="/guides/how-to-screen-record-windows">Windows 怎么录屏</RouterLink> · <RouterLink to="/guides/screen-record-with-sound">录屏怎么录声音</RouterLink> · <RouterLink to="/guides/record-edit-and-share">录完怎么剪辑分享</RouterLink></p>
      <p><RouterLink class="btn btn-primary btn-lg" to="/download">下载猛贰录屏 Windows 安装包 →</RouterLink></p>
    </div>
  </article>
  <CtaBand title="知识付费、自媒体录屏，从一条清晰的作品开始。" text="下载猛贰录屏 Windows 安装版，录屏 + 云盘 + 云剪辑一步到位。" />
</template>