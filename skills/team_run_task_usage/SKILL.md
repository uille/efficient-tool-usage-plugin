---
name: team_run_task_usage
description: Route a delegated task to a teammate. Choose sync (wait) or async (run in background). Use for parallel or sequential task delegation to team members.
---

# Skill: team_run_task_usage

## Purpose
Efficient usage of the tool team_run_task given the tools hardcoded constraints.

## Input Limits

| Limit | Value | Behavior |
|-------|-------|----------|
| `agentId` | No explicit limit | Must match an existing teammate |
| `task` | No explicit limit | Be specific about expected outputs |
| `taskId` | Optional | Optional shared task list ID context |
| `runMode` | "sync" or "async" | "sync" blocks until completion; "async" returns immediately with runId |
| `continueConversation` | Boolean | If true, continue the teammate conversation; otherwise start fresh |

## Provider-Request Limits (MessageBuilder)

| Limit | Value | Impact |
|-------|-------|--------|
| `DEFAULT_MAX_TOOL_RESULT_CHARS` | **8,000 chars** per tool result | Run results are capped at 8k before reaching the model |
| `DEFAULT_MAX_ASSISTANT_TEXT_CHARS` | **200,000 chars** | Max assistant text content in provider messages |
| `DEFAULT_MAX_ASSISTANT_TOOL_MARKUP_CHARS` | **12,000 chars** | After 8 repeated tool calls, excess tool-call markup is truncated |
| `DEFAULT_MAX_TOTAL_TEXT_BYTES` | **~6 MB** | Aggregate budget for all text in provider messages |

## Context Window / Compaction Limits

| Limit | Value | Description |
|-------|-------|-------------|
| `FALLBACK_MANUAL_COMPACTION_MAX_INPUT_TOKENS` | **64,000 tokens** | Conservative input budget for manual compaction when model doesn't declare a context window |

## Guiding Strategies

1. **Use sync mode for dependent tasks** — When you need the result before proceeding, use `runMode: "sync"`.

2. **Use async mode for independent tasks** — When tasks can run in parallel, use `runMode: "async"` and collect results later with `team_await_runs`.

3. **Be aware of the 8k result cap** — Run results are truncated to 8k. Ask teammates to summarize their findings.

4. **Monitor compaction thresholds** — If your conversation approaches 64k tokens, consider manual compaction.

5. **Use `continueConversation: false` for fresh starts** — When a teammate needs a clean slate, set this to false.

6. **Batch async runs and await them together** — Spawn multiple async runs, then use `team_await_runs` to collect all results.

## Example Patterns

```
# Good: Sync task (wait for result)
team_run_task(
  agentId: "researcher",
  task: "Research the best authentication patterns for this project",
  runMode: "sync"
)

# Good: Async batch
team_run_task(agentId: "reviewer-1", task: "Review auth module", runMode: "async")
team_run_task(agentId: "reviewer-2", task: "Review API module", runMode: "async")
team_await_runs()  // Collect both results

# Good: Fresh start
team_run_task(
  agentId: "writer",
  task: "Write documentation for the new feature",
  runMode: "sync",
  continueConversation: false
)
```

## Related Limits
- See `tool-team-list-runs` for listing async runs
- See `tool-team-await-runs` for awaiting results
- See `tool-message-builder` for provider-request-level budget management
