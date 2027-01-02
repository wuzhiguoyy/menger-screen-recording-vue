<script setup>
import { RouterLink } from 'vue-router'
import { usePageHead } from '../usePageHead'
import { SITE_URL, DOWNLOAD_VERSION, asset } from '../site'
import CtaBand from '../components/CtaBand.vue'

usePageHead({
  title: '录完屏幕怎么剪辑和分享？云盘上传 + 在线云剪辑教程',
  description: '录完的视频怎么剪？教程：把录屏上传到 20GB 云盘，在“我的录制”点剪辑，完成分割、加字幕、调色、选比例、导出 1080p MP4，再复制私密分享链接。原片不动，新副本计入配额。',
  path: '/guides/record-edit-and-share',
  keywords: '录屏怎么剪辑,录完视频怎么剪,录屏上传云盘,录屏分享链接,云剪辑教程,在线剪辑视频,视频加字幕,视频分割裁剪,录屏导出MP4,录屏后怎么剪',
  schema: [
    { '@context': 'https://schema.org', '@type': 'HowTo', name: '录完视频怎么剪辑和分享：猛贰录屏云剪辑流程', totalTime: 'PT4M', step: [
      { '@type': 'HowToStep', name: '上传录屏', text: '停止录制后填写标题上传，使用 8MB 分片 3 并发，支持断点续传；完成后进入“我的录制”。' },
      { '@type': 'HowToStep', name: '进入云剪辑', text: '在列表或播放页点击“剪辑”，编辑器打开并自动保存云草稿。' },
      { '@type': 'HowToStep', name: '剪辑与调整', text: '分割、裁头裁尾、删除，变速/倒放/定格、加文本字幕、调亮度/对比/饱和度/色温等，选择比例并设置导出帧率。' },
      { '@type': 'HowToStep', name: '导出与分享', text: '点击导出提交云端 FFmpeg 队列，完成后新成片回到我的录制顶部；原片不动，可复制私密分享链接。' },
    ] },
    { '@context': 'https://schema.org', '@type': 'Article', headline: '录完屏幕怎么剪辑和分享？', url: SITE_URL + '/guides/record-edit-and-share', inLanguage: 'zh-CN', datePublished: '2026-12-26', dateModified: '2026-12-26', author: { '@type': 'Organization', name: '猛贰录屏' } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: '首页', item: SITE_URL + '/' }, { '@type': 'ListItem', position: 2, name: '录屏教程', item: SITE_URL + '/guides' }, { '@type': 'ListItem', position: 3, name: '录完怎么剪辑分享', item: SITE_URL + '/guides/record-edit-and-share' }] },
  ],
})
</script>

<template>
  <section class="page-hero">
    <div class="container">
      <nav class="breadcrumb" aria-label="面包屑导航"><RouterLink to="/">首页</RouterLink> / <RouterLink to="/guides">录屏教程</RouterLink> / 剪辑与分享</nav>
      <span class="eyebrow">EDIT & SHARE</span>
      <h1>录完的屏幕视频怎么剪辑、上传和分享？</h1>
      <p>录下了一个很长的讲解视频，只想留下重点？或者想把录屏发给同事看一眼？猛贰录屏把上传云盘、在线剪辑、导出新副本和分享链接连成了一个流程。</p>
    </div>
  </section>
  <article class="section">
    <div class="container prose" style="max-width:900px">
      <h2>第一步：停止录制，上传到云盘</h2>
      <p>按 F9 停止录制后，填写标题并确认上传。上传使用 8MB 分片、3 并发，支持断点续传、暂停/继续和失败重试；每个账号自动分配 20GB 云盘，上传前会检查配额（已用 + 新文件 ≤ 20GB）。上传成功后会自动生成一个私密分享链接。</p>
      <p>在「我的录制」里可以搜索、分页、重命名、删除、下载 MP4，也可以点击一行进入内置播放器。</p>

      <h2>第二步：进入在线云剪辑</h2>
      <p>在「我的录制」列表行或播放页点击「剪辑」进入云端剪辑。草稿会自动保存到云端。工作台下方是时间线，点击片段选中后，可以：</p>
      <ul>
        <li><strong>裁剪片段：</strong>分割、裁头、裁尾、删除；支持 0.25–4x 变速、倒放、定格、静音与音量。</li>
        <li><strong>加字幕：</strong>添加文本层，设置位置、字号、颜色、描边、背景和起止时间。</li>
        <li><strong>调色：</strong>亮度、对比度、饱和度、色温、锐化、暗角；用滤镜预设并调强度。</li>
        <li><strong>改比例：</strong>16:9 / 9:16 / 1:1 / 4:3 / 原始，支持适应与填充，纯色背景补边。</li>
        <li><strong>声音：</strong>源声淡入/淡出 0–3000ms；整条成片可加模糊或颗粒。</li>
      </ul>
      <div class="shot" style="margin:26px 0"><img :src="asset('screenshots/cloud-editor.webp')" width="1366" height="995" loading="lazy" alt="猛贰录屏在线云剪辑工作台：预览、属性面板与多轨时间线" /></div>

      <h2>第三步：导出 1080p 成片</h2>
      <p>选好导出帧率（30/60 FPS）后点导出，填写成片名称并提交。渲染由服务端 FFmpeg 任务队列完成，过程中可以看到进度，也可以取消；失败可重试。成功后上传成新的 MP4 副本，出现在「我的录制」顶部。</p>
      <p><strong>原片不会改：</strong>云端剪辑保存的是草稿；导出的是新文件。副本计入 20GB 配额，失败或取消不占配额。</p>

      <h2>第四步：复制分享链接</h2>
      <p>上传完成或成片生成后，可以复制该条录制的私密分享链接，发给客户或同事；对方不用登录就能观看。分享可以撤销，不再需要时建议撤销链接。</p>

      <h2>常见问题</h2>
      <h3>云剪辑需要先把视频下载到电脑吗？</h3>
      <p>不用。上传后在浏览器中打开剪辑即可；编辑和导出由服务端完成，成片再回「我的录制」列表。</p>
      <h3>录完的视频能保留多久？</h3>
      <p>存在你的云盘中直到你主动删除；删除前可以随时下载 MP4 或分享。每个账号 20GB，删除文件会释放配额。</p>
      <h3>免费吗？</h3>
      <p>每个账号自动分配 20GB 云盘；下载客户端后即可注册使用。后续付费/容量政策以官网和产品页公告为准。</p>

      <div class="note"><strong>当前 v{{ DOWNLOAD_VERSION }} 说明：</strong>以上基础云剪辑链路已上线；媒体上传/云盘素材、贴纸、转场、画中画、背景模糊等 v0.8 面板仍在补齐，不会把未完成的功能写成已发布。</div>

      <p style="margin-top:26px">接着看：<RouterLink to="/cloud-editing">云端剪辑详细介绍</RouterLink> · <RouterLink to="/guides/how-to-screen-record-windows">Windows 怎么录屏</RouterLink> · <RouterLink to="/download">下载 Windows 安装包</RouterLink></p>
    </div>
  </article>
  <CtaBand title="录下来，剪掉多余，留下重点。" text="下载猛贰录屏，上传后直接进入云端剪辑。" />
</template>