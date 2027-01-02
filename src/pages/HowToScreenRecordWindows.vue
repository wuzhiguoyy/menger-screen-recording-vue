<script setup>
import { RouterLink } from 'vue-router'
import { usePageHead } from '../usePageHead'
import { SITE_URL, asset } from '../site'
import CtaBand from '../components/CtaBand.vue'

usePageHead({
  title: 'Windows 电脑怎么录屏？Windows 11/10 录屏方法教程（2026，含声音与摄像头）',
  description: 'Windows 11/10 电脑怎么录屏？先给一分钟答案，再对比自带 Xbox Game Bar、PowerPoint 和猛贰录屏：手把手讲全屏或区域录制、系统声音与麦克风、摄像头 Facecam、帧率、停止保存、上传分享与云剪辑的完整步骤。',
  path: '/guides/how-to-screen-record-windows',
  keywords: 'Windows怎么录屏,电脑怎么录屏,Windows11怎么录屏,Windows10录屏,Win+G录屏,电脑录屏教程,Windows录屏软件,屏幕录制教程',
  schema: [
    { '@context': 'https://schema.org', '@type': 'HowTo', name: 'Windows 电脑怎么录屏？使用猛贰录屏录制全屏或指定区域', totalTime: 'PT3M',
      step: [
        { '@type': 'HowToStep', name: '下载安装', text: '打开 mengpc.com/download 下载 Windows 安装包 EXE，双击后在 UAC 点“是”，再按向导安装。' },
        { '@type': 'HowToStep', name: '选择录制范围', text: '打开猛贰录屏，选择全屏或区域；需要讲解时打开麦克风旁白，需要录电脑内播放的声音时打开系统声音。' },
        { '@type': 'HowToStep', name: '开始录制', text: '选择帧率后点开始录制，3 秒倒计时后开始；F10 暂停/继续，F9 停止。' },
        { '@type': 'HowToStep', name: '上传与分享', text: '停止后填写标题上传，完成后到我的录制回放、复制分享链接或进入云端剪辑。' },
      ] },
    { '@context': 'https://schema.org', '@type': 'Article', headline: 'Windows 电脑怎么录屏？', url: SITE_URL + '/guides/how-to-screen-record-windows', inLanguage: 'zh-CN', datePublished: '2026-12-26', dateModified: '2027-01-02', author: { '@type': 'Organization', name: '猛贰录屏' } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: '首页', item: SITE_URL + '/' }, { '@type': 'ListItem', position: 2, name: '录屏教程', item: SITE_URL + '/guides' }, { '@type': 'ListItem', position: 3, name: 'Windows 电脑怎么录屏', item: SITE_URL + '/guides/how-to-screen-record-windows' }] },
  ],
})
</script>

<template>
  <section class="page-hero">
    <div class="container">
      <nav class="breadcrumb" aria-label="面包屑导航"><RouterLink to="/">首页</RouterLink> / <RouterLink to="/guides">录屏教程</RouterLink> / Windows 怎么录屏</nav>
      <span class="eyebrow">HOW TO RECORD</span>
      <h1>Windows 电脑怎么录屏？Windows 11 / 10 录屏方法教程</h1>
      <p>想在 Windows 上录屏，先看你要录什么：只录一个游戏窗口、录整个桌面，还是带麦克风、摄像头讲解的完整视频？下面从 Windows 自带录屏讲起，再给出一套适合教程、会议、演示和分享的完整方案。</p>
      <p class="hero-note">更新于 2027-01-02 · 适用 Windows 10 / 11 · 实测步骤以猛贰录屏当前版本为准</p>
    </div>
  </section>
  <article class="section">
    <div class="container prose" style="max-width:900px">
      <div class="panel" style="padding:24px;margin-bottom:24px"><strong>一分钟答案：</strong>快速录游戏或单个窗口，按 <strong>Win+G</strong> 用系统自带 Game Bar；需要录整个桌面、指定区域，并同时带系统声音、麦克风讲解和 Facecam 人像，就打开猛贰录屏，选「全屏」或「区域」→ 打开声音 → 开始录制，最后停止、上传和剪辑。</div>
      <h2>方法一：Windows 自带 Xbox Game Bar（Win+G）</h2>
      <p>Windows 10 / 11 自带 Xbox Game Bar。按键盘上的 <strong>Win+G</strong> 可以打开录制面板，也可以直接按 <strong>Win+Alt+R</strong> 开始或停止录制。它是系统自带、无需安装的最快方式，适合快速录一个游戏或应用窗口。</p>
      <p>但要注意它的限制：Game Bar 主要针对活动窗口，录“桌面”“文件资源管理器”或整个屏幕时可能不方便，也不适合切换多个窗口的完整讲解；想选录制区域、添加圆形摄像头画面或录制系统声音与麦克风分别调整，系统自带工具往往不够用。</p>

      <h2>方法二：用猛贰录屏录全屏 / 指定区域</h2>
      <p>如果视频是给客户、学生或同事看的，通常需要更完整的画面与后期。下面是 Windows 电脑怎么录屏的通用步骤（以猛贰录屏为例）：</p>
      <ol>
        <li><strong>下载安装：</strong>打开 <RouterLink to="/download">猛贰录屏下载页</RouterLink> 下载 Windows 安装包 EXE，双击，在 UAC 点“是”，按安装向导点“下一步”。安装完成后桌面/开始菜单会出现「猛贰录屏」。</li>
        <li><strong>选择录制范围：</strong>打开主窗口，选「全屏」录整个显示器；或选「区域」只录课件、软件界面、网页等一块范围。</li>
        <li><strong>打开要录的声音：</strong>录电脑里的视频、会议或游戏声音，打开「系统声音」；要录自己的讲解，打开「麦克风旁白」。两者可以同时开，旁边有实时电平。</li>
        <li><strong>需要人像就开 Facecam：</strong>点击 Facecam 开关，可选圆形小窗，并进行位置、缩放、镜像、磨皮/提亮设置。</li>
        <li><strong>设置帧率并开始：</strong>在帧率下拉选 60 FPS 等选项，点击「开始录制」。3 秒倒计时后开录；录制中 F10 暂停/继续，F9 停止，F8 可以截图。</li>
        <li><strong>停止、上传、分享：</strong>停止后填写标题上传云盘。上传完成后在「我的录制」里播放、复制分享链接，或点击「剪辑」继续剪。</li>
      </ol>
      <div class="shot" style="margin:26px 0"><img :src="asset('screenshots/hero-main.webp')" width="1126" height="755" loading="lazy" alt="Windows 电脑录屏软件猛贰录屏主界面：全屏/区域、系统声音、麦克风、Facecam 与帧率设置" /></div>

      <h2>方法三：PowerPoint 屏幕录制（适合做课件）</h2>
      <p>如果你正在做 PowerPoint 课件，可以用 PowerPoint 的「插入 → 屏幕录制」录下一段操作再放到幻灯片里。它适合课件演示，但需要一个打开的 PowerPoint 环境，也不适合把录屏发到云盘、生成分享链接或给视频加上摄像头画面的需求。</p>

      <h2>三种方法怎么选？</h2>
      <div class="grid-2">
        <div class="panel"><h3>快速录游戏窗口</h3><p>用 Windows 自带 Game Bar：Win+G 或 Win+Alt+R，最省步骤。</p></div>
        <div class="panel"><h3>录教程、演示、带旁白</h3><p>用猛贰录屏：全屏/区域、系统声音+麦克风、圆形 Facecam、截图标注、云盘分享和云剪辑都在一个流程里。</p></div>
      </div>

      <h2>录前 60 秒检查清单</h2>
      <ol>
        <li>先把要录的课件、软件或网页打开，并确认它没有被别的窗口遮挡；准备好要演示的步骤。</li>
        <li>选全屏或区域。只录一块 PPT/软件窗口时用「区域」，可减少无关画面。</li>
        <li>打开要录的声音：电脑内声音用「系统声音」，自己讲解用「麦克风旁白」。两路都能试录 3 秒再回放。</li>
        <li>需要人像时打开「Facecam 小窗」，把人像拖到不挡内容的位置；录前检查摄像头画面。</li>
        <li>选择帧率。演示类通常 30 FPS 足够，游戏或快速操作可试 60 FPS；确认磁盘有足够空间。</li>
        <li>录制后先停止并等待保存完成，再上传、回放或进入云剪辑。</li>
      </ol>

      <h2>常见误区：为什么“录了但不好用”？</h2>
      <ul>
        <li><strong>用 Game Bar 录桌面却发现录不到：</strong>Game Bar 偏向当前游戏/活动窗口，要录完整桌面或跨窗口演示，选用专门的 Windows 录屏软件。</li>
        <li><strong>画面有但没有讲解声：</strong>只开了系统声音。需要自己讲解时还要打开「麦克风旁白」。</li>
        <li><strong>文件太大/动作模糊：</strong>降低不必要的帧率、缩小录制区域，并在网速一般时考虑先降低画质。分辨率、帧率与文件大小的关系见<RouterLink to="/guides/screen-recording-quality-fps">录屏帧率与画质设置</RouterLink>。</li>
        <li><strong>录完卡顿、掉帧：</strong>关闭高占用应用，先降帧率/分辨率排查，详见<RouterLink to="/guides/screen-recording-lag-fix">录屏卡顿与音画不同步排查</RouterLink>。</li>
      </ul>

      <h2>Windows 怎么录屏常见问题</h2>
      <h3>Windows 自带录屏能录全屏吗？</h3>
      <p>Game Bar 主要录制当前游戏/活动窗口，并非所有桌面应用与文件资源管理器都能顺利录。如果要录完整桌面、切换窗口或选指定范围，建议用猛贰录屏。</p>
      <h3>录屏文件保存在哪里？</h3>
      <p>使用猛贰录屏时，停止后按提示上传云盘；上传完成后可在「我的录制」观看和下载 MP4。客户端不建立长期本地素材库，上传校验成功后会清理临时缓存。</p>
      <h3>录制中人像会挡画面吗？</h3>
      <p>Facecam 圆形小窗可拖动位置、20/30/40% 缩放和镜像，录屏前先摆好；录制中也能开关。</p>

      <p style="margin-top:26px">接着读：<RouterLink to="/guides/screen-record-with-sound">电脑录屏怎么录声音</RouterLink> · <RouterLink to="/guides/screen-record-with-camera-facecam">录屏怎么带摄像头</RouterLink> · <RouterLink to="/guides/screen-recording-quality-fps">录屏帧率与画质</RouterLink> · <RouterLink to="/guides/screen-recording-lag-fix">录屏卡顿排查</RouterLink> · <RouterLink to="/guides/record-edit-and-share">录完怎么剪</RouterLink></p>
      <p><RouterLink class="btn btn-primary btn-lg" to="/download">下载猛贰录屏 Windows 安装包 →</RouterLink></p>
    </div>
  </article>
  <CtaBand />
</template>