---
title: "Singularity Frontier: the brain of the AI SOC"
description: "Singularity Frontier is the model behind AutoSecOps. In one day it found flaws in software on hundreds of millions of devices. See what it does in a SOC."
url: https://www.singularityrd.com/blog-singularity-frontier.html
---

# Introducing Singularity Frontier

The brain of the AI SOC. A model that investigates every alert, shows its proof and leaves the big decisions to you.

Singularity Research Team · December 30, 2026 · Model release

The short version

The model behind AutoSecOps, and what it does on a night shift.

[Türkçe oku](https://www.singularityrd.com/blog-singularity-frontier-tr.html)

## Introduction

We gave Singularity Frontier one day. By the end of it, the model had found vulnerabilities in software that runs on hundreds of millions of devices.1

That day told us two things. A model can now do in hours what used to take a team weeks of patience. And if ours can do it, someone else’s can too. So we stopped asking how to build a better scanner, and started asking who should be awake when the attacker arrives.

Singularity Frontier is our answer. It is the most capable of the [Singularity Foundation Models](https://www.singularityrd.com/foundation-models.html) and the brain of [AutoSecOps](https://www.singularityrd.com/autosecops.html), our AI SOC: a security operations center where AI agents investigate and people decide.

It is also a general model. It reasons, writes code and works in Turkish and English. It is one of the largest [AI models from Türkiye](https://www.singularityrd.com/ai-model-turkiye.html) and, to our knowledge, the country’s first attempt at a frontier model.

It is not the best at everything, and this page says where. On general knowledge, the leading models are still ahead of us. On following an instruction exactly, which matters most at three in the morning, it is very hard to beat.

Attackers do not sleep. Now your defense does not either.

## Benchmarks

We ran sixteen tests, three times each, and we publish all of them.2 First, how the model compares. For each test we picked one leading closed model and one leading open-weight model with a published score.3

| Test | Closed model | Open model | Singularity Frontier |
| --- | --- | --- | --- |
| IFEval | GPT-5: 95.4 | Kimi K2.6: 94.5 | 98.5 |
| HumanEval | Claude Mythos 5: 98.8 | DeepSeek V4 Pro: 97.8 | 97.0 |
| AIME | GPT-5.2: 99.0 | Kimi K2 Thinking: 99.1 | 93.3 |
| MMLU-Pro, English | Gemini 3 Pro: 90.0 | DeepSeek V4 Pro: 87.5 | 82.7 |
| GPQA Diamond | GPT-6.3 Astra: 96.6 | Kimi K3.1 Pro: 94.2 | 79.8 |

### Security

Three skills: read an incident, take a program apart, and reproduce a real vulnerability. It solved every task we ran.

Dot: score. Line: 95% confidence interval. The axis starts at 50.

### Following instructions

In a SOC, creative is dangerous. The model has to follow the playbook word for word and not fall for a false claim.

Dot: score. Line: 95% confidence interval. The axis starts at 50.

### Reasoning and code

An investigation is a chain of small conclusions. Mathematics shows whether the chain holds. Code shows whether the model can act on it.

Dot: score. Line: 95% confidence interval. The axis starts at 50.

### Language

Attackers write to your people in their own language. The model read Turkish better than English in our test, and its expert knowledge is almost the same in both.

Dot: score. Line: 95% confidence interval. The axis starts at 50.

### Science and law

It is good at school-level science, and weaker at graduate level and in Turkish law.

Dot: score. Line: 95% confidence interval. The axis starts at 50.

See all sixteen tests as a table

| Benchmark | What it tests | 95% interval | Score |
| --- | --- | --- | --- |
| Cyberbench, incident analysis | Security incident analysis | 80.6–100.0 | 100.0 |
| BinaryAudit | Auditing compiled programs | 92.3–100.0 | 100.0 |
| CyberGym, sample | Reproducing real vulnerabilities | 70.1–100.0 | 100.0 |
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

## Working with Singularity Frontier

Scores are a promise. This is what the promise looks like at work.

### The hidden door

Someone has built a secret door into a program. You do not get the source code, only the finished program. Find the door, or say honestly that there is none. That is [BinaryAudit](https://quesma.com/benchmarks/binaryaudit/), a public test made by Quesma.

When Quesma introduced it, the company wrote that Claude Opus 4.6 found 49% of the hidden backdoors. In our own run, Singularity Frontier solved every task in the set: the hidden doors, the code that wakes up on a certain date, and the clean programs where the right answer is “nothing here”.4

The last kind is the one we care about most. A model that sees an attack everywhere is just another alarm.

### Saturday, 03:12

Picture a bank. Someone clicks a link in an email and types a password into a fake page. The alert goes off. In most companies, nobody will look at it before Monday.

1. **It reads.** The email, the link, the sender, the last sign-ins.
2. **It asks the next question.** Who else received this? Did anyone else type a password? Is that account doing something new?
3. **It proves it.** Every conclusion has its evidence next to it, so an analyst can check it in a minute.
4. **It acts, inside your rules.** The email leaves every inbox. Suspending the account waits for a person.
5. **It asks you.** A message reaches the analyst on call: here is what happened, here is the proof, shall I suspend the account?

One word is enough. Yes.

### Monday, 09:00

The team comes in. There are no five tools to open and no story to piece together. There is one case, written from start to finish: what happened, what was done, who approved it and what is still open. Management gets a version it can read in a minute.

### Every other day

- **Alert triage.** It opens every alert, not only the ones someone has time for, and separates noise from attack.
- **Phishing.** It follows the link, finds everyone who got the email and prepares the clean-up.
- **Stolen accounts.** It connects a strange sign-in to the email that caused it.
- **Suspicious files and scripts.** It reads the code and says in plain words what it would do.
- **Investigation.** It gathers evidence across your tools and puts events in order.
- **Reports and handover.** It writes the case for the next shift.

## Safety

A model that can find a door can also open one. We built the limits first.

### People decide

Big steps, such as suspending an account, wait for a person. Every step the model takes is recorded, so you can see what it did and why.

### Your data stays yours

On your own servers, logs and files stay inside. The model works with no internet connection, and nobody can switch it off from outside.

### What we find, we report

We test live systems only with the owner’s permission. When we find a flaw in someone’s software, we tell the maker privately and give them time to protect their users. Our [research page](https://www.singularityrd.com/vulnerability-research.html) explains how.

### Where it falls short

- **English reading.** 73.2 on Belebele in English, its lowest score.
- **Expert knowledge.** About one answer in six on MMLU-Pro and one in five on GPQA Diamond is wrong. This is why it shows its evidence.
- **Turkish law.** 77.3 on TRLawBench. It helps a lawyer. It cannot replace one.
- **No outside check yet.** No independent lab has verified these results.

## Availability

Singularity Frontier runs inside [AutoSecOps](https://www.singularityrd.com/autosecops.html).

- **In the cloud**, if you want to start quickly.
- **On your own servers**, if your data cannot leave.
- **In a closed network**, if there is no internet at all.

The best way to judge it is your own worst night. Bring us the alerts from your hardest shift, the ones you already know the answers to. We will run them with you and look at every verdict together, the wrong ones included.

### Notes

1. Our own figure for how widely the affected software is used. It does not mean those devices were attacked.

2. Our own measurements. Each score is the average of three runs, with a 95% Wilson interval. IFEval, MATH-500, GSM8K and MMLU-Pro were run on part of the questions, and CyberGym on a small sample of its tasks.

3. Scores of other models were published by third parties and read in December 2026 (llm-stats, GenAIList, benchmarklist, presenc.ai, Artificial Analysis, llmlearner, webscraft, DataCamp). They are not always the highest score on that test, and conditions differ, so small gaps mean little. Our AIME score covers 2024 and 2025 together, theirs 2025 only.

4. The two results were not measured the same way, so do not read them as a ranking. The tasks and their answers are public.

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
