---
name: team_finalize_outcome_usage
description: Finalize one outcome. Use when all required sections are complete and reviewed. Ensures outcomes meet quality standards before finalization.
---

# Skill: team_finalize_outcome_usage

## Purpose
Efficient usage of the tool team_finalize_outcome given the tools hardcoded constraints.

## Input Limits

| Limit | Value | Behavior |
|-------|-------|----------|
| `outcomeId` | No explicit limit | Must match an existing outcome |

## Provider-Request Limits (MessageBuilder)

| Limit | Value | Impact |
|-------|-------|--------|
| `DEFAULT_MAX_TOOL_RESULT_CHARS` | **8,000 chars** per tool result | Finalize results are capped at 8k before reaching the model |
| `DEFAULT_MAX_TOTAL_TEXT_BYTES` | **~6 MB** | Aggregate budget for all text in provider messages |

## Guiding Strategies

1. **Finalize only when all sections are complete** — Ensure all required sections have been reviewed and approved.

2. **Check outcome status before finalizing** — Use `team_list_outcomes` to verify the outcome is ready.

3. **Be aware of the 8k result cap** — Finalize results are truncated to 8k.

## Example Patterns

```
# Good: Finalize after review
team_finalize_outcome(outcomeId: "outcome-123")

# Bad: Finalize incomplete outcome
team_finalize_outcome(outcomeId: "outcome-incomplete")
```

## Related Limits
- See `tool-team-create-outcome` for creating outcomes
- See `tool-team-list-outcomes` for listing outcomes
- See `tool-message-builder` for provider-request-level budget management
