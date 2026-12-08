# AI Desktop

[English](README.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

AI Desktop — AI 增强的桌面收纳与围栏工具

**1.3.5** · AI 增强的桌面收纳工具：用围栏、规则和助手整理桌面图标与文件，类似桌面整理类应用的 AI 加强版。

*浅色桌面整理 / Light-theme organizer*

*深色围栏 / Fences, dark theme*

*浅色围栏 / Fences, light theme*

*引导 / Onboarding*

- 桌面围栏与图标整理，支持浅色 / 深色主题。
- 引导流程帮助完成初始布局；提供帮助页。
- Electron 桌面应用，构建脚本在 `scripts/`。

- Electron
- TypeScript
- 自有构建脚本（`scripts/build.mjs`）

源码在仓库根目录。本仓库不包含安装包。

```bash
npm install
npm start            # 先构建再启动 Electron
npm test
npm run build
```
详细说明见该目录 README。

- [深色](screenshot-fences-dark.png)
- [浅色](screenshot-fences-light.png)
- [AI](screenshot-ai.png)
- [命令栏](screenshot-command.png)
- [规则](screenshot-rules.png)
- [简报](screenshot-briefing.png)
- [清理](screenshot-cleanup.png)
- [重命名](screenshot-rename.png)
- [页](screenshot-pages.png)
- [AI 功能规划（PRD）](docs/AI功能规划.md)
- [PDF](docs/AI功能规划.pdf)
- [Fences 调研笔记](docs/Fences调研.md)
- [`docs/Fences对齐清单.md`](docs/Fences对齐清单.md)
- [与 Stardock Fences 的功能对齐](Fences对齐清单.md)

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 界面截图

![浅色桌面整理](screenshot-light.png)

*浅色桌面整理*

![深色围栏](screenshot-fences-dark.png)

*深色围栏*

![浅色围栏](screenshot-fences-light.png)

*浅色围栏*

![引导](screenshot-onboarding-light.png)

*引导*

## 功能特性

- 桌面围栏与图标整理，支持浅色 / 深色主题。
- 引导流程帮助完成初始布局；提供帮助页。
- Electron 桌面应用，构建脚本在 `scripts/`。

## 运行环境

- Electron
- TypeScript
- 自有构建脚本（`scripts/build.mjs`）

## 安装

源码在仓库根目录。本仓库不包含安装包。

```bash
npm install
npm start            # 先构建再启动 Electron
npm test
npm run build
```
详细说明见该目录 README。

## 技术栈

- Electron
- TypeScript
- 自有构建脚本（scripts/build.mjs）

## 贡献

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全

请通过 [GitHub Security Advisories](https://github.com/gatesenman/ai-desktop/security/advisories/new) 私下报告安全漏洞，不要在公开 Issue 中报告。详见 [SECURITY.md](SECURITY.md)。

## 许可证

本项目使用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

## 版本检查与更新

- **当前版本**：见本仓库 `package.json` / `VERSION` / 应用关于对话框中的版本号。
- **检查最新版**：打开 [GitHub Releases](https://github.com/gatesenman/ai-desktop/releases/latest)，或在桌面应用中使用 **帮助 → 检查更新…**（若提供）。
- **在线更新**：桌面安装版可从关于/帮助入口下载最新 Release 安装包并打开安装；库与 CLI 请使用对应包管理器或 `git pull` 后按文档重新安装。
- **命令行检查（可选）**：

```bash
curl -s https://api.github.com/repos/gatesenman/ai-desktop/releases/latest | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('tag_name'), d.get('html_url'))"
```

## 版权说明

Copyright © 2026 gaosichun540（ken · https://x.com/gaosichun540）

