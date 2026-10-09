---
name: fetch_web_content_usage
description: Fetch content from URLs and analyze them using provided prompts. Supports multiple URLs in a single call. Use when you need to retrieve and extract information from web pages or documentation.
---

# Skill: fetch_web_content_usage

## Purpose
Efficient usage of the tool fetch_web_content given the tools hardcoded constraints.

## Input Limits

| Limit | Value | Behavior |
|-------|-------|----------|
| `INPUT_ARG_CHAR_LIMIT` | **6,000 chars** per `prompt` | Hard error if prompt exceeds 6,000 characters |

## Provider-Request Limits (MessageBuilder)

| Limit | Value | Impact |
|-------|-------|--------|
| `DEFAULT_MAX_TOOL_RESULT_CHARS` | **8,000 chars** per tool result | Web fetch results are capped at 8k before reaching the model |
| `DEFAULT_MAX_TOTAL_TEXT_BYTES` | **~6 MB** | Aggregate budget for all text in provider messages |

## Guiding Strategies

1. **Keep prompts concise and focused** — Write specific, targeted prompts rather than verbose instructions. Each prompt is capped at 6,000 chars.

2. **Batch independent URL fetches in a single call** — Use the `requests` array to fetch multiple URLs at once. This reduces round-trips.

3. **For large web pages, use specific prompts** — Instead of "read this page", use "extract the API endpoints from this documentation" or "list the function signatures in this file".

4. **Be aware of the 8k result cap** — Web fetch results may be truncated to 8k before reaching the model. If you need more content, make multiple calls with different prompts targeting different sections.

5. **For API documentation or long pages, target specific sections** — Use prompts like "find the authentication section" or "extract the type definitions" to get focused results within the 8k cap.

6. **Avoid fetching very large binary files** — Use `curl -I` or `wget --spider` via `run_commands` to check file sizes before fetching.

## Example Patterns

```
# Good: Multiple URLs with focused prompts
fetch_web_content(requests=[
  {url: "https://docs.example.com/api", prompt: "List all API endpoints and their methods"},
  {url: "https://docs.example.com/auth", prompt: "Extract authentication flow steps"}
])

# Good: Specific extraction
fetch_web_content(requests=[
  {url: "https://example.com/readme.md", prompt: "Extract the installation instructions"}
])

# Bad: Overly broad prompt
fetch_web_content(requests=[
  {url: "https://example.com/docs", prompt: "Read and summarize everything on this page"}
])
```

## Related Limits
- See `tool-message-builder` for provider-request-level budget management
