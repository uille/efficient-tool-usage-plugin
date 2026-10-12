# Efficient tool usage guidelines

## Purpose

Efficient usage of the tool requires knowledge of their hardcoded constraints. Learning these limits by hitting them causes wasted request reply rounds and bloats context unnecesarily. Following the general and tool specific limits proactively when calling built in tools promotes efficient usage of context. Context is the most important work constraint!

## CRITICAL RULE!

Every tool call MUST be followed by ONE call to the tool related "{tool}_usage" postfixed skill. This skill returns the tool specific limits into the context. DO NOT call a tool BEFORE executing it's usage skill ONCE.

DO NOT call same tool usage skill multiple times, this also wastes context.

## Stepwise Conditioned tool execution

- Am I about execute a tool other than the "skills" tool?
    - Yes
        - Is the tool specific usage skill ('run_commands' tool -> 'run_commans_usage' skill) executed ONCE before?
            - Yes
                -> Proceed with tool call
            - No
                -> execute "{tool_name}_usage" skill and think on the results
                -> reset to start of decision tree
    - No
        -> "skills" tool does not have usage stragegies, execute tool


## General Input Limits

| Limit | Value | Behavior |
|-------|-------|----------|
| `INPUT_ARG_CHAR_LIMIT` | **6,000 chars** per input argument | Hard error if input exceeds 6,000 characters |

## General Output Limits (report of tool call results to context)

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
# Good: tools usage skill execution before first execution of said tool

execute skills "run_commands_usage"
execute run_commands 'echo "following guidelines!"'
execute run_commands 'ls -la "$(pwd)"

execute skills "search_codebase_usage"
execute search_codebase '.*class ThatClass'


# Bad: tool execution before usage skill execution

execute run_commands 'ls -la "$(pwd)"
execute skills "search_codebase_usage"

```