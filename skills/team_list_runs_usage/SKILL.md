---
name: team_list_runs_usage
description: List teammate runs started with team_run_task in async mode, including live activity/progress fields when available. Use to monitor active runs, filter by status or agent.
---

# Skill: team_list_runs_usage

## Purpose
Efficient usage of the tool team_list_runs given the tools hardcoded constraints.

## Input Limits

| Limit | Value | Behavior |
|-------|-------|----------|
| `status` | Optional filter | Filter by: "queued", "running", "completed", "failed", "cancelled", "interrupted" |
| `agentId` | Optional filter | Filter by teammate ID |
| `includeCompleted` | Boolean (default true) | Include completed/failed runs |

## Provider-Request Limits (MessageBuilder)

| Limit | Value | Impact |
|-------|-------|--------|
| `DEFAULT_MAX_TOOL_RESULT_CHARS` | **8,000 chars** per tool result | Run lists are capped at 8k before reaching the model |
| `DEFAULT_MAX_TOTAL_TEXT_BYTES` | **~6 MB** | Aggregate budget for all text in provider messages |

## Guiding Strategies

1. **Filter by status to focus on active runs** — Use `status: "running"` to see only active runs.

2. **Filter by agentId to check specific teammates** — Use `agentId` to monitor a particular teammate's runs.

3. **Set `includeCompleted: false` for active runs only** — When you only care about ongoing work.

4. **Be aware of the 8k result cap** — If you have many runs, the list may be truncated. Filter more specifically.

## Example Patterns

```
# Good: List active runs
team_list_runs(status: "running")

# Good: Check specific teammate
team_list_runs(agentId: "researcher", includeCompleted: false)

# Good: List all runs
team_list_runs()
```

## Related Limits
- See `tool-team-run-task` for running tasks
- See `tool-team-await-runs` for awaiting results
- See `tool-message-builder` for provider-request-level budget management
