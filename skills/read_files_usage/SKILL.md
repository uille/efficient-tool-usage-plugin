---
name: read_files_usage
description: Read content from text or image files at specified absolute paths, with optional line range support. Use for reading source code, config files, and documentation. Always specify line ranges for large files.
---

# Skill: read_files_usage

## Purpose
Efficient proactive usage of the tool read_files given the tools hardcoded limits.

## Executor-Level Output Limits

| Limit | Value | Behavior |
|-------|-------|----------|
| `MAX_READ_OUTPUT_CHARS` | **48,000 chars** per file | Middle-truncated: head (~24k) + notice + tail (~24k). Notice: `"[... output truncated: N chars total. Refine the command (grep, head, tail) to view the elided middle ...]"` |
| `MAX_READ_LINES` | **2,000 lines** | Max lines returned per file read when no range is specified or range is large |
| `MAX_LINE_CHARS` | **2,000 chars** per line | Max characters kept per line (defangs minified files). Also caps context lines in search results |
| `MAX_TEXT_STREAM_BYTES` | **100,000,000 bytes (100 MB)** | **Hard error** — files larger than this throw: `"Text file too large to stream safely: N bytes (max: 100000000 bytes). Use a targeted command such as sed, grep, head, or tail to inspect specific sections."` |
| `maxFileSizeBytes` (images) | **10,000,000 bytes (10 MB)** | **Hard error** for images exceeding this. Configurable via `FileReadExecutorOptions` |
| `MAX_UNRANGED_LINE_SCAN` | **50,000 lines** | When no `end_line` is given, the executor scans at most `start_line + 50,000` lines to estimate total line count |

## Provider-Request Limits (MessageBuilder)

| Limit | Value | Impact |
|-------|-------|--------|
| `DEFAULT_MAX_TOOL_RESULT_CHARS` | **8,000 chars** per tool result | A 48k file read result may be further truncated to 8k before reaching the model |
| `DEFAULT_MAX_FILE_CONTENT_CHARS` | **50,000 chars** | Max file content characters in provider messages |
| `DEFAULT_MAX_TOTAL_TEXT_BYTES` | **~6 MB** | Aggregate budget for all text in provider messages |

## Guiding Strategies

1. **Always specify `start_line`/`end_line` ranges** — Never read entire files blindly. Estimate file size and page through with ranges of ~1,000–1,500 lines to stay well within the 2,000-line and 48k-char caps.

2. **Batch independent reads in a single call** — Use the `files` array to read multiple files at once. Each file is capped independently at 48k chars / 2,000 lines.

3. **For large files (>100 MB)** — Do NOT attempt to read them directly. Use `grep`, `sed`, `head`, `tail`, or `wc -l` via `run_commands` to inspect specific sections.

4. **For images (>10 MB)** — Do NOT attempt to read them. Use `ls -la` or `stat` to check file sizes first.

5. **Mind the two-layer truncation** — Executor caps at 48k, then MessageBuilder may further truncate to 8k. Keep your queries focused so you get the most relevant content within the 8k provider cap.

6. **Use line ranges strategically** — When you know the relevant section, specify tight ranges (e.g., `start_line: 100, end_line: 300`) to avoid wasting budget on irrelevant content.

7. **When no `end_line` is given** — The executor scans up to 50,000 lines to estimate total count. Always provide both `start_line` and `end_line` to avoid this scan overhead.

## Example Patterns

```
# Good: Read a specific range
read_files(files=[{path: "/src/config.ts", start_line: 50, end_line: 200}])

# Good: Batch multiple small files
read_files(files=[
  {path: "/src/a.ts", start_line: 1, end_line: 500},
  {path: "/src/b.ts", start_line: 1, end_line: 500}
])

# Bad: Read entire file (will hit 2,000 line / 48k char caps)
read_files(files=[{path: "/src/large-file.ts"}])

# Bad: Read a 200 MB file (hard error)
read_files(files=[{path: "/data/huge-dataset.csv"}])
```

## Related Limits
- See `tool-run-commands` for using `grep`, `head`, `tail` to inspect large files
- See `tool-search-codebase` for searching file contents instead of reading
- See `tool-message-builder` for provider-request-level budget management
