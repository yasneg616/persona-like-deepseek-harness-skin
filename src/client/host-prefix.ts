/**
 * Host class names are `<prefix>_<name>`, and the prefix belongs to one build of DSH: the desktop
 * app and the npm package of the same version do not share them. The stylesheets here are written
 * with the desktop prefixes. On a build that uses others they are rewritten once the host's own
 * stylesheets, which name the file they come from, are in the document.
 */

/** Desktop prefix (without its optional leading underscore) → the host stylesheet it stands for. */
export const HOST_STYLESHEETS: Readonly<Record<string, string>> = {
  '0NG6bG': 'dsh-client-ui-settings-general/CurrentVersionRow.module.css',
  '1jfq5W': 'dsh-client-ui-permission-presets/PermissionRow.module.css',
  '7qxJPq': 'dsh-client-ui-theme/FontSizeRow.module.css',
  AnXs9G: 'dsh-client-ui-settings-general/SettingsRoot.module.css',
  GAkraW: 'dsh-client-ui-workspace/WorkspaceBrowser.module.css',
  GRgSLq: 'dsh-client-ui-conversation/InputBar.module.css',
  IunAUa: 'dsh-client-ui-settings-general/HostReleasePrompt.module.css',
  Iwzhua: 'dsh-client-ui-theme/AppearanceRow.module.css',
  J8V0KW: 'dsh-client-ui-settings-account/SignInDialog.module.css',
  K5rwea: 'dsh-client-ui-deliverables/Deliverables.module.css',
  LOmM4q: 'dsh-client-ui-chat/MessageItem.module.css',
  RmVo8q: 'dsh-client-ui-settings-general/GeneralSection.module.css',
  St8tea: 'dsh-client-ui-shortcuts/Reference.module.css',
  TLFO4W: 'dsh-client-ui-settings-models/OnboardingModal.module.css',
  TlO7Ga: 'dsh-client-ui-schedule/DatePicker.module.css',
  V68kMG: 'dsh-client-ui-conversation/EnterBehaviorRow.module.css',
  V7pFBG: 'dsh-client-ui-plugin-manager/PluginManagerPage.module.css',
  WOwLGG: 'dsh-client-ui-conversation/HeroShell.module.css',
  XAL7Ya: 'dsh-client-ui-settings-plugins/PluginsSettingsSection.module.css',
  Z17U9a: 'dsh-client-ui-schedule/PickerPopover.module.css',
  Zf6DNq: 'dsh-client-ui-approval/ApprovalPanel.module.css',
  an3WzG: 'dsh-client-ui-conversation/ConversationRoot.module.css',
  hKdVjq: 'dsh-client-ui-tool/ToolRow.module.css',
  hSzSIW: 'dsh-client-ui-chat/TurnTriggerNodeView.module.css',
  jrmgQW: 'dsh-client-ui-settings-models/ModelsSection.module.css',
  js5r2G: 'dsh-client-ui-schedule/TaskMenu.module.css',
  mOxcpG: 'dsh-client-ui-open-in-app/OpenTargetButton.module.css',
  oT5lKa: 'dsh-client-ui-schedule/ScheduleCreateCard.module.css',
  olCj9W: 'dsh-client-ui-schedule/TaskManagerPage.module.css',
  qgYWUG: 'dsh-client-ui-settings-plugin-inventory/PluginInventorySettingsTab.module.css',
  qpBK2a: 'dsh-client-ui-settings-account/AccountNotice.module.css',
  uYSObG: 'dsh-client-ui-settings-general/DeveloperToolsRow.module.css',
  wS8JCq: 'dsh-client-ui-schedule/ClockPicker.module.css',
  wtg9ga: 'dsh-client-ui-sidebar/SidebarRoot.module.css',
  xMeOpW: 'dsh-client-ui-chat/AssistantMarkdown.module.css',
  ySdeRa: 'dsh-client-ui-theme/FontFamilyRow.module.css',
}

const AUTHORED = new Map(Object.entries(HOST_STYLESHEETS).map(([prefix, file]) => [file, prefix]))
const TOKEN = new RegExp(`(?<![A-Za-z0-9_-])_?(${Object.keys(HOST_STYLESHEETS).join('|')})_(?=[a-z])`, 'g')

/** `package/File.module.css` of a host stylesheet; the attributes differ between DSH versions. */
function sourceOf(style: HTMLStyleElement): string | undefined {
  const { plugin, path, pluginCss } = style.dataset
  const parts = (path === undefined ? pluginCss ?? '' : `${plugin ?? ''}/${path}`).split('/')
  return parts.length < 3 ? undefined : `${parts[1]}/${parts.at(-1)}`
}

export function rewritePrefixes(css: string, running: ReadonlyMap<string, string>): string {
  return css.replace(TOKEN, (token, prefix: string) => {
    const next = running.get(prefix)
    return next === undefined ? token : `${next}_`
  })
}

/** Keeps the given stylesheets on the prefixes of the running host. Text that already fits is left alone. */
export function followHostPrefixes(documentRef: Document, sheets: readonly HTMLStyleElement[]): () => void {
  const authored = sheets.map(sheet => sheet.textContent ?? '')
  const running = new Map<string, string>()
  const read = (nodes: ArrayLike<Node>): boolean => {
    let changed = false
    for (const node of Array.from(nodes)) {
      if (node.nodeName !== 'STYLE') continue
      const prefix = AUTHORED.get(sourceOf(node as HTMLStyleElement) ?? '')
      if (prefix === undefined) continue
      const found = /\.([A-Za-z0-9_-]+)_[a-z][A-Za-z0-9]*(?![\w-])/.exec(node.textContent ?? '')?.[1]
      // A prefix that starts with a digit carries an underscore in class names.
      const current = running.get(prefix) ?? (/^\d/.test(prefix) ? `_${prefix}` : prefix)
      if (found === undefined || found === current) continue
      running.set(prefix, found)
      changed = true
    }
    return changed
  }
  const write = (): void => sheets.forEach((sheet, index) => {
    const next = rewritePrefixes(authored[index]!, running)
    if (next !== sheet.textContent) sheet.textContent = next
  })
  if (read(documentRef.querySelectorAll('style'))) write()
  const Observer = documentRef.defaultView?.MutationObserver
  if (Observer === undefined) return () => {}
  const observer = new Observer(records => {
    let changed = false
    for (const record of records) changed = read(record.addedNodes) || changed
    if (changed) write()
  })
  observer.observe(documentRef.head, { childList: true })
  return () => observer.disconnect()
}
