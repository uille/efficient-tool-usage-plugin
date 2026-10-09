---
name: team_status_usage
description: Return a snapshot of team members, task counts, mailbox, and mission log stats. Use to understand current team state before major operations.
---

# Skill: team_status_usage

## Purpose
Efficient usage of the tool team_status given the tools hardcoded constraints.

## Input Limits

| Limit | Value | Behavior |
|-------|-------|----------|
| (none) | No input parameters | Simple query tool |

## Provider-Request Limits (MessageBuilder)

| Limit | Value | Impact |
|-------|-------|--------|
| `DEFAULT_MAX_TOOL_RESULT_CHARS` | **8,000 chars** per tool result | Status results are capped at 8k before reaching the model |
| `DEFAULT_MAX_TOTAL_TEXT_BYTES` | **~6 MB** | Aggregate budget for all text in provider messages |

## Guiding Strategies

1. **Check status before major operations** — Use `team_status` to understand the current team state before spawning, assigning, or shutting down teammates.

2. **Monitor task counts** — Track how many tasks are pending, in_progress, blocked, or completed to manage workflow.

3. **Use status to debug issues** — If a teammate seems unresponsive, check `team_status` to see if they're still active.

## Example Patterns

```
# Good: Check before assigning work
team_status()  // Then assign tasks based on current state

# Good: Debug unresponsive teammate
team_status()  // Check if "backend-reviewer" is still running
```

## Related Limits
- See `tool-team-task` for task management
- See `tool-message-builder` for provider-request-level budget management
