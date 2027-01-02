<script setup>
import { RouterLink } from 'vue-router'
import { usePageHead } from '../usePageHead'
import { featureCards } from '../content'
import { SITE_URL, DOWNLOAD_VERSION, asset, absUrl } from '../site'
import CtaBand from '../components/CtaBand.vue'

const featureIcons = { screen: 'feature-icons/screen.webp', mic: 'feature-icons/mic.webp', face: 'feature-icons/face.webp', scissors: 'feature-icons/scissors.webp', cloud: 'feature-icons/cloud.webp', edit: 'feature-icons/edit.webp' }
usePageHead({
  title: '猛贰录屏功能详解：Windows 电脑录屏软件｜录声音、带摄像头、截图标注与云盘',
  description: '全面了解猛贰录屏：基于 OBS Studio 33 内核的全屏/区域录制、麦克风与系统声音、圆形 Facecam 美颜、3 秒倒计时、F9/F10/F8 热键、截图标注、20GB 云盘分片上传和我的录制列表。',
  path: '/features',
  keywords: 'Windows录屏软件,高清录屏,区域录制,系统声音录制,麦克风录音,Facecam美颜,摄像头录屏,截图标注,云盘上传,猛贰录屏功能',
  schema: [
    { '@context': 'https://schema.org', '@type': 'WebPage', name: '猛贰录屏功能详解', url: SITE_URL + '/features', inLanguage: 'zh-CN', primaryImageOfPage: absUrl('screenshots/hero-main.webp') },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: '首页', item: SITE_URL + '/' },
      { '@type': 'ListItem', position: 2, name: '功能详解', item: SITE_URL + '/features' },
    ] },
  ],
})
</script>

<template>
  <section class="page-hero">
    <div class="container">
      <nav class="breadcrumb" aria-label="面包屑导航"><RouterLink to="/">首页</RouterLink> / 功能详解</nav>
      <span class="eyebrow">FEATURES</span>
      <h1>Windows 电脑录屏软件功能详解：高清录屏、录声音、带摄像头</h1>
      <p>一款 Windows 桌面录屏软件应该把“录下来”这件事做简单，再把“怎么用”做顺手。猛贰录屏把高清录制、声音、Facecam、截图标注、云盘上传、分享和云端剪辑串成一条完整工作流。</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="feature-grid">
        <article v-for="f in featureCards" :key="f.title" class="feature-card">
          <img class="feature-icon" :src="asset(featureIcons[f.icon] || 'feature-icons/screen.webp')" :alt="f.title + ' 图标'" width="68" height="68" loading="lazy" />
          <h3>{{ f.title }}</h3><p>{{ f.text }}</p>
        </article>
      </div>
    </div>
  </section>

  <section class="section white">
    <div class="container prose" style="max-width:980px">
      <h2>录制：全屏或指定区域，1080p 高清起步</h2>
      <p>在选择录制内容时，可以选“全屏”或“区域”。全屏会捕获当前显示器画面；区域选择框可以精确框出教程、幻灯片、游戏或演示所在的屏幕范围。画面以 MP4（H.264 + AAC）输出，最高 1080p 高清录制，并支持原生画质自适应（最高 4K）。</p>
      <ul>
        <li><strong>帧率：</strong>15–120 FPS 可选。高帧率会自动检查设备编码能力，必要时回退并给出提示。</li>
        <li><strong>倒计时：</strong>3 秒倒计时后开始，录制中按 Esc 可取消。</li>
        <li><strong>控制：</strong>暂停、继续、停止都在录制控制条上；F9 开始/停止，F10 暂停。</li>
        <li><strong>快捷键：</strong>F9 开始/停止、F10 暂停、F8 截图；主界面设置页可以改默认帧率。</li>
      </ul>

      <h2>声音：系统声音 + 麦克风旁白</h2>
      <p>系统声音和麦克风旁白可以分别开关、独立调节音量，并带实时电平表。做软件教程时打开系统声音，让点击与提示音一起进入视频；需要讲解时打开麦克风，录下你的口播。不用在录完之后再面对一对需要手动对齐的音轨。</p>
      <div class="grid-2" style="margin:22px 0">
        <div class="panel"><h3>系统声音</h3><p>录制电脑正在播放的声音——视频原声、会议语音、游戏音效，都随画面一起保存。</p></div>
        <div class="panel"><h3>麦克风旁白</h3><p>独立开关与音量控制，带实时电平表；想在录制中临时静音也很方便。</p></div>
      </div>

      <h2>圆形 Facecam 美颜小窗</h2>
      <p>可选打开摄像头，把摄像头画面裁成圆形人脸小窗。它支持拖动位置、20/30/40% 缩放、镜像；美颜包含磨皮和提亮，强度 0–100。点击“小窗设置”可以调整；录制中也能开关 Facecam。设备缺少摄像头时会在启动时提示“可关闭 Facecam 继续录屏”，不会阻挡录制。</p>
      <div class="shot" style="max-width:780px;margin:22px 0"><img :src="asset('screenshots/facecam-demo.webp')" width="960" height="540" loading="lazy" alt="圆形 Facecam 美颜小窗示意：示例头像，不含真人画面" /></div>

      <h2>截图与标注：录制中也能截</h2>
      <p>在录制中或录完后都能截图。截图标注支持箭头、矩形、文字和马赛克，并支持撤销、清空、复制和保存 PNG。录制过程中按 F8 即可调出截图标注窗口。做教程时，一个圈、一个箭头，往往比一百句解释更直接。</p>
      <div class="shot" style="max-width:900px;margin:22px 0"><img :src="asset('screenshots/screenshot-annotated-demo.webp')" width="1920" height="1080" loading="lazy" alt="猛贰录屏截图标注示意：示例文档的箭头、矩形和文字标注" /></div>

      <h2>20GB 云盘：分片上传，断点续传</h2>
      <p>每个账号自动分配 20GB 云盘。停止录制后，客户端创建上传会话，按 8MB 分片、3 并发上传到自有 MinIO 存储；上报 ETag 后完成分片合并并校验，再更新用量。网络不好时可以暂停/继续或失败重试，重启客户端后待上传任务可继续。</p>
      <ul>
        <li>上传界面显示“上传中 6/24 片 · 25%”这样的进度，支持暂停、继续、失败重试与取消。</li>
        <li>上传前校验：已用空间 + 新文件大小 ≤ 20GB；满额提示 <code>QUOTA_EXCEEDED</code>，删除云端文件后释放。</li>
        <li>取消上传会清理分片；删除云端录制会释放配额，20GB 总量不变。</li>
        <li>登录后无水印、不限时长；未登录可试录，单次最长 2 分钟，仅保留本次会话临时缓存。</li>
      </ul>

      <h2>我的录制、播放与分享</h2>
      <p>“我的录制”按录制时间倒序展示，每页 20 条，支持搜索、筛选、重命名、删除、复制分享链接和下载 MP4。点已完成的一行或缩略图进入内置播放页；播放页同样有下载、重命名、删除和“剪辑”入口。</p>
      <ul>
        <li>上传成功后自动生成私密分享链接，一键复制发送；链接可撤销。</li>
        <li>删除有二次确认，删除后 MinIO 对象与分享链接失效，用量释放。</li>
        <li>上传中的录制不能直接删除，需要先取消上传。</li>
        <li>列表读取数据库，不直接遍历 MinIO；所有云端对象只属于当前账号。</li>
      </ul>

      <h2>云端剪辑：在线改片，导出新副本</h2>
      <p>选一条已完成的录制进入“云端剪辑”，云草稿会自动保存到服务器。你可以分割片段、裁头裁尾、删除、0.25–4x 变速、倒放、定格、静音和调节音量；加文本字幕；调亮度/对比度/饱和度/色温/锐化/暗角；套用滤镜并调强度；选择比例；调纯色背景；设置淡入淡出、模糊、颗粒；最后按 1080p、30 或 60 FPS 导出。</p>
      <p>导出由服务端 FFmpeg 任务队列完成，客户端可以看进度、取消或失败重试。成片上传后作为新的 MP4 副本出现在“我的录制”顶部，原片不会修改，副本计入 20GB 配额，失败/取消不占配额。</p>
      <p><RouterLink class="btn btn-primary" to="/cloud-editing">查看云端剪辑详细介绍 →</RouterLink></p>

      <h2>离线、托盘与其它细节</h2>
      <ul>
        <li><strong>离线：</strong>录制与上传使用临时缓存；上传失败或退出后重启可继续待上传重试。</li>
        <li><strong>托盘：</strong>点主窗口 X 会隐藏到系统托盘继续运行；左键/双击恢复，右键退出。首次隐藏有提示气泡。</li>
        <li><strong>摄像头自动发现：</strong>没有设备配置时，会从 OBS 的设备列表选择第一个可用摄像头。</li>
        <li><strong>本地文件：</strong>客户端不建立本地长期素材库；上传校验成功后清理本地临时文件。下载 MP4 是用户主动导出。</li>
      </ul>

      <div class="note"><strong>当前版本说明：</strong>当前公开下载为 v{{ DOWNLOAD_VERSION }}。云端剪辑完整 v0.8 的媒体上传/云盘素材、贴纸、转场、画中画、背景渐变/模糊/图片、音频上传录音混音等面板仍在补齐；基础录屏、上传、播放和分享已可使用。</div>

      <h2>没有 AI，专注基础录屏</h2>
      <p>猛贰录屏不包含 AI 自动字幕、AI 配音、AI 抠像、AI 成片，也不内置第三方版权素材库。它只把基础录制、云端保存和手动剪辑做扎实，让你把注意力留给内容本身。</p>
    </div>
  </section>

  <CtaBand />
</template>