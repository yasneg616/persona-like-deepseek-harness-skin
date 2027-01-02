<div align="center">

# Persona Skin for DeepSeek Harness

**3 つの視覚世界、1 つの DeepSeek Harness**

[English](README.md) · [简体中文](README.zh.md) · [繁體中文](README.zh-TW.md) · **日本語** · [한국어](README.ko.md)

[![GitHub release](https://img.shields.io/github/v/release/yasneg616/persona-like-deepseek-harness-skin?style=flat-square&color=D81735)](https://github.com/yasneg616/persona-like-deepseek-harness-skin/releases/latest) [![Stars](https://img.shields.io/github/stars/yasneg616/persona-like-deepseek-harness-skin?style=flat-square&color=111111)](https://github.com/yasneg616/persona-like-deepseek-harness-skin/stargazers) [![MIT](https://img.shields.io/badge/license-MIT-D81735?style=flat-square)](LICENSE)

[**ダウンロード v2.1.9**](https://github.com/yasneg616/persona-like-deepseek-harness-skin/releases/download/v2.1.9/dsh-calling-card-skin-2.1.9.tgz) · [リリース](https://github.com/yasneg616/persona-like-deepseek-harness-skin/releases) · [不具合報告](https://github.com/yasneg616/persona-like-deepseek-harness-skin/issues)

</div>

DeepSeek Harness のデスクトップ版と Web 版向けの独立した UI スキンです。P3 Reload、P4 Golden、P5 Calling Card を切り替えても、ホストのセッション、ストリーミング、Markdown、入力欄はそのまま使えます。

![3 種類のスキンのループデモ](media/three-skins.gif)

> デモはサンプルセッションを使ったプレビュー環境で撮影されており、実際のアカウントではありません。

v2.1.9 DSH 0.4.1-alpha.2 と、広げられる入力欄に対応しました。長いメッセージも文字が紙からはみ出さず、早すぎる折り返しもなくなりました。

## 主な機能

### P3 Reload — 真夜中の列車

水面をくぐり、ロイヤルブルーの夜行列車へ。ワークスペースが駅となり、LED 案内、シアンの境界線、小さなカプセルプレーヤーが読みやすい画面を彩ります。

![P3 Reload — 真夜中の列車](media/p3-reload.gif)

### P4 Golden — マヨナカテレビ

three.js で構築した 3D の部屋。雨、ローポリの家具、テレビ内の読みやすい会話。部屋を見渡したり、セッションごとのテレビが積み重なった塔に移動したりできます。WebGL 非対応やモーション軽減時は 2D に切り替わります。

![P4 Golden — マヨナカテレビ](media/p4-golden.gif)

### P5 Calling Card — 切り絵の予告状

赤・黒・白の切り絵、斜めのナビゲーション、カットイン、任意のコラージュ文字、折りたたみ式のチケット型サイドバー。

![P5 Calling Card — 切り絵の予告状](media/p5-calling-card.gif)

- **既存の操作を維持：**ホストのセッション、返信、入力欄、メニューを装飾し、モデルリクエストは送信しません。
- **オリジナルのアート：**スキン用に描き起こし、ゲームの画像・キャラクターは使用しません。
- **性能とアクセシビリティ：**Auto では背景の更新頻度を必要に応じて 30/20 fps に低下。Full、Smooth も選べます。モーション軽減時は入場演出を省略します。
- **プライバシー：**P4 のテレビはサイドバーのセッション名と時刻、送信状態、スクロールの高さのみを参照し、会話内容は読み取りません。

## クイックスタート

1. `.tgz` をダウンロードし、インストール済み Harness に付属する `dsh` CLI を使います。対応バージョンは下記を確認してください。
2. スキンが重複しないよう、別の Web プロファイルを使用します。パッケージと同じフォルダーで最初の 2 コマンドを実行します。2 番目は初回のみ（更新時は既存プロファイルを置換するため実行しません）。

```powershell
dsh --version
dsh --profile calling-card --from-default-profile web --dump-config
```

3. 対象プロファイルのプロセスを停止し、以下のコマンドで追加、設定確認、起動を行います。

```powershell
dsh plugin --profile calling-card add .\dsh-calling-card-skin-2.1.9.tgz
dsh --profile calling-card --dump-config
dsh --profile calling-card
```

4. 必要に応じて `dsh` が出力するローカル URL を開き、**設定 → 一般設定 → 外観 → スキン** から選択します。選択はプロファイルに保存され、初期値は P5 です。

対象プロファイルを停止して削除し、再起動してください。プラグイン画面から無効にする場合も、ページ更新だけではなくプロセスの完全な再起動が必要です。

```powershell
dsh plugin --profile calling-card remove dsh-calling-card-skin
```

## 互換性

宣言された対応範囲は以下のとおりです。0.3.0-rc.1、rc.2、rc.4、0.4.0-alpha.1、0.4.0-rc.1、0.4.0-rc.2、0.4.1-alpha.1 と 0.4.1-alpha.2 は互換性資料に検証記録がありますが、正式版 0.3.0 は当時互換性の宣言のみで実機確認されていません。ウィンドウ操作はホストのインターフェースに依存します。バージョン制限を解除する前に資料を参照してください。

```text
>=0.2.0-rc.2 <0.2.2-0 || 0.2.2-rc.1 || 0.2.2-rc.2 || 0.2.2-rc.3 || 0.2.2-rc.4 || 0.2.2-rc.5 || 0.3.0-rc.1 || 0.3.0-rc.2 || 0.3.0-rc.4 || 0.3.0 || 0.4.0-alpha.1 || 0.4.0-rc.1 || 0.4.0-rc.2 || 0.4.1-alpha.1 || 0.4.1-alpha.2
```

## ドキュメントと開発

- [Compatibility / 兼容性](docs/COMPATIBILITY.md)
- これまでの更新履歴: [English](README.history.en.md) · [简体中文](README.history.zh.md)
- [リリース](https://github.com/yasneg616/persona-like-deepseek-harness-skin/releases)

開発には Node.js 22 以上が必要です。ローカルプレビューはデモ環境で、実際の Harness には接続しません。

```sh
npm install
npm test
npm run preview
```

[Preview](http://127.0.0.1:43123)

## 謝辞とライセンス

コードは MIT ライセンス。収録フォントは SIL OFL 1.1（LICENSES と NOTICE を参照）。ゲームの画像・キャラクターは含まれません。 [MIT](LICENSE) · [SIL OFL](LICENSES/) · [NOTICE](NOTICE)

独立した非公式のファンメイドスキンであり、DeepSeek やゲームの権利元とは関係ありません。

不具合は、Harness のバージョン、OS、再現手順を添えて Issue に報告してください。 [Issues](https://github.com/yasneg616/persona-like-deepseek-harness-skin/issues) · [Contributors](https://github.com/yasneg616/persona-like-deepseek-harness-skin/graphs/contributors)

---

[Marathon Skin](https://github.com/yasneg616/marathon-like-deepseek-harness-skin)
