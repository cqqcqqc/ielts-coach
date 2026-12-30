# 雅思冲刺营 · IELTS Coach

面向 90 天备考的桌面学习工具。前端使用 Vue 3、TypeScript 和 Vite，13 个学习页面按功能拆分，支持本地学习和离线打开。

## 运行

使用 Node.js 24 和 pnpm 11。在仓库根目录运行以下命令。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

开发时请打开终端显示的本地地址。项目根目录的 `index.html` 仅作为 Vite 入口。

```sh
pnpm check
pnpm test
pnpm build
```

构建后双击 `dist/index.html` 即可打开。Vue 运行时、题库、图标和样式都打包进了该文件，无需在用户的电脑上运行 Node 服务。

## 功能与源码

- `src/App.vue` 负责导航，通过 KeepAlive 保留各页的练习状态。
- `src/Practice.vue` 处理词汇、水平测试、语法和错题重练。`src/QuestionSet.vue` 供听力与阅读共用。
- `src/questions.ts` 保存原有题库和口语话题。`src/scoring.ts` 处理听写、写作和模考估分，结果仅供练习参考。
- `src/progress.ts` 沿用浏览器的 `ielts_*` 存储键，保存已学词汇、打卡、错题和成绩。作文草稿自动保存在本机。
- `src/audio.ts` 优先请求有道发音，网络不可用时尝试系统语音。口语录音需要麦克风权限，只在当前页面会话中回放。

## 更新已有 macOS 应用

先关闭应用，备份原来的 `Contents/Resources/index.html`，再用 `dist/index.html` 替换该文件。保留原路径、浏览器和用户配置，便于读取原有学习记录。换浏览器、文件路径或开发端口可能切换到另一份本地存储。

`macos/` 中保存了启动脚本、应用配置和图标。手工打包时请给启动脚本设置执行权限。
