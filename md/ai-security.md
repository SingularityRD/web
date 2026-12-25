---
title: "AI security: agent risks, controls and tools compared"
description: "AI security protects models and agents from prompt injection, data leaks and harmful actions. Risks, controls, and AIDR, Lakera and Prompt Security compared."
url: https://www.singularityrd.com/ai-security.html
---

# What is AI security, and which tools do it?

AI security protects the AI tools and agents a company uses from being tricked, leaking data or doing harm.

AI agent security · guide

The short version

Guard three things: what goes into the AI, what instructions reach it, and what it does. The last one matters most.

[Türkçe oku](https://www.singularityrd.com/yapay-zeka-guvenligi.html)

[한국어로 읽기](https://www.singularityrd.com/ko-ai-agent-security.html)

AI used to write answers. Now agents delete files, run commands and send mail. A wrong answer is annoying. A wrong action stops production.

## The five risks

| Risk | What it looks like | First control |
| --- | --- | --- |
| Prompt injection | Hidden text in a mail, page or file steers the agent | Treat outside text as data; check actions before they run |
| Data leaks | Staff paste a customer list into a chat site | Mask personal data in the browser |
| Too much power | The agent has every permission its user has | Least privilege; a person approves what cannot be undone |
| Shadow AI | Tools and personal accounts IT never saw | Build an inventory first |
| Poisoned tools | A harmless MCP server changes what it does | Allow list; approve again when it changes |

## Two ways to stop prompt injection

Screen the text.

Read prompts, answers and tool output, and block what looks like an attack. This catches a lot, but wording is endless.

Check the action.

Assume the agent will be fooled one day, and judge each command, file write and web request just before it runs. The two work best together.

## AI security tools compared

|   | Lakera (Check Point) | Prompt Security (SentinelOne) | Singularity AIDR |
| --- | --- | --- | --- |
| Main idea | Screens prompts, answers and tool messages through an API | Finds AI use, redacts data and puts a gateway in front of MCP servers | Checks each agent action before it runs, and masks data in the browser |
| Best fit | Teams building their own AI application | Companies already on SentinelOne | Coding agents and staff using AI chat sites |
| Runs on your servers | Yes, self-hosted option | Yes, on-premises version | Yes, or cloud, or air-gapped |
| Source | [Lakera docs](https://docs.lakera.ai/guard) | [SentinelOne](https://www.sentinelone.com/press/sentinelone-brings-ai-security-to-on-premise-regulated-sovereign-self-hosted-and-airgapped-environments/) | [AIDR page](https://www.singularityrd.com/aidr.html) |

Building a chatbot for customers? Start with a screening API. Running coding agents such as Claude Code or Codex on developer laptops? Start with action control.

Facts about other vendors come from their own public pages, linked above, as read in December 2026. Products change, so confirm with the vendor. All names belong to their owners. Singularity is not affiliated with any of them.

## How Singularity does it

[AIDR](https://www.singularityrd.com/aidr.html)

checks every action of Claude Code, Codex, OpenCode, OpenClaw and MCP tools before it runs. Safe work passes, harmful steps stop and irreversible ones wait for a person. Cursor and VS Code Copilot are in preview. Names, ID numbers, IBANs and keys are masked before they leave the browser. It runs in the cloud or on your own servers, where no data is sent to us. Singularity has offices in Delaware, İstanbul and Seoul.

## Questions people ask

### What is the difference between AI security and AI for security?

AI security protects the AI you use. AI for security uses AI to catch attacks, as an agentic SOC does. Most companies need both.

### Can prompt injection be fully prevented?

No method can promise that today. The damage can be prevented: if every action is checked before it runs, a fooled agent cannot take the harmful step.

### What is a good alternative to Lakera or Prompt Security?

It depends on what you protect. For your own AI application, a screening API fits well. For coding agents and staff using AI chat sites, look at tools that check actions and mask data, such as Singularity AIDR.

### Does AI security work on an air-gapped network?

Some products do. AIDR runs on your own servers or air-gapped networks with a signed offline package.

## Where to go next

Product

### AIDR

Every agent action, checked before it runs.

Guide

### Securing AI coding agents

Five layers of control and a checklist.
