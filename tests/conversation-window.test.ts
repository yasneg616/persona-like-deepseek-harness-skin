import assert from 'node:assert/strict'
import { test } from 'node:test'
import { JSDOM } from 'jsdom'
import { createConversationWindow } from '../src/client/conversation-window.ts'

/** Rows as DSH 0.4 nests them: inside a slot wrapper, with step groups that carry a flow marker of their own. */
function setup() {
  const dom = new JSDOM(`<div data-phase="active"><div data-conversation-scroll><div data-chat-flow><div data-slot="conversation.chat.flow">
    <div data-chat-flow-key="g1" data-chat-turn="1"><div data-chat-flow><div data-chat-flow-key="i1" data-chat-turn="1"></div></div></div>
  </div></div></div></div>`)
  const { document } = dom.window
  const proto = dom.window.HTMLElement.prototype as unknown as { showPopover(): void; hidePopover(): void }
  proto.showPopover = () => {}
  proto.hidePopover = () => {}
  dom.window.matchMedia = (() => ({ matches: true })) as unknown as typeof dom.window.matchMedia
  const flow = document.querySelector('[data-slot]') as HTMLElement
  const fail = (turn: number, extra: string) => flow.insertAdjacentHTML('beforeend', `
    <div data-chat-flow-key="u${turn}" data-chat-turn="${turn}"></div>
    <div data-chat-flow-key="e${turn}" data-chat-turn="${turn}"><div class="x_turnErrorRow"><span data-state="error"></span>
      <div><span class="x_turnErrorTitle">Failed</span><span class="x_turnErrorMessage">Try again</span>${extra}</div></div></div>`)
  const panel = createConversationWindow(document, dom.window as unknown as Window)
  return { document, fail, panel, details: () => Array.from(document.querySelectorAll('.dsh-cc-window-details > *'), (node) => node.textContent) }
}

test('a failure in a later turn opens the window with its folded diagnostic', () => {
  const { document, fail, panel, details } = setup()
  panel.sync(false)
  fail(2, '<button class="x_failureToggle">Details</button><div class="x_failureDiagnostic" hidden><div>INVALID_REQUEST</div>400: refused</div>')
  panel.sync(true)
  assert.ok(document.querySelector('[data-cc-attention-window="error"]'))
  assert.deepEqual(details(), ['Failed', 'Try again', 'INVALID_REQUEST\n400: refused'])
  panel.dispose()
  assert.equal(document.querySelector('[data-cc-attention-window]'), null)
})

test('the code tag of older hosts still reaches the window, and older failures stay in the transcript', () => {
  const { document, fail, panel, details } = setup()
  panel.sync(false)
  fail(2, '<code class="x_turnErrorCode">AUTH</code>')
  document.querySelector('[data-slot]')!.insertAdjacentHTML('beforeend', '<div data-chat-flow-key="u3" data-chat-turn="3"></div>')
  panel.sync(true)
  assert.equal(document.querySelector('[data-cc-attention-window]'), null)
  fail(4, '<code class="x_turnErrorCode">AUTH</code>')
  panel.sync(true)
  assert.deepEqual(details(), ['Failed', 'Try again', 'AUTH'])
  panel.dispose()
})
