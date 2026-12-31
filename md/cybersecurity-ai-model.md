---
title: "Cybersecurity AI models: how to choose and test one"
description: "A cybersecurity AI model is trained to find flaws and investigate alerts. How it differs from a general LLM, six questions to ask, and a one-week offline test."
url: https://www.singularityrd.com/cybersecurity-ai-model.html
---

# What is a cybersecurity AI model, and which one can you own?

A cybersecurity AI model is trained for security work: finding flaws, proving them and investigating alerts. You own one only if it runs on your hardware and nobody else can switch it off.

Cyber foundation models · guide

The short version

Ask who trained it, where it runs and who can turn it off. Then test it on incidents you already understand.

[Türkçe oku](https://www.singularityrd.com/yerli-siber-yapay-zeka.html)

[한국어로 읽기](https://www.singularityrd.com/ko-cyber-ai-model.html)

General AI models write well. Security asks for something else: read code, find the hole, prove it, and pick the real attack out of hundreds of alerts.

## Three kinds of model

|   | General model | Fine-tuned open model | Trained from scratch |
| --- | --- | --- | --- |
| Starting point | Broad knowledge | Someone else’s open weights | Its own weights |
| Security skill | Varies, may refuse | Improved for chosen tasks | Set by its own training |
| Can run offline | Rarely | Usually | If the maker allows it |
| Ask about | Where data goes | License of the base model | Proof of training and results |

## Six questions for the vendor

1. Did you train this model, or fine-tune another one?
2. Where do prompts and logs go?
3. Does it work with the internet unplugged?
4. Can you switch it off or change it remotely?
5. Is our data used for training?
6. Who measured the scores, and how?

## A test that fits in one week

- Replay 100 alerts with known answers and compare the verdicts.
- Ask it to find a flaw you already fixed.
- Check that it stays inside the scope you gave it.
- Pull the network cable and run it all again.

## How to read a benchmark

A score means little without its conditions. Look for the date, the settings, who ran it and whether outside tools helped. Treat a vendor’s own result as a claim until you repeat it or an independent lab does. That includes ours.

## The Singularity models

The [Singularity Foundation Models](https://www.singularityrd.com/foundation-models.html) are Singularity’s own models. They run in your cloud, in your datacenter or fully air-gapped, keep no data and cannot be shut off remotely. AutoSecOps, AIDR, IT Ops and Breakpoint can run on them.

By our internal measurement, the flagship scores 100 on CyberGym (small sample: 9 of 9 tasks), above the results published for GPT-5.6 Sol, GPT-5.5-Cyber and Claude Mythos 5 as of July 2026. No independent lab has verified it yet. On general intelligence the best closed models are ahead of us. Our strength is security. Singularity works from offices in Delaware, İstanbul and Seoul.

## Questions people ask

### Does the Singularity model call another company’s API?

No. The Singularity Foundation Models are Singularity’s own models and run on your hardware; they do not call another company’s API.

### Can a cybersecurity AI model run air-gapped?

Yes, when its weights are installed on your own hardware. The Singularity models run with no internet connection.

### Is it safe to give a model offensive skills?

Only with control. Testing needs written permission, a fixed scope and a full record. Singularity offers Frontier Cyber only to approved government and defense institutions, under contract.

### Which products use the model?

AutoSecOps, AIDR, IT Ops and Breakpoint can run on it. Fennec, Sonar and RoboDR do not use it.

## Where to go next

Product

### Foundation Models

Our own cybersecurity AI, on your hardware.

Guide

### Sovereign AI

Who controls the model, the data and the off switch.
