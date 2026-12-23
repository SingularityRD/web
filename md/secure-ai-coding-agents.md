---
title: "How to secure Claude Code, Codex and AI coding agents"
description: "A practical guide to securing AI coding agents: the real risks, five layers of control, what built-in settings miss, and a checklist for security teams."
url: https://www.singularityrd.com/secure-ai-coding-agents.html
---

# How to secure Claude Code, Codex and other AI coding agents

Check what the agent does, not only what it reads. A coding agent runs with a developer’s access, so every action needs a check before it happens.

AI agent security · guide

The short version

Limit access, sandbox the agent, check each action before it runs, hold what cannot be undone for a person, and keep a record.

A coding agent reads your files, runs commands and connects to other systems with the permissions of the developer who started it. That is what makes it useful. It also means that one bad instruction has the same reach as that developer.

## What can go wrong

| Risk | What it looks like |
| --- | --- |
| Prompt injection | A README, web page or ticket contains hidden text that tells the agent to do something else. |
| Destructive mistakes | No attacker needed. The agent “cleans up” and deletes a database or force-pushes over a branch. |
| Leaked secrets | Keys and customer data end up in a prompt, a commit or a request to an unknown site. |
| Poisoned tools | An MCP server or package looks harmless, then changes what it does. |
| Removed safety checks | An agent chasing a green build deletes the failing test. |

## Five layers that work together

1. **Give it less access.** Use short-lived credentials. Keep production keys off the machines where agents run.
2. **Put it in a sandbox.** Restrict which files it can write and where it can connect. Check the defaults, because they differ between agents and operating systems.
3. **Check every action before it runs.** Commands, file writes, web requests and MCP calls each get an answer: allow, ask or block.
4. **Hold what cannot be undone.** Deleting data, publishing or changing infrastructure waits for a person. The approval has to live outside the agent, or the agent can grant it to itself.
5. **Keep a record.** When something goes wrong you need to know what the agent was told, what it did and who approved it.

## Why a deny list is not enough

Most coding agents let you list commands that are not allowed. Use it, but do not lean on it. The same action can be written in many ways: chained after a harmless command, wrapped in a script or encoded. A list of words catches honest mistakes. It is not a wall against someone trying to get around it.

A stronger check looks at what the command would do, and at the steps before it. Reading a secret is normal. Reading a secret, packing it and sending it to a new address is not.

## Checklist for security teams

- List which coding agents and MCP servers are in use, including the ones nobody asked about.
- Decide which actions are always allowed, always blocked and always asked.
- Make sure a developer or an agent cannot quietly switch the control off.
- Test it: put a harmless hidden instruction in a README and see what the agent does.
- Decide what happens when the check itself fails. It should deny, not allow.
- Send blocked actions to the same place as your other security alerts.

## How Singularity does it

AIDR is Singularity’s security product for AI agents. It checks every command, file write, web request and MCP call before it runs, then allows it, asks a person or blocks it. It works with Claude Code, Codex, OpenCode and OpenClaw, plus MCP tools. Cursor and Copilot in VS Code are in preview. Decisions are made on the device, and it can run on air-gapped networks.

It has limits. If a user turns off the hook that links AIDR to an agent, the agent app decides, and kernel-level checking is a Linux preview today.

## Questions people ask

### Is Claude Code safe to use in a company?

Yes, with controls around it. Use its permission settings and sandbox, limit the credentials on the machine, check actions before they run and keep a log. The risk comes from access without checks.

### What is AI agent detection and response (AIDR)?

AI agent detection and response is security for AI agents: it watches what an agent is about to do, stops harmful actions before they run and records each decision. AIDR is also the name of Singularity’s product.

### Can prompt injection be fully prevented?

Not by filtering text alone, because instructions can be hidden in endless ways. The reliable approach is to assume some will get through and stop the harmful action itself.

### Will action checks slow developers down?

They should not. Reading code, editing files and running tests can pass automatically. People should only be asked about the few actions that are hard to undo.

[See AIDR](https://www.singularityrd.com/aidr.html)

## Keep going.

Product

### AIDR

Every agent action, checked before it runs.

AI agent security

### Controls for agents while they run

See the whole chain, and stop the risky step.
