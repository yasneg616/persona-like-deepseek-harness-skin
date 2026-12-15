import test from 'node:test'
import assert from 'node:assert/strict'
import { createAmbientGovernor, isAmbient, MOTION_EVENT, MOTION_KEY, readMotionMode, slowPacing, writeMotionMode } from '../src/client/ambient.ts'

type Fake = { animationName?: string; playState: string; playbackRate: number; currentTime: number; effect: { getTiming(): { iterations: number } } }
const anim = (animationName: string | undefined, iterations = Infinity, playState = 'running'): Fake =>
  ({ animationName, playState, playbackRate: 1, currentTime: 100, effect: { getTiming: () => ({ iterations }) } })

function harness(mode: string | null, animations: Fake[]) {
  let now = 0
  const intervals: { fn: () => void; ms: number }[] = []
  const timeouts: (() => void)[] = []
  const attrs = new Map<string, string>()
  const store = new Map<string, string>(mode ? [[MOTION_KEY, mode]] : [])
  const listeners = new Map<string, Set<(e: Event) => void>>()
  const win = {
    addEventListener: (t: string, fn: (e: Event) => void) => { if (!listeners.has(t)) listeners.set(t, new Set()); listeners.get(t)!.add(fn) },
    removeEventListener: (t: string, fn: (e: Event) => void) => listeners.get(t)?.delete(fn),
    dispatchEvent: (e: Event) => { listeners.get(e.type)?.forEach(fn => fn(e)); return true },
    CustomEvent: class { type: string; constructor(type: string) { this.type = type } },
    performance: { now: () => now },
    localStorage: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => store.set(k, v), removeItem: (k: string) => store.delete(k) },
    setInterval: (fn: () => void, ms: number) => intervals.push({ fn, ms }),
    clearInterval: (id: number) => { if (id) intervals[id - 1] = { fn: () => {}, ms: 0 } },
    setTimeout: (fn: () => void) => timeouts.push(fn),
    clearTimeout: () => {},
    requestAnimationFrame: () => 0,
    cancelAnimationFrame: () => {},
  }
  const doc = {
    hidden: false,
    documentElement: { setAttribute: (k: string, v: string) => attrs.set(k, v), removeAttribute: (k: string) => attrs.delete(k) },
    getAnimations: () => animations,
  }
  const governor = createAmbientGovernor(doc as unknown as Document, win as unknown as Window)
  return { governor, attrs, intervals, timeouts, win, listeners, advance: (ms: number) => { now += ms } }
}

test('ambient: only the skin\'s endless loops are governed', () => {
  assert.equal(isAmbient(anim('dsh-cc-flow-stars') as unknown as Animation), true)
  assert.equal(isAmbient(anim('p3r-city') as unknown as Animation), true)
  assert.equal(isAmbient(anim('p4r-jit') as unknown as Animation), true)
  assert.equal(isAmbient(anim('p3-wave') as unknown as Animation), true)
  assert.equal(isAmbient(anim('dsh-cc-in-row', 1) as unknown as Animation), false, 'one-shot entries keep native timing')
  assert.equal(isAmbient(anim('qBtc6G_dockkitStripFadeEnd') as unknown as Animation), false, 'host keyframes are not ours')
  assert.equal(isAmbient(anim(undefined) as unknown as Animation), false, 'script animations are left alone')
})

test('ambient: pacing is slow only when most frames miss ~45 fps', () => {
  assert.equal(slowPacing(Array(60).fill(6)), false) // 165 Hz
  assert.equal(slowPacing(Array(60).fill(16.7)), false) // 60 Hz
  assert.equal(slowPacing([...Array(40).fill(16.7), ...Array(10).fill(50)]), false) // a few hitches
  assert.equal(slowPacing(Array(60).fill(26)), true) // ~38 fps
  assert.equal(slowPacing([40, 40, 40]), false, 'too few frames to judge')
})

test('ambient: the motion preference reads safely', () => {
  assert.equal(readMotionMode({ localStorage: { getItem: () => 'lite' } } as unknown as Window), 'lite')
  assert.equal(readMotionMode({ localStorage: { getItem: () => 'nonsense' } } as unknown as Window), 'auto')
  assert.equal(readMotionMode({ get localStorage() { throw new Error('blocked') } } as unknown as Window), 'auto')
})

test('ambient: lite steps the loops at 30 fps, skips CSS-paused ones, and gives them back on dispose', () => {
  const loop = anim('p3r-city'), paused = anim('p3r-sweep', Infinity, 'paused'), entry = anim('dsh-cc-in-row', 1), host = anim('qBtc6G_spin')
  const { governor, attrs, intervals, advance } = harness('lite', [loop, paused, entry, host])
  assert.equal(governor.level, 1)
  assert.equal(attrs.get('data-dsh-motion-level'), '1')
  assert.equal(loop.playbackRate, 0)
  assert.equal(entry.playbackRate, 1)
  assert.equal(host.playbackRate, 1)
  const tick = intervals.find(i => i.ms === 33)
  assert.ok(tick, 'ticks every 33 ms')
  advance(33); tick!.fn()
  assert.equal(loop.currentTime, 133)
  assert.equal(paused.currentTime, 100, 'animation-play-state: paused still wins')
  governor.dispose()
  assert.equal(loop.playbackRate, 1)
  assert.equal(attrs.has('data-dsh-motion-level'), false)
})

test('ambient: full never touches anything, auto starts native', () => {
  const a = anim('dsh-cc-slash')
  const full = harness('full', [a])
  assert.equal(full.governor.level, 0)
  assert.equal(full.timeouts.length, 0, 'no sampling either')
  assert.equal(a.playbackRate, 1)
  const auto = harness(null, [a])
  assert.equal(auto.governor.level, 0)
  assert.equal(a.playbackRate, 1)
  assert.equal(auto.timeouts.length, 1, 'samples once the persona has settled')
})

test('ambient: switching the motion setting applies at once in this window', () => {
  const a = anim('p3r-city')
  const h = harness(null, [a])
  assert.equal(h.governor.level, 0)
  writeMotionMode(h.win as unknown as Window, 'lite')
  assert.equal(h.governor.level, 1)
  assert.equal(a.playbackRate, 0)
  writeMotionMode(h.win as unknown as Window, 'full')
  assert.equal(h.governor.level, 0)
  assert.equal(a.playbackRate, 1)
  h.governor.dispose()
  assert.equal(h.listeners.get(MOTION_EVENT)?.size ?? 0, 0, 'listeners go with the skin')
})
