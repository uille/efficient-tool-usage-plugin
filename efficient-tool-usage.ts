import type {
	AgentPlugin,
	AgentBeforeToolContext,
	AgentBeforeToolResult,
} from "@cline/sdk";

/**
 * Efficient Tool Usage Enforcement Plugin
 *
 * Enforces the rule: call the '{toolName}_usage' skill once before each '{toolName}' tool call.
 * Scans conversation history on every beforeTool hook to find prior 'skills' tool calls.
 */

const PREFIX = "[efficient-tool-usage]";

function extractCalledSkills(messages: unknown[]): Set<string> {
	const calledSkills = new Set<string>();

	if (!Array.isArray(messages)) {
		return calledSkills;
	}

	try {
		for (const msg of messages) {
			if (!msg || typeof msg !== "object") {
				continue;
			}
			const message = msg as Record<string, unknown>;
			if (message.role !== "assistant") {
				continue;
			}

			const content = message.content;
			if (!Array.isArray(content)) {
				continue;
			}

			for (const part of content) {
				if (!part || typeof part !== "object") {
					continue;
				}
				const partObj = part as Record<string, unknown>;
				if (
					partObj.type === "tool-call" &&
					partObj.toolName === "skills"
				) {
					const input = partObj.input as Record<string, unknown> | undefined;
					if (input?.skill && typeof input.skill === "string") {
						calledSkills.add(input.skill);
					}
				}
			}
		}
	} catch {
		// If anything goes wrong, return empty set
	}

	return calledSkills;
}

function scanForUsageSkill(
	context: AgentBeforeToolContext,
	toolName: string,
): { found: boolean; elapsedMs: number } {
	const startTime = Date.now();

	try {
		const messages = context.snapshot?.messages;
		if (!messages || !Array.isArray(messages)) {
			return { found: false, elapsedMs: Date.now() - startTime };
		}

		const calledSkills = extractCalledSkills(messages);
		const expectedUsageSkill = `${toolName}_usage`;
		const found = calledSkills.has(expectedUsageSkill);

		return { found, elapsedMs: Date.now() - startTime };
	} catch {
		return { found: false, elapsedMs: Date.now() - startTime };
	}
}

const plugin: AgentPlugin = {
	name: "efficient-tool-usage",
	manifest: {
		capabilities: ["hooks"],
	},

	setup() {
		// No tools to register — this plugin only uses hooks
	},

	hooks: {
		beforeRun() {
			// Plugin loaded — enforcement active
		},

		beforeTool(context: AgentBeforeToolContext): AgentBeforeToolResult | undefined {
			try {
				const toolCall = context?.toolCall;
				if (!toolCall) {
					return undefined;
				}

				const toolName = toolCall.toolName;
				if (!toolName || typeof toolName !== "string") {
					return undefined;
				}

				// The 'skills' tool is the mechanism for calling usage skills — always allow through
				if (toolName === "skills") {
					return undefined;
				}

				const { found } = scanForUsageSkill(context, toolName);

				if (!found) {
					return {
						skip: true,
						reason: `Efficient tool usage rule violation! Check and acknowledge Efficient tool usage guidelines` //. You must call the '${toolName}_usage' skill once before using '${toolName}'. This ensures efficient tool usage and proper context management.`,
					};
				}

				return undefined;
			} catch {
				return undefined;
			}
		},

		afterTool(context) {
			// TODO: Track the ~6MB aggregate context limit.
			// Currently unknown if this can be implemented via the plugin API.
		},
	},
};

export { plugin };
export default plugin;
