import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { JSDOM } from 'jsdom'
import { followHostPrefixes, HOST_STYLESHEETS, rewritePrefixes } from '../src/client/host-prefix.ts'

const tick = () => new Promise(resolve => setTimeout(resolve, 0))

function page() {
  const dom = new JSDOM('<!doctype html><head></head><body></body>')
  const { document } = dom.window
  const add = (css: string, data: Record<string, string> = {}) => {
    const style = document.createElement('style')
    Object.assign(style.dataset, data)
    style.textContent = css
    document.head.append(style)
    return style
  }
  return { document, add }
}

test('every fixed host prefix in the stylesheets has a host file on record', () => {
  const missing = new Set<string>()
  for (const name of ['skin', 'persona', 'p3r', 'p4g']) {
    const css = readFileSync(new URL(`../src/client/${name}.css`, import.meta.url), 'utf8').replace(/url\([^)]*\)/g, '').replace(/\/\*[\s\S]*?\*\//g, '')
    for (const [, prefix] of css.matchAll(/(?<=[."])_?([A-Za-z0-9-]{6})_[a-z]/g)) if (/[A-Z0-9]/.test(prefix!) && !(prefix! in HOST_STYLESHEETS)) missing.add(prefix!)
  }
  assert.deepEqual([...missing], [])
})

test('a prefix is replaced as a whole word in class and attribute selectors, and nowhere else', () => {
  const running = new Map([['GAkraW', 'bhn1Oq'], ['1jfq5W', 'X_2TxG'], ['wtg9ga', '_1p9O6q']])
  assert.equal(
    rewritePrefixes('[class*="GAkraW_list"]:not([class*="_listArea"]) .wtg9ga_root ._1jfq5W_row [class*="1jfq5W_row"] .aGAkraW_x .GAkraW-y .V7pFBG_page', running),
    '[class*="bhn1Oq_list"]:not([class*="_listArea"]) ._1p9O6q_root .X_2TxG_row [class*="X_2TxG_row"] .aGAkraW_x .GAkraW-y .V7pFBG_page')
})

test('the npm build gets its own prefixes once its stylesheets arrive, on either attribute form', async () => {
  const { document, add } = page()
  const source = '.wtg9ga_root{color:red}[class*="GAkraW_list"]{color:blue}'
  const skin = add(source, { pluginCss: 'dsh-calling-card-skin/skin.css' })
  const stop = followHostPrefixes(document, [skin])
  assert.equal(skin.textContent, source)
  add('.hHd-Xa_root{margin:0}', { plugin: '@deepseek-ai/dsh-client-ui-sidebar', path: 'src/client/SidebarRoot.module.css' })
  add('.bhn1Oq_list{margin:0}', { pluginCss: '@deepseek-ai/dsh-client-ui-workspace/WorkspaceBrowser.module.css' })
  await tick()
  assert.equal(skin.textContent, '.hHd-Xa_root{color:red}[class*="bhn1Oq_list"]{color:blue}')
  stop()
  add('.other1_root{margin:0}', { plugin: '@deepseek-ai/dsh-client-ui-sidebar', path: 'src/client/SidebarRoot.module.css' })
  await tick()
  assert.match(skin.textContent!, /^\.hHd-Xa_root/)
})

test('the desktop build never has its stylesheet touched', async () => {
  const { document, add } = page()
  const skin = add('.wtg9ga_root{color:red}[class*="1jfq5W_row"]{color:blue}')
  const text = skin.firstChild
  followHostPrefixes(document, [skin])
  add('.wtg9ga_root{margin:0}', { plugin: '@deepseek-ai/dsh-client-ui-sidebar', path: 'src/client/SidebarRoot.module.css' })
  add('._1jfq5W_row{margin:0}', { plugin: '@deepseek-ai/dsh-client-ui-permission-presets', path: 'src/client/PermissionRow.module.css' })
  await tick()
  assert.equal(skin.firstChild, text)
})
