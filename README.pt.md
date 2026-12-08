# AI Desktop

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Português** · [Русский](README.ru.md)

Organizador de ambiente de trabalho reforçado com IA, com cercas e regras

**1.3.5** · Um organizador de ambiente de trabalho reforçado com IA: cercas, regras e um assistente para ícones e ficheiros — no espírito das aplicações de arrumação do ambiente de trabalho, com IA por cima.

*Organizador em tema claro / Light-theme organizer*

*Cercas, tema escuro / Fences, dark theme*

*Cercas, tema claro / Fences, light theme*

*Primeiros passos / Onboarding*

- Cercas de ambiente de trabalho e organização de ícones, com temas claro e escuro.
- A introdução ajuda a definir o esquema inicial; inclui-se uma vista de ajuda.
- Aplicação de ambiente de trabalho Electron; os scripts de compilação estão em `scripts/`.

- Electron
- TypeScript
- Scripts de compilação próprios (`scripts/build.mjs`)

O código está na raiz do repositório. Este repositório não inclui instaladores.

```bash
npm install
npm start            # compilar, depois iniciar o Electron
npm test
npm run build
```
Consulte o README desse diretório para mais pormenores.

## Capturas de ecrã

![Organizador de tema claro](screenshot-light.png)

*Organizador de tema claro*

![Cercas, tema escuro](screenshot-fences-dark.png)

*Cercas, tema escuro*

![Cercas, tema claro](screenshot-fences-light.png)

*Cercas, tema claro*

![Primeiros passos](screenshot-onboarding-light.png)

*Primeiros passos*

## Funcionalidades

- Cercas de ambiente de trabalho e organização de ícones, com temas claro e escuro.
- A integração ajuda a configurar a disposição inicial; está incluída uma vista de ajuda.
- Aplicação de ambiente de trabalho Electron; os scripts de compilação estão em `scripts/`.

## Requisitos

- Electron
- TypeScript
- Scripts de compilação próprios (`scripts/build.mjs`)

## Instalação

O código está na raiz do repositório. Este repositório não inclui instaladores.

```bash
npm install
npm start            # compilar, depois iniciar o Electron
npm test
npm run build
```
Ver o README desse diretório para pormenores.

## Stack tecnológica

- Electron
- TypeScript
- Scripts de compilação próprios (scripts/build.mjs)

## Contribuir

Issues e pull requests são bem-vindos. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Se existir [SECURITY.md](SECURITY.md), reporte problemas de segurança em privado conforme esse ficheiro, e siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) ao participar.

## Licença

Este repositório não inclui um ficheiro LICENSE, pelo que a licença não está especificada.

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

