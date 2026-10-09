---
name: apply_patch_usage
description: Apply a patch to a file. This is an alternative to the editor tool — do not enable both at the same time. Use when you need to apply diff-style patches to files.
---

# Skill: apply_patch_usage

## Purpose
Efficient usage of the tool apply_patch given the tools hardcoded constraints.

## Input Limits

| Limit | Value | Behavior |
|-------|-------|----------|
| `INPUT_ARG_CHAR_LIMIT` | **6,000 chars** per patch content | Hard error if patch exceeds 6,000 characters |

## Provider-Request Limits (MessageBuilder)

| Limit | Value | Impact |
|-------|-------|--------|
| `DEFAULT_MAX_TOOL_RESULT_CHARS` | **8,000 chars** per tool result | Patch results are capped at 8k before reaching the model |
| `DEFAULT_MAX_ASSISTANT_TOOL_MARKUP_CHARS` | **12,000 chars** | After 8 repeated tool calls, excess tool-call markup is truncated |
| `DEFAULT_MAX_TOTAL_TEXT_BYTES` | **~6 MB** | Aggregate budget for all text in provider messages |

## Guiding Strategies

1. **Keep patches small and focused** — Split large changes into multiple patch calls, each handling a specific section.

2. **Use the smallest possible patch** — Match only the exact lines you want to change, similar to the `editor` tool.

3. **Be aware of the 6k char limit** — Patch content exceeding 6,000 chars will cause a hard error. Split into smaller patches.

4. **Apply patches sequentially** — Process one file/region at a time.

## Example Patterns

```
# Good: Small focused patch
apply_patch(path="/src/auth.ts", patch="@@ -10,3 +10,4 @@\n function login(user, pass) {\n+  validateInput(user);\n   return authenticate(user, pass);\n }")

# Bad: Large patch (will hit 6k hard error)
apply_patch(path="/src/large.ts", patch="<entire-file-diff>")
```

## Related Limits
- See `tool-editor` for the alternative editing approach
- See `tool-message-builder` for provider-request-level budget management
