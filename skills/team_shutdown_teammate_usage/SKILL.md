---
name: team_shutdown_teammate_usage
description: Shutdown a teammate by agentId. Use when a teammate's task is complete to free up resources. Always provide a reason for shutdown.
---

# Skill: team_shutdown_teammate_usage

## Purpose
Efficient usage of the tool team_shutdown_teammate given the tools hardcoded constraints.

## Input Limits

| Limit | Value | Behavior |
|-------|-------|----------|
| `agentId` | No explicit limit | Must match an existing teammate |
| `reason` | Optional | Provide context for the shutdown |

## Provider-Request Limits (MessageBuilder)

| Limit | Value | Impact |
|-------|-------|--------|
| `DEFAULT_MAX_TOOL_RESULT_CHARS` | **8,000 chars** per tool result | Team results are capped at 8k before reaching the model |
| `DEFAULT_MAX_TOTAL_TEXT_BYTES` | **~6 MB** | Aggregate budget for all text in provider messages |

## Guiding Strategies

1. **Shutdown teammates when their task is complete** — Free up resources by shutting down teammates that are no longer needed.

2. **Provide a reason for shutdown** — This helps with debugging and understanding the team's workflow.

3. **Check team status before shutdown** — Use `team_status` to verify the teammate is still running before attempting to shutdown.

## Example Patterns

```
# Good: Clean shutdown
team_shutdown_teammate(
  agentId: "backend-reviewer",
  reason: "Review complete, findings delivered."
)

# Bad: Shutdown without checking status
team_shutdown_teammate(agentId: "unknown-agent")
```

## Related Limits
- See `tool-team-status` for checking team state
- See `tool-message-builder` for provider-request-level budget management
