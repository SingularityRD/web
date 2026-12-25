---
title: "Air-gapped AI SOC: how to run one with no internet"
description: "An air-gapped AI SOC keeps the model, the platform and threat intelligence inside. What you need, how updates get in, what a person approves and how to size it."
url: https://www.singularityrd.com/air-gapped-soc.html
---

# How do you run an AI SOC with no internet?

Put the AI model, the SOC platform and the threat intelligence inside your network. Bring updates in as signed files, and let a person approve anything hard to undo.

Agentic SOC, offline · guide

The short version

The test is simple: unplug the internet and send an alert. If the investigation still finishes, the SOC is truly air-gapped.

[Türkçe oku](https://www.singularityrd.com/kapali-ag-yapay-zeka-soc.html)

[한국어로 읽기](https://www.singularityrd.com/ko-ai-soc.html)

Most AI security assistants call a model in the vendor’s cloud. Defense, energy, banking and government networks often cannot do that. The work is the same, though: too many alerts and too few analysts.

## What has to be inside

| Part | What it does | What to check |
| --- | --- | --- |
| Local AI model | Reads alerts and decides the next step | No call to an outside service, ever |
| SOC platform | Runs investigations, cases and playbooks | License is checked offline |
| Connections | Talks to your SIEM, EDR, identity and email | Works with internal systems only |
| Threat intelligence | Compares activity with known attacks | Can be loaded from a file |

## How do updates get in?

1. Download signed packages on a connected machine.
2. Check the signature and scan the files.
3. Carry them in through your approved transfer process.
4. Install in a test environment first.
5. Move to production, and keep a way back.

## What should wait for a person?

| Action | Who decides |
| --- | --- |
| Look up logs, enrich, remove duplicates | The AI, alone |
| Open and write the case | The AI, with samples reviewed |
| Disable an account, isolate a device | A person approves first |
| Change a firewall rule | A person approves, with a rollback plan |

Start in recommendation-only mode. Compare the AI’s verdicts with your analysts’ for a few weeks, then turn on automation one action at a time.

## How many GPUs do we need?

There is no honest single number. It depends on alerts per day, steps per alert, model size and how long you can wait. Replay 1,000 of your own alerts, measure the time per alert, and size for the busiest hour. Sizing for the average fails on the day of an attack.

## Looking for Microsoft Security Copilot on a closed network?

Security Copilot is a cloud service. For a disconnected network, look for a product whose model runs on your own servers, and test it with the cable out.

## How Singularity does it

[AutoSecOps](https://www.singularityrd.com/autosecops.html)

runs in the cloud, on your own servers or fully air-gapped. It has 2,000+ integrations and checks its license offline. With a local model, such as the

[Singularity Foundation Models](https://www.singularityrd.com/foundation-models.html)

, no logs or prompts leave your network. Disabling an account or isolating a device waits for approval, and the approver’s name and time stay in the case. Singularity works from offices in Delaware, İstanbul and Seoul.

## Questions people ask

### Can an AI SOC work without the internet?

Yes, if the AI model and the SOC platform both run on your own servers. Threat intelligence and updates are carried in as files.

### What do we lose by going air-gapped?

Live lookups to outside services and instant updates. You replace them with files carried in on a schedule, so set that schedule before you start.

### Do we have to replace our SIEM?

No. AutoSecOps reads alerts from the SIEM and EDR you already own and investigates them.

### Is on-premises the same as air-gapped?

No. On-premises means the software runs on your servers. Air-gapped means the network has no internet connection at all.

## Where to go next

Product

### AutoSecOps

Every alert investigated, inside your own network.

Guide

### Cybersecurity AI models

How to choose the model that does the thinking.
