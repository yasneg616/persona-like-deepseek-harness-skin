/**
 * The skin picker in Settings → General → Appearance: three icon cards
 * (a radio group) instead of a plain select. Each card carries an original
 * mark for its mode — P3 a crescent over a dot-matrix sea, P4 a CRT set
 * full of static, P5 a tilted calling card with a star. Styles ship with the
 * component so they look the same whichever mode is active.
 */
import { useState, type KeyboardEvent } from 'react'
import { readMotionMode, writeMotionMode, type MotionMode } from './ambient.ts'

export type PickerPersona = 'p3' | 'p4' | 'p5'

const CARDS: { value: PickerPersona, title: string, sub: string }[] = [
  { value: 'p3', title: 'P3', sub: 'Reload' },
  { value: 'p4', title: 'P4', sub: 'Golden' },
  { value: 'p5', title: 'P5', sub: 'Calling Card' },
]

function Mark({ value }: { value: PickerPersona }) {
  if (value === 'p3') return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" fill="#0b2bb8" />
      <path d="M0 0h64v30H0z" fill="#1455f5" />
      <circle cx="40" cy="20" r="11" fill="#eef8ff" />
      <circle cx="45" cy="16" r="10" fill="#1455f5" />
      {[0, 1, 2, 3, 4].map(row => Array.from({ length: 9 - row }, (_, i) => (
        <circle key={`${row}-${i}`} cx={4 + i * 7.2 + (row % 2) * 3.6} cy={36 + row * 6} r={1 + row * .45} fill="#7fe7ff" opacity={.55 + row * .1} />
      )))}
      <path d="M0 30h64" stroke="#34e1ff" strokeWidth="2" />
    </svg>
  )
  if (value === 'p4') return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" fill="#ffd21a" />
      <path d="M0 46 64 30v34H0z" fill="#ff9c0a" />
      <path d="M24 12 32 20 40 10" fill="none" stroke="#111" strokeWidth="3" strokeLinecap="round" />
      <rect x="10" y="19" width="44" height="34" rx="7" fill="#111" />
      <rect x="15" y="24" width="27" height="24" rx="5" fill="#d9d9d9" />
      <path d="M17 29h22M17 33h18M19 37h20M17 41h21M18 45h16" stroke="#8a8a8a" strokeWidth="2" />
      <circle cx="48" cy="29" r="3" fill="#ffd21a" />
      <circle cx="48" cy="38" r="3" fill="#ffd21a" />
      <path d="M16 53v5M48 53v5" stroke="#111" strokeWidth="3" />
    </svg>
  )
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" fill="#0b0b0b" />
      <path d="M0 0h38L22 64H0z" fill="#e5191c" />
      <g transform="rotate(-12 32 34)">
        <rect x="13" y="18" width="38" height="30" fill="#fff" stroke="#000" strokeWidth="2.5" />
        <path d="M32 22l3.2 7.4 8 .7-6 5.3 1.8 7.8L32 39l-7 4.2 1.8-7.8-6-5.3 8-.7z" fill="#e5191c" stroke="#000" strokeWidth="1.5" />
      </g>
    </svg>
  )
}

const CSS = `
.dsh-persona-settings > label { flex: none; white-space: nowrap; }
.dsh-persona-pick { display: flex; gap: 10px; flex-wrap: wrap; }
.dsh-persona-pick button { all: unset; cursor: pointer; box-sizing: border-box; display: grid; grid-template-columns: 40px auto; align-items: center; justify-content: start; gap: 8px; min-width: 122px; padding: 8px 12px 8px 7px;
  border: 2px solid color-mix(in srgb, currentColor 22%, transparent); background: color-mix(in srgb, currentColor 6%, transparent); transform: skewX(-8deg); transition: transform .14s, border-color .14s, box-shadow .14s; corner-shape: round; }
.dsh-persona-pick button > * { transform: skewX(8deg); }
.dsh-persona-pick svg { width: 40px; height: 40px; display: block; }
.dsh-persona-pick b { display: block; font: italic 900 20px/1 PersonaCondensed, "Barlow Semi Condensed", "Arial Narrow", sans-serif; letter-spacing: .5px; }
.dsh-persona-pick small { display: block; margin-top: 2px; font: 700 11px/1.2 PersonaCondensed, "Barlow Semi Condensed", sans-serif; letter-spacing: 1px; white-space: nowrap; text-transform: uppercase; opacity: .7; }
.dsh-persona-pick button:hover { transform: skewX(-8deg) translateY(-2px); border-color: color-mix(in srgb, currentColor 55%, transparent); }
.dsh-persona-pick button:focus-visible { outline: 2px dashed currentColor; outline-offset: 3px; }
.dsh-persona-pick button[aria-checked="true"][data-v="p3"] { border-color: #34e1ff; box-shadow: 4px 4px 0 #1455f5; }
.dsh-persona-pick button[aria-checked="true"][data-v="p4"] { border-color: #ffd21a; box-shadow: 4px 4px 0 #111; }
.dsh-persona-pick button[aria-checked="true"][data-v="p5"] { border-color: #e5191c; box-shadow: 4px 4px 0 #000; }
.dsh-persona-pick button[aria-checked="true"] small { opacity: 1; }
.dsh-persona-stack { display: flex; flex-direction: column; align-items: flex-start; min-width: 0; }
.dsh-motion-pick { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 10px; }
.dsh-motion-pick > span { font: 700 12px/1 PersonaCondensed, "Barlow Semi Condensed", sans-serif; letter-spacing: 1px; opacity: .75; margin-right: 4px; }
.dsh-motion-pick button { all: unset; cursor: pointer; padding: 4px 12px; font: 700 12px/1.2 PersonaCondensed, "Barlow Semi Condensed", sans-serif; letter-spacing: 1px;
  border: 2px solid color-mix(in srgb, currentColor 22%, transparent); transform: skewX(-8deg); transition: border-color .14s, background-color .14s; corner-shape: round; }
.dsh-motion-pick button:hover { border-color: color-mix(in srgb, currentColor 55%, transparent); }
.dsh-motion-pick button:focus-visible { outline: 2px dashed currentColor; outline-offset: 2px; }
.dsh-motion-pick button[aria-checked="true"] { border-color: currentColor; background: color-mix(in srgb, currentColor 14%, transparent); }
`

const MOTION: MotionMode[] = ['auto', 'full', 'lite']
function motionWords(lang: string) {
  if (/^zh-(tw|hk|mo|hant)/.test(lang)) return { label: '動效', auto: '自動', full: '完整', lite: '流暢', tip: { auto: '畫面跟不上時，背景動畫自動降到 30／20 幀', full: '背景動畫一律全速', lite: '背景動畫固定 30 幀，給較弱的顯示卡' } }
  if (lang.startsWith('zh')) return { label: '动效', auto: '自动', full: '完整', lite: '流畅', tip: { auto: '画面跟不上时，背景动画自动降到 30／20 帧', full: '背景动画一律全速', lite: '背景动画固定 30 帧，给较弱的显卡' } }
  return { label: 'Motion', auto: 'Auto', full: 'Full', lite: 'Smooth', tip: { auto: 'Background loops drop to 30/20 fps when frames fall behind', full: 'Background loops always at full rate', lite: 'Background loops at 30 fps, for weaker GPUs' } }
}

/** Background motion: auto (step down when frames fall behind), full, or a fixed 30 fps. */
export function MotionPicker({ win, lang }: { win: Window | null, lang: string }) {
  const [mode, setMode] = useState<MotionMode>(() => readMotionMode(win))
  const words = motionWords(lang)
  const pick = (next: MotionMode) => { setMode(next); writeMotionMode(win, next) }
  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? -1 : 0
    if (!step) return
    event.preventDefault()
    const next = MOTION[(MOTION.indexOf(mode) + step + MOTION.length) % MOTION.length]
    pick(next)
    const group = event.currentTarget
    queueMicrotask(() => group.querySelector<HTMLButtonElement>(`[data-m="${next}"]`)?.focus())
  }
  return (
    <div className="dsh-motion-pick" role="radiogroup" aria-label={words.label} data-dsh-motion-picker onKeyDown={onKey}>
      <span aria-hidden="true">{words.label}</span>
      {MOTION.map(m => (
        <button key={m} type="button" role="radio" data-m={m} aria-checked={m === mode} tabIndex={m === mode ? 0 : -1} title={words.tip[m]} onClick={() => pick(m)}>{words[m]}</button>
      ))}
    </div>
  )
}

export function PersonaPicker({ value, label, onPick }: { value: PickerPersona, label: string, onPick: (next: PickerPersona) => void }) {
  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? -1 : 0
    if (!step) return
    event.preventDefault()
    const i = CARDS.findIndex(c => c.value === value)
    const next = CARDS[(i + step + CARDS.length) % CARDS.length].value
    onPick(next)
    const group = event.currentTarget
    queueMicrotask(() => group.querySelector<HTMLButtonElement>(`[data-v="${next}"]`)?.focus())
  }
  return (
    <>
      <style data-dsh-persona-pick-style>{CSS}</style>
      <div className="dsh-persona-pick" role="radiogroup" aria-label={label} data-dsh-persona-picker onKeyDown={onKey}>
        {CARDS.map(card => (
          <button key={card.value} type="button" role="radio" data-v={card.value} aria-checked={card.value === value} tabIndex={card.value === value ? 0 : -1}
            aria-label={`${card.title} · ${card.sub}`} onClick={() => onPick(card.value)}>
            <Mark value={card.value} />
            <span><b>{card.title}</b><small>{card.sub}</small></span>
          </button>
        ))}
      </div>
    </>
  )
}
