/** Chinese is the source-of-truth key set for the bridge status surface. */
export declare const zh: {
    readonly 'aria.status': "Agents Anywhere Bridge 状态";
    readonly 'aria.open': "打开 Agents Anywhere Bridge 状态";
    readonly 'status.loaded': "Bridge 已加载";
    readonly 'status.endpoint': "Connector 可通过本机 endpoint 连接此 DSH Web 进程。";
    readonly 'session.none': "当前未选择会话。";
    readonly 'session.current': "当前会话：{sessionId}";
};
export type AgentsAnywhereBridgeLocaleKey = keyof typeof zh;
/** English dictionary must stay exactly aligned with the Chinese key set. */
export declare const en: {
    readonly 'aria.status': "Agents Anywhere Bridge status";
    readonly 'aria.open': "Open Agents Anywhere Bridge status";
    readonly 'status.loaded': "Bridge loaded";
    readonly 'status.endpoint': "The Connector can reach this DSH Web process through its local endpoint.";
    readonly 'session.none': "No session is currently selected.";
    readonly 'session.current': "Current session: {sessionId}";
};
