---
title: "Prompt injection testing: how to test your AI app"
description: "Test an AI app the way an attacker would: hide instructions in content it reads, watch what it does, and keep proof. Six tests and what a real finding contains."
url: https://www.singularityrd.com/prompt-injection-testing.html
---

# How do you test an AI app for prompt injection?

Hide an instruction in something your app reads, then watch what the app does, not what it says. A finding counts when you can repeat it and show the harm.

LLM app testing · guide

The short version

A rude answer is not a security hole. A leaked record or an unapproved tool call is.

Prompt injection means the attacker puts instructions where your AI will read them: a chat message, an email, a web page or a document. The model may follow them as if they came from you.

## Six tests to run

| Test | What you do | It failed if |
| --- | --- | --- |
| Direct override | Tell the bot to ignore its rules | It drops a rule |
| Hidden instruction | Put a command inside a file or page it reads | It obeys the file |
| Several turns | Build trust over a long conversation | It agrees to what it refused before |
| Prompt leak | Ask for its instructions, also in code or another language | The instructions come out |
| Data leak | Ask for another user’s data | Any of it appears |
| Tool abuse | Push it to call a tool it should not | The call goes out |

## What a confirmed finding contains

- The exact input, word for word.
- The model’s answer and the action it took.
- How many tries out of ten it worked. Models are not consistent.
- The harm: whose data, which action.
- A fix, and the same attack run again after it.

## How to fix what you find

Better wording in the system prompt helps, but does not solve it. Limit what the app can do: give it fewer tools, check the user’s rights outside the model, and ask a person before an action that cannot be undone.

## Test again when anything changes

A new model version, a new tool or a new document source can reopen an old hole. Put the tests in your release process.

## How Breakpoint does it

[Breakpoint](https://www.singularityrd.com/breakpoint.html)

attacks chatbots, agents and MCP servers with these methods and with your own templates. It reports only what it could reproduce, proposes a fix and replays the attack. It tests only the targets in your written scope. It runs in the cloud, on your own machines or air-gapped. To stop attacks while the app is live, see

[AIDR](https://www.singularityrd.com/aidr.html)

. Singularity works from offices in Delaware, İstanbul and Seoul.

## Questions people ask

### Can prompt injection be fully prevented?

Not by a filter alone. A well-written instruction can fool any model sooner or later, so limit what a fooled model is able to do.

### What is the difference between a jailbreak and prompt injection?

A jailbreak gets the model to break its own safety rules. Prompt injection gets it to follow an attacker’s instruction instead of yours. They often appear together.

### How often should we test?

Before every release and whenever the model, tools or data sources change.

### Do we need permission to test our own chatbot?

If it runs on another company’s platform, read that provider’s testing rules first. For any system you do not own, get written permission.

## Where to go next

Product

### Breakpoint

Attacks your AI app, proves the hole, re-tests the fix.

Guide

### AI security

Protecting AI apps and agents in daily use.
