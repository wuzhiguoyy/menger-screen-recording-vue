<script setup>
import { RouterLink } from 'vue-router'
import { usePageHead } from '../usePageHead'
import { SITE_URL, asset } from '../site'
import CtaBand from '../components/CtaBand.vue'

usePageHead({
  title: '课程录制软件怎么选？网课/知识付费课程录屏教程（Windows）',
  description: '课程录制软件怎么选？老师、知识付费作者如何录网课：课件与软件演示、麦克风口播、圆形 Facecam、课程录制后裁剪加字幕与导出。介绍 Windows 课程录屏软件猛贰录屏和注意事项。',
  path: '/guides/course-recording',
  keywords: '课程录制软件,课程录屏,网课录屏,网课录屏软件,知识付费录屏,老师录课软件,课程视频录制,在线课程录制,教学录屏软件,录课软件,录课用什么软件,网课录制软件,课程录制',
  schema: [
    { '@context': 'https://schema.org', '@type': 'HowTo', name: '课程录制软件怎么用：用猛贰录屏录制网课课程', totalTime: 'PT5M', step: [
      { '@type': 'HowToStep', name: '打开课件', text: '准备好 PPT、网页或软件操作画面，打开麦克风旁白并检查电平。' },
      { '@type': 'HowToStep', name: '选择范围与画质', text: '全屏或框选课件区域，选择 1080p 与适合的帧率；可打开圆形 Facecam。' },
      { '@type': 'HowToStep', name: '开始讲课录制', text: '点击开始录制，3 秒倒计时后开讲；F10 暂停，F9 停止、F8 截图。' },
      { '@type': 'HowToStep', name: '上传与剪辑', text: '上传到我的录制，用云剪辑分割、加字幕、调比例，导出 1080p MP4 成片。' },
    ] },
    { '@context': 'https://schema.org', '@type': 'Article', headline: '课程录制软件怎么选？网课与知识付费课程录屏教程', url: SITE_URL + '/guides/course-recording', inLanguage: 'zh-CN', datePublished: '2026-12-26', dateModified: '2026-12-26', author: { '@type': 'Organization', name: '猛贰录屏' } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: '首页', item: SITE_URL + '/' }, { '@type': 'ListItem', position: 2, name: '录屏教程', item: SITE_URL + '/guides' }, { '@type': 'ListItem', position: 3, name: '课程录制软件', item: SITE_URL + '/guides/course-recording' }] },
  ],
})
</script>

<template>
  <section class="page-hero">
    <div class="container">
      <nav class="breadcrumb" aria-label="面包屑导航"><RouterLink to="/">首页</RouterLink> / <RouterLink to="/guides">录屏教程</RouterLink> / 课程录制</nav>
      <span class="eyebrow">COURSE RECORDING</span>
      <h1>课程录制软件怎么选？网课、知识付费课程录屏教程</h1>
      <p>录网课不是按下录制就完事：课件清不清楚、老师讲解有没有回声、视频能不能剪短、学员能不能顺利打开看，都会影响课程体验。下面按“录前—录制—录后”的顺序讲。</p>
    </div>
  </section>
  <article class="section">
    <div class="container prose" style="max-width:900px">
      <h2>课程录制软件怎么选？先看这些功能</h2>
      <div class="grid-2">
        <div class="panel"><h3>画面与区域</h3><p>能录全屏或只框选 PPT/软件演示区域；支持 1080p 高清与合适帧率。</p></div>
        <div class="panel"><h3>人像与声音</h3><p>能同时录麦克风口播和圆形 Facecam 人像；系统声音和麦克风可独立开关。</p></div>
        <div class="panel"><h3>录完可剪辑</h3><p>分割、裁掉准备与口误，添加字幕、调色，导出 16:9 课程视频。</p></div>
        <div class="panel"><h3>云端保存与分享</h3><p>上传云盘，从“我的录制”回放，生成可撤销的私密链接发给学员。</p></div>
      </div>
      <p>如果你主要录的是课程和知识付费内容，也可以看 <RouterLink to="/guides/self-media-screen-recording">自媒体录屏 / 知识付费录屏教程</RouterLink>。</p>

      <h2>用猛贰录屏录一节网课：步骤</h2>
      <ol>
        <li><strong>准备课件：</strong>打开 PPT、在线文档或要演示的软件；用耳机监听，避免扬声器回声。</li>
        <li><strong>打开麦克风旁白：</strong>在「录制内容」里打开「麦克风旁白」，说话看实时电平是否跳动；需要录课件视频里的声音再打开「系统声音」。</li>
        <li><strong>选择录制区域：</strong>全屏录，或选择「区域」只录课件和操作界面。</li>
        <li><strong>打开 Facecam（可选）：</strong>点击「小窗设置」调整圆形人像的大小、位置、镜像、磨皮/提亮。</li>
        <li><strong>开始录制：</strong>点开始录制，3 秒倒计时后正式讲课；F10 暂停，F9 停止，F8 截图。</li>
        <li><strong>上传后剪辑：</strong>停止填写标题上传；在“我的录制”点击“剪辑”，裁掉口误、加字幕，导出。</li>
      </ol>
      <div class="shot" style="margin:26px 0"><img :src="asset('screenshots/cloud-editor.webp')" width="1366" height="995" loading="lazy" alt="网课课程录制后使用猛贰录屏云端剪辑加字幕并导出课程视频" /></div>

      <h2>录课常见的 4 个坑</h2>
      <ul>
        <li><strong>没声音：</strong>先看「麦克风旁白」开关和电平表；正式开讲前试录 10 秒回放。</li>
        <li><strong>课件字太小：</strong>录制前把 PPT 字体放大，或只框选课件区域；不要整屏录进太多无关内容。</li>
        <li><strong>课程太长：</strong>可以分小节录，上传后逐段剪辑、分段分享；出错用暂停或截掉。</li>
        <li><strong>出现学员隐私：</strong>录制含学员姓名、头像的线上课堂前须获得同意，必要时用区域排除聊天区。</li>
      </ul>

      <h2>录完的课程怎么剪？</h2>
      <p>上传后进入云端剪辑：用「分割」「裁头」「裁尾」「删除」整理节奏；添加文本字幕；亮度/对比度/饱和度/色温用来自不同场景的课件；用比例 16:9 导出 1080p、30 或 60 FPS 的课程视频。原片不会改，成片是新副本。</p>

      <h2>课程录制常见问题</h2>
      <h3>录课用什么软件？</h3>
      <p>需要 Windows 10/11、全屏/区域、麦克风+系统声音、圆形 Facecam、上传与云剪辑时，可以用猛贰录屏；先看 <RouterLink to="/download">下载页</RouterLink> 和 <RouterLink to="/guides/how-to-choose-screen-recorder">录屏软件怎么选</RouterLink>。</p>
      <h3>知识付费课程录制能无水印吗？</h3>
      <p>注册并登录后录制的视频无水印、不限时长。每个账号分配 20GB 云盘；课程越长文件越大，注意剩余空间。</p>
      <h3>录别人网课合法吗？</h3>
      <p>录屏用于个人学习请遵守平台与版权规则；未经老师/课程方许可，请勿录制、传播或售卖付费课程内容。录制他人会议、课程前应先取得必要同意。</p>

      <p style="margin-top:26px">相关教程：<RouterLink to="/guides/screen-record-with-camera-facecam">录课时怎么带摄像头</RouterLink> · <RouterLink to="/guides/screen-record-with-sound">课程录制怎么录声音</RouterLink> · <RouterLink to="/guides/record-edit-and-share">课程录完怎么剪辑分享</RouterLink></p>
      <p><RouterLink class="btn btn-primary btn-lg" to="/download">下载猛贰录屏 Windows 安装包 →</RouterLink></p>
    </div>
  </article>
  <CtaBand title="把一节课，录成可以反复分享的课程视频。" text="下载猛贰录屏：全屏/区域、麦克风旁白、圆形 Facecam、云剪辑一站完成。" />
</template>