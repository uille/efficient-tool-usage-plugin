---
name: team_create_outcome_usage
description: Create a converged team outcome. Use for significant deliverables, project milestones, or decisions that require structured documentation with required sections.
---

# Skill: team_create_outcome_usage

## Purpose
Efficient usage of the tool team_create_outcome given the tools hardcoded constraints.

## Input Limits

| Limit | Value | Behavior |
|-------|-------|----------|
| `title` | No explicit limit | Keep concise and descriptive |
| `requiredSections` | Array (default: ["current_state", "boundary_analysis", "interface_proposal"]) | Required sections for finalization gate |

## Provider-Request Limits (MessageBuilder)

| Limit | Value | Impact |
|-------|-------|--------|
| `DEFAULT_MAX_TOOL_RESULT_CHARS` | **8,000 chars** per tool result | Outcome results are capped at 8k before reaching the model |
| `DEFAULT_MAX_TOTAL_TEXT_BYTES` | **~6 MB** | Aggregate budget for all text in provider messages |

## Guiding Strategies

1. **Define clear required sections** — Specify the sections needed for your outcome's finalization gate.

2. **Use descriptive titles** — Titles should clearly identify the outcome's purpose.

3. **Create outcomes for significant deliverables** — Use outcomes for major project milestones or decisions.

## Example Patterns

```
# Good: Specific outcome
team_create_outcome(
  title: "Authentication System Design",
  requiredSections: ["current_state", "boundary_analysis", "interface_proposal"]
)

# Bad: Vague outcome
team_create_outcome(title: "Something")
```

## Related Limits
- See `tool-team-attach-outcome-fragment` for adding content
- See `tool-message-builder` for provider-request-level budget management
