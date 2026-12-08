# AI Desktop

**English** · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

AI-enhanced desktop organizer with fences and rules

**1.3.5** · An AI-enhanced desktop organizer: fences, rules, and an assistant for icons and files — in the spirit of desktop-cleanup apps, with AI on top.

*浅色桌面整理 / Light-theme organizer*

*深色围栏 / Fences, dark theme*

*浅色围栏 / Fences, light theme*

*引导 / Onboarding*

- Desktop fences and icon organization, with light and dark themes.
- Onboarding helps set up the initial layout; a help view is included.
- Electron desktop app; build scripts live in `scripts/`.

- Electron
- TypeScript
- Custom build scripts (scripts/build.mjs)

Source is at the repository root. This repository does not include installers.

```bash
npm install
npm start            # build, then launch Electron
npm test
npm run build
```
See that directory's README for details.

## Screenshots

![Light-theme organizer](screenshot-light.png)

*Light-theme organizer*

![Fences, dark theme](screenshot-fences-dark.png)

*Fences, dark theme*

![Fences, light theme](screenshot-fences-light.png)

*Fences, light theme*

![Onboarding](screenshot-onboarding-light.png)

*Onboarding*

## Features

- Desktop fences and icon organization, with light and dark themes.
- Onboarding helps set up the initial layout; a help view is included.
- Electron desktop app; build scripts live in `scripts/`.

## Requirements

- Electron
- TypeScript
- Own build scripts (`scripts/build.mjs`)

## Installation

Source is at the repository root. This repository does not include installers.

```bash
npm install
npm start            # build, then launch Electron
npm test
npm run build
```
See that directory's README for details.

## Tech stack

- Electron
- TypeScript
- Custom build scripts (scripts/build.mjs)

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Please report security issues privately as described in [SECURITY.md](SECURITY.md), and follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) when participating.

## Security

Please report vulnerabilities privately via [GitHub Security Advisories](https://github.com/gatesenman/ai-desktop/security/advisories/new). Do not open public issues for security reports. See [SECURITY.md](SECURITY.md).

## License

This project is licensed under the MIT license. See the [LICENSE](LICENSE) file for details.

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

