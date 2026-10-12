import type {
	AgentPlugin,
	AgentBeforeToolContext,
	AgentBeforeToolResult,
	AgentRunStartResult,
} from "@cline/sdk";

/**
 * Efficient Tool Usage Enforcement Plugin
 *
 * Enforces the rule: call the '{toolName}_usage' skill once before each '{toolName}' tool call.
 *
 * Strategy:
 * 1. `beforeRun` — on the first turn of every run, injects the rule text into
 *    the conversation via `appendContext` so the model sees it before any tool
 *    execution.  Skips injection when the rule text is already present in the
 *    conversation (detected by scanning message content for the rule text or
 *    its `[efficient-tool-usage]` prefix marker).
 * 2. `beforeTool` — on every tool call, scans conversation history for the
 *    matching `{toolName}_usage` skill call.  Skips the tool if the usage
 *    skill was not called first.
 */

const PREFIX = "[efficient-tool-usage]";

/**
 * Rule text injected into the conversation on the first model request.
 * Mirrors the content of skills/efficient_tool_usage/SKILL.md.
 */
const RULE_TEXT = `# Efficient Tool Usage Rule

Tools have hardcoded limits and required strategies for efficient usage which are documented in their corresponding usage skill. Without executing the skill first, you will not have access to this critical information, leading to:

- Exceeding limits and triggering truncation or hard errors
- Wasted turns discovering limits by hitting them
- Suboptimal usage patterns that could have been avoided

## The Rule

**DO NOT invoke ANY tool before you have first executed its corresponding usage skill using the \`skills\` tool ONCE. This is a mandatory prerequisite — not optional.**

Whenever about to run a tool, follow these steps:

> **STEP 1**: Check whether the matching usage skill has been executed before running the tool
> **STEP 2**: If the tool usage skill has not been executed, execute the matching skill via \`skills(skill: "tool_name_usage")\`
> **STEP 3**: Think on the skill output
> **STEP 4**: Then and only then, invoke the actual tool`;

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

/**
 * Check whether the efficient tool usage rule was already injected in a
 * previous run.  The runtime stores hook-context messages with
 * `metadata.displayRole === "system"`, so we only inspect those.
 */
function isRuleAlreadyPresent(messages: unknown[]): boolean {
	if (!Array.isArray(messages)) {
		return false;
	}

	try {
		for (const msg of messages) {
			if (!msg || typeof msg !== "object") {
				continue;
			}
			const message = msg as Record<string, unknown>;

			// Only inspect hook-context messages injected by appendContext
			const metadata = message.metadata as Record<string, unknown> | undefined;
			if (metadata?.displayRole !== "system") {
				continue;
			}

			// Check top-level text field
			if (typeof message.text === "string") {
				if (message.text.includes(PREFIX) || message.text.includes(RULE_TEXT)) {
					return true;
				}
			}

			// Check content array parts
			const content = message.content;
			if (Array.isArray(content)) {
				for (const part of content) {
					if (!part || typeof part !== "object") {
						continue;
					}
					const partObj = part as Record<string, unknown>;

					if (partObj.type === "text" && typeof partObj.text === "string") {
						if (partObj.text.includes(PREFIX) || partObj.text.includes(RULE_TEXT)) {
							return true;
						}
					}
				}
			}
		}
	} catch {
		// If anything goes wrong, assume rule is not present
	}

	return false;
}

/**
 * Scan conversation history for a specific usage skill call.
 * Used by the beforeTool enforcement hook.
 */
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
			/**
			 * On the first turn of every run, inject the efficient tool usage rule
			 * into the conversation so the model sees it before any tool execution.
			 *
			 * The runtime appends `appendContext` as a `<hook_context>` user message
			 * with `displayRole: "system"`, keeping it visible to the model but
			 * hidden from user-facing transcripts.
			 */
			beforeRun(
				context: { snapshot: { messages: unknown[] } },
			): AgentRunStartResult | undefined {
				try {
					const messages = context.snapshot?.messages;
					if (!messages || !Array.isArray(messages)) {
						return undefined;
					}

					// Skip injection if the rule is already present in the conversation
					if (isRuleAlreadyPresent(messages)) {
						return undefined;
					}

					return {
						appendContext: `${PREFIX}\n${RULE_TEXT}`,
					};
				} catch {
					return undefined;
				}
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
