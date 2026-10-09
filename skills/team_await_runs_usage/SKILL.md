---
name: team_await_runs_usage
description: Wait for async teammate runs. Provide runId to wait for one run, or omit it to wait for all active async runs. Uses a long timeout for legitimate teammate work.
---

# Skill: team_await_runs_usage

## Purpose
Efficient usage of the tool team_await_runs given the tools hardcoded constraints.

## Input Limits

| Limit | Value | Behavior |
|-------|-------|----------|
| `runId` | Optional | Specific run to await; omit to await all active async runs |

## Provider-Request Limits (MessageBuilder)

| Limit | Value | Impact |
|-------|-------|--------|
| `DEFAULT_MAX_TOOL_RESULT_CHARS` | **8,000 chars** per tool result | Run results are capped at 8k before reaching the model |
| `DEFAULT_MAX_ASSISTANT_TEXT_CHARS` | **200,000 chars** | Max assistant text content in provider messages |
| `DEFAULT_MAX_TOTAL_TEXT_BYTES` | **~6 MB** | Aggregate budget for all text in provider messages |

## Context Window / Compaction Limits

| Limit | Value | Description |
|-------|-------|-------------|
| `FALLBACK_MANUAL_COMPACTION_MAX_INPUT_TOKENS` | **64,000 tokens** | Conservative input budget for manual compaction when model doesn't declare a context window |

## Guiding Strategies

1. **Await specific runs when you know the runId** — Use `runId` to wait for a particular run.

2. **Await all active runs when collecting batch results** — Omit `runId` to wait for all active async runs.

3. **Be aware of the long timeout** — This tool uses a long timeout for legitimate teammate work. Don't assume failure if it takes time.

4. **Monitor compaction thresholds** — If your conversation approaches 64k tokens while awaiting, consider manual compaction.

5. **Be aware of the 8k result cap** — Awaited results are truncated to 8k. Ask teammates to summarize their findings.

## Example Patterns

```
# Good: Await specific run
team_await_runs(runId: "run-abc123")

# Good: Await all active runs
team_await_runs()
```

## Related Limits
- See `tool-team-run-task` for running tasks
- See `tool-team-list-runs` for listing runs
- See `tool-message-builder` for provider-request-level budget management
