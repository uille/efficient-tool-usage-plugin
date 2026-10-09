---
name: efficient_tool_usage
description: explanation of overall tool implementation specific constraints and strategy for efficient proactive tool usage
---

# Skill: efficient_tool_usage

## Purpose

Tools have hardcoded limits and required strategies for efficient usage which are documented in their corresponding usage skill. Without executing the skill first, you will not have access to this critical information, leading to:

- Exceeding limits and triggering truncation or hard errors
- Wasted turns discovering limits by hitting them
- Suboptimal usage patterns that could have been avoided

### The Rule in Plain English

## DO NOT invoke ANY tool, before you have first executed its corresponding usage skill using the `skills` tool ONCE. This is a mandatory prerequisite — not optional.

Whenever about to run a tool check the following list:

> **STEP 1**: Check whether the matching usage skill has been executed before running tools 
> **STEP 2**: If the tool usage skill has not been executed, execute the matching skill via `skills(skill: "tool_name_usage")`
> **STEP 3**: Thinks on the skill output
> **STEP 4**: Then and only then, invoke the actual tool
~                                                                 
