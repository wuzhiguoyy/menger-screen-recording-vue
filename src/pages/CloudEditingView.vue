<script setup>
import { RouterLink } from 'vue-router'
import { usePageHead } from '../usePageHead'
import { SITE_URL, asset, absUrl } from '../site'
import CtaBand from '../components/CtaBand.vue'

usePageHead({
  title: '在线云剪辑 - 录屏后直接在浏览器剪辑｜猛贰录屏',
  description: '猛贰录屏的云端剪辑：云草稿自动保存，支持分割、变速、倒放、定格、字幕、调色、滤镜、比例、背景、淡入淡出与 1080p 30/60 FPS 导出；服务端渲染队列，可取消重试，原片不动。',
  path: '/cloud-editing',
  keywords: '云剪辑,在线剪辑,在线视频剪辑,录屏剪辑,视频剪辑云草稿,视频分割,视频变速,视频字幕,视频调色,视频比例,1080p导出,猛贰录屏云剪辑',
  schema: [
    { '@context': 'https://schema.org', '@type': 'WebPage', name: '在线云剪辑', url: SITE_URL + '/cloud-editing', inLanguage: 'zh-CN', primaryImageOfPage: absUrl('screenshots/cloud-editor.webp') },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: '首页', item: SITE_URL + '/' },
      { '@type': 'ListItem', position: 2, name: '云端剪辑', item: SITE_URL + '/cloud-editing' },
    ] },
  ],
})
</script>

<template>
  <section class="page-hero">
    <div class="container">
      <nav class="breadcrumb" aria-label="面包屑导航"><RouterLink to="/">首页</RouterLink> / 云端剪辑</nav>
      <span class="eyebrow">CLOUD EDITOR</span>
      <h1>在线云剪辑：录完直接剪，导出新副本</h1>
      <p>不用为了剪一个 30 秒片段去装几 GB 的剪辑软件。录制完成后，在“我的录制”里点“剪辑”，打开云端剪辑工作台，草稿自动存云端，渲染交给服务端队列。</p>
    </div>
  </section>

  <section class="section">
    <div class="container split">
      <div>
        <span class="kicker">SAVE AS DRAFT AUTOMATICALLY</span>
        <h2 style="font-size:clamp(28px,3.4vw,40px);color:var(--ink);margin:0 0 14px">草稿在云端，灵感不丢失</h2>
        <p>每次改动都会触发云草稿自动保存。关掉编辑器、换一台设备登录同一个账号，再回到这条录制的“剪辑”，你的调整还在。想反悔？撤销和重做在编辑器里随时可用。</p>
        <ul class="check-list">
          <li>草稿按录制保存，不改变原文件</li>
          <li>导出前自动保存最新草稿，再提交渲染任务</li>
          <li>渲染成功生成新 MP4，进入“我的录制”顶部</li>
          <li>原片保持不动，新副本计入 20GB 配额</li>
          <li>取消或失败不占配额，任务状态可查</li>
        </ul>
      </div>
      <figure class="shot-card" style="margin:0">
        <div class="shot"><img :src="asset('screenshots/cloud-editor.webp')" width="1366" height="995" loading="lazy" alt="云端剪辑工作台截图：顶部标签栏、素材/功能栏、预览、属性面板和多轨时间线" /></div>
        <figcaption class="caption">实际工作台界面截图。</figcaption>
      </figure>
    </div>
  </section>

  <section class="section white">
    <div class="container">
      <div class="section-head"><span class="kicker">WHAT YOU CAN DO</span><h2>云端剪辑能做什么</h2><p>能力围绕录屏后的基础剪辑：把多余片段去掉，补上字幕，调一下画面，换比例导出。</p></div>
      <div class="feature-grid">
        <article class="feature-card"><div class="icon-chip">CUT</div><h3>片段编辑</h3><p>分割、裁头、裁尾、删除片段；变速 0.25–4x、倒放、定格、静音和音量 0–200。时间线上直接看出选中片段和总成片时长。</p></article>
        <article class="feature-card"><div class="icon-chip">TXT</div><h3>文本与字幕</h3><p>手动添加文字层，设置字号、颜色、描边、背景、位置以及起止时间。字幕与画面一起送入 FFmpeg 渲染，输出清晰可见。</p></article>
        <article class="feature-card"><div class="icon-chip">COLOR</div><h3>调色与滤镜</h3><p>亮度、对比度、饱和度、色温、锐化、暗角；6 个基础滤镜预设与 0–100 强度。模板与预设是参数化实现，不接第三方版权素材。</p></article>
        <article class="feature-card"><div class="icon-chip">9:16</div><h3>比例与背景</h3><p>16:9、9:16、1:1、4:3 或原始比例；支持适应与填充，纯色背景填充画布空白区域，按画布比例导出。</p></article>
        <article class="feature-card"><div class="icon-chip">fade</div><h3>淡入淡出与特效</h3><p>源声音淡入/淡出 0–3000ms；模糊和颗粒 0–100 可调。让片段、口播与转场更自然。</p></article>
        <article class="feature-card"><div class="icon-chip">MP4</div><h3>1080p 导出</h3><p>H.264 MP4，30 或 60 FPS，界面粗估文件大小；提交后排队 → 渲染 → 上传，全程可见进度，失败可重试、可取消。</p></article>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container prose" style="max-width:900px">
      <h2>它是怎么工作的</h2>
      <p>编辑器里的每个片段定义被保存成服务端可读的 plan JSON：片段的原片起止时间、速度、倒放、定格、音量、淡入淡出，字幕及样式，调色参数，比例、适配方式和导出帧率等。点击导出时，这个 plan 被提交给云端任务队列；服务端用 FFmpeg 裁切、拼接、处理音频、写入画面效果与字幕，再缩放补边/裁切到目标画布。</p>
      <p>渲染成功后，成片经 ffprobe 校验，上传到自有 MinIO 存储，并在同一事务里创建新的录制记录、用量和分享链接。就这样，原片不变，成片出现在“我的录制”顶部；如果任务取消或失败，则不生成记录、不占配额。</p>

      <div class="note"><strong>关于 v0.8 预览：</strong>云剪辑的核心渲染链路与以下能力已真实跑通；但完整 v0.8 设计中的媒体本地/云盘素材上传、贴纸、转场、画中画、背景模糊原画面/渐变/上传图片、音频上传录音与多轨混音，以及选中片段级特效等仍在持续补齐。官网不会把尚未完成的功能写成“已上线”。</div>

      <h2>适合哪些场景</h2>
      <ul>
        <li><strong>课程与知识分享：</strong>把一整段讲解录下来，剪掉准备和停顿，加上字幕，再分享链接。</li>
        <li><strong>产品演示：</strong>录制软件操作画面 + 系统声音，导出 16:9 或 9:16 给不同渠道使用。</li>
        <li><strong>游戏与直播片段：</strong>录下高光，裁成短视频，调亮度或加比例导出。</li>
        <li><strong>团队异步沟通：</strong>把屏幕操作和麦克风旁白一起录下来，上传云盘，发一条私密链接。</li>
      </ul>

      <h2>云端剪辑常见问题</h2>
      <details class="faq-item" open><summary>导出需要多长时间？</summary><div class="answer">取决于片段长度、特效与服务器队列；工作台会显示排队/渲染/完成进度，可在界面上看。导出成功后新成片出现在“我的录制”顶部。</div></details>
      <details class="faq-item"><summary>浏览器关了会怎样？</summary><div class="answer">已提交的导出任务在服务端继续处理；云草稿已自动保存，下次进入这条录制可以接着剪。渲染过程中可以重新打开任务状态查看。</div></details>
      <details class="faq-item"><summary>导出会覆盖原片吗？</summary><div class="answer">不会。导出永远生成一个新的 MP4 副本，原片不被修改。副本计入 20GB 配额，失败或取消不占配额。</div></details>
    </div>
  </section>

  <CtaBand title="用录屏把过程留下，用云剪辑把重点留下。" />
</template>