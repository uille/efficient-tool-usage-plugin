---
name: team_review_outcome_fragment_usage
description: Review one outcome fragment. Use to approve or reject fragments before finalizing outcomes. Reject with follow-up actions when needed.
---

# Skill: team_review_outcome_fragment_usage

## Purpose
Efficient usage of the tool team_review_outcome_fragment given the tools hardcoded constraints.

## Input Limits

| Limit | Value | Behavior |
|-------|-------|----------|
| `fragmentId` | No explicit limit | Must match an existing fragment |
| `approved` | Boolean | Review decision: true for approve, false for reject |

## Provider-Request Limits (MessageBuilder)

| Limit | Value | Impact |
|-------|-------|--------|
| `DEFAULT_MAX_TOOL_RESULT_CHARS` | **8,000 chars** per tool result | Review results are capped at 8k before reaching the model |
| `DEFAULT_MAX_TOTAL_TEXT_BYTES` | **~6 MB** | Aggregate budget for all text in provider messages |

## Guiding Strategies

1. **Review fragments before finalizing outcomes** — Ensure all fragments meet quality standards.

2. **Reject with follow-up actions** — When rejecting, plan a follow-up fragment with improved content.

3. **Be aware of the 8k result cap** — Review results are truncated to 8k.

## Example Patterns

```
# Good: Approve after review
team_review_outcome_fragment(
  fragmentId: "fragment-123",
  approved: true
)

# Good: Reject with plan
team_review_outcome_fragment(
  fragmentId: "fragment-123",
  approved: false
)
// Then attach an improved fragment
```

## Related Limits
- See `tool-team-attach-outcome-fragment` for attaching fragments
- See `tool-team-finalize-outcome` for finalizing outcomes
- See `tool-message-builder` for provider-request-level budget management
