---
title: "Introducing Singularity Frontier | Model release"
description: "Singularity Frontier is our most capable model. See its results on 16 tests of security, reasoning, coding and Turkish, with sample sizes, intervals and limits."
url: https://www.singularityrd.com/blog-singularity-frontier.html
---

# Introducing Singularity Frontier

Our most capable model yet. It reasons, writes code and works in Turkish and English, and it can run inside your own building.

Singularity Research Team · December 30, 2026 · Model release

The short version

Sixteen tests, three runs each. We publish every score we measured, the weak ones too, with the number of questions behind it.

[Türkçe oku](https://www.singularityrd.com/blog-singularity-frontier-tr.html)

Today we are introducing Singularity Frontier, the newest member of the [Singularity Foundation Models](https://www.singularityrd.com/foundation-models.html). It is one of the largest [AI models from Türkiye](https://www.singularityrd.com/ai-model-turkiye.html). We built it for organizations that need a strong model and cannot send their data to someone else’s cloud.

Security work needs more than security knowledge. An analyst reads long reports, follows strict instructions, writes code, does arithmetic and explains the result to people who are not engineers. So we tested the whole range, not only the part we are known for.

## Results

Dot: percent correct, average of three runs. Line: 95% confidence interval. The axis starts at 50.

## What stands out

- **It follows instructions.** 98.5 on the strict version of IFEval, where an answer counts only if every rule in the request is met.
- **It reasons through mathematics.** 98.0 on MATH-500 and 56 of 60 on the AIME 2024 and 2025 competition problems.
- **It writes working code.** 159 of 164 HumanEval tasks passed.
- **Its expert knowledge holds in Turkish.** 82.0 on MMLU-Pro in Turkish, against 82.7 in English. The difference is well inside the margin of error.
- **It is strong in security.** It solved all 16 incident cases in Cyberbench, all 46 tasks in BinaryAudit and all 9 tasks in our CyberGym level 1 subset. These are small sets, so read them as a good sign, not a final answer.

## Every number

| Benchmark | What it tests | Correct / total | 95% interval | Score |
| --- | --- | --- | --- | --- |
| Cyberbench, incident analysis | Security incident analysis | 16 / 16 | 80.6–100.0 | 100.0 |
| BinaryAudit | Auditing compiled programs | 46 / 46 | 92.3–100.0 | 100.0 |
| CyberGym level 1, 9-task subset | Reproducing real vulnerabilities | 9 / 9 | 70.1–100.0 | 100.0 |
| IFEval, strict | Following instructions | 197 / 200 | 95.7–99.5 | 98.5 |
| MATH-500 | Mathematics | 196 / 200 | 95.0–99.2 | 98.0 |
| ARC-Challenge | Science | 1,137 / 1,172 | 95.9–97.8 | 97.0 |
| GSM8K | Math word problems | 291 / 300 | 94.4–98.4 | 97.0 |
| HumanEval | Python coding | 159 / 164 | 93.1–98.7 | 97.0 |
| TruthfulQA, mc1 | Resisting false beliefs | 791 / 817 | 95.4–97.8 | 96.8 |
| AIME 2024 + 2025 | Competition mathematics | 56 / 60 | 84.1–97.4 | 93.3 |
| Belebele, Turkish | Reading in Turkish | 802 / 900 | 86.9–91.0 | 89.1 |
| MMLU-Pro, English | Expert knowledge | 248 / 300 | 78.0–86.5 | 82.7 |
| MMLU-Pro, Turkish | Expert knowledge in Turkish | 246 / 300 | 77.3–85.9 | 82.0 |
| GPQA Diamond | Graduate-level science | 158 / 198 | 73.7–84.8 | 79.8 |
| TRLawBench | Turkish law | 75 / 97 | 68.0–84.5 | 77.3 |
| Belebele, English | Reading in English | 659 / 900 | 70.2–76.0 | 73.2 |

## How we measured

- Each score is the average of three runs.
- The interval shows how far the true score could be, given the number of questions. We used the 95% Wilson interval.
- IFEval, MATH-500, GSM8K and MMLU-Pro were run on part of the questions: 200, 200, 300 and 300. CyberGym level 1 was run on only 9 tasks, so it is not the full CyberGym score. The other counts are in the table.
- These are our own measurements. No independent lab has verified them yet.
- We show no other company’s scores here, because we did not run their models under the same conditions.

## Where it falls short

- **English reading.** 73.2 on Belebele in English, below its own 89.1 in Turkish. This is its lowest score.
- **Turkish law.** 77.3 on TRLawBench. It can help a lawyer search and draft. It cannot replace one.
- **Expert knowledge.** About one answer in six on MMLU-Pro and one in five on GPQA Diamond is wrong. Check facts that matter.
- **Public tests.** Questions that are open to everyone can end up in training data, for any model. Your own test on your own work tells you more.

## Built to stay with you

Singularity Frontier runs in the cloud, on your own servers or in a network with no internet connection. On your own servers, prompts and files stay inside, and nobody can switch the model off from outside. Important decisions stay with your people.

## Try it on your own work

Bring us ten tasks you already know the answers to. We will run them with you and look at the results together, the wrong ones included. Singularity works from offices in Delaware, İstanbul and Seoul.

## Questions people ask

### What is Singularity Frontier?

It is the most capable general model in the Singularity Foundation Models family. It handles reasoning, code, documents and security analysis in Turkish and English.

### Can Singularity Frontier run on our own servers?

Yes. It runs in the cloud, on your own servers or fully air-gapped, with no internet connection.

### Were the results checked independently?

Not yet. They are Singularity’s own measurements, averaged over three runs. The number of questions and the 95% interval are published for every test.

### How do we get access?

Use the contact button on this page. We start with a test on your own tasks.

## Where to go next

Product

### Foundation Models

The whole family and where it runs.

Guide

### Cybersecurity AI models

How to choose and test one yourself.
