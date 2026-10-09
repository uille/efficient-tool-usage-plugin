---
name: message_builder_usage
description: Reference for provider-request-level limits enforced by the MessageBuilder before sending messages to the model. These limits apply to ALL tools and are the second layer of truncation after executor-level limits.
---

# Skill: message_builder_usage

## Purpose
Efficient usage of the tool message_builder given the tools hardcoded constraints.

## Key Limits

| Limit | Default Value | Description |
|-------|---------------|-------------|
| `DEFAULT_MAX_TOOL_RESULT_CHARS` | **8,000 chars** | Per-tool-result truncation when building provider messages. Applies to all tool results (including MCP/custom). Middle-cut with `"...[truncated N chars]..."` marker. |
| `DEFAULT_MAX_FILE_CONTENT_CHARS` | **50,000 chars** | Max file content characters in provider messages. |
| `DEFAULT_MAX_TOTAL_TEXT_BYTES` | **6,000,000 bytes (~6 MB)** | Aggregate budget for all text in provider messages. When exceeded, tool results and assistant text are truncated proportionally. |
| `DEFAULT_MAX_ASSISTANT_TEXT_CHARS` | **200,000 chars** | Max assistant text content in provider messages. |
| `DEFAULT_MAX_ASSISTANT_TOOL_MARKUP_CHARS` | **12,000 chars** | Repeated tool-call markup threshold — after 8 repeated tool calls, excess markup is truncated. |
| `DEFAULT_MIN_OUTDATED_REWRITE_BYTES` | **65,536 bytes (64 KB)** | Batch stale-read rewrites to avoid breaking provider prefix caches. Set to 0 for eager rewriting. |
| `MIN_TOTAL_BUDGET_TOOL_RESULT_BYTES` | **2,000 bytes** | Minimum bytes retained per tool result during budget truncation. |
| `MIN_TOTAL_BUDGET_ASSISTANT_TEXT_BYTES` | **40,000 bytes** | Minimum bytes retained for assistant text during budget truncation. |

## Environment Variable Overrides

| Variable | Purpose |
|----------|---------|
| `CLINE_MESSAGE_BUILDER_MAX_TOOL_RESULT_CHARS` | Override per-result cap |
| `CLINE_MESSAGE_BUILDER_MAX_TOTAL_TEXT_BYTES` | Override aggregate budget |
| `CLINE_MESSAGE_BUILDER_MIN_OUTDATED_REWRITE_BYTES` | Override batch threshold (0 = eager, "disable"/"Infinity" = rollback) |

## Two-Layer Truncation Architecture

1. **Executor-level** (first layer): Tools enforce per-tool caps (48k for commands/searches/reads)
2. **MessageBuilder-level** (second layer): Tighter per-result cap (8k) when building provider messages

This means a 48k command result may be further truncated to 8k before reaching the model.

## Guiding Strategies

1. **Plan queries to stay within 8k per tool result** — Since the MessageBuilder will truncate to 8k, there's no point in getting more than ~8k of useful content per tool call.

2. **Manage the 6MB total budget** — If you're making many tool calls, be aware that the aggregate text budget is ~6MB. Prioritize the most important results.

3. **Use the truncation notices** — All truncation preserves head + tail with informative notices. Use these to refine queries rather than retrying.

4. **After 8 repeated tool calls** — Excess tool-call markup is truncated at 12k chars. Vary your tool usage or batch operations differently.

5. **Hard errors vs truncation** — File size limits (100 MB text, 10 MB images) and editor input limits (6k chars) are hard errors — the tool fails rather than truncating.

## Truncation Markers

| Type | Marker |
|------|--------|
| Default truncation | `...[truncated N chars]...` |
| Budget truncation | `...[truncated N chars to fit provider request budget]...` |
| Assistant text truncation | `...[assistant text truncated: omitted N chars]...` |
| Assistant text budget truncation | `...[assistant text truncated: omitted N chars to fit provider request budget]...` |
| Assistant tool markup truncation | `...[assistant text truncated: omitted N chars due to repeated tool-call markup]...` |

## Related Skills
- See `tool-read-files` for executor-level file read limits
- See `tool-search-codebase` for executor-level search limits
- See `tool-run-commands` for executor-level command limits
- See `tool-editor` for input argument limits
