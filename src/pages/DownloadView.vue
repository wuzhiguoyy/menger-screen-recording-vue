<script setup>
import { RouterLink } from 'vue-router'
import { usePageHead } from '../usePageHead'
import { SITE_URL, DOWNLOAD_URL, DOWNLOAD_NAME, DOWNLOAD_SIZE, DOWNLOAD_SHA256, DOWNLOAD_VERSION, absUrl } from '../site'
import CtaBand from '../components/CtaBand.vue'

const shaUrl = DOWNLOAD_URL + '.sha256'
const requirements = [
  ['操作系统', 'Windows 10 / Windows 11（64 位）'],
  ['处理器', '支持 64 位 Windows 的现代 x86-64 CPU'],
  ['安装方式', '双击 EXE → UAC 点“是” → 按向导安装'],
  ['磁盘空间', '安装约 540 MB（包含内置 OBS Studio 33 运行时与资源）'],
  ['网络', '登录、上传、分享、云剪辑需要联网；录制可本地进行'],
  ['摄像头', '可选。没有摄像头也能正常录屏'],
]

usePageHead({
  title: '下载猛贰录屏 Windows 版 - EXE 安装包｜Windows 10/11 高清录屏',
  description: `下载猛贰录屏 Windows EXE 安装包 v${DOWNLOAD_VERSION}（${DOWNLOAD_SIZE}），包含 OBS Studio 33 运行时。双击后在用户账户控制点“是”，按向导即可完成安装，自动创建桌面与开始菜单快捷方式。支持 Windows 10/11 64 位。`,
  path: '/download',
  keywords: '猛贰录屏下载,录屏软件下载,Windows录屏软件,录屏软件安装包,EXE安装包,电脑录屏下载,高清录屏软件,Windows10录屏,Windows11录屏',
  schema: [
    { '@context': 'https://schema.org', '@type': 'WebPage', name: '下载猛贰录屏 Windows 版', url: SITE_URL + '/download', inLanguage: 'zh-CN', primaryImageOfPage: absUrl('og-cover.png') },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: '首页', item: SITE_URL + '/' },
      { '@type': 'ListItem', position: 2, name: '下载 Windows 版', item: SITE_URL + '/download' },
    ] },
  ],
})
</script>

<template>
  <section class="download-page">
    <div class="container download-grid">
      <div>
        <span class="eyebrow">DOWNLOAD FOR WINDOWS</span>
        <h1>下载猛贰录屏<br />Windows 安装包</h1>
        <p class="lead">一个 EXE，双击后 Windows 会请求管理员权限，点“是”再按向导点“下一步”就能装好。安装完成后自动创建桌面和开始菜单快捷方式。</p>
        <div class="hero-meta" style="margin-top:24px"><span>Windows 10 / 11 64 位</span><span>双击后 UAC 点“是”</span><span>包含 OBS Studio 33 运行时</span></div>
        <p class="hero-note" style="color:#9cbac6">版本 v{{ DOWNLOAD_VERSION }} · {{ DOWNLOAD_SIZE }} · 下载文件：{{ DOWNLOAD_NAME }}</p>
      </div>
      <aside class="download-card">
        <p class="file">官方 Windows 安装包 · EXE</p>
        <h2>{{ DOWNLOAD_NAME }}</h2>
        <div class="download-meta"><span>版本 v{{ DOWNLOAD_VERSION }}</span><span>{{ DOWNLOAD_SIZE }}</span><span>Windows x64</span></div>
        <a class="btn btn-primary btn-xl" :href="DOWNLOAD_URL" download>↓ 点击下载 Windows 安装包</a>
        <ol class="download-steps">
          <li>下载完成后，在浏览器的“下载”中找到这个 EXE</li>
          <li>双击运行 → Windows 询问“是否允许此应用更改设备”时点“是” → 按安装向导点击“下一步”</li>
          <li>安装完成后从桌面快捷方式打开猛贰录屏</li>
        </ol>
        <div class="checksum"><strong>SHA256：</strong>{{ DOWNLOAD_SHA256 }}<br /><a :href="shaUrl" download>下载 .sha256 校验文件</a></div>
      </aside>
    </div>
  </section>

  <section class="section">
    <div class="container grid-2">
      <div class="panel" style="padding:32px">
        <span class="kicker">SYSTEM REQUIREMENTS</span>
        <h2 style="font-size:30px;margin:0 0 16px;color:var(--ink)">系统要求</h2>
        <div v-for="r in requirements" :key="r[0]" style="display:grid;grid-template-columns:105px 1fr;gap:14px;padding:11px 0;border-bottom:1px solid var(--line)">
          <strong style="color:#17333e">{{ r[0] }}</strong><span style="color:var(--muted)">{{ r[1] }}</span>
        </div>
      </div>
      <div class="panel" style="padding:32px">
        <span class="kicker">BEFORE YOU INSTALL</span>
        <h2 style="font-size:30px;margin:0 0 16px;color:var(--ink)">安装前请确认</h2>
        <div class="note" style="margin-top:0"><strong>关于 Windows 提示：</strong>当前安装包尚未提交代码签名，首次运行 Windows SmartScreen 可能显示“未知发布者”。请先核对本页的 SHA256；确认一致后选择“更多信息 → 仍要运行”。随后用户账户控制（UAC）会询问管理员权限，点“是”继续。</div>
        <ul class="check-list">
          <li>系统为 Windows 10 或 Windows 11 64 位</li>
          <li>下载的文件名是 <code>MengErRecorder-Setup.exe</code></li>
          <li>建议在下载页复制 SHA256，用 PowerShell <code>Get-FileHash 文件 -Algorithm SHA256</code> 核对</li>
          <li>安装时需要管理员权限（仅用于释放安装文件）；安装目录为当前用户的 Programs 目录</li>
          <li>登录后才能使用 20GB 云盘、云剪辑和分享；游客可试录 2 分钟</li>
        </ul>
        <p style="margin-top:18px;color:var(--muted);font-size:14px">卸载：在 Windows 设置 → 应用 → 已安装的应用中找到“猛贰录屏”，或者运行安装目录里的 unins000.exe。</p>
      </div>
    </div>
  </section>

  <section class="section white">
    <div class="container prose" style="max-width:900px">
      <h2>下载、安装、第一次录制</h2>
      <p>安装完成后，桌面上的“猛贰录屏”快捷方式会启动主窗口。主界面默认选择当前主显示器，想录一部分屏幕就点“区域”再框选范围。先试一次：打开“系统声音”和“麦克风旁白”，确认右边电平表有跳动；选择 60 FPS，点击“开始录制”。三秒倒计时后开始，F10 暂停，F9 停止并保存。</p>
      <p>停止后，填写标题并上传。上传完成后可以在“我的录制”中预览、复制私密链接、下载 MP4，或者点击“剪辑”进入云端剪辑。</p>
      <h3>视频教程在哪里？</h3>
      <p>页面还在持续补充中。当前可先查看 <RouterLink to="/features">功能详解</RouterLink> 和 <RouterLink to="/faq">常见问题</RouterLink>；如果安装或使用中遇到问题，可以查看常见问题或重新下载最新安装包。</p>
      <h3>为什么安装包这么大？</h3>
        <p>安装包内置了完整的 OBS Studio 33 运行时与画面/音视频组件（约 540 MB 安装体积），所以不需要客户另外下载安装 OBS。压缩后的 EXE 安装包{{ DOWNLOAD_SIZE }}。</p>
      <h3>后续版本如何更新？</h3>
      <p>请回到本站下载页下载最新安装包，双击覆盖安装即可；请先退出正在运行的猛贰录屏。云端草稿保存在账号中，不会因为客户端升级而丢失。</p>
    </div>
  </section>
  <CtaBand title="就差这一步：下载安装，开始录屏。" text="如果在下载或安装中遇到问题，请先核对 SHA256 与系统要求。" />
</template>
