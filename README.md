# 猛贰录屏官网

Vue 3 + Vite + vite-ssg 预渲染官网。页面是真实预渲染 HTML，不依赖 JavaScript 才看得到正文，对 Bing / Google 收录友好。

- 临时预览：https://nebu.nat100.top/menger-site/
- 正式域名购买后：设置 `VITE_SITE_URL` 重新构建并配置对应域名的 Nginx server 即可。

## 页面

| 路径 | 页面 | 主要内容 |
|---|---|---|
| `/` | 首页 | 产品定位、核心功能、实机截图、云剪辑、3 步安装、FAQ |
| `/features` | 功能详解 | 录屏/声音/Facecam/截图标注/上传/列表/云剪辑/托盘等 |
| `/cloud-editing` | 云端剪辑 | 云草稿、能剪什么、渲染流程、适用场景 |
| `/download` | 下载 Windows 版 | **立即下载 EXE 按钮**、文件大小、SHA256、系统要求、安装步骤、签名提示 |
| `/faq` | 常见问题 | 10 个问题 + FAQPage 结构化数据 |
| `/privacy` | 隐私政策 | 账号、录制、云盘、日志、分享 |
| `/terms` | 使用条款 | 账号配额、内容责任、导出、免责声明 |

SEO 已内置：每页独立 `<title>` / description / keywords / canonical / Open Graph / Twitter card、JSON-LD（Organization、WebSite 相关、SoftwareApplication、FAQPage、BreadcrumbList、WebPage）、`sitemap.xml`、`robots.txt`、404 页、`site.webmanifest`；桌面和移动端响应式。首页/功能/云剪辑页有完整中文长文，不只有关键词标签。

## 开发

需要 Node.js 22+（本机用 DSH 自带 Node 24；如果 PATH 没 node，把它加入 PATH 即可）。

```powershell
pnpm install
pnpm dev      # 本地预览
pnpm build    # vite-ssg 预渲染 + postbuild 生成 sitemap/robots/manifest/404
pnpm preview
```

> 构建后 `dist/` 会包含 7 个 `.html` 页面 + `assets/` + `brand/` + `screenshots/` + `downloads/` + SEO 文件。

## 站点 URL / 域名

默认使用临时地址（`src/site.js` 与 `vite.config.js` 的后备值一致）：

```
https://nebu.nat100.top/menger-site
```

购买正式域名后，在项目根目录创建 `.env`（可从 `.env.example` 复制）：

```
VITE_SITE_URL=https://你的域名
```

重新 `pnpm build` 即会：
- 自动推导 Vite base（根域名 -> `/`；子路径 -> `/menger-site/`）
- 更新 canonical / og:url / JSON-LD / sitemap / robots 中的绝对地址
- 重新生成 sitemap（7 个 URL）

### 当前服务器预览

- 文件部署目录：`/data/projects/menger-site`
- Nginx：在 `/etc/nginx/sites-available/pachong` 加了 `location ^~ /menger-site/`，`try_files $uri $uri/ $uri.html =404;`
- 重新部署：本地 `pnpm build`，打包 `dist`，scp 到服务器 `/tmp/menger-site.tar`，解压到 `/data/projects/menger-site`（`--strip-components=1`）。

### 正式域名的 Nginx

给新域名单独加一个 `server { listen 443 ssl ...; server_name 你的域名 www.你的域名; root /data/projects/menger-site; try_files $uri $uri/ $uri.html =404; ... }`，把证书配上（如 certbot）。也可以直接用域名根路径，不需要 `/menger-site/` 前缀（`VITE_SITE_URL=https://你的域名` 即可）。

## Bing 收录（Webmaster）

1. 打开 Bing Webmaster Tools，添加正式域名的网站（或导入 Search Console）。
2. 验证方式：用 HTML meta 验证时，把 Bing 给的验证码写进项目根目录 `.env`：
   ```
   BING_SITE_VERIFICATION=你的验证码
   ```
   重新 `pnpm build`。postbuild 会把 `<meta name="msvalidate.01" content="...">` 注入每个页面。也支持 `GOOGLE_SITE_VERIFICATION`。
3. 提交 sitemap：`https://你的域名/sitemap.xml`。robots.txt 也声明了 Sitemap 绝对地址。
4. 建议用 URL Inspection 请求对 `/`、`/download`、`/features`、`/cloud-editing`、`/faq` 建立索引；发布后隔几天查看覆盖率。
5. 保持域名、站点 URL、canonical 三者一致（HTTPS、www/非 www 只选一个），不要在正式域名使用临时 URL 的 canonical。
6. 新版本内容更新时更新页面文案/日期并重新提交 sitemap。

## 安装包（EXE）

安装包构建文件在 `installer/`：
- `installer/setup.iss` — Inno Setup 脚本（per-user 安装到 `%LOCALAPPDATA%\Programs\MengErRecorder`，开始菜单/可选桌面快捷方式、卸载器、安装后启动、新商标 SetupIcon）
- `installer/payload/` — 干净的运行文件：新版 `MengErRecorder.exe` + `assets/brand` 新商标 + OBS Studio 33 runtime + GPL 许可/说明（**不含 config/session、logs、recordings**）

用 Inno Setup 的 `ISCC.exe installer\setup.iss` 编译；输出到 `installer/output/MengErRecorder-Setup-0.8.2.exe`。把它复制到：

```
public/downloads/MengErRecorder-Setup-0.8.2.exe
```

`public/downloads/*.exe` 和 `*.sha256` 已在 `.gitignore`（约 152MB，不进 Gitee）。`pnpm build` 会把它复制到 `dist/downloads/`。
下载页显示的大小与 SHA256 在 `src/site.js` 的 `DOWNLOAD_SIZE` / `DOWNLOAD_SHA256`。安装包生成后请更新这两项并重新 build；同时生成同名 `.sha256` 文件放到 `public/downloads/`。

> 当前安装包没有代码签名：Windows SmartScreen 可能提示“未知发布者”。下载页已诚实提示，并要求用户核对 SHA256；若未来购买代码签名证书，请按证书更新脚本签名。

## 目录

```
src/                 Vue 页面、SEO composable、内容数据、样式
public/brand/        新商标（已裁去水印）
public/screenshots/  真实 QA 截图（webp）
public/downloads/    EXE 安装包（本地，不提交 git）
scripts/postbuild.mjs  sitemap/robots/404/manifest/验证 meta
installer/           Inno Setup 脚本与 payload（payload 不提交 git）
docs/                官网实机截图（桌面/移动）
```

## 注意

- 商标来自用户提供的透明底注册商标（已裁掉生成标记）；页头使用 cloud-hand-mark，top-left/二维码/OG 使用深色图标。
- 官网文案如实标注 v0.8 preview，不把尚未接入的 v0.8 面板写成已上线。
- 公司/备案信息、联系邮箱、ICP 号等正式运营信息请在域名与主体确定后加入 Footer/隐私页（当前没有虚构）。

## 最终安装包记录（2026-12-26）

- 文件：`public/downloads/MengErRecorder-Setup-0.8.2.exe`
- 字节：159,128,105（约 152 MB）
- SHA256：`C3A9D22241A2238287CC73CE1582FA4C06BC6C9BA690FB0B386FEA02042BCB16`
- 实测：Inno Setup 6.7.4 编译；静默安装 exit0；安装版从 `_install_test2` 启动，OBS engine ready / cameraAvailable=True / 热键注册；卸载 exit0。安装日志无 session/config。
- 公网预览：https://nebu.nat100.top/menger-site/download

## 正式域名 & Cloudflare Pages（当前）

- 正式域名：**https://mengpc.com**（canonical / sitemap / robots 已全部切到该域名；代码后备默认也是它）
- GitHub 仓库：https://github.com/wuzhiguoyy/menger-screen-recording-vue （本次提交到 `main`）
- Cloudflare Pages 设置：Framework preset = None（或 Vue），**Build command = `pnpm build`**，**Build output directory = `dist`**
- 根目录无需设置；仓库自带 `.node-version`（22.16.0；Vite 8 需 Node ≥22.12）
- 无需配置 build env（默认 SITE_URL=https://mengpc.com）；以后换域名才需要设 `VITE_SITE_URL`
- Custom domains：添加 `mengpc.com`（主）与 `www.mengpc.com`。Cloudflare Pages 的 `_redirects` 不支持域名级重定向，请在 Cloudflare Redirect Rules 里给 www 配置 301 到 apex，并只把 apex 设为主 canonical。当前 mengpc.com 只有 SOA，尚未配置解析；Cloudflare 绑定 custom domain 后按其提示设置 CNAME/NS 即可。
- `_headers` 已配置 HTML 不缓存、assets 长缓存、nosniff、Referrer-Policy、Permissions-Policy。
- 注意：Cloudflare Pages `_redirects` 只支持路径级重定向，域名级 301 必须在 Cloudflare Redirect Rules 设置。
- 安装包 159MB 不进 GitHub，所以下载按钮指向已上线验证的持久 URL：`https://nebu.nat100.top/menger-site/downloads/MengErRecorder-Setup-0.8.2.exe`（一键下载，SHA 不变）。
- Bing 验证码暂时没有：拿到后在 Cloudflare Pages 环境变量设 `BING_SITE_VERIFICATION`，重新部署即可注入 meta；或在 Cloudflare DNS 加 TXT 验证。

### 如果 Cloudflare 显示的是 Workers Git 构建（部署命令 `npx wrangler deploy`）

仓库根目录已带 `wrangler.toml`：`name = "menger-screen-recording-vue"`、`[assets] directory = "./dist"`（assets-only，无需 main 脚本）。

- 应用名称：`menger-screen-recording-vue`
- 构建命令：`pnpm build`
- 部署命令：保持默认 `npx wrangler deploy`
- 预览命令：保持默认
- 保存并部署；部署成功后在 Worker 的 Settings → Domains & Routes 添加自定义域 `mengpc.com`（需先把域名接入同一 Cloudflare 账户）。