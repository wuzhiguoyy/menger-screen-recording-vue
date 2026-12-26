<script setup>
import { RouterLink } from 'vue-router'
import { asset } from '../site'
</script>

<template>
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="footer-logo"><img :src="asset('brand/deep-mark.png')" width="44" height="44" alt="猛贰录屏深色商标" /><strong>猛贰录屏</strong></div>
          <p>Windows 录屏 + 云盘 + 云剪辑。把屏幕上的内容，变成可以分享的作品。</p>
        </div>
        <div>
          <h2>产品</h2>
          <RouterLink to="/features">功能详解</RouterLink>
          <RouterLink to="/cloud-editing">云端剪辑</RouterLink>
          <RouterLink to="/guides">录屏教程</RouterLink>
          <RouterLink to="/download">下载 Windows 版</RouterLink>
        </div>
        <div>
          <h2>帮助</h2>
          <RouterLink to="/faq">常见问题</RouterLink>
          <RouterLink to="/privacy">隐私政策</RouterLink>
          <RouterLink to="/terms">使用条款</RouterLink>
        </div>
        <div>
          <h2>更多</h2>
          <a href="https://gitee.com/wuzhiguo/menger-screen-recording" target="_blank" rel="noopener">开源代码与更新日志</a>
          <RouterLink to="/download">安装说明与校验值</RouterLink>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2026 猛贰录屏 · MENGER SCREEN RECORDER</p>
        <p>Windows 是 Microsoft Corporation 的注册商标。OBS Studio 是 OBS Project 的 GPL-2.0 开源项目。</p>
      </div>
    </div>
  </footer>
</template>