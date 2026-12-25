---
title: "Claude Code security: block dangerous commands for a team"
description: "Use deny rules, managed settings and PreToolUse hooks to stop dangerous commands in Claude Code. What each one does, what a simple hook misses, and a checklist."
url: https://www.singularityrd.com/claude-code-security.html
---

# How do you stop Claude Code from running dangerous commands?

Combine three controls: deny rules, settings your company manages centrally, and a PreToolUse hook that checks each action before it runs. Then cover what a simple hook misses.

Coding agent security · guide

The short version

A hook that searches for “rm -rf” is a good start. It will not catch the same command hidden inside another one.

A coding agent works with the permissions of the developer who started it. One wrong step can delete a database or push secrets to a public repository. Most of the time it is an honest mistake, not an attack.

## What Claude Code gives you

| Control | What it does | Good for |
| --- | --- | --- |
| Permission rules | Allow, ask or deny a tool or command | Clear, known cases |
| Managed settings | Rules set by the company, not the user | The same policy on every laptop |
| PreToolUse hook | Your own check before each tool call | Logic that a rule cannot express |

According to the [Claude Code documentation](https://code.claude.com/docs/en/hooks-guide), a PreToolUse hook runs before the permission mode is checked. A hook that answers “deny” blocks the call even with permission prompts switched off. Administrators can also allow only managed hooks. Details change, so check the documentation for your version.

## What a simple hook misses

- **Disguise.** The dangerous part can be encoded, or hidden in a script the agent wrote a minute ago.
- **Chains.** Reading a key is fine. Sending a web request is fine. Doing both is a leak.
- **Other tools.** A database can also be deleted through an MCP tool, with no shell command at all.
- **Other agents.** A Claude Code hook does not cover Codex or OpenCode.
- **Poisoned text.** A README can tell the agent what to do next.

## A checklist for your team

1. Put the policy in managed settings, not in each project.
2. Deny production credentials on developer machines.
3. Ask a person before deleting, publishing, deploying or force-pushing.
4. Block changes to the security settings themselves.
5. Decide what happens when the check fails. Safe means no.
6. Keep a log the agent cannot edit.

## Where AIDR fits

[Singularity AIDR](https://www.singularityrd.com/aidr.html)

does this for a whole company. It checks every action of Claude Code, Codex, OpenCode, OpenClaw and MCP tools before it runs. It decodes hidden commands, judges several steps as one chain and denies the call if its own check fails. Approval is given outside the agent, by a person. It runs in the cloud, on your servers or air-gapped. Singularity works from offices in Delaware, İstanbul and Seoul.

Claude Code is a product of Anthropic. Singularity is not affiliated with Anthropic.

## Questions people ask

### Is Claude Code safe to use at work?

It can be, with limits. Keep production credentials away from it, set the policy centrally and require a person for actions that cannot be undone.

### Is a PreToolUse hook enough?

It is a strong starting point for one agent and known commands. It needs extra work for hidden commands, multi-step leaks, MCP tools and other agents.

### Can the agent switch the protection off?

It may try, by editing settings or scripts. Managed settings help, and the protection should block and record any change to itself.

### Will checking every action slow developers down?

Ordinary reads, edits and tests should pass without a question. Only risky steps should wait for a person.

## Where to go next

Product

### AIDR

Every agent action, checked before it runs.

Guide

### Securing AI coding agents

Real risks, five layers of control and a checklist.
