# AI Desktop

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch** · [Português](README.pt.md) · [Русский](README.ru.md)

KI-erweiterter Desktop-Organizer mit Zäunen und Regeln

**1.3.5** · Ein KI-erweiterter Desktop-Organizer: Zäune, Regeln und ein Assistent für Symbole und Dateien — im Geist von Desktop-Aufräum-Apps, mit KI darüber.

*Organizer, helles Thema / Light-theme organizer*

*Zäune, dunkles Thema / Fences, dark theme*

*Zäune, helles Thema / Fences, light theme*

*Einführung / Onboarding*

- Desktop-Zäune und Symbolorganisation, mit hellen und dunklen Themen.
- Die Einführung hilft beim anfänglichen Layout; eine Hilfeansicht ist enthalten.
- Electron-Desktop-App; die Bauskripte liegen in `scripts/`.

- Electron
- TypeScript
- Eigene Bauskripte (`scripts/build.mjs`)

Der Quellcode liegt im Wurzelverzeichnis des Repositories. Dieses Repository enthält keine Installer.

```bash
npm install
npm start            # bauen, dann Electron starten
npm test
npm run build
```
Einzelheiten stehen im README dieses Verzeichnisses.

## Screenshots

![Organizer im hellen Thema](screenshot-light.png)

*Organizer im hellen Thema*

![Zäune, dunkles Thema](screenshot-fences-dark.png)

*Zäune, dunkles Thema*

![Zäune, helles Thema](screenshot-fences-light.png)

*Zäune, helles Thema*

![Erste Schritte](screenshot-onboarding-light.png)

*Erste Schritte*

## Funktionen

- Desktop-Zäune und Symbolorganisation, mit hellen und dunklen Themen.
- Die Einführung hilft beim Einrichten des Anfangslayouts; eine Hilfeansicht ist enthalten.
- Electron-Desktop-App; die Erstellungsskripte liegen in `scripts/`.

## Voraussetzungen

- Electron
- TypeScript
- Eigene Erstellungsskripte (`scripts/build.mjs`)

## Installation

Der Quellcode liegt im Wurzelverzeichnis des Repositories. Dieses Repository enthält keine Installer.

```bash
npm install
npm start            # erstellen, dann Electron starten
npm test
npm run build
```
Siehe das README dieses Verzeichnisses für Einzelheiten.

## Technik

- Electron
- TypeScript
- Eigene Bauskripte (scripts/build.mjs)

## Mitwirken

Issues und Pull Requests sind willkommen. Siehe [CONTRIBUTING.md](CONTRIBUTING.md). Falls [SECURITY.md](SECURITY.md) vorhanden ist, melden Sie Sicherheitsprobleme vertraulich gemäß dieser Datei, und halten Sie sich beim Mitwirken an [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Lizenz

Dieses Repository enthält keine LICENSE-Datei; die Lizenz ist daher nicht angegeben.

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

