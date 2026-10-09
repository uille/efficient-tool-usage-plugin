---
name: team_send_message_usage
description: Send a mailbox message to a specific teammate. Use for direct, actionable communication with clear subjects and task context.
---

# Skill: team_send_message_usage

## Purpose
Efficient usage of the tool team_send_message given the tools hardcoded constraints.

## Input Limits

| Limit | Value | Behavior |
|-------|-------|----------|
| `toAgentId` | No explicit limit | Must match an existing teammate |
| `subject` | No explicit limit | Keep concise |
| `body` | No explicit limit | Be specific and actionable |
| `taskId` | Optional | Optional task ID context |

## Provider-Request Limits (MessageBuilder)

| Limit | Value | Impact |
|-------|-------|--------|
| `DEFAULT_MAX_TOOL_RESULT_CHARS` | **8,000 chars** per tool result | Message results are capped at 8k before reaching the model |
| `DEFAULT_MAX_TOTAL_TEXT_BYTES` | **~6 MB** | Aggregate budget for all text in provider messages |

## Guiding Strategies

1. **Keep messages concise and actionable** — Teammates process messages sequentially. Be clear about what you need.

2. **Include task context with `taskId`** — This helps teammates understand the context of your message.

3. **Use clear subjects** — Subjects should summarize the message content for quick scanning.

4. **Be aware of the 8k result cap** — Message results are truncated to 8k.

## Example Patterns

```
# Good: Clear, actionable message
team_send_message(
  toAgentId: "reviewer",
  subject: "Auth module review needed",
  body: "Please review /src/auth.ts for security issues. Focus on token handling.",
  taskId: "task-123"
)

# Bad: Vague message
team_send_message(
  toAgentId: "reviewer",
  subject: "Review",
  body: "Look at the code"
)
```

## Related Limits
- See `tool-team-read-mailbox` for reading messages
- See `tool-message-builder` for provider-request-level budget management
