window.__ModuleLoader__.load({
	id: "@agents-anywhere/dsh-bridge",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		let react_jsx_runtime = require("react/jsx-runtime");
		//#region src/client/locales.ts
		/** Chinese is the source-of-truth key set for the bridge status surface. */
		const zh = {
			"aria.status": "Agents Anywhere Bridge 状态",
			"aria.open": "打开 Agents Anywhere Bridge 状态",
			"status.loaded": "Bridge 已加载",
			"status.endpoint": "Connector 可通过本机 endpoint 连接此 DSH Web 进程。",
			"session.none": "当前未选择会话。",
			"session.current": "当前会话：{sessionId}"
		};
		/** English dictionary must stay exactly aligned with the Chinese key set. */
		const en = {
			"aria.status": "Agents Anywhere Bridge status",
			"aria.open": "Open Agents Anywhere Bridge status",
			"status.loaded": "Bridge loaded",
			"status.endpoint": "The Connector can reach this DSH Web process through its local endpoint.",
			"session.none": "No session is currently selected.",
			"session.current": "Current session: {sessionId}"
		};
		//#endregion
		//#region src/client/index.tsx
		const LOCALE_NS = "agents-anywhere-bridge";
		/** Client services required by the status entry. */
		const inject = [
			"slots",
			"sessions",
			"locale"
		];
		/** Register a visible AA Bridge status control in the global Web shell. */
		function apply(ctx) {
			ctx.effect(() => ctx.locale.register(LOCALE_NS, {
				zh,
				en
			}), "agentsAnywhereBridge: dictionaries");
			ctx.slots.inject("shell.overlay", () => ctx.slots.register({
				name: "shell.overlay",
				id: "agents-anywhere-bridge",
				order: 80,
				locale: LOCALE_NS
			}, AgentsAnywhereBridgeStatus));
		}
		function AgentsAnywhereBridgeStatus({ useSessions, t }) {
			const [open, setOpen] = (0, react.useState)(false);
			const sessionId = useSessions((state) => state.current);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("aside", {
				style: shellStyle,
				"data-agents-anywhere-bridge": "",
				children: [open && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
					style: panelStyle,
					role: "status",
					"aria-label": t("aria.status"),
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
							style: titleStyle,
							children: "Agents Anywhere Bridge"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							style: copyStyle,
							children: t("status.loaded")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							style: hintStyle,
							children: t("status.endpoint")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							style: hintStyle,
							children: sessionId === void 0 ? t("session.none") : t("session.current", { sessionId })
						})
					]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
					type: "button",
					style: buttonStyle,
					"aria-expanded": open,
					"aria-label": t("aria.open"),
					onClick: () => {
						setOpen((value) => !value);
					},
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						style: dotStyle,
						"aria-hidden": "true"
					}), "AA Bridge"]
				})]
			});
		}
		const shellStyle = {
			position: "absolute",
			right: 18,
			bottom: 18,
			display: "flex",
			flexDirection: "column",
			alignItems: "flex-end",
			gap: 8,
			color: "var(--dsw-alias-text-primary, #f5f5f5)",
			fontFamily: "inherit"
		};
		const panelStyle = {
			boxSizing: "border-box",
			width: 280,
			display: "flex",
			flexDirection: "column",
			gap: 6,
			padding: "14px 16px",
			border: "1px solid var(--dsw-alias-border-l2, #454545)",
			borderRadius: 12,
			background: "var(--dsw-alias-bg-overlay, #262626)",
			boxShadow: "0 12px 36px rgba(0, 0, 0, 0.28)"
		};
		const titleStyle = {
			fontSize: 14,
			lineHeight: 1.4
		};
		const copyStyle = {
			fontSize: 13,
			color: "var(--dsw-alias-text-success, #7ee787)"
		};
		const hintStyle = {
			fontSize: 12,
			lineHeight: 1.5,
			color: "var(--dsw-alias-text-secondary, #b5b5b5)"
		};
		const buttonStyle = {
			display: "inline-flex",
			alignItems: "center",
			gap: 8,
			padding: "9px 13px",
			border: "1px solid var(--dsw-alias-border-l2, #454545)",
			borderRadius: 999,
			background: "var(--dsw-alias-button-floating-fill, #2f2f2f)",
			color: "inherit",
			font: "inherit",
			fontSize: 13,
			cursor: "pointer",
			boxShadow: "0 6px 20px rgba(0, 0, 0, 0.22)"
		};
		const dotStyle = {
			width: 8,
			height: 8,
			borderRadius: "50%",
			background: "#58a6ff",
			boxShadow: "0 0 0 3px rgba(88, 166, 255, 0.14)"
		};
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map