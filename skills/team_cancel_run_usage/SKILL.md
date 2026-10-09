---
name: team_cancel_run_usage
description: Cancel one async teammate run. Use when a run is no longer needed to free up resources. Always check run status before canceling.
---

# Skill: team_cancel_run_usage

## Purpose
Efficient usage of the tool team_cancel_run given the tools hardcoded constraints.

## Input Limits

| Limit | Value | Behavior |
|-------|-------|----------|
| `runId` | No explicit limit | Must match an active async run |
| `reason` | Optional | Provide context for the cancellation |

## Provider-Request Limits (MessageBuilder)

| Limit | Value | Impact |
|-------|-------|--------|
| `DEFAULT_MAX_TOOL_RESULT_CHARS` | **8,000 chars** per tool result | Run results are capped at 8k before reaching the model |
| `DEFAULT_MAX_TOTAL_TEXT_BYTES` | **~6 MB** | Aggregate budget for all text in provider messages |

## Guiding Strategies

1. **Cancel runs that are no longer needed** — Free up resources by canceling async runs that have become irrelevant.

2. **Provide a reason for cancellation** — This helps with debugging and understanding the team's workflow.

3. **Check run status before canceling** — Use `team_list_runs` to verify the run is still active.

## Example Patterns

```
# Good: Cancel with reason
team_cancel_run(
  runId: "run-abc123",
  reason: "Task no longer needed after refactoring"
)

# Bad: Cancel without checking status
team_cancel_run(runId: "completed-run")
```

## Related Limits
- See `tool-team-list-runs` for listing runs
- See `tool-message-builder` for provider-request-level budget management
