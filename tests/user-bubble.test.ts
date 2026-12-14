import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { rescopeP3R } from '../src/client/p4g/rescope.ts'

const P3R = readFileSync(new URL('../src/client/p3r.css', import.meta.url), 'utf8')
const P4G = readFileSync(new URL('../src/client/p4g.css', import.meta.url), 'utf8')

test('user bubbles stay transparent around the DSH 0.3.0-rc.2 UserMessageBubble', () => {
  // The host now wraps user text in a `[data-message-bubble]` element whose own
  // `--dsw-specific-bubble` background covered the P3R/P4G paper slip.
  for (const css of [P3R, rescopeP3R(P3R, 'p4g') + '\n' + P4G]) {
    assert.match(css, /\[data-chat-flow-kind="user"\]\s*\{[^}]*--dsw-specific-bubble:\s*transparent\s*!important/)
    assert.match(css, /\[data-chat-flow-kind="user"\]\s+\[data-message-bubble\]\s*\{[^}]*padding:\s*0\s*!important/)
    assert.match(css, /\[data-chat-flow-kind="user"\]\s+\[data-message-bubble\]\s*\{[^}]*background:\s*transparent\s*!important/)
  }
})
