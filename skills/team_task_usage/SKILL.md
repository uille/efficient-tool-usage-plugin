---
name: team_task_usage
description: Manage shared team tasks with action-specific payloads. Supports create, list, claim, complete, and block actions for team task coordination.
---

# Skill: team_task_usage

## Purpose
Efficient usage of the tool team_task given the tools hardcoded constraints.

## Input Limits

| Limit | Value | Behavior |
|-------|-------|----------|
| `title` | No explicit limit | Keep concise for readability |
| `description` | No explicit limit | Be specific and actionable |
| `dependsOn` | Array of task IDs | Define task dependencies |
| `assignee` | No explicit limit | Must match an existing teammate |
| `reason` | No explicit limit | Required for block action |
| `summary` | No explicit limit | Required for complete action |

## Provider-Request Limits (MessageBuilder)

| Limit | Value | Impact |
|-------|-------|--------|
| `DEFAULT_MAX_TOOL_RESULT_CHARS` | **8,000 chars** per tool result | Task results are capped at 8k before reaching the model |
| `DEFAULT_MAX_TOTAL_TEXT_BYTES` | **~6 MB** | Aggregate budget for all text in provider messages |

## Guiding Strategies

1. **Use actions appropriately** — Each action has specific required fields:
   - `create`: requires `title` and `description`, optional `dependsOn` and `assignee`
   - `list`: optional `status`, `assignee` filters
   - `claim`: requires `taskId`
   - `complete`: requires `taskId` and `summary`
   - `block`: requires `taskId` and `reason`

2. **Define dependencies with `dependsOn`** — Use task dependencies to ensure proper ordering of work.

3. **Filter task lists** — Use `status` and `assignee` filters when listing tasks to focus on relevant items.

4. **Provide detailed summaries on completion** — When completing tasks, include a thorough summary of what was accomplished.

5. **Block tasks with clear reasons** — When blocking tasks, explain why to help with debugging and resumption.

## Example Patterns

```
# Good: Create task with dependencies
team_task(
  action: "create",
  title: "Implement authentication",
  description: "Add JWT-based auth to the API",
  dependsOn: ["task-1"],
  assignee: "backend-reviewer"
)

# Good: List blocked tasks
team_task(action: "list", status: "blocked")

# Good: Complete with summary
team_task(
  action: "complete",
  taskId: "task-2",
  summary: "Implemented JWT auth with refresh tokens. Added tests in /src/auth.test.ts"
)

# Good: Block with reason
team_task(
  action: "block",
  taskId: "task-3",
  reason: "Waiting for API documentation from external team"
)
```

## Related Limits
- See `tool-team-status` for team state
- See `tool-message-builder` for provider-request-level budget management
