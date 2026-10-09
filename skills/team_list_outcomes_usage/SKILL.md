---
name: team_list_outcomes_usage
description: List team outcomes. Use to check outcome status, verify sections are complete, or find outcomes before finalizing them.
---

# Skill: team_list_outcomes_usage

## Purpose
Efficient usage of the tool team_list_outcomes given the tools hardcoded constraints.

## Input Limits

| Limit | Value | Behavior |
|-------|-------|----------|
| (none) | No input parameters | Simple query tool |

## Provider-Request Limits (MessageBuilder)

| Limit | Value | Impact |
|-------|-------|--------|
| `DEFAULT_MAX_TOOL_RESULT_CHARS` | **8,000 chars** per tool result | Outcome lists are capped at 8k before reaching the model |
| `DEFAULT_MAX_TOTAL_TEXT_BYTES` | **~6 MB** | Aggregate budget for all text in provider messages |

## Guiding Strategies

1. **List outcomes to check status** — Use before finalizing to verify all sections are complete.

2. **Be aware of the 8k result cap** — If you have many outcomes, the list may be truncated.

## Example Patterns

```
# Good: Check all outcomes
team_list_outcomes()
```

## Related Limits
- See `tool-team-create-outcome` for creating outcomes
- See `tool-team-finalize-outcome` for finalizing outcomes
- See `tool-message-builder` for provider-request-level budget management
