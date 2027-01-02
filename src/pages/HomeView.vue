<script setup>
import { RouterLink } from 'vue-router'
import { usePageHead } from '../usePageHead'
import { featureCards, faqs, steps, guides } from '../content'
import { SITE_URL, DOWNLOAD_URL, DOWNLOAD_SIZE, DOWNLOAD_VERSION, asset, absUrl } from '../site'
import CtaBand from '../components/CtaBand.vue'

const featureIcons = { screen: 'feature-icons/screen.webp', mic: 'feature-icons/mic.webp', face: 'feature-icons/face.webp', scissors: 'feature-icons/scissors.webp', cloud: 'feature-icons/cloud.webp', edit: 'feature-icons/edit.webp' }
const homeFaqs = faqs.slice(0, 6)

usePageHead({
  title: '猛贰录屏（猛二录屏）- Windows 电脑录屏软件｜自媒体/知识付费录屏 · 录屏软件下载',
  description: '在找网页录屏、在线录屏工具、PC 网页录屏、浏览器录屏或免费网页录屏？猛贰录屏（也常被搜作「猛二录屏」）是 Windows 电脑录屏软件（需安装 EXE）：高清录屏、系统声音+麦克风、圆形 Facecam、20GB 云盘与云剪辑；另附网页录屏对比、自媒体录屏、知识付费课程、小红书/抖音/B站/公众号录制教程。',
  path: '/',
  keywords: '猛贰录屏,猛二录屏,猛二录屏软件,猛二录屏下载,猛二录屏官网,Windows录屏软件,Windows电脑录屏软件,电脑录屏,Windows怎么录屏,电脑怎么录屏,电脑录屏怎么录声音,录屏带摄像头,高清录屏,屏幕录制,云盘录屏,云端剪辑,录屏软件下载,麦克风录制,摄像头录屏,Facecam,截图标注,自媒体录屏,知识付费录屏,知识付费课程录制,小红书录屏,抖音录屏,B站录屏,公众号录屏,网页录屏,在线录屏工具,网页录屏,在线录屏工具,PC网页录屏,浏览器录屏,免费网页录屏,不用下载软件录屏,浏览器直接录制屏幕,网页版录屏保存视频,在线屏幕录制工具免费,网页录屏怎么录声音,网页录屏支持系统音频,电脑网页录屏工具,无安装录屏工具,免费在线录屏，不用装软件,浏览器一键录屏教程,网页录屏工具分享,PC免安装录屏神器,在线录屏，保存高清视频,网页端录屏，适合演示教程',
  schema: [
    {
      '@context': 'https://schema.org', '@type': 'SoftwareApplication',
      name: '猛贰录屏', alternateName: ['猛二录屏', '猛二录屏软件'], applicationCategory: 'MultimediaApplication', operatingSystem: 'Windows 10, Windows 11',
      softwareVersion: DOWNLOAD_VERSION, inLanguage: 'zh-CN', url: SITE_URL + '/', downloadUrl: DOWNLOAD_URL,
      screenshot: [absUrl('screenshots/hero-main.webp'), absUrl('screenshots/cloud-editor.webp')],
      description: 'Windows 高清录屏与云剪辑软件，支持系统声音、麦克风、圆形 Facecam 美颜、截图标注和 20GB 云盘。',
      featureList: ['全屏与指定区域录制', '麦克风 + 系统声音', '圆形 Facecam 美颜小窗', '截图与箭头/矩形/文字/马赛克标注', '20GB 云盘与断点续传', '在线云端剪辑'],
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: homeFaqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [{ '@type': 'ListItem', position: 1, name: '首页', item: SITE_URL + '/' }],
    },
  ],
})
</script>

<template>
  <section class="hero">
    <div class="container hero-grid">
      <div class="hero-copy">
        <p class="eyebrow">Windows 10 / 11 · 高清屏幕录制</p>
        <h1>Windows 电脑录屏软件<br /><span class="grad">录下来，剪出来。</span></h1>
        <p class="lead">猛贰录屏是一款 Windows 桌面录屏与云端剪辑工具：全屏或指定区域录制，系统声音 + 麦克风同时收，可选圆形 Facecam 美颜小窗，录完自动上云、一键分享，还能在浏览器里继续剪。有些用户会把它搜作「猛二录屏」，也是同一个产品。</p>
        <div class="hero-actions">
          <a class="btn btn-primary btn-lg" :href="DOWNLOAD_URL" download>立即下载 Windows 版 ↓</a>
          <RouterLink class="btn btn-outline btn-lg" to="/features">查看全部功能 →</RouterLink>
        </div>
        <p class="hero-note">下载得到官方 EXE 安装包（{{ DOWNLOAD_SIZE }}）· Windows 10 / 11 64 位 · 双击后在 UAC 点“是”，再按向导安装</p>
        <div class="hero-meta"><span>OBS Studio 33 内核</span><span>最高 4K 原生自适应</span><span>录后无水印</span></div>
      </div>
      <div class="hero-visual">
        <div class="window-frame">
          <div class="window-bar"><i></i><i></i><i></i><span>猛贰录屏 · 准备录制</span></div>
          <img :src="asset('screenshots/hero-main.webp')" width="1126" height="755" alt="猛贰录屏主界面：全屏录制、系统声音、麦克风旁白、圆形 Facecam 小窗与 1080p/60FPS 设置" fetchpriority="high" />
        </div>
        <div class="float-chip chip-a"><b>●</b> 1080p / 60 FPS 高清录制</div>
        <div class="float-chip chip-b"><b>CAM</b> 圆形 Facecam 美颜小窗</div>
        <div class="float-chip chip-c"><b>20 GB</b> 专属云盘，自动分发</div>
      </div>
    </div>
    <div class="container">
      <div class="stats">
        <div class="stat"><strong>1080P</strong><span>高清录制，原生画质自适应最高 4K</span></div>
        <div class="stat"><strong>120 FPS</strong><span>最高帧率可选，高帧率按设备回退提示</span></div>
        <div class="stat"><strong>20 GB</strong><span>每个账号自动分配的云盘空间</span></div>
        <div class="stat"><strong>3 步</strong><span>下载安装包 → 双击安装 → 打开就录</span></div>
      </div>
    </div>
  </section>

  <section class="section" id="features">
    <div class="container">
      <div class="section-head center">
        <span class="kicker">ALL IN ONE RECORDER</span>
        <h2>录屏、标注、上云、剪辑，一套就够</h2>
        <p>从按下录制到分享成片，少切几个软件，多一点专注。</p>
      </div>
      <div class="feature-grid">
        <article v-for="f in featureCards" :key="f.title" class="feature-card">
          <img class="feature-icon" :src="asset(featureIcons[f.icon] || 'feature-icons/screen.webp')" :alt="f.title + ' 图标'" width="68" height="68" loading="lazy" />
          <h3>{{ f.title }}</h3>
          <p>{{ f.text }}</p>
        </article>
      </div>
    </div>
  </section>

  <section class="section white" id="workflow">
    <div class="container split">
      <div>
        <span class="kicker">DESIGNED FOR CREATORS</span>
        <h3>从录制到分享，不用来回切换工具</h3>
        <p>给知识付费课程、自媒体内容（小红书/抖音/B站/公众号）、产品演示、游戏高光、远程会议和知识分享准备的桌面录屏工作流。录完直接上传云端，生成私密分享链接；还想要更精炼的版本，就在云端继续剪。</p>
        <ul class="check-list">
          <li>3 秒倒计时开录，暂停 / 继续 / 停止随时可控</li>
          <li>F9 开始或停止、F10 暂停、F8 随时截图</li>
          <li>录完自动上传：8MB 分片 × 3 并发，支持断点续传</li>
          <li>“我的录制”支持搜索、分页、重命名、删除、站内下载</li>
          <li>登录后无水印、不限时长；游客单次最长 2 分钟</li>
          <li>点 X 收进右下角托盘，录制和上传不中断</li>
        </ul>
        <p style="margin-top:22px"><RouterLink class="btn btn-ghost" to="/features">查看完整功能清单 →</RouterLink></p>
      </div>
      <div>
        <figure class="shot-card" style="margin:0">
          <div class="shot"><img :src="asset('screenshots/recordings.webp')" width="1046" height="795" loading="lazy" alt="猛贰录屏“我的录制”列表：分页、搜索、每行播放/下载/分享/重命名/剪辑/删除" /></div>
          <figcaption class="caption">“我的录制”：云端历史、搜索分页、分享链接和云端剪辑入口都在这。</figcaption>
        </figure>
      </div>
    </div>
  </section>

  <section class="section" id="screens">
    <div class="container">
      <div class="section-head">
        <span class="kicker">REAL SCREENSHOTS</span>
        <h2>看看它在 Windows 上的界面样子</h2>
        <p>下面是脱敏后的界面示意，已替换真实桌面、账号、文件路径和人脸，不含个人隐私。</p>
      </div>
      <div class="shot-grid">
        <figure class="shot-card">
          <div class="shot"><img :src="asset('screenshots/screenshot-annotated-demo.webp')" width="1920" height="1080" loading="lazy" alt="猛贰录屏截图标注示意：示例文档上显示箭头、矩形和文字标注（演示界面）" /></div>
          <h3>截图与标注</h3><p>录制中按 F8，或用截图入口；箭头、矩形、文字、马赛克，直接保存 PNG。</p>
        </figure>
        <figure class="shot-card">
          <div class="shot"><img :src="asset('screenshots/facecam-demo.webp')" width="960" height="540" loading="lazy" alt="猛贰录屏 Facecam 示意：圆形摄像头小窗，可拖动缩放镜像与美颜（示例头像）" /></div>
          <h3>圆形 Facecam 小窗</h3><p>可选打开摄像头：拖动位置、20/30/40% 缩放、镜像、磨皮与提亮 0–100。</p>
        </figure>
        <figure class="shot-card">
          <div class="shot"><img :src="asset('screenshots/playback-demo.webp')" width="1046" height="835" loading="lazy" alt="猛贰录屏内置播放器示意：示例录制回放、下载、分享与剪辑" /></div>
          <h3>内置播放与分享</h3><p>上传完成后在线回放，复制私密分享链接、下载 MP4、重命名、删除或进入剪辑。</p>
        </figure>
        <figure class="shot-card">
          <div class="shot"><img :src="asset('screenshots/settings-demo.webp')" width="806" height="635" loading="lazy" alt="猛贰录屏设置页示意：默认帧率与快捷键（不含真实账号和路径）" /></div>
          <h3>简洁的设置与账号</h3><p>默认帧率、Facecam 设置、账号登录与云盘配额一目了然。</p>
        </figure>
      </div>
    </div>
  </section>

  <section class="section white" id="cloud-editing">
    <div class="container split reverse">
      <div>
        <span class="kicker">CLOUD EDITOR</span>
        <h2 style="font-size:clamp(28px,3.4vw,42px);color:var(--ink);margin:0 0 14px">录制直接剪，导出新副本</h2>
        <p>不用先下载大文件再装剪辑软件。猛贰录屏的云端剪辑把片段处理、字幕、调色、比例和导出放进浏览器工作台：草稿自动保存，渲染交给服务端 FFmpeg 队列，原片始终不动。</p>
        <ul class="check-list">
          <li>分割、裁头、裁尾、删除片段，0.25–4x 变速、倒放、定格、静音</li>
          <li>文本与字幕：字体、字号、颜色、描边、背景、位置、起止时间</li>
          <li>画面：亮度 / 对比度 / 饱和度 / 色温 / 锐化 / 暗角</li>
          <li>滤镜预设与强度、16:9 / 9:16 / 1:1 / 4:3 / 原始 + 适应/填充</li>
          <li>淡入淡出、模糊/颗粒，1080p、30/60 FPS 导出，可取消和重试</li>
        </ul>
        <p style="margin-top:22px"><RouterLink class="btn btn-primary" to="/cloud-editing">了解云端剪辑 →</RouterLink></p>
        <p class="caption" style="margin-top:14px">当前 v0.8 为预览版：媒体上传/云盘素材、贴纸、转场、画中画、背景模糊等面板仍在持续补齐。</p>
      </div>
      <div>
        <figure class="shot-card" style="margin:0">
          <div class="shot"><img :src="asset('screenshots/cloud-editor.webp')" width="1366" height="995" loading="lazy" alt="猛贰录屏云端剪辑工作台：左侧标签面板、中间预览、右侧属性、底部多轨时间线" /></div>
          <figcaption class="caption">云端剪辑工作台（v0.8 preview）：标签面板 + 预览 + 属性 + 多轨时间线。</figcaption>
        </figure>
      </div>
    </div>
  </section>

  <section class="section" id="how">
    <div class="container">
      <div class="section-head center"><span class="kicker">HOW IT WORKS</span><h2>三步，开始你的第一段录制</h2></div>
      <div class="steps">
        <article v-for="s in steps" :key="s.n" class="step"><b>{{ s.n }}</b><h3>{{ s.title }}</h3><p>{{ s.text }}</p></article>
      </div>
    </div>
  </section>

  <section class="section" id="guides">
    <div class="container">
      <div class="section-head center">
        <span class="kicker">RECORDING TUTORIALS</span>
        <h2>Windows 录屏教程：第一次录也能学会</h2>
        <p>系统自带录屏怎么开、录屏没声音怎么办、怎么带摄像头、录完怎么剪辑？还包含自媒体录屏、知识付费课程、小红书/抖音/B站、游戏/会议录屏和网页录屏对比。</p>
      </div>
      <div class="feature-grid">
        <RouterLink v-for="g in guides.slice(0, 3)" :key="g.to" :to="g.to" class="feature-card">
          <div class="icon-chip">{{ g.tag }}</div>
          <h3>{{ g.title }}</h3><p>{{ g.desc }}</p>
          <p style="margin-top:10px;color:var(--accent);font-weight:700">阅读教程 →</p>
        </RouterLink>
      </div>
      <p style="text-align:center;margin-top:26px"><RouterLink class="btn btn-ghost" to="/guides">查看全部录屏教程 →</RouterLink></p>
      <p style="text-align:center;margin-top:14px;font-size:14px">热门场景：<RouterLink to="/guides/self-media-screen-recording">自媒体录屏</RouterLink> · <RouterLink to="/guides/game-screen-recording">游戏录屏</RouterLink> · <RouterLink to="/guides/course-recording">课程录制软件</RouterLink> · <RouterLink to="/guides/meeting-recording">会议录屏</RouterLink> · <RouterLink to="/guides/watermark-free-screen-recording">无水印录屏</RouterLink></p>
    </div>
  </section>
  <section class="section white" id="faq">
    <div class="container">
      <div class="section-head center"><span class="kicker">FAQ</span><h2>录屏与下载常见问题</h2></div>
      <div class="faq-list">
        <details v-for="(f, i) in homeFaqs" :key="f.q" class="faq-item" :open="i === 0"><summary>{{ f.q }}</summary><div class="answer">{{ f.a }}</div></details>
      </div>
      <p style="text-align:center;margin-top:24px"><RouterLink class="btn btn-ghost" to="/faq">查看全部常见问题 →</RouterLink></p>
    </div>
  </section>

  <CtaBand />
</template>