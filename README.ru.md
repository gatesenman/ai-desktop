# AI Desktop

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · **Русский**

ИИ-усиленный организатор рабочего стола с ограждениями и правилами

**1.3.5** · Настольный организатор с ИИ: ограждения, правила и помощник для значков и файлов — в духе приложений для уборки рабочего стола, с ИИ сверху.

*Органайзер, светлая тема / Light-theme organizer*

*Ограждения, тёмная тема / Fences, dark theme*

*Ограждения, светлая тема / Fences, light theme*

*Вводный экран / Onboarding*

- Ограждения рабочего стола и организация значков, со светлой и тёмной темами.
- Вводный экран помогает задать начальную раскладку; есть вид справки.
- Настольное приложение Electron; сценарии сборки лежат в `scripts/`.

- Electron
- TypeScript
- Собственные сценарии сборки (`scripts/build.mjs`)

Исходный код в корне репозитория. В этом репозитории установщиков нет.

```bash
npm install
npm start            # собрать, затем запустить Electron
npm test
npm run build
```
Подробности см. в README этого каталога.

## Снимки экрана

![Организатор в светлой теме](screenshot-light.png)

*Организатор в светлой теме*

![Ограждения, тёмная тема](screenshot-fences-dark.png)

*Ограждения, тёмная тема*

![Ограждения, светлая тема](screenshot-fences-light.png)

*Ограждения, светлая тема*

![Начальная настройка](screenshot-onboarding-light.png)

*Начальная настройка*

## Возможности

- Ограждения рабочего стола и организация значков, со светлой и тёмной темами.
- Вводный процесс помогает настроить начальную компоновку; включён вид справки.
- Настольное приложение Electron; сценарии сборки находятся в `scripts/`.

## Требования

- Electron
- TypeScript
- Собственные сценарии сборки (`scripts/build.mjs`)

## Установка

Исходный код в корне репозитория. В этом репозитории установщиков нет.

```bash
npm install
npm start            # собрать, затем запустить Electron
npm test
npm run build
```
Подробности см. в README этого каталога.

## Технологии

- Electron
- TypeScript
- Собственные сценарии сборки (scripts/build.mjs)

## Участие

Приветствуются обращения и запросы на слияние. См. [CONTRIBUTING.md](CONTRIBUTING.md). Если есть [SECURITY.md](SECURITY.md), сообщайте о проблемах безопасности конфиденциально по описанной там процедуре и соблюдайте [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Лицензия

В этом репозитории нет файла LICENSE, поэтому лицензия не указана.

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

