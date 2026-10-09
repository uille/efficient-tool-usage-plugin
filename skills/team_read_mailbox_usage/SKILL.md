---
name: team_read_mailbox_usage
description: Read the current agent mailbox. Use to check new messages from teammates or review full message history. Default reads only unread messages.
---

# Skill: team_read_mailbox_usage

## Purpose
Efficient usage of the tool team_read_mailbox given the tools hardcoded constraints.

## Input Limits

| Limit | Value | Behavior |
|-------|-------|----------|
| `unreadOnly` | Boolean (default true) | Only unread messages for read action |

## Provider-Request Limits (MessageBuilder)

| Limit | Value | Impact |
|-------|-------|--------|
| `DEFAULT_MAX_TOOL_RESULT_CHARS` | **8,000 chars** per tool result | Mailbox results are capped at 8k before reaching the model |
| `DEFAULT_MAX_TOTAL_TEXT_BYTES` | **~6 MB** | Aggregate budget for all text in provider messages |

## Guiding Strategies

1. **Read unread messages first** — Use `unreadOnly: true` (default) to focus on new messages.

2. **Read all messages when catching up** — Use `unreadOnly: false` to see the full message history.

3. **Be aware of the 8k result cap** — If you have many messages, the mailbox may be truncated. Read unread first, then process.

## Example Patterns

```
# Good: Check new messages
team_read_mailbox(unreadOnly: true)

# Good: Full history
team_read_mailbox(unreadOnly: false)
```

## Related Limits
- See `tool-team-send-message` for sending messages
- See `tool-message-builder` for provider-request-level budget management
