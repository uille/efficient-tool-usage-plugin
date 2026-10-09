---
name: editor_usage
description: Edit files by specifying old_text and new_text for targeted replacements. Also supports creating new files and inserting/appending content. Use for precise, line-level file edits.
---

# Skill: editor_usage

## Purpose
Efficient usage of the tool editor given the tools hardcoded constraints.

## Input Limits (Hard Errors)

| Limit | Value | Behavior |
|-------|-------|----------|
| `INPUT_ARG_CHAR_LIMIT` | **6,000 chars** per `old_text`/`new_text` | **Hard error**: `"Editor input too large: old_text/new_text was N characters, exceeding the recommended limit of 6000. Split the edit into smaller tool calls..."` |
| `SUBAGENT_TOOL_NAME_MAX_LENGTH` | **64 chars** | Tool names are sanitized and trimmed to 64 chars |

## Provider-Request Limits (MessageBuilder)

| Limit | Value | Impact |
|-------|-------|--------|
| `DEFAULT_MAX_TOOL_RESULT_CHARS` | **8,000 chars** per tool result | Editor results are capped at 8k before reaching the model |
| `DEFAULT_MAX_ASSISTANT_TOOL_MARKUP_CHARS` | **12,000 chars** | After 8 repeated tool calls, excess tool-call markup is truncated |
| `DEFAULT_MAX_TOTAL_TEXT_BYTES` | **~6 MB** | Aggregate budget for all text in provider messages |

## Guiding Strategies

1. **Keep `old_text` and `new_text` under 6,000 chars each** — Split large edits into multiple sequential calls. Each call handles a small, focused change.

2. **Use the smallest possible `old_text` for precision** — Match only the exact lines you want to replace. Include enough context to be unique but not so much that you approach the 6k limit.

3. **Split multi-file edits into sequential calls** — Never try to edit multiple files or large regions in a single call. Process one file/region at a time.

4. **For large file modifications, read first, then edit in chunks** — Read the relevant section with `read_files`, plan your edits, then apply them in small batches.

5. **Use insert mode for adding content** — When adding new code, use the insert action with a small `old_text` (like a comment or empty line) rather than replacing large blocks.

6. **Avoid replacing entire functions or classes** — Instead, replace specific methods or lines within them. This keeps `old_text` small and precise.

7. **Be aware of repeated tool call markup** — After 8 repeated tool calls, excess markup is truncated (12k char threshold). Space out similar operations or batch them differently.

## Example Patterns

```
# Good: Small, precise replacement
editor(path="/src/auth.ts", old_text="function login(user, pass) {", new_text="function login(user: string, pass: string): Promise<User> {")

# Good: Insert new code block
editor(path="/src/utils.ts", old_text="// TODO: add helper functions", new_text="// Helper functions\nexport function formatDate(d: Date): string {\n  return d.toISOString()\n}", insert_line: 1)

# Bad: Large old_text (will hit 6k hard error)
editor(path="/src/large.ts", old_text="<entire-file-content>", new_text="<modified-file-content>")

# Bad: Multi-file edit in one call
editor(path="/src/a.ts", old_text="...", new_text="...")  // then another for /src/b.ts
```

## Related Limits
- See `tool-read-files` for reading files before editing
- See `tool-message-builder` for provider-request-level budget management
