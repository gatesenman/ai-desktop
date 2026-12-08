# AI Desktop

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Organiseur de bureau enrichi par l'IA, avec enclos et règles

**1.3.5** · Un organisateur de bureau enrichi à l'IA : clôtures, règles et un assistant pour les icônes et les fichiers — dans l'esprit des applications de rangement du bureau, avec de l'IA en plus.

*Organiseur en thème clair / Light-theme organizer*

*Clôtures, thème sombre / Fences, dark theme*

*Clôtures, thème clair / Fences, light theme*

*Premiers pas / Onboarding*

- Clôtures de bureau et organisation des icônes, avec thèmes clair et sombre.
- Le parcours d'accueil aide à poser la mise en page initiale ; une vue d'aide est incluse.
- Application de bureau Electron ; les scripts de construction sont dans `scripts/`.

- Electron
- TypeScript
- Scripts de construction propres (`scripts/build.mjs`)

Les sources sont à la racine du dépôt. Ce dépôt ne contient pas d'installeurs.

```bash
npm install
npm start            # construire, puis lancer Electron
npm test
npm run build
```
Voir le README de ce répertoire pour les détails.

## Captures d'écran

![Organiseur en thème clair](screenshot-light.png)

*Organiseur en thème clair*

![Enclos, thème sombre](screenshot-fences-dark.png)

*Enclos, thème sombre*

![Enclos, thème clair](screenshot-fences-light.png)

*Enclos, thème clair*

![Prise en main](screenshot-onboarding-light.png)

*Prise en main*

## Fonctionnalités

- Enclos de bureau et organisation des icônes, avec des thèmes clair et sombre.
- L'accueil aide à régler la disposition initiale ; une vue d'aide est incluse.
- Application bureau Electron ; les scripts de construction sont dans `scripts/`.

## Prérequis

- Electron
- TypeScript
- Scripts de construction propres (`scripts/build.mjs`)

## Installation

Les sources sont à la racine du dépôt. Ce dépôt ne contient pas d'installeurs.

```bash
npm install
npm start            # construire, puis lancer Electron
npm test
npm run build
```
Voir le README de ce répertoire pour les détails.

## Pile technique

- Electron
- TypeScript
- Scripts de construction propres (scripts/build.mjs)

## Contribution

Les issues et les pull requests sont les bienvenues. Voir [CONTRIBUTING.md](CONTRIBUTING.md). Si [SECURITY.md](SECURITY.md) existe, signalez les problèmes de sécurité en privé selon ce document, et respectez [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) lorsque vous participez.

## Licence

Ce dépôt n'inclut pas de fichier LICENSE ; la licence n'est donc pas spécifiée.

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

