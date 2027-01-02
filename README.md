<div align="center">

# Persona Skin for DeepSeek Harness

**Three visual worlds. One DeepSeek Harness.**

**English** · [简体中文](README.zh.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

[![GitHub release](https://img.shields.io/github/v/release/yasneg616/persona-like-deepseek-harness-skin?style=flat-square&color=D81735)](https://github.com/yasneg616/persona-like-deepseek-harness-skin/releases/latest) [![Stars](https://img.shields.io/github/stars/yasneg616/persona-like-deepseek-harness-skin?style=flat-square&color=111111)](https://github.com/yasneg616/persona-like-deepseek-harness-skin/stargazers) [![MIT](https://img.shields.io/badge/license-MIT-D81735?style=flat-square)](LICENSE)

[**Download v2.1.9**](https://github.com/yasneg616/persona-like-deepseek-harness-skin/releases/download/v2.1.9/dsh-calling-card-skin-2.1.9.tgz) · [Releases](https://github.com/yasneg616/persona-like-deepseek-harness-skin/releases) · [Issues](https://github.com/yasneg616/persona-like-deepseek-harness-skin/issues)

</div>

An independent UI skin for the DeepSeek Harness desktop and web client. Switch between P3 Reload, P4 Golden and P5 Calling Card without replacing the host’s sessions, streaming, Markdown or composer.

![Three skins in one loop](media/three-skins.gif)

> Demos use sample sessions in the labeled preview fixture, not a real account.

v2.1.9 adds support for DSH 0.4.1-alpha.2 and its expandable composer. Long messages stay on their paper slips, and messages no longer wrap early.

## Highlights

### P3 Reload — Midnight train

Dive through a water surface into a royal-blue night train. Workspaces become stations; an LED sign, cyan seam and floating capsule keep the scene alive without crowding the reading area.

![P3 Reload — Midnight train](media/p3-reload.gif)

### P4 Golden — Midnight Channel

A real three.js room with rain, low-poly furniture and a readable TV conversation. Step back into the room or tune into a tower of TVs, one per session. Reduced motion or no WebGL uses a 2D fallback.

![P4 Golden — Midnight Channel](media/p4-golden.gif)

### P5 Calling Card — Cut-paper rebellion

Red, black and white cutouts, diagonal navigation, cut-in transitions, optional Collage lettering and a collapsible ticket rail.

![P5 Calling Card — Cut-paper rebellion](media/p5-calling-card.gif)

- **Native controls:** the skin styles the host’s existing sessions, replies, composer and menus; it does not send model requests.
- **Original artwork:** illustrations are drawn for the skin, without imported game art or characters.
- **Performance & accessibility:** Auto motion reduces background update rates to 30/20 fps as needed; Full and Smooth modes are available. Reduced motion skips the entrances.
- **Privacy:** P4 TVs use session titles and times already visible in the sidebar, sending state and scroll height — not chat content.

## Quick start

1. Download the `.tgz` tarball and use the `dsh` CLI bundled with your installed Harness. Check the supported versions below.
2. Use a separate Web profile to avoid stacking skins. Run the first two commands from the tarball’s folder; the second initializes the profile only on first install (skip it when upgrading — it replaces the named profile).

```powershell
dsh --version
dsh --profile calling-card --from-default-profile web --dump-config
```

3. Stop the target profile, then add the package, inspect its configuration and launch it with the following commands.

```powershell
dsh plugin --profile calling-card add .\dsh-calling-card-skin-2.1.9.tgz
dsh --profile calling-card --dump-config
dsh --profile calling-card
```

4. Open the full local URL printed by `dsh` if needed. In **Settings → General → Appearance → Skin**, select a visual world. The selection is saved in this profile and defaults to P5.

Stop that profile before removal, then restart it. After disabling the bundle in Plugins, restart the full DSH process. A page reload does not remove the style.

```powershell
dsh plugin --profile calling-card remove dsh-calling-card-skin
```

## Compatibility

Declared version range is below. The 0.3.0-rc.1, rc.2, rc.4, 0.4.0-alpha.1, 0.4.0-rc.1, 0.4.0-rc.2, 0.4.1-alpha.1 and 0.4.1-alpha.2 checks are documented, but the final 0.3.0 build was declared compatible without a live check at that time. Window control support depends on host interfaces. See compatibility evidence before overriding a version gate.

```text
>=0.2.0-rc.2 <0.2.2-0 || 0.2.2-rc.1 || 0.2.2-rc.2 || 0.2.2-rc.3 || 0.2.2-rc.4 || 0.2.2-rc.5 || 0.3.0-rc.1 || 0.3.0-rc.2 || 0.3.0-rc.4 || 0.3.0 || 0.4.0-alpha.1 || 0.4.0-rc.1 || 0.4.0-rc.2 || 0.4.1-alpha.1 || 0.4.1-alpha.2
```

## Documentation & development

- [Compatibility / 兼容性](docs/COMPATIBILITY.md)
- Full project history: [English](README.history.en.md) · [简体中文](README.history.zh.md)
- [Releases](https://github.com/yasneg616/persona-like-deepseek-harness-skin/releases)

Node.js 22+ for development. Local preview is a fixture, not a connected Harness.

```sh
npm install
npm test
npm run preview
```

[Preview](http://127.0.0.1:43123)

## Credits & license

Code: MIT. Bundled fonts: SIL OFL 1.1 (see LICENSES and NOTICE). No game assets or characters are included. [MIT](LICENSE) · [SIL OFL](LICENSES/) · [NOTICE](NOTICE)

An independent, unofficial fan-made skin; not affiliated with DeepSeek or the game publishers.

Found a bug? Open an issue with your Harness version, OS and reproduction steps. [Issues](https://github.com/yasneg616/persona-like-deepseek-harness-skin/issues) · [Contributors](https://github.com/yasneg616/persona-like-deepseek-harness-skin/graphs/contributors)

---

[Marathon Skin](https://github.com/yasneg616/marathon-like-deepseek-harness-skin)
