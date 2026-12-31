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

It is not the best at everything, and this page says where. On long agent tasks and expert knowledge, the leading models are still ahead of us. On following an instruction exactly, which matters most at three in the morning, it is very hard to beat.

Attackers do not sleep. Now your defense does not either.

## Benchmarks

We ran twenty tests, three times each. Every score is on this page, the weak ones too.2 First, four hard tests next to two leading models of December 2026: Claude Opus 5.6 (closed) and Kimi K3.1 Pro (open weight).3 Higher is better.

| Test | Claude Opus 5.6 closed | Kimi K3.1 Pro open | Singularity Frontier |
| --- | --- | --- | --- |
| Terminal-Bench 4.1 Software work in a terminal | 70.3 | 59.7 | 64.5 |
| Terminal-Bench-Science 0.1 Real research workflows | 79.3 | 38.1 | 49.1 |
| SWE-sweep Finding and fixing bugs with no hint | 11.5 | 2.5 | 13.8 |
| OSWorld 2.1 Long jobs on a computer screen | 89.9 | 79.6 | 87.9 |

SWE-sweep is low for everyone. The model gets a large code base full of real bugs, with no list and no hint, and has to find and fix them alone. A score of 13.8 means it fixed about one bug in seven. On the other three tests, Claude Opus 5.6 is ahead of us.

The other sixteen tests follow, one skill at a time.

### Security

Three skills: read an incident, take a program apart, and reproduce a real vulnerability. It solved every task we ran in these three tests.

Dot: score. Line: 95% confidence interval. The axis starts at 50.

Then the job itself. SOC Bench is our internal benchmark for the work of a security operations center.4 Singularity Frontier scored 97. Claude Opus 5.6 has no score, because its safety filter stopped the run.

| Model | SOC Bench internal |
| --- | --- |
| Singularity Frontier | 97 |
| Claude Sonnet 5.6 | 82 |
| Claude Haiku 5.5 | 75 |
| Claude Opus 5.6 Stopped by its safety filter | — |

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

It is strong in science, from school to graduate level. Turkish law is harder for it.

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

Scores are a promise. This is what the promise looks like at work.

### The hidden door

Someone has built a secret door into a program. You do not get the source code, only the finished program. Find the door, or say honestly that there is none. That is [BinaryAudit](https://quesma.com/benchmarks/binaryaudit/), a public test made by Quesma.

When Quesma introduced it, the company wrote that Claude Opus 4.6 found 49% of the hidden backdoors. In our own run, Singularity Frontier solved every task in the set: the hidden doors, the code that wakes up on a certain date, and the clean programs where the right answer is “nothing here”.5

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

- **Long agent tasks.** Claude Opus 5.6 is ahead on Terminal-Bench 4.1, Terminal-Bench-Science and OSWorld 2.1.
- **English reading.** 73.2 on Belebele in English, below its Turkish score.
- **Expert knowledge.** About one answer in eight on MMLU-Pro and one in sixteen on GPQA Diamond is wrong. This is why it shows its evidence.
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

2. Our own measurements. Each of the twenty scores is the average of three runs. The sixteen tests in the charts also have a 95% Wilson interval; the four in the first table are published without one. IFEval, MATH-500, GSM8K and MMLU-Pro were run on part of the questions, and CyberGym on a small sample of its tasks.

3. Scores of the other models were published by their makers and independent leaderboards in December 2026 (Terminal-Bench, SWE-sweep, Benchmark Almanac, Anthropic and Moonshot model cards). They are not always the highest score on that test, and conditions differ, so small gaps mean little. OSWorld 2.1 uses the labs’ offline-subset numbers. Our AIME score covers 2024 and 2025 together.

4. SOC Bench is our own benchmark and is not one of the twenty tests above. We ran all the models on it ourselves. Its tasks, their number and an interval are not published.

5. The two results were not measured the same way, so do not read them as a ranking. The tasks and their answers are public.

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

Not yet. They are Singularity’s own measurements, averaged over three runs. Sixteen of the twenty tests also have a published 95% interval.

### How do we get access?

Use the contact button on this page. We start with a test on your own tasks.

## Where to go next

Product

### AutoSecOps

The agentic SOC that runs on this model.

Guide

### What is an agentic SOC?

How it works and how to choose one.
