<script setup>
import { RouterLink } from 'vue-router'
import { usePageHead } from '../usePageHead'
import { SITE_URL, asset } from '../site'
import CtaBand from '../components/CtaBand.vue'

usePageHead({
  title: '电脑录屏怎么录声音？系统声音和麦克风同时录制设置教程',
  description: '电脑录屏没有声音怎么办？教你在 Windows 录屏时打开系统声音和麦克风旁白、独立调音量、看电平表，同时录讲解和电脑内视频声音，并检查设备与静音状态。',
  path: '/guides/screen-record-with-sound',
  keywords: '电脑录屏怎么录声音,录屏没声音,Windows录屏录系统声音,录屏麦克风,录屏录内部声音,录屏怎么录讲解,系统声音录制,麦克风旁白录制',
  schema: [
    { '@context': 'https://schema.org', '@type': 'HowTo', name: '电脑录屏怎么录声音：系统声音与麦克风同时录', totalTime: 'PT2M', step: [
      { '@type': 'HowToStep', name: '打开系统声音', text: '在猛贰录屏主界面「录制内容」下打开「系统声音」开关，录制电脑正在播放的视频、会议或游戏声音。' },
      { '@type': 'HowToStep', name: '打开麦克风旁白', text: '需要讲解时再打开「麦克风旁白」开关，说话时观察实时电平表是否有跳动。' },
      { '@type': 'HowToStep', name: '分别调音量', text: '系统声音与麦克风可以独立开关、调节音量；戴耳机可减少外放声音被再次录进麦克风。' },
      { '@type': 'HowToStep', name: '试录检查', text: '先录几秒并播放，确认两路声音都有后再开始正式录制；录完后可上传云盘或进入云剪辑调音量/淡入淡出。' },
    ] },
    { '@context': 'https://schema.org', '@type': 'Article', headline: '电脑录屏怎么录声音？系统声音与麦克风教程', url: SITE_URL + '/guides/screen-record-with-sound', inLanguage: 'zh-CN', datePublished: '2026-12-26', dateModified: '2026-12-26', author: { '@type': 'Organization', name: '猛贰录屏' } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: '首页', item: SITE_URL + '/' }, { '@type': 'ListItem', position: 2, name: '录屏教程', item: SITE_URL + '/guides' }, { '@type': 'ListItem', position: 3, name: '电脑录屏怎么录声音', item: SITE_URL + '/guides/screen-record-with-sound' }] },
  ],
})
</script>

<template>
  <section class="page-hero">
    <div class="container">
      <nav class="breadcrumb" aria-label="面包屑导航"><RouterLink to="/">首页</RouterLink> / <RouterLink to="/guides">录屏教程</RouterLink> / 怎么录声音</nav>
      <span class="eyebrow">AUDIO RECORDING</span>
      <h1>电脑录屏怎么录声音？系统声音和麦克风同时录</h1>
      <p>录屏录完才发现没有声音，是最常见的翻车。Windows 录屏要把“电脑里播放的声音”和“你说话的声音”分开处理：一个要开系统声音，一个要开麦克风旁白。</p>
    </div>
  </section>
  <article class="section">
    <div class="container prose" style="max-width:900px">
      <h2>先说区别：系统声音和麦克风旁白</h2>
      <div class="grid-2">
        <div class="panel"><h3>系统声音（内录）</h3><p>电脑正在播放的声音：视频原声、网页课程、游戏音效、会议里别人的发言。需要录这些内容时，把主界面的「系统声音」打开。</p></div>
        <div class="panel"><h3>麦克风旁白（外录）</h3><p>你对着麦克风说的话。做讲解、课程、产品演示时打开「麦克风旁白」，它和系统声音可以各自开关、各自调音量。</p></div>
      </div>

      <h2>录屏时把两路声音都录进去：4 步</h2>
      <ol>
        <li><strong>打开「系统声音」：</strong>在猛贰录屏主窗口的「录制内容」下，把系统声音开关打开。</li>
        <li><strong>打开「麦克风旁白」：</strong>需要自己讲解时打开；说话时看旁边的实时电平表有没有跳动（跳说明收到声音了）。</li>
        <li><strong>戴耳机、分别试音：</strong>建议用耳机听电脑声音，避免扬声器的声音又被麦克风录进去造成回音。系统声音和麦克风音量是独立的，可以先各录 3 秒测试。</li>
        <li><strong>开始录制：</strong>点击「开始录制」，3 秒倒计时后开始；F10 暂停/继续，F9 停止并保存。</li>
      </ol>
      <div class="shot" style="margin:26px 0"><img :src="asset('screenshots/hero-main.webp')" width="1126" height="755" loading="lazy" alt="猛贰录屏主界面的系统声音与麦克风旁白开关和实时电平" /></div>

      <h2>录屏没有声音？按这个顺序检查</h2>
      <ul>
        <li><strong>只录到画面没有电脑声音：</strong>检查系统声音是否打开，电脑的输出/播放设备是否正常出声。</li>
        <li><strong>只录到电脑声、没有自己的声音：</strong>检查「麦克风旁白」是否打开，说话时电平表是否在跳。</li>
        <li><strong>麦克风电平一直不动：</strong>检查 Windows 的麦克风权限与输入设备、麦克风是否静音/被拔掉；换一个麦克风或插紧接口后重新打开应用。</li>
        <li><strong>自己的声音和系统声混在一起、有回音：</strong>改用耳机监听，别用扬声器外放，并适当降低麦克风增益。</li>
      </ul>

      <h2>录完还能调音量吗？</h2>
      <p>可以。上传到云盘后进入云端剪辑：在时间线选中片段，可以把音量调到 0–200%，静音，或给源声音设置淡入/淡出 0–3000ms。如果只想留住画面和旁白，也可以把某一段的源声音静音。</p>

      <h2>常见问题</h2>
      <h3>可以一边放视频一边用麦克风讲解吗？</h3>
      <p>可以，把「系统声音」和「麦克风旁白」同时打开。但画面里电脑声音和你的讲解会同时存在，建议戴耳机避免回音。</p>
      <h3>只录麦克风、不录电脑声音可以吗？</h3>
      <p>可以。关掉「系统声音」，只开「麦克风旁白」。</p>

      <p style="margin-top:26px">推荐继续看：<RouterLink to="/guides/how-to-screen-record-windows">Windows 电脑怎么录屏</RouterLink> · <RouterLink to="/guides/screen-record-with-camera-facecam">录屏怎么带摄像头</RouterLink> · <RouterLink to="/guides/record-edit-and-share">录完怎么剪辑分享</RouterLink></p>
      <p><RouterLink class="btn btn-primary btn-lg" to="/download">下载猛贰录屏 Windows 安装包 →</RouterLink></p>
    </div>
  </article>
  <CtaBand title="声音对了，录屏才算成功。" text="立即下载安装猛贰录屏，系统声音和麦克风旁白分开开关、分别调节。" />
</template>