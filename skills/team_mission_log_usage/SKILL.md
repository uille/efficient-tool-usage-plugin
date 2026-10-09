---
name: team_mission_log_usage
description: Append a mission log update for your team. Use to track progress, handoffs, blocks, decisions, completions, and errors with evidence and next actions.
---

# Skill: team_mission_log_usage

## Purpose
Efficient usage of the tool team_mission_log given the tools hardcoded constraints.

## Input Limits

| Limit | Value | Behavior |
|-------|-------|----------|
| `kind` | Required | One of: "progress", "handoff", "blocked", "decision", "done", "error" |
| `summary` | Required | Update summary |
| `taskId` | Optional | Optional task ID context |
| `evidence` | Optional array | Evidence links/snippets |
| `nextAction` | Optional | Planned next step |

## Provider-Request Limits (MessageBuilder)

| Limit | Value | Impact |
|-------|-------|--------|
| `DEFAULT_MAX_TOOL_RESULT_CHARS` | **8,000 chars** per tool result | Log results are capped at 8k before reaching the model |
| `DEFAULT_MAX_TOTAL_TEXT_BYTES` | **~6 MB** | Aggregate budget for all text in provider messages |

## Guiding Strategies

1. **Use appropriate log kinds** — Match the kind to the event:
   - `progress`: Regular work updates
   - `handoff`: Passing work to another teammate
   - `blocked`: When work is blocked
   - `decision`: Important decisions made
   - `done`: Task completion
   - `error`: Errors encountered

2. **Include evidence when available** — Add links or snippets that support your log entry.

3. **Plan next actions** — Include `nextAction` to guide future work.

4. **Be aware of the 8k result cap** — Log results are truncated to 8k.

## Example Patterns

```
# Good: Progress with evidence
team_mission_log(
  kind: "progress",
  summary: "Implemented JWT authentication",
  evidence: ["/src/auth.ts", "test output: all 12 tests passing"],
  nextAction: "Add refresh token logic"
)

# Good: Blocked with reason
team_mission_log(
  kind: "blocked",
  summary: "Waiting for API documentation",
  nextAction: "Follow up with external team"
)
```

## Related Limits
- See `tool-team-status` for team state
- See `tool-message-builder` for provider-request-level budget management
