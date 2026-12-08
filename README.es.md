# AI Desktop

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Organizador de escritorio mejorado con IA, con vallas y reglas

**1.3.5** · Un organizador de escritorio potenciado con IA: vallas, reglas y un asistente para iconos y archivos — en el espíritu de las aplicaciones de limpieza de escritorio, con IA encima.

*Organizador en tema claro / Light-theme organizer*

*Vallas, tema oscuro / Fences, dark theme*

*Vallas, tema claro / Fences, light theme*

*Guía inicial / Onboarding*

- Vallas de escritorio y organización de iconos, con temas claro y oscuro.
- La guía inicial ayuda a establecer el diseño inicial; se incluye una vista de ayuda.
- Aplicación de escritorio Electron; los scripts de compilación están en `scripts/`.

- Electron
- TypeScript
- Scripts de compilación propios (`scripts/build.mjs`)

El código está en la raíz del repositorio. Este repositorio no incluye instaladores.

```bash
npm install
npm start            # compile, luego lance Electron
npm test
npm run build
```
Véase el README de ese directorio para más detalles.

## Capturas de pantalla

![Organizador de tema claro](screenshot-light.png)

*Organizador de tema claro*

![Vallas, tema oscuro](screenshot-fences-dark.png)

*Vallas, tema oscuro*

![Vallas, tema claro](screenshot-fences-light.png)

*Vallas, tema claro*

![Bienvenida](screenshot-onboarding-light.png)

*Bienvenida*

## Funciones

- Vallas de escritorio y organización de iconos, con temas claro y oscuro.
- La incorporación ayuda a configurar la disposición inicial; se incluye una vista de ayuda.
- Aplicación de escritorio Electron; los scripts de compilación están en `scripts/`.

## Requisitos

- Electron
- TypeScript
- Scripts de compilación propios (`scripts/build.mjs`)

## Instalación

El código está en la raíz del repositorio. Este repositorio no incluye instaladores.

```bash
npm install
npm start            # compilar, luego lanzar Electron
npm test
npm run build
```
Véase el README de ese directorio para los detalles.

## Stack tecnológico

- Electron
- TypeScript
- Scripts de compilación propios (scripts/build.mjs)

## Contribuir

Se aceptan incidencias y solicitudes de incorporación. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Si existe [SECURITY.md](SECURITY.md), informe los problemas de seguridad en privado según ese documento, y siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) al participar.

## Licencia

Este repositorio no incluye un archivo LICENSE, por lo que la licencia no está especificada.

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

