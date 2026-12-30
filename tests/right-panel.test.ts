import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { JSDOM } from 'jsdom'
import { RIGHT_PANEL_MIN, rightPanelWidth } from '../src/client/right-panel.ts'

function frame(style: string, attrs = '', width = 1440): Element {
  const dom = new JSDOM(`<div id="f" ${attrs} style="${style}"><div data-rightbar-col><div data-sidebar-right-panel="push"></div></div></div>`)
  const el = dom.window.document.getElementById('f')!
  Object.defineProperty(el, 'clientWidth', { value: width })
  return el
}
const HOST = 'grid-template-columns: 280px minmax(400px, 1fr) minmax(0px, 648px)'

test('the right panel width comes from the host grid, because the panel itself is absolutely placed', () => {
  assert.equal(rightPanelWidth(frame(HOST), 280 + 400), 648)
  assert.equal(rightPanelWidth(frame(`${HOST}; --p3r-right: 12px`), 680), 648)
})

test('a persona with a wider sidebar gets a narrower panel, never under the host minimum', () => {
  assert.equal(rightPanelWidth(frame(HOST), 461 + 480), 499)
  assert.equal(rightPanelWidth(frame(HOST, '', 900), 800), RIGHT_PANEL_MIN)
})

test('a closed panel takes no room', () => {
  assert.equal(rightPanelWidth(frame(HOST, 'data-rightbar-collapsed'), 680), 0)
  const none = new JSDOM('<div id="f"></div>').window.document.getElementById('f')!
  assert.equal(rightPanelWidth(none, 680), 0)
})

test('persona layers leave the window to a full-screen panel', () => {
  assert.match(readFileSync(new URL('../src/client/p3r.css', import.meta.url), 'utf8'), /\[data-rightbar-fullscreen\] \.p3r-ui \* \{ visibility: hidden/)
  assert.match(readFileSync(new URL('../src/client/p4-room/style.ts', import.meta.url), 'utf8'), /\[data-rightbar-fullscreen\] :is\(\.dsh-p4-room-hud, \.dsh-p4-room-glass\)/)
})

test('a terminal slab carries light type even inside the P5 paper sheets', () => {
  const css = readFileSync(new URL('../src/client/skin.css', import.meta.url), 'utf8')
  const slab = /\[data-terminal\] \{([^}]*)\}/.exec(css)?.[1] ?? ''
  for (const name of ['primary', 'secondary', 'tertiary']) assert.match(slab, new RegExp(`--dsw-alias-label-${name}: #[a-f]`))
})

test('every persona keeps its dark surfaces on a light system', async () => {
  const { assertUnifiedTokens, personaTokens } = await import('../src/client/tokens.ts')
  for (const persona of ['p5', 'p3', 'p4'] as const) {
    const tokens = personaTokens(persona) as Record<string, { light: string; dark: string }>
    assertUnifiedTokens(tokens)
    for (const name of ['--dsw-alias-card-fill', '--dsw-menu-surface-fill', '--dsw-alias-button-floating-fill', '--dsw-alias-state-warn-tertiary']) {
      assert.ok(tokens[name], `${persona} ${name}`)
      assert.equal(tokens[name].light, tokens[name].dark)
    }
  }
})

test('the command menus inside the composer card keep their own type colour in P3 and P4', () => {
  const css = readFileSync(new URL('../src/client/p3r.css', import.meta.url), 'utf8')
  assert.match(css, /\[data-composer-card\] :is\([^{]*\):where\(:not\(\[data-composer-overlay\] \*\)\) \{ color: var\(--p3r-navy\) !important/)
})

test('session search reads on the light side, and the P4 veil hangs behind the workspace tools', () => {
  const p3 = readFileSync(new URL('../src/client/p3r.css', import.meta.url), 'utf8')
  const p4 = readFileSync(new URL('../src/client/p4g.css', import.meta.url), 'utf8')
  assert.match(p3, /\[class\*="_searchTree"\][^{]*\{ color: var\(--p3r-navy\);\s*--dsw-alias-label-primary: var\(--p3r-navy\)/)
  assert.match(p4, /\[class\*="_sidebarCol"\]::after \{ z-index: -1; background: var\(--p4g-veil\)/)
  assert.match(p4, /\[class\*="_sectionHeader"\]::before \{[^}]*z-index: -1; pointer-events: none; background: var\(--p4g-veil\)/)
})

test('a full-screen panel on the Windows desktop stops at each persona\'s own sidebar', () => {
  const p5 = readFileSync(new URL('../src/client/skin.css', import.meta.url), 'utf8')
  const p3 = readFileSync(new URL('../src/client/p3r.css', import.meta.url), 'utf8')
  assert.match(p5, /> \[data-rightbar-col\] \{\s*--dsh-windows-sidebar-width: max\(32vw, var\(--dsh-cc-side, 280px\)\) !important/)
  assert.match(p5, /\[data-sidebar-collapsed\]:not\(\[data-sidebar-drawer\]\) > \[data-rightbar-col\] \{\s*--dsh-windows-sidebar-width: var\(--dsh-cc-rail\) !important/)
  // The same clamp as the grid track, in vw.
  const track = /\[data-p3r-panel\] \{ --p3r-side: (min\([^;]+\)); \}/.exec(p3)?.[1]
  assert.ok(track)
  assert.ok(p3.includes(`--dsh-windows-sidebar-width: ${track.replaceAll('%', 'vw')} !important`))
})

test('P4 keeps the whole workspace tool row outside the slant of the cork board', () => {
  const p4 = readFileSync(new URL('../src/client/p4g.css', import.meta.url), 'utf8')
  assert.match(p4, /clip-path: polygon\(0 0, 100% 0, calc\(100% - 31px\) calc\(100% - 70px\), 100% calc\(100% - 70px\), 100% 100%, 0 100%\)/)
})

test('P5 keeps light type on the dark result card and a paper strip behind sticky row titles', () => {
  const css = readFileSync(new URL('../src/client/skin.css', import.meta.url), 'utf8')
  assert.match(css, /\[class\*="_ioCard"\], \[data-diff\], \[data-read\], \[data-search\], \[data-web\], \[data-terminal\]\) \{[^}]*--dsw-alias-label-secondary: #d9d4ca;[^}]*color: #f7f4ee;/)
  assert.match(css, /\[class\*="_ioCard"\] \{\s*background: #161616;/)
  assert.match(css, /\[data-disclosure-header\] \[class\*="_tag"\]\[data-tone="neutral"\] \{\s*color: #f7f4ee;/)
  assert.match(css, /\[data-disclosure-header\] \{\s*background: var\(--dsh-cc-paper\) !important;/)
})

test('P3 and P4 plate the strip under the composer so the transcript stops there', () => {
  const p3 = readFileSync(new URL('../src/client/p3r.css', import.meta.url), 'utf8')
  const p4 = readFileSync(new URL('../src/client/p4g.css', import.meta.url), 'utf8')
  assert.match(p3, /\[data-phase="active"\] \[data-composer-seat\]::before \{[^}]*pointer-events: none; background: var\(--p3r-dock-plate/)
  assert.match(p4, /--p3r-dock-plate: #/)
})
