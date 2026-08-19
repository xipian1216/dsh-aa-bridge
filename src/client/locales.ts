/** Chinese is the source-of-truth key set for the bridge status surface. */
export const zh = {
  'aria.status': 'Agents Anywhere Bridge 状态',
  'aria.open': '打开 Agents Anywhere Bridge 状态',
  'status.loaded': 'Bridge 已加载',
  'status.endpoint': 'Connector 可通过本机 endpoint 连接此 DSH Web 进程。',
  'session.none': '当前未选择会话。',
  'session.current': '当前会话：{sessionId}',
} as const

export type AgentsAnywhereBridgeLocaleKey = keyof typeof zh

/** English dictionary must stay exactly aligned with the Chinese key set. */
export const en = {
  'aria.status': 'Agents Anywhere Bridge status',
  'aria.open': 'Open Agents Anywhere Bridge status',
  'status.loaded': 'Bridge loaded',
  'status.endpoint': 'The Connector can reach this DSH Web process through its local endpoint.',
  'session.none': 'No session is currently selected.',
  'session.current': 'Current session: {sessionId}',
} as const satisfies Record<AgentsAnywhereBridgeLocaleKey, string>
