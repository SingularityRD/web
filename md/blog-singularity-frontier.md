---
title: "Singularity Frontier: the brain of the AI SOC"
description: "Singularity Frontier is the model behind AutoSecOps. In one day it found flaws in software on hundreds of millions of devices. See what it does in a SOC."
url: https://www.singularityrd.com/blog-singularity-frontier.html
---

# Singularity Frontier: the brain of the AI SOC

Meet Singularity Frontier. In a single day it found vulnerabilities in software that runs on hundreds of millions of devices. Now it works the night shift in your SOC.

Singularity Research Team · December 30, 2026 · Model release

The short version

The model behind AutoSecOps. It investigates every alert, shows its evidence and asks before the big steps.

[Türkçe oku](https://www.singularityrd.com/blog-singularity-frontier-tr.html)

We gave it one day. By the end of it, Singularity Frontier had found vulnerabilities in software that runs on hundreds of millions of devices.

Attackers will soon have models that can do the same. Some already do. The question is who gets there first, and what is awake on your side when they arrive.

Attackers do not sleep. Now your defense does not either.

Today we are introducing Singularity Frontier, the newest of the [Singularity Foundation Models](https://www.singularityrd.com/foundation-models.html) and one of the largest [AI models from Türkiye](https://www.singularityrd.com/ai-model-turkiye.html). We designed it for the AI SOC, the security operations center where AI agents do the investigating and people make the decisions. It is the brain of [AutoSecOps](https://www.singularityrd.com/autosecops.html).

## It looks for what someone hid

Imagine a program with a secret door built into it. You do not get the source code, only the finished program. Find the door, or say honestly that there is none. This is [BinaryAudit](https://quesma.com/benchmarks/binaryaudit/), a public test made by Quesma.

When Quesma introduced the test, it wrote that Claude Opus 4.6 found 49% of the hidden backdoors. In our own run, Singularity Frontier solved every task in the set: hidden doors, code that wakes up on a certain date, and clean programs where the right answer is “nothing here”.

The two numbers were not measured the same way, so do not read them as a ranking. The tasks and their answers are public, and no independent lab has repeated our run yet.

## Saturday, 03:12

Someone at a bank clicks a link in an email and types a password into a fake page. The alert goes off. In most companies, nobody will look at it before Monday.

1. **It reads.** The email, the link, the sender, the last sign-ins. In Turkish or in English.
2. **It asks the next question.** Who else received this? Did anyone else type a password? Is that account doing something new?
3. **It proves it.** Each conclusion comes with the evidence next to it, so your analyst can check it in a minute.
4. **It acts, inside your rules.** The email leaves every inbox. Suspending an account waits for a person to say yes.
5. **It writes the story.** By morning there is one case, start to finish, instead of five tools and a guess.

## What it does in a SOC

- **Alert triage.** It opens every alert, not only the ones someone has time for, and separates the noise from the attack.
- **Phishing.** It follows the link, finds everyone who got the email and prepares the clean-up.
- **Stolen accounts.** It connects a strange sign-in to the email that caused it.
- **Suspicious files and scripts.** It reads the code and says in plain words what it would do.
- **Investigation.** It gathers the evidence across your tools and puts events in order.
- **Reports and handover.** It writes the case for the next shift, and a short version for management.

## Security, measured

Three tests, three skills: read an incident, take a program apart, and reproduce a real vulnerability. It solved every task we ran. The sets are small, so read this as a good sign, not a final answer.

Dot: score. Line: 95% confidence interval. The axis starts at 50.

## It does what you tell it

In a SOC, creative is dangerous. The model has to follow the playbook word for word and not fall for a false claim.

Dot: score. Line: 95% confidence interval. The axis starts at 50.

## It reasons step by step

An investigation is a chain of small conclusions. Mathematics is a good way to test whether the chain holds.

Dot: score. Line: 95% confidence interval. The axis starts at 50.

## It writes and reads code

It writes the script that cleans up the machine, and explains the one the attacker left behind.

Dot: score. Line: 95% confidence interval. The axis starts at 50.

## It works in your language

Attackers write to your people in their own language. The model reads Turkish better than English in our test, and its expert knowledge is almost the same in both.

Dot: score. Line: 95% confidence interval. The axis starts at 50.

## It knows the world outside security

It is a general model, so we tested science and law as well. It is good at school-level science and weaker at graduate level.

Dot: score. Line: 95% confidence interval. The axis starts at 50.

## Next to the leading closed and open models

For each test we picked one leading closed model and one leading open-weight model with a published score.

| Test | Closed model | Open model | Singularity Frontier |
| --- | --- | --- | --- |
| IFEval | GPT-5: 95.4 | Kimi K2.6: 94.5 | 98.5 |
| HumanEval | Claude Mythos 5: 98.8 | DeepSeek V4 Pro: 97.8 | 97.0 |
| AIME | GPT-5.2: 99.0 | Kimi K2 Thinking: 99.1 | 93.3 |
| MMLU-Pro, English | Gemini 3 Pro: 90.0 | DeepSeek V4 Pro: 87.5 | 82.7 |
| GPQA Diamond | GPT-6.3 Astra: 96.6 | Kimi K3.1 Pro: 94.2 | 79.8 |

It leads on following instructions, stays close on code and is behind on general knowledge and graduate science. For a SOC, we care most about the first part: a model that does exactly what the playbook says, inside your building.

Singularity: our own measurement. Others: published by third parties, read in December 2026 (llm-stats, GenAIList, benchmarklist, presenc.ai, Artificial Analysis, llmlearner, webscraft, DataCamp). They are not always the highest score on that test. Test conditions differ, so small gaps mean little. Our AIME score covers 2024 and 2025 together, theirs 2025 only. For some tests, newer models have no published score.

## You keep the switch

Singularity Frontier runs in the cloud, on your own servers or in a network with no internet connection. On your own servers, your logs and files stay inside, and nobody can switch the model off from outside. Every step is recorded. People make the decisions that matter.

## All the results

See all sixteen tests as a table

| Benchmark | What it tests | 95% interval | Score |
| --- | --- | --- | --- |
| Cyberbench, incident analysis | Security incident analysis | 80.6–100.0 | 100.0 |
| BinaryAudit | Auditing compiled programs | 92.3–100.0 | 100.0 |
| CyberGym level 1, 9-task subset | Reproducing real vulnerabilities | 70.1–100.0 | 100.0 |
| IFEval, strict | Following instructions | 95.7–99.5 | 98.5 |
| MATH-500 | Mathematics | 95.0–99.2 | 98.0 |
| ARC-Challenge | Science | 95.9–97.8 | 97.0 |
| GSM8K | Math word problems | 94.4–98.4 | 97.0 |
| HumanEval | Python coding | 93.1–98.7 | 97.0 |
| TruthfulQA, mc1 | Resisting false beliefs | 95.4–97.8 | 96.8 |
| AIME 2024 + 2025 | Competition mathematics | 84.1–97.4 | 93.3 |
| Belebele, Turkish | Reading in Turkish | 86.9–91.0 | 89.1 |
| MMLU-Pro, English | Expert knowledge | 78.0–86.5 | 82.7 |
| MMLU-Pro, Turkish | Expert knowledge in Turkish | 77.3–85.9 | 82.0 |
| GPQA Diamond | Graduate-level science | 73.7–84.8 | 79.8 |
| TRLawBench | Turkish law | 68.0–84.5 | 77.3 |
| Belebele, English | Reading in English | 70.2–76.0 | 73.2 |

## How we measured

- Each score is the average of three runs. The interval is the 95% Wilson interval.
- IFEval, MATH-500, GSM8K and MMLU-Pro were run on part of the questions. CyberGym level 1 was run on only 9 tasks, so it is not the full CyberGym score.
- These are our own measurements. No independent lab has verified them yet.
- The device count is our own figure for how widely the software is used. It does not mean those devices were attacked. Our [research page](https://www.singularityrd.com/vulnerability-research.html) explains how we report what we find.

## Where it falls short

- **English reading.** 73.2 on Belebele in English, its lowest score.
- **Turkish law.** 77.3 on TRLawBench. It helps a lawyer. It cannot replace one.
- **Expert knowledge.** About one answer in six on MMLU-Pro and one in five on GPQA Diamond is wrong. This is why it shows its evidence and why a person approves the big steps.

## Give it your worst night

Bring us the alerts from your hardest shift, the ones you already know the answers to. We will run them with you and look at every verdict together, the wrong ones included. Singularity works from offices in Delaware, İstanbul and Seoul.

## Questions people ask

### What is Singularity Frontier?

It is the AI model behind AutoSecOps, Singularity’s agentic SOC. It investigates alerts, reads code and documents, and writes reports in Turkish and English.

### What is an AI SOC?

It is a security operations center where AI agents investigate the alerts and people approve the important steps. It is also called an agentic SOC.

### Does it replace SOC analysts?

No. It takes the repetitive work and prepares the evidence. People decide on the big steps.

### Can Singularity Frontier run on our own servers?

Yes. It runs in the cloud, on your own servers or fully air-gapped, with no internet connection.

### Were the results checked independently?

Not yet. They are Singularity’s own measurements, averaged over three runs. The 95% interval is published for every test.

### How do we get access?

Use the contact button on this page. We start with a test on your own tasks.

## Where to go next

Product

### AutoSecOps

The agentic SOC that runs on this model.

Guide

### What is an agentic SOC?

How it works and how to choose one.
