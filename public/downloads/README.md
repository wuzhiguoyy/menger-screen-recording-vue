# 安装包目录（构建产物）

正式下载文件 `MengErRecorder-Setup-0.8.2.exe` 约 220MB，不提交到 Gitee。
构建方式见仓库根 README 与 `installer/setup.iss`；本地构建后放到这里，再 `pnpm build` 即会复制到 `dist/downloads/`。
同时要放同名 `.sha256` 文件，并把大小与 SHA256 更新到 `src/site.js`。
