---
name: team_cleanup_usage
description: Clean up the team runtime. Fails if teammates are still running. Use at the end of a session to clean up team resources after shutting down all teammates.
---

# Skill: team_cleanup_usage

## Purpose
Efficient usage of the tool team_cleanup given the tools hardcoded constraints.

## Input Limits

| Limit | Value | Behavior |
|-------|-------|----------|
| (none) | No input parameters | Simple cleanup tool |

## Provider-Request Limits (MessageBuilder)

| Limit | Value | Impact |
|-------|-------|--------|
| `DEFAULT_MAX_TOOL_RESULT_CHARS` | **8,000 chars** per tool result | Cleanup results are capped at 8k before reaching the model |
| `DEFAULT_MAX_TOTAL_TEXT_BYTES` | **~6 MB** | Aggregate budget for all text in provider messages |

## Guiding Strategies

1. **Shutdown all teammates before cleanup** — `team_cleanup` fails if teammates are still running. Use `team_shutdown_teammate` for each active teammate first.

2. **Use cleanup at the end of a session** — Clean up team resources when you're done with multi-agent collaboration.

3. **Check team status before cleanup** — Use `team_status` to identify remaining teammates.

## Example Patterns

```
# Good: Clean shutdown then cleanup
team_shutdown_teammate(agentId: "reviewer", reason: "Done")
team_shutdown_teammate(agentId: "researcher", reason: "Done")
team_cleanup()

# Bad: Cleanup with active teammates
team_cleanup()  // Will fail
```

## Related Limits
- See `tool-team-status` for checking team state
- See `tool-message-builder` for provider-request-level budget management
