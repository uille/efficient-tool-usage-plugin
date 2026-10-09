---
name: submit_and_exit_usage
description: Submit and exit the session with a summary of the investigation, steps taken, and resolution status. Use when a task is complete and you need to report results with evidence.
---

# Skill: submit_and_exit_usage

## Purpose
Efficient usage of the tool submit_and_exit given the tools hardcoded constraints.

## Input Limits

| Limit | Value | Behavior |
|-------|-------|----------|
| `summary` | Min 10 chars | Summarization of investigation, steps, and resolution. Must include concrete evidence from tool output |
| `verified` | Boolean | True if requirements are met with concrete evidence; False if stuck or unable to resolve |

## Provider-Request Limits (MessageBuilder)

| Limit | Value | Impact |
|-------|-------|--------|
| `DEFAULT_MAX_TOOL_RESULT_CHARS` | **8,000 chars** per tool result | Submit results are capped at 8k before reaching the model |
| `DEFAULT_MAX_TOTAL_TEXT_BYTES` | **~6 MB** | Aggregate budget for all text in provider messages |

## Guiding Strategies

1. **Verify by execution, not assumption** — Before setting `verified: true`, you must have observed evidence in tool output that your solution works:
   - Run tests and include passing output
   - Confirm required files exist at expected paths
   - Read output back as evidence

2. **Include concrete evidence in summary** — Reference specific tool outputs, test results, and file contents.

3. **Set `verified: false` if stuck** — If you cannot obtain evidence that requirements are met, set false rather than guessing.

4. **Keep summary concise but complete** — The summary must be at least 10 characters and cover all requirements.

## Example Patterns

```
# Good: Verified submission
submit_and_exit(
  summary: "Implemented JWT authentication. All 12 tests passing in /src/auth.test.ts. Files created: /src/auth.ts, /src/auth.test.ts. Verified by running: npm test — output shows 12/12 passing.",
  verified: true
)

# Good: Unable to verify
submit_and_exit(
  summary: "Attempted to implement auth module but encountered dependency issues. Tests fail due to missing external service. Cannot verify without API access.",
  verified: false
)

# Bad: Assumption without evidence
submit_and_exit(
  summary: "I think the auth module works.",
  verified: true
)
```

## Related Limits
- See `tool-message-builder` for provider-request-level budget management
