---
name: team_broadcast_usage
description: Broadcast a message to all teammates. Use sparingly when all teammates need the same information. Prefer direct messages for teammate-specific updates.
---

# Skill: team_broadcast_usage

## Purpose
Efficient usage of the tool team_broadcast given the tools hardcoded constraints.

## Input Limits

| Limit | Value | Behavior |
|-------|-------|----------|
| `subject` | No explicit limit | Keep concise |
| `body` | No explicit limit | Be specific and actionable |
| `taskId` | Optional | Optional task ID context |

## Provider-Request Limits (MessageBuilder)

| Limit | Value | Impact |
|-------|-------|--------|
| `DEFAULT_MAX_TOOL_RESULT_CHARS` | **8,000 chars** per tool result | Broadcast results are capped at 8k before reaching the model |
| `DEFAULT_MAX_TOTAL_TEXT_BYTES` | **~6 MB** | Aggregate budget for all text in provider messages |

## Guiding Strategies

1. **Use broadcasts sparingly** — Only broadcast when all teammates need the information. Prefer direct messages for teammate-specific updates.

2. **Keep broadcast messages concise** — All teammates receive the message. Be clear and to the point.

3. **Include task context with `taskId`** — This helps teammates understand the context.

4. **Be aware of the 8k result cap** — Broadcast results are truncated to 8k.

## Example Patterns

```
# Good: Important update for all
team_broadcast(
  subject: "API spec changed",
  body: "The authentication endpoint now requires OAuth2. Update /src/auth.ts accordingly.",
  taskId: "task-123"
)

# Bad: Overly detailed broadcast
team_broadcast(
  subject: "Update",
  body: "<very long detailed explanation that should be a direct message>"
)
```

## Related Limits
- See `tool-team-send-message` for direct messages
- See `tool-message-builder` for provider-request-level budget management
