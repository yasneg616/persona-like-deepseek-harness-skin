/**
 * Room for the host's right panel.
 *
 * The panel is absolutely placed inside its column, so the column's own box says nothing about it: while a
 * persona owns the frame grid the column stays 0px wide and the panel lies on top of the conversation. The
 * width the host wants is the last track of the grid it writes inline on the frame.
 */
const TRACK = /grid-template-columns:[^;]*?([\d.]+)px\s*\)?\s*(?:;|$)/

/** The host never makes the panel narrower than this. */
export const RIGHT_PANEL_MIN = 300

/**
 * @param frame the element that owns the host grid
 * @param keep pixels left of the panel that stay free: the persona's own (wider) sidebar plus a readable chat
 */
export function rightPanelWidth(frame: Element, keep: number): number {
  if (frame.hasAttribute('data-rightbar-collapsed')) return 0
  const column = frame.querySelector('[data-rightbar-col]')
  if (!column) return 0
  const wanted = Number.parseFloat(TRACK.exec(frame.getAttribute('style') ?? '')?.[1] ?? '') || column.scrollWidth
  const total = frame.clientWidth
  return Math.round(total > 0 ? Math.min(wanted, Math.max(RIGHT_PANEL_MIN, total - keep)) : wanted)
}
