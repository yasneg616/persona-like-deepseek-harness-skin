<div align="center">

# Persona Skin for DeepSeek Harness

**三個視覺世界，一個 DeepSeek Harness**

[English](README.md) · [简体中文](README.zh.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md)

[![GitHub release](https://img.shields.io/github/v/release/yasneg616/persona-like-deepseek-harness-skin?style=flat-square&color=D81735)](https://github.com/yasneg616/persona-like-deepseek-harness-skin/releases/latest) [![Stars](https://img.shields.io/github/stars/yasneg616/persona-like-deepseek-harness-skin?style=flat-square&color=111111)](https://github.com/yasneg616/persona-like-deepseek-harness-skin/stargazers) [![MIT](https://img.shields.io/badge/license-MIT-D81735?style=flat-square)](LICENSE)

[**下載安裝套件 v2.1.9**](https://github.com/yasneg616/persona-like-deepseek-harness-skin/releases/download/v2.1.9/dsh-calling-card-skin-2.1.9.tgz) · [發行版本](https://github.com/yasneg616/persona-like-deepseek-harness-skin/releases) · [問題回報](https://github.com/yasneg616/persona-like-deepseek-harness-skin/issues)

</div>

為 DeepSeek Harness 桌面版與網頁版打造的獨立皮膚。自由切換 P3 Reload、P4 Golden 與 P5 Calling Card，保留主程式的工作階段、串流回覆、Markdown 及輸入框。

![三款皮膚循環展示](media/three-skins.gif)

> 展示影片錄自含示例工作階段的預覽頁面，非真實帳號。

v2.1.9 新增對 DSH 0.4.1-alpha.2 的支援，配合可展開的輸入框。長訊息的文字完整留在紙條上，訊息也不再提早換行。

## 核心特色

### P3 Reload — 午夜電車

穿越水面沉入深寶藍色的夜間電車。工作區化為站點，LED 看板、青色接縫與漂浮膠囊播放器點綴畫面，閱讀區域保持清晰。

![P3 Reload — 午夜電車](media/p3-reload.gif)

### P4 Golden — 午夜頻道

以 three.js 建構的真實 3D 房間，雨景、低面數家具及清晰的電視對話。可退後觀看房間，或調頻至每台電視對應一個工作階段的電視塔；減少動態效果或不支援 WebGL 時改用 2D 舞台。

![P4 Golden — 午夜頻道](media/p4-golden.gif)

### P5 Calling Card — 剪紙預告信

紅黑白剪紙、斜排導覽、切入轉場、選用拼貼字體及可收合票根側欄。

![P5 Calling Card — 剪紙預告信](media/p5-calling-card.gif)

- **原生控制項：**裝飾現有工作階段、回覆、輸入框及選單，不發起模型請求。
- **原創美術：**插畫專為皮膚繪製，不匯入遊戲美術或角色。
- **效能與無障礙：**自動動態效果按需將背景更新降至 30/20 fps，可選完整及流暢模式；減少動態效果時略過進場。
- **隱私：**P4 電視僅使用側欄已顯示的工作階段標題、時間，以及傳送狀態與捲動高度，不讀取對話內容。

## 快速安裝

1. 下載 `.tgz` 安裝套件，使用已安裝 Harness 隨附的 `dsh` 命令列；請先核對下方相容版本。
2. 為避免皮膚疊加，使用獨立 Web profile。在安裝套件所在目錄執行前兩條命令。第二條僅用於首次初始化，升級時略過（否則會取代該 profile）。

```powershell
dsh --version
dsh --profile calling-card --from-default-profile web --dump-config
```

3. 停止目標 profile，再執行下列命令安裝外掛、檢查設定並啟動。

```powershell
dsh plugin --profile calling-card add .\dsh-calling-card-skin-2.1.9.tgz
dsh --profile calling-card --dump-config
dsh --profile calling-card
```

4. 依 `dsh` 輸出開啟完整本機 URL，在 **設定 → 一般設定 → 外觀 → 皮膚** 選擇視覺模式。選擇儲存在目前 profile，預設 P5。

先停止目標 profile 再移除，之後重新啟動。在外掛頁停用同樣需要完整重新啟動行程，而非僅重新整理頁面。

```powershell
dsh plugin --profile calling-card remove dsh-calling-card-skin
```

## 相容性

宣告支援下方版本範圍。0.3.0-rc.1、rc.2、rc.4、0.4.0-alpha.1、0.4.0-rc.1、0.4.0-rc.2、0.4.1-alpha.1 及 0.4.1-alpha.2 驗證記錄在相容文件中；正式 0.3.0 當時僅宣告相容，未實機驗證。視窗控制依賴主程式介面，強制略過版本檢查前請閱讀相容性證據。

```text
>=0.2.0-rc.2 <0.2.2-0 || 0.2.2-rc.1 || 0.2.2-rc.2 || 0.2.2-rc.3 || 0.2.2-rc.4 || 0.2.2-rc.5 || 0.3.0-rc.1 || 0.3.0-rc.2 || 0.3.0-rc.4 || 0.3.0 || 0.4.0-alpha.1 || 0.4.0-rc.1 || 0.4.0-rc.2 || 0.4.1-alpha.1 || 0.4.1-alpha.2
```

## 文件與開發

- [Compatibility / 兼容性](docs/COMPATIBILITY.md)
- 完整專案歷史: [English](README.history.en.md) · [简体中文](README.history.zh.md)
- [發行版本](https://github.com/yasneg616/persona-like-deepseek-harness-skin/releases)

原始碼開發需要 Node.js 22 或更新版本。獨立預覽為展示環境，不連接真實 Harness。

```sh
npm install
npm test
npm run preview
```

[Preview](http://127.0.0.1:43123)

## 致謝與授權

程式碼採 MIT 授權；內建字型採 SIL OFL 1.1（見 LICENSES 與 NOTICE）。不含遊戲美術或角色。 [MIT](LICENSE) · [SIL OFL](LICENSES/) · [NOTICE](NOTICE)

獨立、非官方的同人皮膚，與 DeepSeek 或遊戲發行商無隸屬關係。

遇到問題？請提交 Issue，並附上 Harness 版本、作業系統及重現步驟。 [Issues](https://github.com/yasneg616/persona-like-deepseek-harness-skin/issues) · [Contributors](https://github.com/yasneg616/persona-like-deepseek-harness-skin/graphs/contributors)

---

[Marathon Skin](https://github.com/yasneg616/marathon-like-deepseek-harness-skin)
