---
name: spawn_agent_usage
description: Spawn a sub-agent with custom instructions for a specialized task. Waits for the sub-agent to finish and returns its result before your next step. Use for parallel or delegated work.
---

# Skill: spawn_agent_usage

## Purpose
Efficient usage of the tool spawn_agent given the tools hardcoded constraints.

## Input Limits

| Limit | Value | Behavior |
|-------|-------|----------|
| `SUBAGENT_TOOL_NAME_MAX_LENGTH` | **64 chars** | Tool names are sanitized and trimmed to 64 chars |

## Provider-Request Limits (MessageBuilder)

| Limit | Value | Impact |
|-------|-------|--------|
| `DEFAULT_MAX_TOOL_RESULT_CHARS` | **8,000 chars** per tool result | Sub-agent results are capped at 8k before reaching the model |
| `DEFAULT_MAX_ASSISTANT_TEXT_CHARS` | **200,000 chars** | Max assistant text content in provider messages |
| `DEFAULT_MAX_ASSISTANT_TOOL_MARKUP_CHARS` | **12,000 chars** | After 8 repeated tool calls, excess tool-call markup is truncated |
| `DEFAULT_MAX_TOTAL_TEXT_BYTES` | **~6 MB** | Aggregate budget for all text in provider messages |

## Context Window / Compaction Limits

| Limit | Value | Description |
|-------|-------|-------------|
| `FALLBACK_MANUAL_COMPACTION_MAX_INPUT_TOKENS` | **64,000 tokens** | Conservative input budget for manual compaction when model doesn't declare a context window |

## Guiding Strategies

1. **Keep system prompts focused and concise** — The sub-agent's context is subject to the same 8k result cap and 6MB total budget. Be specific about what you need.

2. **Break complex tasks into sequential sub-agents** — Instead of one massive task, spawn multiple focused sub-agents that each handle a specific sub-problem.

3. **Be aware of the 8k result cap** — Sub-agent results are truncated to 8k before reaching the model. If you need more detail, ask the sub-agent to summarize or focus on specific outputs.

4. **Monitor compaction thresholds** — If your conversation approaches 64k tokens, consider manual compaction before the model's context window fills up.

5. **Use clear, actionable task descriptions** — Vague tasks lead to wasted turns. Be specific about expected outputs and file locations.

## Example Patterns

```
# Good: Focused task
spawn_agent(
  systemPrompt: "You are a code reviewer specializing in TypeScript.",
  task: "Review the authentication module in /src/auth/ for security issues. Focus on: 1) Input validation, 2) Token handling, 3) Session management. Report findings as a list."
)

# Bad: Overly broad task
spawn_agent(
  systemPrompt: "You are a developer.",
  task: "Look at the codebase and tell me what you think about it."
)
```

## Related Limits
- See `tool-message-builder` for provider-request-level budget management
- See `tool-team-task` for task management with team tools
