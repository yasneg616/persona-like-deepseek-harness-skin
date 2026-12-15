/**
 * Ambient frame governor.
 *
 * Every persona keeps endless background loops running (P3's train, P5's stars and
 * slashes, P4's glass). On a strong GPU they run natively. When the window cannot keep
 * up (typically Electron landing on a laptop's integrated GPU behind a high-refresh,
 * high-DPI panel) each loop makes the compositor redraw the whole scene every vsync and
 * the UI stutters with it.
 *
 * The governor samples frame pacing a few seconds after a persona settles. If frames
 * are slow it steps the skin's own endless CSS loops at 30, then 20 updates a second
 * (playbackRate 0 plus currentTime nudges), which leaves the frames in between free for
 * scrolling and typing. Finite animations (entries, route cuts, splashes) and the host's
 * own animations are untouched, and CSS pauses (animation-play-state) still win.
 *
 * localStorage `dsh-calling-card-skin:motion`: `auto` (default), `full` (never step),
 * `lite` (always 30 fps).
 */
export const MOTION_KEY = 'dsh-calling-card-skin:motion'
export const LEVEL_FPS = [0, 30, 20] as const
/** Keyframes the skin owns: dsh-cc-*, p3-*, p3r-*, p4-*, p4r-*, p4g-*. Host keyframes carry hashed prefixes. */
const SKIN_KEYFRAMES = /^(dsh-cc-|p3r?-|p4[rg]?-)/
/** Median frame interval above this (≈ under 45 fps) counts as falling behind. */
export const SLOW_FRAME_MS = 22

const SETTLE_MS = 4500
const SAMPLE_MS = 2500
const RECHECK_MS = 30000
const SCAN_MS = 1000

export type MotionMode = 'auto' | 'full' | 'lite'
/** Same-window signal (storage events only reach other windows). */
export const MOTION_EVENT = 'dsh-calling-card-skin:motion'

export function writeMotionMode(win: Window | null | undefined, mode: MotionMode): void {
  try { if (mode === 'auto') win?.localStorage?.removeItem(MOTION_KEY); else win?.localStorage?.setItem(MOTION_KEY, mode) } catch { /* this window only */ }
  try { win?.dispatchEvent(new (win as Window & typeof globalThis).CustomEvent(MOTION_EVENT, { detail: mode })) } catch { /* no events */ }
}

export function readMotionMode(win: Window | null | undefined): MotionMode {
  try {
    const v = win?.localStorage?.getItem(MOTION_KEY)
    return v === 'full' || v === 'lite' ? v : 'auto'
  } catch { return 'auto' }
}

/** An endless loop from the skin's stylesheets (not the host's, not a one-shot). */
export function isAmbient(animation: Animation): boolean {
  const name = (animation as Animation & { animationName?: string }).animationName
  if (typeof name !== 'string' || !SKIN_KEYFRAMES.test(name)) return false
  const timing = animation.effect?.getTiming?.()
  return timing?.iterations === Infinity
}

/** Frame intervals (ms) whose median says the window is falling behind. */
export function slowPacing(intervals: number[]): boolean {
  if (intervals.length < 8) return false
  const sorted = [...intervals].sort((a, b) => a - b)
  return sorted[Math.floor(sorted.length / 2)] > SLOW_FRAME_MS
}

export interface AmbientGovernor {
  /** Persona changed: run natively again and re-measure. */
  reset(): void
  readonly level: number
  dispose(): void
}

export function createAmbientGovernor(doc: Document, win: Window): AmbientGovernor {
  const root = doc.documentElement
  const tracked = new Set<Animation>()
  let level = 0
  let tick = 0, scan = 0, wait = 0, raf = 0
  let last = 0
  let disposed = false
  const canGovern = typeof doc.getAnimations === 'function'

  const release = () => {
    for (const a of tracked) { try { if (a.playState !== 'idle') a.playbackRate = 1 } catch { /* gone */ } }
    tracked.clear()
  }
  const adopt = () => {
    for (const a of doc.getAnimations()) {
      if (tracked.has(a) || !isAmbient(a)) continue
      try { a.playbackRate = 0; tracked.add(a) } catch { /* not adoptable */ }
    }
  }
  const step = () => {
    const now = win.performance.now(), dt = now - last
    last = now
    if (doc.hidden) return
    for (const a of tracked) {
      const state = a.playState
      if (state === 'idle' || state === 'finished') { tracked.delete(a); continue }
      if (state !== 'running') continue // paused by the skin's own CSS
      const t = Number(a.currentTime ?? 0)
      try { a.currentTime = t + dt } catch { tracked.delete(a) }
    }
  }
  const setLevel = (next: number) => {
    level = Math.max(0, Math.min(LEVEL_FPS.length - 1, next))
    win.clearInterval(tick); win.clearInterval(scan); tick = scan = 0
    if (level === 0) { release(); root.removeAttribute('data-dsh-motion-level'); return }
    root.setAttribute('data-dsh-motion-level', String(level))
    adopt()
    last = win.performance.now()
    tick = win.setInterval(step, Math.round(1000 / LEVEL_FPS[level]))
    scan = win.setInterval(adopt, SCAN_MS)
  }

  const stopSampling = () => { win.clearTimeout(wait); wait = 0; if (raf) win.cancelAnimationFrame(raf); raf = 0 }
  const sample = () => {
    const intervals: number[] = []
    let prev = 0, start = 0, interrupted = false
    const frame = (now: number) => {
      raf = 0
      if (disposed) return
      if (doc.hidden) interrupted = true
      if (prev) intervals.push(now - prev); else start = now
      prev = now
      if (now - start < SAMPLE_MS) { raf = win.requestAnimationFrame(frame); return }
      if (interrupted) { later(SETTLE_MS); return }
      if (slowPacing(intervals) && level < LEVEL_FPS.length - 1) { setLevel(level + 1); later(SETTLE_MS) }
      else if (level < LEVEL_FPS.length - 1) later(RECHECK_MS)
    }
    raf = win.requestAnimationFrame(frame)
  }
  const later = (ms: number) => { win.clearTimeout(wait); wait = win.setTimeout(sample, ms) }

  const reset = () => {
    if (!canGovern || disposed) return
    stopSampling()
    const mode = readMotionMode(win)
    setLevel(mode === 'lite' ? 1 : 0)
    if (mode === 'auto') later(SETTLE_MS)
  }
  reset()
  const onMode = () => reset()
  const onStorage = (event: StorageEvent) => { if (event.key === MOTION_KEY || event.key === null) reset() }
  win.addEventListener?.(MOTION_EVENT, onMode)
  win.addEventListener?.('storage', onStorage)

  return {
    reset,
    get level() { return level },
    dispose() {
      disposed = true
      win.removeEventListener?.(MOTION_EVENT, onMode)
      win.removeEventListener?.('storage', onStorage)
      stopSampling()
      win.clearInterval(tick); win.clearInterval(scan)
      release()
      root.removeAttribute('data-dsh-motion-level')
    },
  }
}
