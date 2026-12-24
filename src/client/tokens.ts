/**
 * Alias and specific tokens overridden through `ctx.theme.overrideTokens`.
 *
 * Both palette modes repeat the same value. DeepSeek Harness keeps the
 * built-in light / dark / system preference. The skin selector stores its
 * own choice. Identical pairs keep that palette when the host switches scheme.
 *
 * Names are the intersection of the custom properties shipped in
 * `@deepseek-ai/dsh-client-ui-theme` 0.2.0-rc.2 and 0.2.2-rc.1.
 * `--dsw-specific-sidebar-nav-item-hover` exists only on 0.2.0-rc.2 and is
 * omitted. Illustration and `--dsw-alias-state-done-primary` exist only on
 * 0.2.2-rc.1 and are omitted.
 */
export interface ThemeTokenModes {
  light: string
  dark: string
}

export type ThemeTokenOverrides = Record<string, ThemeTokenModes>

const RED = '#e60012'
const INK = '#0c0c0c'
const PAPER = '#f7f4ee'
const CREAM = '#f7f4ee'
const MUTED = '#b9b3a8'

function same(value: string): ThemeTokenModes {
  return { light: value, dark: value }
}

export const CALLING_CARD_SOURCE = 'dsh-calling-card-skin'

export const CALLING_CARD_TOKENS: ThemeTokenOverrides = {
  '--dsw-alias-bg-base': same(INK),
  '--dsw-alias-bg-layer-1': same('#141414'),
  '--dsw-alias-bg-layer-2': same('#1b1b1b'),
  '--dsw-alias-bg-layer-3': same('#242424'),
  '--dsw-alias-bg-overlay': same('#0c0c0cf2'),
  '--dsw-alias-bg-module-platform': same('#111111'),
  '--dsw-alias-bg-skeleton': same('#2a2a2a'),
  '--dsw-alias-bg-mask-1': same('#000000b8'),
  '--dsw-alias-bg-mask-2': same('#0000008c'),
  '--dsw-alias-bg-mask-3': same('#00000066'),
  '--dsw-alias-bg-mask-drop': same('#000000d6'),
  '--dsw-alias-bg-mask-photo': same('#00000099'),
  '--dsw-alias-bg-multi-select': same('#e6001226'),
  '--dsw-alias-bg-document-preview': same('#161616'),
  '--dsw-alias-bg-document-selection': same('#e6001266'),
  '--dsw-alias-border-l1': same('#3a3a3a'),
  '--dsw-alias-border-l2': same('#4a4a4a'),
  '--dsw-alias-border-l3': same('#ffffff2e'),
  '--dsw-alias-border-l4': same('#ffffff55'),
  '--dsw-alias-border-l2-darkmode-thin': same('#ffffff24'),
  '--dsw-alias-border-inverted': same(PAPER),
  '--dsw-alias-border-inverted2': same('#ffffff'),
  '--dsw-alias-brand-primary': same(RED),
  '--dsw-alias-brand-primary-invert': same(PAPER),
  '--dsw-alias-brand-primary-new-colorprimary-new-color': same(RED),
  '--dsw-alias-brand-text': same(RED),
  '--dsw-alias-label-primary': same(CREAM),
  '--dsw-alias-label-secondary': same('#e4ddd2'),
  '--dsw-alias-label-tertiary': same(MUTED),
  '--dsw-alias-label-caption': same('#8d887f'),
  '--dsw-alias-label-dimmed': same('#8d887f'),
  '--dsw-alias-label-primary-bluish': same(CREAM),
  '--dsw-alias-label-primary-dimmed': same('#d5cfc4'),
  '--dsw-alias-label-primary-foreground': same(INK),
  '--dsw-alias-label-primary-inverted': same(INK),
  '--dsw-alias-label-document-preview': same(CREAM),
  '--dsw-alias-label-shimmer': same('#ffffff73'),
  '--dsw-alias-label-deep-diving': same(RED),
  '--dsw-alias-label-deep-diving-shimmer': same('#ff4d62'),
  '--dsw-alias-link': same(RED),
  '--dsw-alias-button-primary-fill': same(RED),
  '--dsw-alias-button-primary-hover': same('#ff1f33'),
  '--dsw-alias-button-primary-dimmed': same('#a30010'),
  '--dsw-alias-button-contrast-fill': same(PAPER),
  '--dsw-alias-button-elevated-fill': same('#1b1b1b'),
  '--dsw-alias-button-floating-fill': same(PAPER),
  '--dsw-alias-button-floating-hover': same('#ffffff'),
  '--dsw-alias-button-ghost-active-border': same(RED),
  '--dsw-alias-button-ghost-active-fill': same('#e600121f'),
  '--dsw-alias-button-ghost-active-hover': same('#e6001233'),
  '--dsw-alias-button-info-fill': same('#1b1b1b'),
  '--dsw-alias-button-info-hover': same('#2a2a2a'),
  '--dsw-alias-button-tool-bar-fill': same('#141414'),
  '--dsw-alias-button-tool-bar-fill-invisible': same('#00000000'),
  '--dsw-alias-button-tool-bar-hover': same('#ffffff14'),
  '--dsw-alias-interactive-bg-hover': same('#ffffff14'),
  '--dsw-alias-interactive-bg-active': same('#e6001233'),
  '--dsw-alias-interactive-bg-hover-accent': same('#e6001224'),
  '--dsw-alias-interactive-bg-hover-danger': same('#e6001233'),
  '--dsw-alias-interactive-bg-hover-solid': same('#ffffff'),
  '--dsw-alias-markdown-code-block': same('#161616'),
  '--dsw-alias-markdown-code-block-banner': same('#101010'),
  '--dsw-alias-markdown-inline-code': same('#ffffff'),
  '--dsw-alias-markdown-code-segment-selected': same('#e6001233'),
  '--dsw-alias-markdown-code-segment-unselected': same('#1b1b1b'),
  '--dsw-alias-markdown-citation': same(RED),
  '--dsw-alias-markdown-placeholder': same('#8d887f'),
  '--dsw-alias-markdown-tag': same(INK),
  '--dsw-alias-menu-group-header-fill': same('#141414f0'),
  '--dsw-alias-menu-icon': same(CREAM),
  '--dsw-alias-scrollbar-bg-l1': same('#ffffff55'),
  '--dsw-alias-scrollbar-bg-l2': same('#00000055'),
  '--dsw-alias-scrollbar-hover-l1': same('#ffffff99'),
  '--dsw-alias-scrollbar-hover-l2': same('#00000088'),
  '--dsw-alias-settings-card-fill': same('#141414'),
  '--dsw-alias-settings-card-stroke': same('#ffffff55'),
  '--dsw-alias-state-business-primary': same(RED),
  '--dsw-alias-state-business-tertiary': same('#e6001233'),
  '--dsw-alias-state-error-primary': same('#ff4d4d'),
  '--dsw-alias-state-error-secondary': same('#ff4d4d33'),
  '--dsw-alias-state-idle-primary': same('#8d887f'),
  '--dsw-alias-state-success-primary': same('#d6ff4a'),
  '--dsw-alias-state-success-secondary': same('#d6ff4a33'),
  '--dsw-alias-state-success-tertiary': same('#d6ff4a1f'),
  '--dsw-alias-state-warn-primary': same('#ffb020'),
  '--dsw-alias-state-warn-secondary': same('#ffb02033'),
  '--dsw-alias-state-warn-tertiary': same('#ffb0201f'),
  '--dsw-alias-state-warn-label': same('#ffb020'),
  '--dsw-alias-switch-thumb': same(PAPER),
  '--dsw-alias-toast-bg': same(PAPER),
  '--dsw-alias-toast-label': same(INK),
  '--dsw-alias-tooltip-bg': same('#111111'),
  '--dsw-alias-tooltip-key-bg': same('#2a2a2a'),
  '--dsw-alias-turn-trigger-bg': same('#1b1b1b'),
  '--dsw-alias-turn-trigger-bg-hover': same('#2a2a2a'),
  '--dsw-alias-onboarding-accent': same(RED),
  '--dsw-alias-onboarding-card-fill': same('#141414cc'),
  '--dsw-alias-onboarding-checkbox-border': same(PAPER),
  '--dsw-alias-onboarding-secondary-fill': same('#1b1b1b'),
  '--dsw-alias-code-diff-added': same('#d6ff4a33'),
  '--dsw-alias-code-diff-deleted': same('#ff4d4d33'),
  '--dsw-alias-file-diff-added-bg': same('#d6ff4a1f'),
  '--dsw-alias-file-diff-added-gutter': same('#d6ff4a33'),
  '--dsw-alias-file-diff-added-marker': same('#d6ff4a'),
  '--dsw-alias-file-diff-deleted-bg': same('#ff4d4d1f'),
  '--dsw-alias-file-diff-deleted-gutter': same('#ff4d4d33'),
  '--dsw-alias-file-diff-deleted-marker': same('#ff4d4d'),
  '--dsw-specific-bubble': same(INK),
  '--dsw-specific-bubble-highlight': same('#1a1a1a'),
  '--dsw-specific-input-major': same(PAPER),
  '--dsw-specific-login-input': same(PAPER),
  '--dsw-specific-menu': same('#111111f2'),
  '--dsw-specific-selector': same('#1b1b1b'),
  '--dsw-specific-sidebar-fill': same('#111111'),
  '--dsw-specific-sidebar-nav-item-active': same(RED),
  '--dsw-specific-sidebar-nav-item-active-accent': same(PAPER),
  '--dsw-specific-tip': same(PAPER),
}

/**
 * The three personas are dark rooms whatever the host's scheme is. These are the host tokens that change with the
 * scheme (DSH 0.4.0-alpha.1), at their dark values: without them a light system puts pale surfaces under the
 * personas' light type. Every palette below lies on top. Hosts that do not know a name ignore it.
 */
const DARK_ROOM: Record<string, string> = {
  '--dsw-alias-label-shimmer': 'color-mix(in srgb, #fff 45%, transparent)',
  '--dsw-alias-bg-document-preview': '#151517',
  '--dsw-alias-bg-mask-1': '#00000080',
  '--dsw-alias-bg-mask-drop': '#272730b3',
  '--dsw-alias-appearance-selected-fill': '#43454a',
  '--dsw-alias-appearance-selected-border': '#979da6',
  '--dsw-alias-bg-skeleton': '#ffffff14',
  '--dsw-alias-border-inverted': '#ffffff0f',
  '--dsw-alias-border-l2-darkmode-thin': '#ffffff0f',
  '--dsw-alias-border-l3': '#ffffff29',
  '--dsw-alias-border-l4': '#fff3',
  '--dsw-alias-brand-primary-new-colorprimary-new-color': '#5686fe',
  '--dsw-alias-button-ghost-active-border': '#81858c',
  '--dsw-alias-button-info-fill': '#7aaaff',
  '--dsw-alias-button-info-hover': '#4176e6',
  '--dsw-alias-illustration-backing': '#43454a',
  '--dsw-alias-illustration-detail': '#81858c',
  '--dsw-alias-illustration-inset': '#43454a',
  '--dsw-alias-illustration-shadow': '#43454a',
  '--dsw-alias-illustration-surface': '#61666b',
  '--dsw-alias-interactive-bg-hover-accent': '#ffffff3d',
  '--dsw-alias-interactive-bg-hover-danger': '#f25a5a26',
  '--dsw-alias-json-tree-hover': '#e8eaed0d',
  '--dsw-alias-json-tree-icon': '#9aa0a6',
  '--dsw-alias-json-tree-keyword': '#99c8ff',
  '--dsw-alias-json-tree-number': '#99c8ff',
  '--dsw-alias-json-tree-property': '#5db0d7',
  '--dsw-alias-json-tree-punctuation': '#e8eaed',
  '--dsw-alias-json-tree-string': '#f28b82',
  '--dsw-alias-label-deep-diving': 'color-mix(in srgb, #5686fe 55%, #adb2b8)',
  '--dsw-alias-label-deep-diving-shimmer': 'color-mix(in srgb, #93c5fd 65%, #7aaaff)',
  '--dsw-alias-label-primary-bluish': '#f9fafb',
  '--dsw-alias-label-primary-dimmed': '#ebeef2',
  '--dsw-alias-markdown-tag': '#2c2c2e',
  '--dsw-alias-scrollbar-bg-l1': '#3c3c3d',
  '--dsw-alias-scrollbar-bg-l2': '#545557',
  '--dsw-alias-scrollbar-hover-l1': '#545557',
  '--dsw-alias-scrollbar-hover-l2': '#65676b',
  '--dsw-alias-state-business-primary': '#7aaaff',
  '--dsw-alias-state-business-tertiary': '#34415b',
  '--dsw-alias-code-diff-added': '#22c55e1f',
  '--dsw-alias-code-diff-deleted': '#f25a5a1f',
  '--dsw-alias-file-diff-added-bg': '#1f3124',
  '--dsw-alias-file-diff-added-gutter': '#132016',
  '--dsw-alias-file-diff-added-marker': '#41c977',
  '--dsw-alias-file-diff-deleted-bg': '#3c1f1b',
  '--dsw-alias-file-diff-deleted-gutter': '#28130e',
  '--dsw-alias-file-diff-deleted-marker': '#fa423e',
  '--dsw-alias-state-done-primary': '#a78bfa',
  '--dsw-alias-state-error-primary': '#f25a5a',
  '--dsw-alias-state-idle-primary': '#545557',
  '--dsw-alias-state-success-tertiary': '#233c2c',
  '--dsw-alias-state-warn-tertiary': '#27241f',
  '--dsw-alias-switch-thumb': '#adb2b8',
  '--dsw-alias-toast-bg': '#43454a',
  '--dsw-alias-tooltip-bg': '#43454a',
  '--dsw-alias-tooltip-key-bg': 'color-mix(in srgb, #43454a, white 18%)',
  '--dsw-alias-turn-trigger-bg': '#ffffff14',
  '--dsw-alias-turn-trigger-bg-hover': '#ffffff24',
  '--dsw-alias-onboarding-card-fill': 'color-mix(in srgb, #2c2c2e 80%, transparent)',
  '--dsw-alias-onboarding-secondary-fill': '#48494c',
  '--dsw-alias-onboarding-checkbox-border': '#ffffff1f',
  '--dsw-specific-guide-hero': '#3c3c3d',
  '--dsw-specific-sidebar-right-flash': '#fff',
}

/** Cards, menus and floating keys carry palette text, so each persona names their fills. */
function surfaces(fill: string, raised: string, edge: string, menu: string): Record<string, string> {
  return {
    '--dsw-alias-card-fill': fill,
    '--dsw-alias-card-fill-hover': raised,
    '--dsw-alias-card-tile-fill': raised,
    '--dsw-alias-illustration-background': raised,
    '--dsw-alias-button-floating-fill': raised,
    '--dsw-alias-button-floating-hover': edge,
    '--dsw-menu-surface-fill': menu,
  }
}

const pairs = (tokens: Record<string, string>): ThemeTokenOverrides =>
  Object.fromEntries(Object.entries(tokens).map(([name, value]) => [name, same(value)]))

const P5_TOKENS: ThemeTokenOverrides = {
  ...pairs(DARK_ROOM),
  ...CALLING_CARD_TOKENS,
  ...pairs(surfaces('#141414', '#242424', '#3a3a3a', '#111111f2')),
}

export function personaTokens(persona: 'p3' | 'p4' | 'p5'): ThemeTokenOverrides {
  if (persona === 'p5') return P5_TOKENS
  // P4 Golden: the conversation is a lit CRT picture, so a warm dark palette with yellow accents
  const gold = persona === 'p4'
  const base = gold ? '#14110a' : '#020a2e'
  const surface = gold ? '#221c0d' : '#102354'
  const raised = gold ? '#3a2f12' : '#152d63'
  const text = gold ? '#fbf4dc' : '#eaf9ff'
  const muted = gold ? '#cbbb8c' : '#a6b9e0'
  const accent = gold ? '#ffd400' : '#8fe6ff'
  const border = gold ? '#6b5a26' : '#435d90'
  const hover = gold ? '#ffd40024' : '#8fe6ff24'
  const tokens: Record<string, string> = {
    ...DARK_ROOM,
    ...surfaces(surface, raised, border, surface),
    '--dsw-alias-button-ghost-active-fill': raised,
    '--dsw-alias-interactive-bg-hover-solid': raised,
    '--dsw-alias-menu-group-header-fill': surface,
    '--dsw-alias-bg-base': base,
    '--dsw-alias-bg-layer-1': surface,
    '--dsw-alias-bg-layer-2': surface,
    '--dsw-alias-bg-layer-3': raised,
    '--dsw-alias-bg-module-platform': surface,
    '--dsw-alias-border-l1': border,
    '--dsw-alias-border-l2': border,
    '--dsw-alias-label-primary': text,
    '--dsw-alias-label-secondary': text,
    '--dsw-alias-label-tertiary': muted,
    '--dsw-alias-label-caption': muted,
    '--dsw-alias-label-dimmed': muted,
    '--dsw-alias-label-primary-inverted': base,
    '--dsw-alias-label-primary-foreground': base,
    '--dsw-alias-brand-primary': accent,
    '--dsw-alias-brand-primary-invert': base,
    '--dsw-alias-brand-text': accent,
    '--dsw-alias-link': accent,
    '--dsw-alias-button-primary-fill': accent,
    '--dsw-alias-button-primary-hover': text,
    '--dsw-alias-button-contrast-fill': text,
    '--dsw-alias-button-elevated-fill': raised,
    '--dsw-alias-interactive-bg-hover': hover,
    '--dsw-alias-interactive-bg-active': hover,
    '--dsw-alias-markdown-code-block': surface,
    '--dsw-alias-markdown-code-block-banner': raised,
    '--dsw-alias-markdown-inline-code': accent,
    '--dsw-alias-markdown-citation': accent,
    '--dsw-alias-menu-icon': text,
    '--dsw-alias-settings-card-fill': surface,
    '--dsw-alias-settings-card-stroke': border,
    '--dsw-specific-bubble': surface,
    '--dsw-specific-bubble-highlight': raised,
    '--dsw-specific-input-major': surface,
    '--dsw-specific-menu': surface,
    '--dsw-specific-selector': raised,
    '--dsw-specific-sidebar-fill': base,
    '--dsw-specific-sidebar-nav-item-active': raised,
    '--dsw-specific-sidebar-nav-item-active-accent': text,
  }
  return pairs(tokens)
}

export function assertUnifiedTokens(tokens: ThemeTokenOverrides): void {
  for (const [name, modes] of Object.entries(tokens)) {
    if (!/^--dsw-(?:alias|specific|menu)-/.test(name)) {
      throw new Error(`token ${name} is outside the theme override names`)
    }
    if (typeof modes?.light !== 'string' || typeof modes.dark !== 'string') {
      throw new Error(`token ${name} must be a { light, dark } pair`)
    }
    if (modes.light !== modes.dark) {
      throw new Error(`token ${name} splits the single calling-card palette`)
    }
  }
}
