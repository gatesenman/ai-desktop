# AI Desktop

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · **日本語** · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

フェンスとルールを持つ AI 強化デスクトップ整理ツール

**1.3.5** · AI を加えたデスクトップ整理ツール：アイコンとファイル向けの囲い、ルール、アシスタント。デスクトップ掃除アプリの系統に、AI を重ねています。

*ライトテーマの整理 / Light-theme organizer*

*ダークテーマの囲い / Fences, dark theme*

*ライトテーマの囲い / Fences, light theme*

*案内 / Onboarding*

- デスクトップの囲いとアイコン整理。ライトとダークのテーマがあります。
- 案内で初期レイアウトを整えられます。ヘルプ画面もあります。
- Electron のデスクトップアプリ。構築スクリプトは `scripts/` にあります。

- Electron
- TypeScript
- 独自の構築スクリプト（`scripts/build.mjs`）

ソースはリポジトリのルートにあります。本リポジトリにインストーラーは含まれません。

```bash
npm install
npm start            # 構築してから Electron を起動
npm test
npm run build
```
詳細はそのディレクトリの README を参照してください。

## スクリーンショット

![ライトテーマの整理ツール](screenshot-light.png)

*ライトテーマの整理ツール*

![フェンス、ダークテーマ](screenshot-fences-dark.png)

*フェンス、ダークテーマ*

![フェンス、ライトテーマ](screenshot-fences-light.png)

*フェンス、ライトテーマ*

![初期設定](screenshot-onboarding-light.png)

*初期設定*

## 機能

- デスクトップのフェンスとアイコン整理。ライトとダークのテーマに対応。
- 初期レイアウトの設定を案内し、ヘルプビューも含まれます。
- Electron デスクトップアプリ。構築スクリプトは `scripts/` にあります。

## 動作環境

- Electron
- TypeScript
- 独自の構築スクリプト（`scripts/build.mjs`）

## インストール

ソースはリポジトリのルートにあります。本リポジトリにインストーラーは含まれません。

```bash
npm install
npm start            # 構築してから Electron を起動
npm test
npm run build
```
詳細はそのディレクトリの README を参照してください。

## 技術スタック

- Electron
- TypeScript
- 独自の構築スクリプト（scripts/build.mjs）

## 貢献

Issue とプルリクエストを歓迎します。詳細は [CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。 [SECURITY.md](SECURITY.md) がある場合は、その手順に従ってセキュリティ問題を非公開で報告し、参加時は [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) を守ってください。

## ライセンス

このリポジトリには LICENSE ファイルがなく、ライセンスは未指定です。
