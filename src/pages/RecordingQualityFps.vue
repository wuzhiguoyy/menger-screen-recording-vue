<script setup>
import { RouterLink } from 'vue-router'
import { usePageHead } from '../usePageHead'
import { SITE_URL } from '../site'
import CtaBand from '../components/CtaBand.vue'

const faqs = [
  ['录屏用 30 帧还是 60 帧？', '普通软件演示、课程口播一般 30 FPS 就够；游戏、快速滚动、鼠标轨迹或需要做慢动作时再选 60 FPS。高帧率会显著增加文件大小与编码压力，不是越高越好。'],
  ['录屏 1080p 够清晰吗？', '对教程、会议和大部分知识内容，1920×1080 已经足够清晰。4K 会增加文件体积、编码负担和回放要求，除非要放大局部细节，先从 1080p 开始。'],
  ['帧率选高了会卡怎么办？', '先降低帧率和分辨率，关闭占用显卡或磁盘的软件，再检查剩余磁盘空间，并缩短录制区域。仍卡顿可按“录屏卡顿与音画不同步排查”逐步排查。'],
  ['录屏文件太大怎么变小？', '缩小录制区域、降低帧率和不必要的分辨率，减少画面里持续快速运动的区域；录完后在云端剪辑里裁剪和重新导出也能去掉冗余内容。'],
]

usePageHead({
  title: '电脑录屏怎么设置画质和帧率？1080p、30/60/120FPS 与文件大小教程（2026）',
  description: '电脑录屏帧率怎么选？30、60、120 FPS 分别适合什么场景？1080p 与更高分辨率、录制区域大小如何影响文件体积、清晰度和卡顿？本文给出 Windows 录屏设置建议、常见需求对照表和卡顿降压顺序，适合 Windows 用户按用途快速选对录屏参数。',
  path: '/guides/screen-recording-quality-fps',
  keywords: '电脑录屏帧率,录屏60帧还是30帧,录屏画质设置,录屏1080p,录屏120帧,录屏文件太大,录屏怎么清晰,录屏掉帧,Windows录屏设置,录屏分辨率和帧率',
  schema: [
    { '@context': 'https://schema.org', '@type': 'Article', headline: '电脑录屏怎么设置画质和帧率？1080p、30/60/120 FPS 与文件大小教程', url: SITE_URL + '/guides/screen-recording-quality-fps', inLanguage: 'zh-CN', datePublished: '2027-01-02', dateModified: '2027-01-02', author: { '@type': 'Organization', name: '猛贰录屏' } },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: '首页', item: SITE_URL + '/' }, { '@type': 'ListItem', position: 2, name: '录屏教程', item: SITE_URL + '/guides' }, { '@type': 'ListItem', position: 3, name: '录屏帧率与画质', item: SITE_URL + '/guides/screen-recording-quality-fps' }] },
  ],
})
</script>

<template>
  <section class="page-hero">
    <div class="container">
      <nav class="breadcrumb" aria-label="面包屑导航"><RouterLink to="/">首页</RouterLink> / <RouterLink to="/guides">录屏教程</RouterLink> / 录屏帧率与画质</nav>
      <span class="eyebrow">QUALITY &amp; FPS</span>
      <h1>电脑录屏怎么设置画质和帧率？30 / 60 / 120 FPS 教程</h1>
      <p>帧率越高越清晰？1080p 够不够？文件为什么那么大？录屏画质、流畅度与文件大小是一个取舍，先按用途选参数，再看电脑能不能稳得住。</p>
      <p class="hero-note">更新于 2027-01-02 · 适用 Windows 10 / 11 · 以猛贰录屏当前版本的画质/帧率选项为准</p>
    </div>
  </section>
  <article class="section">
    <div class="container prose" style="max-width:900px">
      <div class="panel" style="padding:24px;margin-bottom:24px"><strong>一分钟答案：</strong>课程、会议、软件演示先选 <strong>1080p + 30 FPS</strong>；游戏或快速滚动可试 <strong>60 FPS</strong>；120 FPS 只给高刷新率游戏和慢动作素材。录屏卡顿就按“先降帧率 → 降分辨率/缩小区域 → 关高占用程序 → 检查磁盘”的顺序排查。</div>

      <h2>帧率（FPS）到底是什么？</h2>
      <p>FPS 表示每秒记录多少张画面。30 FPS 每秒 30 张，60 FPS 每秒 60 张，120 FPS 每秒 120 张。帧率越高，鼠标移动、游戏动作和滚动越顺滑，但每秒要编码、写入磁盘的数据也越多，对 CPU、显卡（或硬件编码器）与磁盘的要求更高。</p>
      <p>帧率不会让静止文字变得更清晰。清晰度主要取决于分辨率、录制区域和编码质量；帧率决定动作是否连贯。</p>

      <h2>30 / 60 / 120 FPS 怎么选？</h2>
      <div class="grid-2">
        <div class="panel"><h3>30 FPS</h3><p>适合：PPT、软件演示、网课口播、会议、网页教程。大多数平台和教程都以 30 FPS 为主，文件更小，编码压力更低，是稳妥默认值。</p></div>
        <div class="panel"><h3>60 FPS</h3><p>适合：游戏、滚动网页、快速鼠标操作、需要慢动作剪辑的素材。流畅度明显提升，同时文件大小和性能占用也会上升。</p></div>
        <div class="panel"><h3>120 FPS</h3><p>适合：高刷新率游戏、做 1/2 或 1/4 慢动作的高水平玩家。普通讲解观看收益很小，会大幅增加文件大小和卡顿风险。</p></div>
        <div class="panel"><h3>15–24 FPS</h3><p>只适合对流畅度要求很低的演示。动作、鼠标指针可能出现明显不连贯；一般不建议课程或游戏使用。</p></div>
      </div>
      <p>猛贰录屏可选 15–120 FPS；如果所选帧率超出当前设备能力，会自动回退并提示。外接摄像头本身的帧率也会影响画面观感（例如摄像头只支持 30 FPS 时，60 FPS 的录屏并不会让人像更流畅）。</p>

      <h2>分辨率、录制区域和文件大小的关系</h2>
      <ul>
        <li><strong>区域越小，编码压力越低：</strong>只录课件或一块软件窗口，比录整个 4K 桌面更省资源，也不会把任务栏、通知和无关窗口录进去。</li>
        <li><strong>像素越多，编码与磁盘压力越大：</strong>4K 的像素数量约是 1080p 的 4 倍。对普通课程，1080p 通常已经足够；要保留放大查看细节才考虑更高分辨率。</li>
        <li><strong>帧率翻倍，文件往往更大：</strong>每秒更多的画面意味着更多编码数据。高帧率游戏录制会比 30 FPS 教程更容易占满磁盘。</li>
        <li><strong>画面一直在动更占空间：</strong>静态 PPT 比高动态游戏更省码率；录制前把不必要的动画、弹窗和通知关掉。</li>
      </ul>
      <p>没有一种“绝对最清晰又最小”的参数。先确定发布平台和观看设备，再在清晰度、流畅度、文件大小之间取平衡。</p>

      <h2>录屏卡顿？按这个顺序降参数</h2>
      <ol>
        <li><strong>先把帧率降一档：</strong>60 → 30，或 120 → 60。通常是最直接影响编码与磁盘压力的设置。</li>
        <li><strong>缩小录制区域：</strong>能只录课件窗口就不要录整个桌面；确认没有把 4K 监控屏或高刷新率输出整屏录进来。</li>
        <li><strong>关闭高占用程序：</strong>结束不必要的游戏、浏览器视频、直播推流、剪辑软件和其他录屏工具。</li>
        <li><strong>检查剩余磁盘空间：</strong>录制磁盘接近满时写入会变慢。保持足够剩余空间，并用系统盘之外的正常磁盘测试。</li>
        <li><strong>检查摄像头和音频：</strong>摄像头、麦克风和系统声音都也在占用资源。先关闭不用的设备或 Facecam 试录。</li>
        <li><strong>仍卡就做 10 秒最小测试：</strong>只录一个小区域、30 FPS、不开摄像头，确认是否恢复；然后逐项加回，定位瓶颈。</li>
      </ol>
      <p>完整排查步骤与“音画不同步”的处理见<RouterLink to="/guides/screen-recording-lag-fix">录屏卡顿、掉帧、音画不同步排查</RouterLink>；Windows 基础录制步骤见<RouterLink to="/guides/how-to-screen-record-windows">Windows 电脑怎么录屏</RouterLink>。</p>

      <h2>不同用途的推荐参数</h2>
      <div class="grid-2">
        <div class="panel"><h3>网课 / 知识付费</h3><p>1080p、30 FPS、麦克风旁白 + 可选 Facecam。先保证声音清楚和画面稳定，再追求更高帧率。</p></div>
        <div class="panel"><h3>软件演示 / 办公教程</h3><p>1080p、30 FPS，用区域录窗口；需要展示快速滚动或鼠标轨迹时可试 60 FPS。</p></div>
        <div class="panel"><h3>游戏录屏</h3><p>先 1080p、60 FPS；硬件支持且磁盘够用时才试 120 FPS。参考<RouterLink to="/guides/game-screen-recording">游戏录屏教程</RouterLink>。</p></div>
        <div class="panel"><h3>会议记录</h3><p>通常 1080p、30 FPS 足够；先确认录制授权，声音优先于高画质。</p></div>
      </div>

      <h2>电脑录屏帧率与画质常见问题</h2>
      <h3 v-for="f in faqs" :key="f[0]">{{ f[0] }}</h3>
      <p v-for="f in faqs" :key="f[0] + '-a'">{{ f[1] }}</p>

      <p style="margin-top:24px">继续看：<RouterLink to="/guides/screen-record-with-sound">电脑录屏怎么录声音</RouterLink> · <RouterLink to="/guides/screen-record-with-camera-facecam">录屏怎么带摄像头</RouterLink> · <RouterLink to="/guides/record-edit-and-share">录完怎么剪辑</RouterLink> · <RouterLink to="/guides/how-to-choose-screen-recorder">录屏软件怎么选</RouterLink></p>
      <p><RouterLink class="btn btn-primary btn-lg" to="/download">下载猛贰录屏 Windows 安装包 →</RouterLink></p>
    </div>
  </article>
  <CtaBand title="先选对参数，再开始录。" text="猛贰录屏支持 15–120 FPS，高帧率会按设备能力回退并提示。" />
</template>
