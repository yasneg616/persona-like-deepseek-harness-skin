# Compatibility

## 2.1.9

The engine and optional DSH peer ranges include 0.4.1-alpha.2. The skin was run in a throwaway `DSH_HOME` with the `dsh` bundled in the 0.4.1-alpha.2 desktop app. P5, P3 and P4 were checked in a conversation with program calls and, in the traditional mode, read, search, terminal and edit results, with one-line, multi-line and 25-line messages, with the composer at rest and expanded, and in plugins, automation, trajectory, the `/` and `@` menus, session search, the delete dialog, the file editor and the right panel. The console showed no errors apart from one connection notice of the host during a cold start. Replies came from a local mock model. Image results of a web search and image previews in tool rows are new in this version and were not produced in this check.

- The composer can be expanded. Its button sat on the P5 cream sheet in light grey and is dark there now, and light beside attachments. The slanted paper of P3 and P4 was cut in percent, so a tall draft lost its first line and its bottom row; the slant now ends at 10px.
- User messages had the same percent cut in P3 and P4. The first lines of a long message ran off the paper. The slant now ends at 14px.
- The host caps a message at 82% of its row. In this skin that row is the slip itself, so every message wrapped early. The slip now uses its full width.

## 2.1.8

The engine and optional DSH peer ranges include 0.4.0-rc.2. There is no public archive of the 0.4.0-rc.2 desktop app here, so the skin was run on the npm packages of that version, in a `DSH_HOME` of its own, and again on a copy of them that carries the class prefixes of the desktop build. P5, P3 and P4 were checked in a conversation with read, search, terminal, write and edit results, a failed turn and a question, and in plugins, automation, settings, trajectory, the `/` and `@` menus, session search and the right panel. The console showed no errors apart from one connection notice of the host during a cold start. Replies came from a local mock model.

0.4.0-rc.2 differs from 0.4.0-rc.1 in 14 source files. The one that matters here is the Windows sidebar width on the right column, which 2.1.7 already handles.

- The class prefixes of the host differ between the desktop app and the npm packages, also within one version. Some rules named the desktop prefixes, so on the npm build the plugins page, the settings, the P4 folder cards and others lost part of their style. The skin now reads the prefixes of the running host from its stylesheets (`src/client/host-prefix.ts`). On the desktop build nothing is rewritten.
- P5: diff, read, search, web and terminal results are dark cards on the paper sheet and had partly kept the paper's dark type. They have light type now, and so has the exit code beside a row title. Web results were not produced in this check.

## 2.1.7

The engine and optional DSH peer ranges include 0.4.1-alpha.1. 0.4.0-rc.2 was not run and is not listed. The skin was run in a throwaway `DSH_HOME` with the `dsh` bundled in the 0.4.1-alpha.1 desktop app. P5, P3 and P4 were checked in a conversation with program calls, file edits, a failed turn and a question, and in plugins, automation, settings, trajectory, the `/` and `@` menus, session search and the right panel. The full-screen right panel was checked in a browser with an emulated Windows title bar, not in the desktop window itself. The console showed no errors. Replies came from a local mock model.

0.4.1 replaced the `_turnErrorCode` element with a details toggle and moved the Windows sidebar width onto the right column. The rest of what the skin selects is still there.

- P5: the error window looked for the latest turn in a place 0.4 no longer uses, so failures after the first turn showed no window. It now takes the last turn in the transcript and reads the new details block.
- P5: a program call's result is a dark card on the paper sheet and had kept the paper's dark type. It has light type now, and the title of an open thinking row sits on paper instead of a black strip.
- P5: the header caption shows the session title only, without the time or status beside it.
- P5, P3 and P4: a full-screen right panel on the Windows desktop starts at the skin's own sidebar edge.
- P3 and P4: the transcript no longer shows through behind the usage row under the composer.
- P3 and P4: the new advanced settings panel on the session modes page keeps its side padding.
- P4: the slant of the cork board no longer cuts off the third workspace tool.

`npm run test:ui` still targets the 1.x fixtures; see 2.1.5.

## 2.1.6

The engine and optional DSH peer ranges include 0.4.0-rc.1. The skin was run in a throwaway `DSH_HOME` with the `dsh` bundled in the 0.4.0-rc.1 desktop app. P5, P3 and P4 were checked on a light and a dark system: new session, a conversation with tool output, plugins, automation and settings. Trajectory, the `/` and `@` menus, session search, the plugin market and the expanded and collapsed sidebar were checked on a light system, the right panel on a dark one. The console showed no errors. Replies came from a local mock model.

None of the class names, attributes or tokens the skin uses were removed between 0.4.0-alpha.1 and 0.4.0-rc.1. The fixes below also apply to 0.4.0-alpha.1:

- The workspace list scrolls inside its own box since 0.4. The room for the bottom row moved into that box, so rows no longer end at a hard edge.
- The P4 cork board is a layer of its own. Its veil now hangs behind the workspace tools instead of covering them.
- The P3/P4 seam is measured from the layout. The opening slides the columns with transforms, and a reading taken on the way left the seam and the chat about 80px short.
- The `/` and `@` menus hang inside the composer card but are dark sheets, so the card's navy type no longer applies to them.

`npm run test:ui` still targets the 1.x fixtures; see 2.1.5.

## 2.1.5

The engine and optional DSH peer ranges include 0.4.0-alpha.1. The skin was run in a throwaway `DSH_HOME` with the `dsh` bundled in the 0.4.0-alpha.1 desktop app, in P5, P3 and P4, on a light and a dark system: new session, a conversation with tool output, plugin market, automation and settings. The right panel was opened, made full screen and closed on a dark system. The console showed no errors. Replies came from a local mock model.

What changed for this host:

- 0.4.0 renders the P5 headline through `display: contents` slot hosts, so the marker now goes to the element that holds the text.
- The right panel is absolutely placed. Its width is read from the last track of the grid the host writes inline on the frame, and the panel is held to the room a persona's wider sidebar leaves.
- Host tokens that follow the system scheme are pinned to their dark values, because all three personas are dark on either scheme.
- Settings rows sit in cards, plugin pages have no ground of their own, and terminals inside a P5 sheet need light type.

The extra browser suite (`npm run test:ui`) still targets the 1.x fixtures: 15 of 37 pass, the same 15 as in 2.1.4.

## 2.1.4

The engine and optional DSH peer ranges include 0.3.0-rc.4. In an isolated Windows desktop profile, the packed skin switched from P5 to P3 to P4 and back to P5. The composer stayed mounted in all three modes. No model requests were sent.

## 2.1.1 desktop check

0.3.0-rc.2 is added to `engines.dsh` and the `@deepseek-ai/dsh` peer. The client bundles in the rc.2 desktop `app.asar` still carry 151 of the 162 hashed host classes the skin names; the other 11 (`XAL7Ya_*`, `qgYWUG_*`, `qpBK2a_card`, `St8tea_overlay`, `GAkraW_fade`) were already absent in 0.3.0-rc.1 and only matter on 0.2 builds. No `data-*` hook the skin reads was removed between rc.1 and rc.2.

The packed 2.1.1 tarball was then added to a fresh web profile under a throwaway `DSH_HOME` and booted with the `dsh` bundled in the 0.3.0-rc.2 desktop app. P5, P3 and P4 each loaded their stylesheets and root attributes, and the console showed no skin errors. No model request was made.

## 2.1.0 desktop check

All three styles were tested in an isolated Windows DSH 0.3.0-rc.1 profile with Forge and a local window adapter. The package also declares 0.3.0 compatibility. The final 0.3.0 build was not tested. The skin archive does not install a window adapter.

## 1.0.0 standalone package

The release tarball was installed offline in a fresh Web profile with the Windows desktop distribution's `dsh` at `0.2.2-rc.1`. Its only added dependency was `dsh-calling-card-skin`. The profile composed the stock base, Web app, and this skin; no other skin or audio plugin was present. Chromium loaded the real Harness landing page with the scoped stylesheet and calling-card overlay. The host still supplies the theme and slot APIs, so the package needs a compatible Harness Web client. No model request was made.

The checks below describe earlier builds.

Checked on 2026-11-09 from published npm tarballs. No Windows desktop process was started. No model call was made.

## Gate

`@deepseek-ai/dsh-app-boot@0.2.0-rc.2` `evaluatePluginCompatibility` checks every `@deepseek-ai/dsh` and `@deepseek-ai/dsh-*` peer with `semver.satisfies(version, range, { includePrerelease: true })`. It does not read `engines.dsh`.

`@deepseek-ai/dsh-app-boot@0.2.2-rc.1` reads `engines.dsh` first and, when that field exists, does not consult peers. The same `includePrerelease: true` flag is used.

This package sets both fields to:

```text
>=0.2.0-rc.2 <0.2.2-0 || 0.2.2-rc.1
```

| Runtime | Peer gate (0.2.0-rc.2) | engines.dsh gate (0.2.2-rc.1) |
| --- | --- | --- |
| 0.1.3-alpha.2 (old checkout) | no | no |
| 0.2.0-rc.1 | no | no |
| 0.2.0-rc.2 (installed desktop) | yes | yes |
| 0.2.1-alpha.1 … 0.2.1-rc.5 | yes | yes |
| 0.2.2-alpha.2 / 0.2.2-alpha.3 | no | no |
| 0.2.2-rc.1 | yes | yes |

`0.2.1` is admitted by the range because `overrideTokens(source, { light, dark })` has the same signature at both ends. Those builds were not booted in this workspace.

## API this skin calls

From `lib/types/client/index.d.ts` in both theme packages:

```ts
overrideTokens(source: string, tokens: ThemeTokenOverrides): () => void
```

`ThemeTokenOverrides` is a record of `{ light: string, dark: string }`. A bare string throws in 0.2.0-rc.2 (`validateOverrides`).

`ThemeDefinition.icons` exists on 0.2.2-rc.1 and is absent on 0.2.0-rc.2. This skin does not pass icons.

Token names were taken from the intersection of `--dsw-alias-*` and `--dsw-specific-*` literals in the two `lib/client.js` bundles. Omitted on purpose:

- `--dsw-specific-sidebar-nav-item-hover` (0.2.0-rc.2 only)
- `--dsw-alias-illustration-*` and `--dsw-alias-state-done-primary` (0.2.2-rc.1 only)

`tests/skin.test.ts` fails if a shipped name is missing from either published client bundle.

## DOM this skin styles

Verified by reading the 0.2.0-rc.2 client bundles (and the chat bundle again at 0.2.2-rc.1):

- `data-shell-overlay`, `data-sidebar-collapsed`, `data-rightbar-col` (`dsh-client-ui-layout`)
- `data-row-key="session:…"`, `role="treeitem"`, `aria-selected` (`dsh-client-ui-workspace`)
- `data-chat-flow-kind` values `user`, `steering`, `assistant-step`, `tool-call` (`dsh-client-ui-chat`)
- `data-composer-card`, `data-composer-input`, `data-conversation-header-leading` (`dsh-client-ui-conversation`)
- `document.title` written by layout `DocumentTitle` when the main-view session changes

Frame child order in 0.2.0-rc.2 `AppFrame`: sidebar column, center column, right column, overlay. 0.2.2-rc.1 inserts `[data-shell-bottom]` after the right column and a drag handle after the overlay. The skin still paints `nth-child(1)` and `nth-child(2)`, which matched this boot. A later layout that inserts a DOM node in front of the sidebar will mis-paint those two columns; token overrides and data-attribute rules still apply.

## Live empty landing on 0.2.2-rc.1

A local `dsh@0.2.2-rc.1` web profile was booted with this bundle as its only added dependency. No API key, no sign-in, and no message was sent. The test profile's workspace directory was set with the host's `documentsDirectory` option so the client could create its default workspace. The signed-out "Get started" dialog was closed before the shots. It is host chrome, not part of the skin.

0.4.2 enlarges the empty-landing headline to about 44–68px and the preview stamp to 20px. Conversation titles stay about 32–40px. Each star keeps its place and draws three black contours with white bands between them.

0.4.1 keeps that frame and corrects the 0.4.0 regressions. DEEPSEEK and HARNESS use the SESSION tile grammar with slots wider than the scaled glyph, and the block sits below the sidebar header so the host mark and toggle do not cover the first letters. Stars are filled alternating black and white rings from the same four v9 contours, packed on the diagonal. Chinese nav labels use ZCOOL KuaiLe, which is in the font stack after Anton. Welcome tiles are 22px and preview tiles are 15px. Assistant runs each take a face and a paper, ink, or red chip. The fixture scroll ends above the composer.

0.4.0 keeps that frame. The upper-left mark is always DEEPSEEK over HARNESS, in the same mixed cutout letters. The active page is a small chip. Welcome titles, including 探索未至之境 and Into the Unknown, and the preview tag (预览版 or Preview) are cut per character after the text has sat still for half a second. Assistant paragraphs are then split into short runs with Noto Sans SC, Noto Serif SC, ZCOOL KuaiLe, and Ma Shan Zheng. Code, tables, URLs, and the composer are not split. A text change restores the block before it is painted again. Star contours stay the four v9 rings, with a 2.4 stroke so the gaps between rings stay visible.

0.3.3 keeps the 0.3.2 column, nav, and sheet. On the 1440×900 boot the sidebar is 461×900 and the sheet is x=477, y=216, 935×644. At 1024×547 those boxes are 328×547 and x=344, y=180, 652×327. The labeled conversation fixture uses the same rules and lands on the same boxes. The composer card is about 112px tall in the fixture and 114px on the host. The star layer is no longer a horizontal tile clipped by a diagonal. `assets/star-field.svg` copies the four concentric contours from the v9 `star-band.svg` (`80.0,4.0 …` through the inner ring) and places those marks on a diagonal lattice so neighboring arms overlap. A short heading that stays unchanged for half a second is split into one `.dsh-cc-han` paper tile per character. A heading longer than 12 characters is left as one stamp, so a streaming title is not torn apart while tokens arrive. The fixture loads `lib/fixture-boot.js`, which calls that same `splitHeading`.

0.3.0 paints the v9 ground behind the columns: white diagonal, red fault, and a diagonal lattice of nested stars. The sidebar track is at least 32% of the frame and the drag handle follows it. The word sits behind the nav. On a 1440×900 boot the column measured about 461px and the SESSION glyphs started inside the viewport (top about 3px, left about 9px). At 1024×547 the column was about 328px. `elementFromPoint` on the composer card hit that card. Setting the handle's `left` to 560px widened the column to 560px.

0.2.0 moved the architectural word to the left edge of the frame. At 1024×547 the SESSION glyphs start at y=54. At 1440×900 they start at y=26. Neither crop is the top of the letter. The sidebar column measured 280px, inside the host drag clamp of 264–420. The grid was not overridden. The first nav button is below the word and `elementFromPoint` hits that button. Its visible text stays the host label (`NEW SESSION` is `text-transform` only); the gloss `新会话` is an extra translation of that label. Plugins, Automation tasks, and More keep their own labels and glosses `插件`, `自动化`, `更多`. The workspace row and the session row are on screen at both sizes. The main sheet starts lower than the word, to the right of the nav. Its white frame and red backing are column pseudos. The content box stays a rectangle. The native headline is a white stamp (`Into the Unknown`) with a red `Preview` tag. `elementFromPoint` on the composer card hits that card. Opening Plugins changes the word to PLUGINS while `document.title` stays `DeepSeek Harness`. Reduced motion sets the transition to `display: none`.

The white diagonal and the star band are frame pseudos with `z-index: -1`. They only become visible once the frame is a stacking context (`isolation: isolate`); without that they paint behind the frame's black background. Sampled pixels in the upper right of the 1440 shot are `#ffffff` with the star tile, and the left field under the word is white.

## Enablement on 0.2.2-rc.1

The Plugins switch calls `pluginManager.setBundleEnabled`. In `@deepseek-ai/dsh-plugin-manager` `lib/index.js`, that writes `package.json` `dsh.profile.bundles` through `selectBundle` and keeps the dependency. `reload()` hot-reconciles only when `ctx.get("hmr")` is set. Without it, `reload()` runs `composeEntries` and `change()` returns `application: "restart-required"`, `restartReason: "no-hmr"`. `refreshPackages()` returns immediately when a name in `profile.startedBundles` is no longer selected, so the web client table is not republished. `@deepseek-ai/dsh-client-modules` serves `dsh.client` entries from the host Loader, and `profile-boot` fills `startedBundles` from the composition at process start. The card's `enabled` flag is the saved selection, not the running fiber. The plugin-manager README states the same rule: without HMR, the running composition remains until restart.

On this profile the switch removed `dsh-calling-card-skin` from `dsh.profile.bundles` and left `@deepseek-ai/dsh-base` and `@deepseek-ai/dsh-web-app`. The card read disabled. A full page reload still had `data-dsh-calling-card-skin`, `style[data-plugin="dsh-calling-card-skin"]`, and the architectural word. Restarting the `dsh` process cleared all three. New Session and Plugins were still there, and the card stayed disabled. Turning the switch on wrote the bundle back; the next process start restored the attribute, the style, and the word `SESSION`. Stopping the process and running `dsh plugin --profile calling-card remove dsh-calling-card-skin` deleted only that dependency. The next start had no attribute, no style, no architectural word, and no package card. New Session and the Plugins page still loaded.

A page reload is not a disable. The supported controls are the Plugins switch, or `dsh plugin remove`, followed by a process restart. The unit test removes the style tag and the root attribute when `apply()` is disposed. The host does not call that dispose until the process composes the profile again.

There is no live transcript in that boot. No supported import was used to invent one. `preview/conversation.html` is a labeled fixture for the prompt slip and response sheet selectors. Streaming was not exercised. Compared with the v9 sheet: the giant mixed word, the left white field, the upper-right star band, the stepped nav, and the lowered main sheet with a thick white edge and red backing are the same composition. The deviations are the ones above: host column width, the word sitting above the nav, a rectangular content box, and no live chat sheets.

## Not claimed

- No screenshot of the installed `DeepSeek Harness.exe`.
- No proof that Desktop's `desktop` profile accepted `dsh plugin add` (npm `dsh` refuses that profile; the bundled command was not run here).
- The preview server is a fixture.
