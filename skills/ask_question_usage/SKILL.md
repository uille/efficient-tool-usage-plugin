---
name: ask_question_usage
description: Ask the user a question for clarifying or gathering information needed to complete the task. Use when you need user input to proceed, with 2-5 actionable options.
---

# Skill: ask_question_usage

## Purpose
Efficient usage of the tool ask_question given the tools hardcoded constraints.

## Input Limits

| Limit | Value | Behavior |
|-------|-------|----------|
| `question` | No explicit char limit | Keep concise for better UX |
| `options` | 2–5 items, each min 1 char | Array of user-selectable answer options |

## Provider-Request Limits (MessageBuilder)

| Limit | Value | Impact |
|-------|-------|--------|
| `DEFAULT_MAX_TOOL_RESULT_CHARS` | **8,000 chars** per tool result | User responses are capped at 8k before reaching the model |
| `DEFAULT_MAX_TOTAL_TEXT_BYTES` | **~6 MB** | Aggregate budget for all text in provider messages |

## Guiding Strategies

1. **Keep questions concise and specific** — Ask one question at a time with clear, focused options.

2. **Provide 2–5 actionable options** — Never include empty options. Make options mutually exclusive and comprehensive.

3. **Use open-ended questions sparingly** — Prefer multiple-choice when possible for faster resolution.

4. **Be aware of the 8k result cap** — User responses are capped at 8k. If you need detailed input, break your question into smaller parts.

## Example Patterns

```
# Good: Clear options
ask_question(
  question: "Which environment should I deploy to?",
  options: ["dev", "staging", "production"]
)

# Good: Technical clarification
ask_question(
  question: "Should I use TypeScript or JavaScript for the new module?",
  options: ["TypeScript", "JavaScript", "Both (mixed)"]
)

# Bad: Too many options
ask_question(
  question: "Which framework?",
  options: ["React", "Vue", "Angular", "Svelte", "Solid", "Preact", "Lit"]
)
```

## Related Limits
- See `tool-message-builder` for provider-request-level budget management
