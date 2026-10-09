---
name: team_attach_outcome_fragment_usage
description: Attach a fragment to an outcome section. Use when building converged team outcomes by adding content to specific sections like current_state, boundary_analysis, or interface_proposal.
---

# Skill: team_attach_outcome_fragment_usage

## Purpose
Efficient usage of the tool team_attach_outcome_fragment given the tools hardcoded constraints.

## Input Limits

| Limit | Value | Behavior |
|-------|-------|----------|
| `outcomeId` | No explicit limit | Must match an existing outcome |
| `section` | No explicit limit | Must match a required section of the outcome |
| `sourceRunId` | Optional | Optional source run ID |
| `content` | No explicit limit | Section fragment content |

## Provider-Request Limits (MessageBuilder)

| Limit | Value | Impact |
|-------|-------|--------|
| `DEFAULT_MAX_TOOL_RESULT_CHARS` | **8,000 chars** per tool result | Fragment results are capped at 8k before reaching the model |
| `DEFAULT_MAX_TOTAL_TEXT_BYTES` | **~6 MB** | Aggregate budget for all text in provider messages |

## Guiding Strategies

1. **Attach focused fragments** — Each fragment should cover one specific aspect of the section.

2. **Reference source runs when applicable** — Include `sourceRunId` to trace content back to its origin.

3. **Be aware of the 8k result cap** — Fragment results are truncated to 8k.

## Example Patterns

```
# Good: Focused fragment
team_attach_outcome_fragment(
  outcomeId: "outcome-123",
  section: "current_state",
  content: "The current auth system uses session cookies with 24h expiry.",
  sourceRunId: "run-abc"
)

# Bad: Overly broad fragment
team_attach_outcome_fragment(
  outcomeId: "outcome-123",
  section: "current_state",
  content: "<entire-system-documentation>"
)
```

## Related Limits
- See `tool-team-create-outcome` for creating outcomes
- See `tool-team-review-outcome-fragment` for reviewing fragments
- See `tool-message-builder` for provider-request-level budget management
