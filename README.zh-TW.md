# AI Desktop

[English](README.md) · [简体中文](README.zh-CN.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

AI Desktop — AI 增強的桌面收納與圍欄工具

**1.3.5** · AI 增強的桌面收納工具：用圍欄、規則和助手整理桌面圖標與文件，類似桌面整理類應用的 AI 加強版。

*淺色桌面整理 / Light-theme organizer*

*深色圍欄 / Fences, dark theme*

*淺色圍欄 / Fences, light theme*

*引導 / Onboarding*

- 桌面圍欄與圖標整理，支持淺色 / 深色主題。
- 引導流程幫助完成初始布局；提供幫助頁。
- Electron 桌面應用，構建腳本在 `scripts/`。

- Electron
- TypeScript
- 自有構建腳本（`scripts/build.mjs`）

源碼在倉庫根目錄。本倉庫不包含安裝包。

```bash
npm install
npm start            # 先構建再啓動 Electron
npm test
npm run build
```
詳細說明見該目錄 README。

- [深色](screenshot-fences-dark.png)
- [淺色](screenshot-fences-light.png)
- [AI](screenshot-ai.png)
- [命令欄](screenshot-command.png)
- [規則](screenshot-rules.png)
- [簡報](screenshot-briefing.png)
- [清理](screenshot-cleanup.png)
- [重命名](screenshot-rename.png)
- [頁](screenshot-pages.png)
- [AI 功能規劃（PRD）](docs/AI功能规划.md)
- [PDF](docs/AI功能规划.pdf)
- [Fences 調研筆記](docs/Fences调研.md)
- [`docs/Fences對齊清單.md`](docs/Fences对齐清单.md)
- [與 Stardock Fences 的功能對齊](Fences对齐清单.md)

歡迎通過 Issue 和 Pull Request 參與，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。安全問題請按 [SECURITY.md](SECURITY.md) 私下報告。參與時請遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 介面截圖

![淺色桌面整理](screenshot-light.png)

*淺色桌面整理*

![深色圍欄](screenshot-fences-dark.png)

*深色圍欄*

![淺色圍欄](screenshot-fences-light.png)

*淺色圍欄*

![引導](screenshot-onboarding-light.png)

*引導*

## 功能特色

- 桌面圍欄與圖標整理，支持淺色 / 深色主題。
- 引導流程幫助完成初始布局；提供幫助頁。
- Electron 桌面應用，構建腳本在 `scripts/`。

## 執行環境

- Electron
- TypeScript
- 自有構建腳本（`scripts/build.mjs`）

## 安裝

源碼在倉庫根目錄。本倉庫不包含安裝包。

```bash
npm install
npm start            # 先構建再啓動 Electron
npm test
npm run build
```
詳細說明見該目錄 README。

## 技術棧

- Electron
- TypeScript
- 自有構建腳本（scripts/build.mjs）

## 貢獻

歡迎透過 Issue 和 Pull Request 參與，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。安全問題請按 [SECURITY.md](SECURITY.md) 私下回報。參與時請遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全性

請透過 [GitHub Security Advisories](https://github.com/gatesenman/ai-desktop/security/advisories/new) 私下回報安全漏洞，不要在公開 Issue 中回報。詳見 [SECURITY.md](SECURITY.md)。

## 授權條款

本專案使用 MIT 授權條款。詳見 [LICENSE](LICENSE) 檔案。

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

