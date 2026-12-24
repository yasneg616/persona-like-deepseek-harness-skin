import { rightPanelWidth } from './right-panel.ts'

const LEAF = 'data-cc-leaf'

/** Accurate short names for the real host pages. Unknown labels get no gloss. */
const GLOSS: Record<string, string> = {
  'new session': '新会话',
  'plugins': '插件',
  'automation tasks': '自动化',
  'more': '更多',
}

/**
 * Mark the real sidebar controls that carry a visible label so CSS can
 * draw them as stepped paper. Icon buttons, the collapse toggle, the
 * signed-out account control, and our own brand stay unmarked.
 * Attributes are removed when the skin unloads.
 */
export function syncNavLeaves(documentRef: Document): void {
  const side = sidebarColumn(documentRef)
  if (!side) return
  const isP3 = documentRef.documentElement?.getAttribute('data-dsh-persona') === 'p3'
  const native = side.querySelector('.wtg9ga_scrollRegion')
  if (isP3 && native) side.parentElement?.setAttribute('data-p3-native-layout', 'rc3')
  else {
    side.parentElement?.removeAttribute('data-p3-native-layout')
    side.querySelectorAll('[data-cc-label]').forEach(node => node.removeAttribute('data-cc-label'))
  }
  // Collapsed to the rail: no paper leaves; rail.ts turns the controls into tickets.
  const frame = side.parentElement
  if (frame?.hasAttribute('data-sidebar-collapsed') && !frame.hasAttribute('data-sidebar-drawer')) {
    clearNavLeaves(documentRef)
    return
  }
  // rc3 adds scrollRegion/scrollArea and a session-action slot. These are
  // genuine host controls, not every descendant button with text (shortcuts,
  // workspace tools and unpin buttons are not navigation).
  if (documentRef.documentElement?.getAttribute('data-dsh-persona') !== 'p3') frame?.removeAttribute('data-p3-native-layout')
  if (documentRef.documentElement?.getAttribute('data-dsh-persona') === 'p3' && native) {
    clearNavLeaves(documentRef)
    frame?.setAttribute('data-p3-native-layout', 'rc3')
    const buttons = Array.from(side.querySelectorAll<HTMLButtonElement>('button.wtg9ga_newSession, button.wtg9ga_panelRow'))
    buttons.forEach((button, index) => {
      const label = (button.querySelector('.wtg9ga_newSessionLabel, .wtg9ga_panelTitle')?.textContent || button.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim()
      button.setAttribute(LEAF, '')
      button.setAttribute('data-cc-label', label)
      button.setAttribute('data-cc-i', String(index))
      button.setAttribute('data-cc-num', String(index + 1).padStart(2, '0'))
      button.style.setProperty('--cc-i', String(index))
    })
    return
  }
  let index = 0
  for (const button of Array.from(side.querySelectorAll('button'))) {
    const text = (button.textContent || '').replace(/\s+/g, ' ').trim()
    const skip = text.length === 0
      || button.hasAttribute('data-sidebar-toggle')
      || button.hasAttribute('data-signed-out')
      || button.querySelector('.dsh-cc-name, .dsh-cc-mark') !== null
    if (skip) {
      button.removeAttribute(LEAF)
      button.removeAttribute('data-cc-num')
      button.removeAttribute('data-cc-gloss')
      button.removeAttribute('data-cc-lines')
      button.removeAttribute('data-cc-i')
      button.style.removeProperty('--cc-i')
      continue
    }
    button.setAttribute(LEAF, '')
    button.setAttribute('data-cc-i', String(index))
    button.setAttribute('data-cc-num', String(index + 1).padStart(2, '0'))
    button.setAttribute('data-cc-lines', text.length > 14 ? '2' : '1')
    const gloss = GLOSS[text.toLowerCase()]
    if (gloss) button.setAttribute('data-cc-gloss', gloss)
    else button.removeAttribute('data-cc-gloss')
    button.style.setProperty('--cc-i', String(index))
    index += 1
  }
}

export function clearNavLeaves(documentRef: Document): void {
  for (const button of Array.from(documentRef.querySelectorAll(`[${LEAF}]`))) {
    button.removeAttribute(LEAF)
    button.removeAttribute('data-cc-num')
    button.removeAttribute('data-cc-gloss')
    button.removeAttribute('data-cc-lines')
    button.removeAttribute('data-cc-i')
    button.removeAttribute('data-cc-label')
    const styled = button as { style?: { removeProperty: (name: string) => void } }
    styled.style?.removeProperty('--cc-i')
  }
}

/** The P5 sheet needs this much beside the right panel: its margins plus a composer whose keys still fit. */
const CHAT_MIN = 480

const HERO_TITLE = 'data-cc-hero-title'
const HERO_TAG = 'data-cc-hero-tag'

/**
 * Mark the blank-session headline and its preview tag. The nodes stay the
 * host's text. Markers are removed with the skin.
 */
export function clearHeroType(documentRef: Document): void {
  for (const node of Array.from(documentRef.querySelectorAll(`[${HERO_TITLE}], [${HERO_TAG}], [data-cc-hero-group]`))) {
    node.removeAttribute(HERO_TITLE)
    node.removeAttribute(HERO_TAG)
    node.removeAttribute('data-cc-hero-group')
  }
}

/**
 * DSH 0.4 renders the headline through a slot, whose hosts are `display: contents` and cannot carry the paper
 * plate. Walk in to the element that holds the text itself; on older hosts that is the title already.
 */
function textBox(title: Element): Element {
  let box = title
  while (box.childElementCount === 1 && !Array.from(box.childNodes).some((node) => node.nodeType === 3 && node.textContent?.trim())) {
    const inner = box.firstElementChild as Element
    if (inner.classList.contains('dsh-cc-word') || !inner.textContent?.trim()) break
    box = inner
  }
  return box
}

export function syncHeroType(documentRef: Document): void {
  clearHeroType(documentRef)
  const mark = documentRef.querySelector('[data-phase="hero"] svg.dsh-cc-hero')
  if (!mark) return
  const phase = mark.closest('[data-phase]')
  let node: Element | null = mark
  let group: Element | null = null
  while (node && node !== phase) {
    const next = node.parentElement?.nextElementSibling
    const text = (next?.textContent || '').replace(/\s+/g, '')
    if (next && text.length > 0) {
      group = next
      break
    }
    node = node.parentElement
  }
  if (!group) return
  group.setAttribute('data-cc-hero-group', '')
  const title = group.firstElementChild
  const tag = group.lastElementChild !== title ? group.lastElementChild : null
  if (title) textBox(title).setAttribute(HERO_TITLE, '')
  tag?.setAttribute(HERO_TAG, '')
}

export function sidebarColumn(documentRef: Document): Element | null {
  const toggle = documentRef.querySelector('[data-sidebar-toggle]')
  const frame = documentRef.querySelector('div:has(> [data-shell-overlay])')
  if (!toggle || !frame) return null
  let node: Element | null = toggle
  while (node && node.parentElement !== frame) node = node.parentElement
  return node
}

export function syncSideWidth(documentRef: Document): void {
  const frame = documentRef.querySelector('div:has(> [data-shell-overlay])')
  const handle = frame?.querySelector('[data-side="sidebar"]')
  const raw = handle instanceof HTMLElement ? Number.parseFloat(handle.style.left) : Number.NaN
  const side = sidebarColumn(documentRef)
  const measured = side instanceof HTMLElement ? Math.round(side.getBoundingClientRect().width) : 0
  const width = Number.isFinite(raw) && raw > 0 ? Math.round(raw) : measured
  if (width > 0) documentRef.documentElement.style.setProperty('--dsh-cc-side', `${width}px`)
  if (frame?.querySelector('[data-rightbar-col]')) {
    documentRef.documentElement.style.setProperty('--dsh-cc-right', `${rightPanelWidth(frame, (measured || width) + CHAT_MIN)}px`)
  }
}
