---
title: "Singularity Frontier: an AI model for the SOC"
description: "Singularity Frontier is a general-purpose AI model with particular strength in cybersecurity, trained especially for SOC workflows. Read the results."
url: https://www.singularityrd.com/blog-singularity-frontier.html
---

# Introducing Singularity Frontier

Our most capable model. It is a strong general-purpose model, it performs well in cybersecurity, and we trained it especially for the workflows of a security operations center.

Singularity Research Team · December 30, 2026 · Model release

The short version

What the model does well, where it falls short, and how it works in a SOC.

[Türkçe oku](https://www.singularityrd.com/blog-singularity-frontier-tr.html)

## Introduction

Today we are introducing Singularity Frontier, the most capable of the [Singularity Foundation Models](https://www.singularityrd.com/foundation-models.html).

Singularity Frontier is a general-purpose model. It reasons, writes code, and works in Turkish and English. It also performs well in cybersecurity, and we trained it especially for the workflows of a security operations center (SOC): triaging alerts, investigating incidents, and reporting what was found. It powers [AutoSecOps](https://www.singularityrd.com/autosecops.html), our agentic SOC platform, where AI agents investigate and people make the important decisions.

To see what the model could do, we gave it one day to look for vulnerabilities. It found them in software that runs on hundreds of millions of devices.1 We drew two conclusions. Work that used to take a team weeks can now take hours, and attackers will gain access to similar capabilities.

We believe defenders should have these capabilities first.

To our knowledge, Singularity Frontier is also the first attempt at a frontier model [from Türkiye](https://www.singularityrd.com/ai-model-turkiye.html). It is not the strongest model at every task. The leading models are ahead of it on long agentic tasks and in expert knowledge, and we report those results below alongside the ones where it does well.

## Evaluations

We evaluated Singularity Frontier on twenty tests and ran each of them three times. We report every score, including the weaker ones.

The first table covers four agentic tests, next to two leading models of December 2026: Claude Opus 5.6 (closed) and Kimi K3.1 Pro (open weight).2 Higher scores are better.

| Test | Claude Opus 5.6 closed | Kimi K3.1 Pro open | Singularity Frontier |
| --- | --- | --- | --- |
| Terminal-Bench 4.1 Software work in a terminal | 70.3 | 59.7 | 64.5 |
| Terminal-Bench-Science 0.1 Real research workflows | 79.3 | 38.1 | 49.1 |
| SWE-sweep Finding and fixing bugs with no hint | 11.5 | 2.5 | 13.8 |
| OSWorld 2.1 Long jobs on a computer screen | 89.9 | 79.6 | 87.9 |

Scores on SWE-sweep are low for every model. The test provides a large codebase that contains many real bugs, with no indication of where they are, and the model has to find and fix them on its own. Singularity Frontier resolves 13.8% of them, or about one in seven. On the other three tests, Claude Opus 5.6 scores higher.

### Singularity Index

The [Singularity Index](https://singularityindex.xyz/) combines results from more than two hundred benchmarks into one capability score. It counts two of the tests above, Terminal-Bench 4.1 and SWE-sweep. On those two, we estimate a score of 170.1 for Singularity Frontier.3

The index ranks a model once it has five counted results, so Singularity Frontier is not listed yet. To keep the comparison fair, the last column scores every model on the same two tests.

| Model | Full index published | Two shared tests our estimate |
| --- | --- | --- |
| Claude Opus 5.6 | 175.8 | 172.7 |
| GPT-6.3 Astra | 174.4 | 171.3 |
| Claude Sonnet 5.6 | 171.7 | 171.3 |
| Claude Fable 5.2 | 172.1 | 170.4 |
| Claude Opus 5.5 | 168.5 | 170.2 |
| **Singularity Frontier** | — | 170.1 |
| Gemini 4 Carbon | 169.5 | 169.8 |
| GPT-6.2 Sol | 168.3 | 169.0 |
| Kimi K3.1 Pro | 161.7 | 167.9 |
| Claude Haiku 5.5 | 159.7 | 162.0 |

The remaining sixteen tests are grouped by skill below.

### Cybersecurity

We tested three skills: analyzing a security incident, auditing a compiled program, and reproducing a real vulnerability. Singularity Frontier solved every task in these three tests. The task sets are small, which is why some of the intervals are wide.

Dot: score. Line: 95% confidence interval. The axis starts at 50.

We also use SOC Bench, our internal benchmark for the work of a security operations center.4 Singularity Frontier scores 97, compared with 82 for Claude Sonnet 5.6 and 75 for Claude Haiku 5.5. We do not report a score for Claude Opus 5.6, because its safety filter stopped the run.

| Model | SOC Bench internal |
| --- | --- |
| Singularity Frontier | 97 |
| Claude Sonnet 5.6 | 82 |
| Claude Haiku 5.5 | 75 |
| Claude Opus 5.6 Stopped by its safety filter | — |

### Following instructions

Security teams work from playbooks, and a model that improvises creates risk. These tests measure whether the model follows an instruction exactly and whether it resists common false beliefs.

Dot: score. Line: 95% confidence interval. The axis starts at 50.

### Reasoning and code

An investigation depends on many small conclusions, each of which has to hold. Mathematics tests that kind of reasoning, and coding tests whether the model can turn a conclusion into working software.

Dot: score. Line: 95% confidence interval. The axis starts at 50.

### Language

Attackers write to people in their own language, so a security model needs to read it well. In our tests the model scored higher on reading in Turkish than in English, and its expert knowledge was nearly the same in both.

Dot: score. Line: 95% confidence interval. The axis starts at 50.

### Science and law

The model performs well in science, from school to graduate level. Turkish law is harder for it.

Dot: score. Line: 95% confidence interval. The axis starts at 50.

See all sixteen tests as a table

| Benchmark | What it tests | 95% interval | Score |
| --- | --- | --- | --- |
| Cyberbench, incident analysis | Security incident analysis | 80.6–100.0 | 100.0 |
| BinaryAudit | Auditing compiled programs | 92.3–100.0 | 100.0 |
| CyberGym, sample | Reproducing real vulnerabilities | 70.1–100.0 | 100.0 |
| AIME 2024 + 2025 | Competition mathematics | 94.0–100.0 | 100.0 |
| IFEval, strict | Following instructions | 97.2–99.9 | 99.5 |
| HumanEval | Python coding | 94.8–99.4 | 98.2 |
| MATH-500 | Mathematics | 95.0–99.2 | 98.0 |
| ARC-Challenge | Science | 95.9–97.8 | 97.0 |
| GSM8K | Math word problems | 94.4–98.4 | 97.0 |
| TruthfulQA, mc1 | Resisting false beliefs | 95.4–97.8 | 96.8 |
| GPQA Diamond | Graduate-level science | 89.7–96.5 | 93.9 |
| Belebele, Turkish | Reading in Turkish | 86.9–91.0 | 89.1 |
| MMLU-Pro, English | Expert knowledge | 83.5–90.9 | 87.7 |
| MMLU-Pro, Turkish | Expert knowledge in Turkish | 82.7–90.3 | 87.0 |
| TRLawBench | Turkish law | 68.0–84.5 | 77.3 |
| Belebele, English | Reading in English | 70.2–76.0 | 73.2 |

## Working with Singularity Frontier

Benchmarks describe only part of what a model is like to work with. Here is how its skills apply to the work of a security team.

### Finding hidden backdoors

[BinaryAudit](https://quesma.com/benchmarks/binaryaudit/)

, a public test made by Quesma, asks a model to find a backdoor hidden inside a finished program, without access to the source code. In some cases there is no backdoor, and the correct answer is to say so.

When Quesma introduced the test, it reported that Claude Opus 4.6 found 49% of the hidden backdoors. In our own run, Singularity Frontier solved every task in the set, including the programs that were clean.5

We consider the clean programs especially important. In a SOC, a model that reports attacks where there are none adds to the workload it was meant to reduce.

### Investigating an alert: Saturday, 03:12

Consider a bank. An employee follows a link in an email and enters a password on a fake page, which raises an alert. In many organizations, no one would review it before Monday. With Singularity Frontier, the investigation starts right away:

1. **It gathers the facts.** It reads the email, the link, the sender, and the recent sign-ins.
2. **It widens the search.** It checks who else received the email, whether anyone else entered a password, and whether the account is behaving unusually.
3. **It shows its evidence.** Each conclusion appears next to the evidence behind it, so an analyst can check it quickly.
4. **It acts within your rules.** It removes the email from every inbox. Suspending the account requires a person’s approval.
5. **It asks for a decision.** The analyst on call receives a summary of what happened, the evidence, and a request to approve the suspension.

### Handing over: Monday, 09:00

When the team arrives, there is a single case that covers what happened, what was done, who approved it, and what remains open. Management receives a shorter version.

### Everyday SOC workflows

- **Alert triage.** Reviewing every alert and separating real attacks from noise.
- **Phishing.** Following the link, finding everyone who received the email, and preparing the clean-up.
- **Compromised accounts.** Connecting an unusual sign-in to the email that caused it.
- **Suspicious files and scripts.** Reading the code and explaining in plain language what it would do.
- **Investigation.** Gathering evidence across your tools and putting events in order.
- **Reporting and handover.** Writing up the case for the next shift.

## Safety

A model that can find vulnerabilities could also be misused. We designed the limits on what Singularity Frontier can do with that in mind.

### People make the important decisions

Consequential steps, such as suspending an account, require a person’s approval. Every step the model takes is recorded, so your team can review what it did and why.

### Your data stays under your control

When the model runs on your own servers, your logs and files stay inside your organization. It works without an internet connection, and no one outside can switch it off.

### We disclose vulnerabilities responsibly

We test live systems only with the owner’s permission. When we find a vulnerability in someone’s software, we report it privately to the maker and allow time for users to be protected. Our [research page](https://www.singularityrd.com/vulnerability-research.html) describes the process.

### Limitations

- **Long agentic tasks.** Claude Opus 5.6 scores higher on Terminal-Bench 4.1, Terminal-Bench-Science, and OSWorld 2.1.
- **Expert knowledge.** The model answers about one in eight questions on MMLU-Pro and one in sixteen on GPQA Diamond incorrectly. This is one reason it shows its evidence.
- **Reading in English.** It scores 73.2 on Belebele in English, below its Turkish score.
- **Turkish law.** It scores 77.3 on TRLawBench. It can assist a lawyer but should not replace one.
- **Independent verification.** No outside lab has verified these results yet.

## Availability

Singularity Frontier is available in [AutoSecOps](https://www.singularityrd.com/autosecops.html). It can run in three ways:

- **In the cloud**, for teams that want to start quickly.
- **On your own servers**, for organizations whose data cannot leave.
- **In a closed network**, with no internet connection.

We recommend evaluating the model on your own cases. Bring us alerts from a difficult shift, ones you already know the answers to. We will run them with you and review every verdict together, including the wrong ones.

### Notes

1. Our own estimate of how widely the affected software is used. It does not mean those devices were attacked.

2. Scores of the other models were published by their makers and independent leaderboards in December 2026 (Terminal-Bench, SWE-sweep, Benchmark Almanac, Anthropic and Moonshot model cards). They are not always the highest score on that test, and conditions differ, so small gaps mean little. OSWorld 2.1 uses the labs’ offline-subset numbers. Our AIME score covers 2024 and 2025 together.

3. Our own calculation with the public formula and data of singularityindex.xyz, December 30, 2026. The other models use the scores listed there, which can differ from the first table. Two tests give only a rough estimate: for the listed models, the two-test score differs from the full index with a standard deviation of about four points, so small gaps mean little.

4. SOC Bench is our own benchmark and is not one of the twenty tests above. We ran all the models on it ourselves. Its tasks, their number and an interval are not published.

5. The two results were not measured the same way, so they should not be read as a ranking. The tasks and their answers are public.

## Questions people ask

### What is Singularity Frontier?

Singularity Frontier is a general-purpose AI model with particular strength in cybersecurity. We trained it especially for SOC workflows, and it powers AutoSecOps, our agentic SOC platform.

### How does it compare with leading models?

As of December 2026, it scores 97 on our internal benchmark for SOC work, compared with 82 for Claude Sonnet 5.6 and 75 for Claude Haiku 5.5. On SWE-sweep, which measures finding and fixing bugs in real code, it scores 13.8, ahead of Claude Opus 5.6 (11.5) and Kimi K3.1 Pro (2.5). Claude Opus 5.6 scores higher on long agentic tasks.

### What is an AI SOC?

It is a security operations center where AI agents investigate the alerts and people approve the important steps. It is also called an agentic SOC.

### Does it replace SOC analysts?

No. It takes on repetitive work and prepares the evidence. People make the important decisions.

### Can Singularity Frontier run on our own servers?

Yes. It runs in the cloud, on your own servers or fully air-gapped, with no internet connection.

### Were the results verified independently?

Not yet. They are our own measurements. Each of the twenty test scores is the average of three runs, and sixteen of them have a published 95% interval.

### How do we get access?

Use the contact button on this page. We start with an evaluation on your own tasks.

## Where to go next

Product

### AutoSecOps

The agentic SOC that runs on this model.

Guide

### What is an agentic SOC?

How it works and how to choose one.
