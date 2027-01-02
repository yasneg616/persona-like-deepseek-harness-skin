<div align="center">

# Persona Skin for DeepSeek Harness

**三个视觉世界，一个 DeepSeek Harness**

[English](README.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

[![GitHub release](https://img.shields.io/github/v/release/yasneg616/persona-like-deepseek-harness-skin?style=flat-square&color=D81735)](https://github.com/yasneg616/persona-like-deepseek-harness-skin/releases/latest) [![Stars](https://img.shields.io/github/stars/yasneg616/persona-like-deepseek-harness-skin?style=flat-square&color=111111)](https://github.com/yasneg616/persona-like-deepseek-harness-skin/stargazers) [![MIT](https://img.shields.io/badge/license-MIT-D81735?style=flat-square)](LICENSE)

[**下载安装包 v2.1.9**](https://github.com/yasneg616/persona-like-deepseek-harness-skin/releases/download/v2.1.9/dsh-calling-card-skin-2.1.9.tgz) · [发行版本](https://github.com/yasneg616/persona-like-deepseek-harness-skin/releases) · [问题反馈](https://github.com/yasneg616/persona-like-deepseek-harness-skin/issues)

</div>

为 DeepSeek Harness 桌面版与网页版打造的独立皮肤。自由切换 P3 Reload、P4 Golden 和 P5 Calling Card，保留宿主会话、流式回复、Markdown 与输入框。

![三款皮肤循环展示](media/three-skins.gif)

> 演示录自带示例会话的独立展示页，不是真实账号。

v2.1.9 新增 DSH 0.4.1-alpha.2 支持，适配可展开的输入框。长消息的文字完整留在纸条上，消息也不再提前换行。

## 核心特色

### P3 Reload — 午夜电车

穿过水面沉入深宝蓝色的夜间电车。工作区化为站点，LED 看板、青色接缝和漂浮胶囊播放器点缀画面，阅读区域保持清晰。

![P3 Reload — 午夜电车](media/p3-reload.gif)

### P4 Golden — 午夜频道

基于 three.js 的真实 3D 房间，雨景、低面数家具和清晰的电视对话。可以退后看房间或调频至一座每台电视对应一个会话的电视塔；减少动态效果或不支持 WebGL 时回退为 2D 舞台。

![P4 Golden — 午夜频道](media/p4-golden.gif)

### P5 Calling Card — 剪纸预告信

红黑白剪纸、斜排导航、切入转场、可选拼贴字体与可折叠票根侧栏。

![P5 Calling Card — 剪纸预告信](media/p5-calling-card.gif)

- **原生控件：**装饰现有会话、回复、输入框与菜单，不发起模型请求。
- **原创美术：**插画专为皮肤绘制，不导入游戏美术或角色。
- **性能与无障碍：**自动动效按需将背景更新降至 30/20 fps，可选完整和流畅模式；减少动态效果时跳过进场。
- **隐私：**P4 电视仅使用侧栏已显示的会话标题、时间，以及发送状态和滚动高度，不读取聊天内容。

## 快速安装

1. 下载 `.tgz` 安装包，使用已安装 Harness 自带的 `dsh` 命令行；请先核对下方兼容版本。
2. 为避免皮肤叠加，使用独立 Web profile。在安装包所在目录执行前两条命令。第二条仅用于首次初始化，升级时跳过（否则会替换该 profile）。

```powershell
dsh --version
dsh --profile calling-card --from-default-profile web --dump-config
```

3. 停止目标 profile，再运行下列命令安装插件、检查配置并启动。

```powershell
dsh plugin --profile calling-card add .\dsh-calling-card-skin-2.1.9.tgz
dsh --profile calling-card --dump-config
dsh --profile calling-card
```

4. 按照 `dsh` 输出打开完整本地 URL，在 **设置 → 通用设置 → 外观 → 皮肤** 选择视觉模式。选择保存在当前 profile，默认 P5。

先停止目标 profile 后卸载，再重新启动。在插件页禁用同样需要完整重启进程，仅刷新页面无效。

```powershell
dsh plugin --profile calling-card remove dsh-calling-card-skin
```

## 兼容性

声明支持下方版本范围。0.3.0-rc.1、rc.2、rc.4、0.4.0-alpha.1、0.4.0-rc.1、0.4.0-rc.2、0.4.1-alpha.1 与 0.4.1-alpha.2 验证记录在兼容文档中；正式 0.3.0 当时仅声明兼容，未实机验证。窗口控制依赖宿主接口，强制跳过版本检查前请阅读兼容性证据。

```text
>=0.2.0-rc.2 <0.2.2-0 || 0.2.2-rc.1 || 0.2.2-rc.2 || 0.2.2-rc.3 || 0.2.2-rc.4 || 0.2.2-rc.5 || 0.3.0-rc.1 || 0.3.0-rc.2 || 0.3.0-rc.4 || 0.3.0 || 0.4.0-alpha.1 || 0.4.0-rc.1 || 0.4.0-rc.2 || 0.4.1-alpha.1 || 0.4.1-alpha.2
```

## 文档与开发

- [Compatibility / 兼容性](docs/COMPATIBILITY.md)
- 完整项目历史: [English](README.history.en.md) · [简体中文](README.history.zh.md)
- [发行版本](https://github.com/yasneg616/persona-like-deepseek-harness-skin/releases)

源码开发需要 Node.js 22 或更新版本。独立预览为展示夹具，不连接真实 Harness。

```sh
npm install
npm test
npm run preview
```

[Preview](http://127.0.0.1:43123)

## 致谢与许可

代码采用 MIT 许可证；内置字体采用 SIL OFL 1.1（见 LICENSES 与 NOTICE）。不包含游戏美术或角色。 [MIT](LICENSE) · [SIL OFL](LICENSES/) · [NOTICE](NOTICE)

独立、非官方的同人皮肤，与 DeepSeek 或游戏发行商无隶属关系。

遇到问题？请提交 Issue，并附上 Harness 版本、操作系统和复现步骤。 [Issues](https://github.com/yasneg616/persona-like-deepseek-harness-skin/issues) · [Contributors](https://github.com/yasneg616/persona-like-deepseek-harness-skin/graphs/contributors)

---

[Marathon Skin](https://github.com/yasneg616/marathon-like-deepseek-harness-skin)
