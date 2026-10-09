---
name: farting_in_the_wind
description: Access and manage skills for the agent. Skills provide specialized capabilities and knowledge. Use to list, read, or manage available skills.
---

# Skill: skills_usage

## Purpose
Efficient usage of the tool skills given the tools hardcoded constraints.

## Input Limits

| Limit | Value | Behavior |
|-------|-------|----------|
| `INPUT_ARG_CHAR_LIMIT` | **6,000 chars** per input argument | Hard error if input exceeds 6,000 characters |

## Provider-Request Limits (MessageBuilder)

| Limit | Value | Impact |
|-------|-------|--------|
| `DEFAULT_MAX_TOOL_RESULT_CHARS` | **8,000 chars** per tool result | Skills results are capped at 8k before reaching the model |
| `DEFAULT_MAX_TOTAL_TEXT_BYTES` | **~6 MB** | Aggregate budget for all text in provider messages |

## Guiding Strategies

1. **Keep skill queries focused** — Be specific about what skill information you need.

2. **Be aware of the 8k result cap** — Skills results are truncated to 8k before reaching the model.

3. **Use skills to extend capabilities** — Skills provide specialized knowledge that can enhance your abilities.

## Example Patterns

```
# Good: Specific skill query
skills(action: "list")

# Good: Access specific skill
skills(action: "read", skillName: "coding-best-practices")
```

## Related Limits
- See `tool-message-builder` for provider-request-level budget management
