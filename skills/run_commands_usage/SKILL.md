---
name: run_commands_usage
description: Execute shell commands in a sandboxed environment. Use for running grep, find, git, and other CLI tools. Always pipe output through grep/head/tail to stay within limits.
---

# Skill: run_commands_usage

## Purpose
Efficient usage of the tool run_commands given the tools hardcoded constraints.

## Executor-Level Output Limits

| Limit | Value | Behavior |
|-------|-------|----------|
| `MAX_COMMAND_OUTPUT_CHARS` | **48,000 chars** | Middle-truncated: head (~24k) + notice + tail (~24k). Notice: `"[... output truncated: N chars total. Refine the command (grep, head, tail) to view the elided middle ...]"` |
| `RUN_COMMAND_QUERY_PREVIEW_LIMIT` | **200 chars** | The command echoed in the tool result's `query` field is truncated to 200 chars with a notice |
| `MAX_DETACHED_LOG_BYTES` | **10,485,760 bytes (10 MB)** | Max size for detached command log files |

## Provider-Request Limits (MessageBuilder)

| Limit | Value | Impact |
|-------|-------|--------|
| `DEFAULT_MAX_TOOL_RESULT_CHARS` | **8,000 chars** per tool result | A 48k command result may be further truncated to 8k before reaching the model |
| `DEFAULT_MAX_TOTAL_TEXT_BYTES` | **~6 MB** | Aggregate budget for all text in provider messages |

## Terminal/Host-Level Limits (VS Code specific)

| Limit | Value | Description |
|-------|-------|-------------|
| `MAX_FULL_OUTPUT_SIZE` | **1,048,576 bytes (1 MB)** | Maximum size for terminal `fullOutput` storage (memory protection) |
| `MAX_UNRETRIEVED_LINES` | **500 lines** | Maximum lines returned from `getUnretrievedOutput` |
| `TRUNCATE_KEEP_LINES` | **100 lines** | Lines to keep at start/end when truncating unretrieved output |

## Hook Process Limits

| Limit | Value | Description |
|-------|-------|-------------|
| `MAX_HOOK_OUTPUT_SIZE` | **1,048,576 bytes (1 MB)** | Maximum total output (stdout + stderr combined) from hook processes |

## Guiding Strategies

1. **Pipe through `grep`, `head`, `tail` to extract only what you need** — Never dump full outputs. Use commands like:
   - `grep -n "pattern" file.ts | head -50`
   - `find . -name "*.ts" | head -20`
   - `wc -l **/*.ts` (for line counts)

2. **Use `wc -l`, `wc -c`, `du -sh` to estimate file sizes before reading** — This helps you plan appropriate line ranges for `read_files`.

3. **Use `grep -c` to count matches before fetching them** — If a pattern matches 10,000 files, you don't want to dump all results.

4. **Split large operations into smaller commands** — Instead of one command that produces 50k chars, run 3–4 targeted commands that each produce <8k chars.

5. **For file listing, limit results** — Use `find . -type f -name "*.ts" | head -30` instead of `find . -type f -name "*.ts"`.

6. **For git operations, limit output** — Use `git log --oneline -20` instead of `git log`, `git diff --stat` instead of full diffs.

7. **Use `ls -la` to check file sizes** — Before attempting to read a file, verify it's under the 100 MB text / 10 MB image limits.

8. **Be aware of the query preview limit** — Commands longer than 200 chars will be truncated in the result's `query` field. Keep commands concise.

## Example Patterns

```
# Good: Count matches first
run_commands(commands=["grep -r 'TODO' --include='*.ts' src/ | wc -l"])

# Good: Get first 20 matches
run_commands(commands=["grep -rn 'parseConfig' --include='*.ts' src/ | head -20"])

# Good: List files with size info
run_commands(commands=["ls -la src/utils/*.ts"])

# Good: Git log with limit
run_commands(commands=["git log --oneline -10"])

# Bad: Dump everything
run_commands(commands=["grep -r 'TODO' --include='*.ts' src/"])

# Bad: Unbounded find
run_commands(commands=["find . -type f -name '*.ts'"])
```

## Related Limits
- See `tool-read-files` for reading files after identifying them
- See `tool-message-builder` for provider-request-level budget management
