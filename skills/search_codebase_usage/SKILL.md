---
name: search_codebase_usage
description: Perform regex pattern searches across the codebase using ripgrep (rg). Use for finding code patterns, function definitions, class names, imports, etc. Narrow patterns beat broad ones.
---

# Skill: search_codebase_usage

## Purpose
Efficient usage of the tool search_codebase given the tools hardcoded constraints.

## Executor-Level Output Limits

| Limit | Value | Behavior |
|-------|-------|----------|
| `MAX_SEARCH_OUTPUT_CHARS` | **48,000 chars** per query | Middle-truncated: head + notice + tail. Notice: `"[... search output truncated: N chars total. Narrow the pattern or scope to view the elided matches ...]"` |
| `MAX_LINE_CHARS` | **2,000 chars** per line | Max characters kept per line in search results |
| `MAX_RG_STDOUT_CHARS` | **10,485,760 chars (10 MB)** | Cap on buffered `rg --json` stdout to prevent OOM from single-line match events |

## Provider-Request Limits (MessageBuilder)

| Limit | Value | Impact |
|-------|-------|--------|
| `DEFAULT_MAX_TOOL_RESULT_CHARS` | **8,000 chars** per tool result | A 48k search result may be further truncated to 8k before reaching the model |
| `DEFAULT_MAX_TOTAL_TEXT_BYTES` | **~6 MB** | Aggregate budget for all text in provider messages |

## Guiding Strategies

1. **Narrow patterns beat broad ones** — Use specific regex patterns rather than catch-all searches. Avoid patterns like `.*` or overly generic terms.

2. **Use multiple targeted searches instead of one broad search** — If you need to find multiple things, run separate searches with specific patterns. This prevents any single search from hitting the 48k cap.

3. **Scope searches to specific directories or file types** — When possible, limit search scope to relevant directories or file extensions to reduce result volume.

4. **Batch independent searches in a single call** — Use the `queries` array to run multiple searches at once. Each query is capped independently at 48k chars.

5. **Mind the two-layer truncation** — Executor caps at 48k, then MessageBuilder may further truncate to 8k. Keep patterns specific so the 8k provider cap still contains useful results.

6. **If results are truncated, refine your pattern** — When you see the truncation notice, narrow your regex pattern, add more specific context, or search a smaller scope.

7. **Avoid searching binary files or generated directories** — Exclude `node_modules`, `dist`, `build`, `.git`, and other non-source directories to keep results relevant and within limits.

## Example Patterns

```
# Good: Specific pattern in specific files
search_codebase(queries=["function parseConfig\\(", "class UserService extends"])

# Good: Multiple targeted searches
search_codebase(queries=[
  "TODO: implement.*auth",
  "FIXME:.*memory.*leak",
  "export.*interface.*Config"
])

# Bad: Overly broad pattern
search_codebase(queries=[".*"])

# Bad: Single massive search that will hit 48k cap
search_codebase(queries=["class"])
```

## Related Limits
- See `tool-read-files` for reading files after finding relevant matches
- See `tool-message-builder` for provider-request-level budget management
