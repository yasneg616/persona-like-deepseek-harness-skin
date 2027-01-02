import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { JSDOM } from 'jsdom'
import { rescopeP3R } from '../src/client/p4g/rescope.ts'

const read = (name: string) => readFileSync(new URL(`../src/client/${name}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n')
const P5 = read('skin.css')
const P3R = read('p3r.css')

/** The declarations of every rule whose selector list ends a line with `selector`. */
function shapes(css: string, selector: string): string[] {
  return [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
    .filter(([, head = '']) => head.includes(selector))
    .flatMap(([, , body = '']) => [...body.matchAll(/clip-path:\s*(polygon\(.*\))/g)].map(match => match[1] ?? ''))
}

/** Height a corner loses on a box of the given size, read from the y values of the polygon. */
function slant(polygon: string, height: number): number {
  const px = (value: string): number => {
    const text = value.trim()
    const min = /^min\((.+)%, (.+)px\)$/.exec(text)
    if (min !== null) return Math.min(Number(min[1]) / 100 * height, Number(min[2]))
    const calc = /^calc\(100% - (.+)\)$/.exec(text)
    if (calc !== null) return height - px(calc[1] ?? '')
    return text.endsWith('%') ? Number.parseFloat(text) / 100 * height : Number.parseFloat(text)
  }
  const points = polygon.slice('polygon('.length, -1).split(/,(?![^(]*\))/).map(point => px(/\s((?:calc|min)\(.*\)|\S+)$/.exec(point.trim())?.[1] ?? '0'))
  return Math.max(...points.map(y => Math.min(y, height - y)))
}

test('a long message and an expanded draft keep their text on the paper', () => {
  const user = [...shapes(P3R, '[data-chat-flow-kind="user"]'), ...shapes(P5, '[data-chat-flow-kind="user"]')]
  const draft = shapes(P3R, '[data-composer-card]::')
  assert.equal(user.length, 3)
  assert.equal(draft.length, 2)
  for (const polygon of [...user, ...draft]) assert.ok(slant(polygon, 1200) <= 14, `${polygon} cuts ${slant(polygon, 1200)}px`)
  assert.equal(slant('polygon(3% 0, 100% 8%, 97% 100%, 0 90%)', 1200), 120, 'the old shape fails this check')
})

test('the host cap on the bubble does not wrap a slip that already fits its text', () => {
  assert.match(P5, /:is\(\[data-chat-flow-kind="user"\], \[data-chat-flow-kind="steering"\]\) \[class\*="_userStack"\] \{\n {2}max-width: 100%;/)
  for (const css of [P3R, rescopeP3R(P3R, 'p4g')]) assert.match(css, /\[data-chat-flow-kind="user"\] \[class\*="_userStack"\] \{ max-width: 100%; \}/)
})

test('the P5 expand button is dark on the cream sheet and light beside attachments', () => {
  // The attachment slot is always there, before the draft; only its rail says whether files are attached.
  const color = (rail: string): string | undefined => {
    const button = new JSDOM(`<html data-dsh-calling-card-skin><body><div data-phase="active"><div data-composer-card="true" data-composer-expandable><div>
      <div data-slot="conversation.input.attachments">${rail}</div><div data-input-scroll="true"></div><button></button></div></div></div></body></html>`)
      .window.document.querySelector('button')!
    return [...P5.matchAll(/\n(html[^{}]*\+ button|html[^{}]*~ button) \{([^{}]*)\}/g)]
      .filter(([, selector = '']) => selector.includes('data-composer-expandable') && button.matches(selector))
      .map(([, , body = '']) => /(?:^|\s)color: (#\w+);/.exec(body)?.[1]).filter(Boolean).at(-1)
  }
  assert.equal(color(''), '#141414')
  assert.equal(color('<div class="x1_rail"></div>'), '#f7f4ee')
  assert.match(P5, /\[data-input-scroll\] \[data-composer-input\]:focus-visible \{\n {2}outline: none;/)
})
