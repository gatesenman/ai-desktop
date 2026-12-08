# AI Desktop

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **한국어** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

펜스와 규칙이 있는 AI 강화 데스크톱 정리 도구

**1.3.5** · AI가 더해진 데스크톱 정리 도구: 아이콘과 파일을 위한 울타리, 규칙, 도우미. 데스크톱 정리 앱의 정신에 AI를 얹었습니다.

*밝은 테마 정리 / Light-theme organizer*

*어두운 테마 울타리 / Fences, dark theme*

*밝은 테마 울타리 / Fences, light theme*

*안내 / Onboarding*

- 데스크톱 울타리와 아이콘 정리. 밝은 테마와 어두운 테마가 있습니다.
- 안내가 초기 배치를 돕습니다. 도움말 화면도 포함됩니다.
- Electron 데스크톱 앱. 빌드 스크립트는 `scripts/`에 있습니다.

- Electron
- TypeScript
- 자체 빌드 스크립트(`scripts/build.mjs`)

소스는 저장소 루트에 있습니다. 이 저장소에는 설치 프로그램이 포함되지 않습니다.

```bash
npm install
npm start            # 빌드한 다음 Electron 시작
npm test
npm run build
```
자세한 내용은 그 디렉터리의 README를 보세요.

## 스크린샷

![밝은 테마 정리 도구](screenshot-light.png)

*밝은 테마 정리 도구*

![펜스, 어두운 테마](screenshot-fences-dark.png)

*펜스, 어두운 테마*

![펜스, 밝은 테마](screenshot-fences-light.png)

*펜스, 밝은 테마*

![초기 설정](screenshot-onboarding-light.png)

*초기 설정*

## 기능

- 데스크톱 펜스와 아이콘 정리. 밝은 테마와 어두운 테마를 지원합니다.
- 초기 레이아웃 설정을 도우며, 도움말 보기가 포함됩니다.
- Electron 데스크톱 앱. 빌드 스크립트는 `scripts/`에 있습니다.

## 요구 사항

- Electron
- TypeScript
- 자체 빌드 스크립트(`scripts/build.mjs`)

## 설치

소스는 저장소 루트에 있습니다. 이 저장소에는 설치 프로그램이 포함되지 않습니다.

```bash
npm install
npm start            # 빌드한 뒤 Electron 실행
npm test
npm run build
```
자세한 내용은 해당 디렉터리의 README를 보세요.

## 기술 스택

- Electron
- TypeScript
- 자체 빌드 스크립트(scripts/build.mjs)

## 기여

이슈와 풀 리퀘스트를 환영합니다. 자세한 내용은 [CONTRIBUTING.md](CONTRIBUTING.md)를 참고하세요. [SECURITY.md](SECURITY.md)가 있으면 그 안내에 따라 보안 문제를 비공개로 보고하고, 참여 시 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)를 지켜 주세요.

## 라이선스

이 저장소에는 LICENSE 파일이 없어 라이선스가 지정되지 않았습니다.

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

