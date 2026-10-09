---
name: team_spawn_teammate_usage
description: Spawn a teammate with a required agentId and rolePrompt for multi-agent collaboration. Use descriptive agentIds and focused role definitions.
---

# Skill: team_spawn_teammate_usage

## Purpose
Efficient usage of the tool team_spawn_teammate given the tools hardcoded constraints.

## Input Limits

| Limit | Value | Behavior |
|-------|-------|----------|
| `agentId` | No explicit limit | Keep concise and descriptive |
| `rolePrompt` | No explicit limit | Be specific about the teammate's role |

## Provider-Request Limits (MessageBuilder)

| Limit | Value | Impact |
|-------|-------|--------|
| `DEFAULT_MAX_TOOL_RESULT_CHARS` | **8,000 chars** per tool result | Team results are capped at 8k before reaching the model |
| `DEFAULT_MAX_TOTAL_TEXT_BYTES` | **~6 MB** | Aggregate budget for all text in provider messages |

## Guiding Strategies

1. **Use descriptive agentIds** — Choose IDs that clearly identify the teammate's role (e.g., "researcher-1", "reviewer-backend").

2. **Keep role prompts focused** — Define a clear, specific role for each teammate. Avoid overly broad responsibilities.

3. **Spawn teammates sequentially** — Create one teammate at a time with a clear role, then assign tasks.

4. **Be aware of the 8k result cap** — Teammate results are truncated to 8k. Ask teammates to summarize their findings.

## Example Patterns

```
# Good: Clear role definition
team_spawn_teammate(
  agentId: "backend-reviewer",
  rolePrompt: "You are a senior backend engineer. Review API endpoints for security, performance, and correctness."
)

# Bad: Vague role
team_spawn_teammate(
  agentId: "helper",
  rolePrompt: "Help with the project."
)
```

## Related Limits
- See `tool-team-task` for managing tasks with teammates
- See `tool-message-builder` for provider-request-level budget management
