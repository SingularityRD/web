---
title: "OT security: how to start, and tools compared"
description: "OT security protects the PLC and SCADA systems that run plants. Passive monitoring, a 30-day plan, and Sonar, Nozomi, Claroty and Dragos compared."
url: https://www.singularityrd.com/ot-security.html
---

# What is OT security, and how do you start safely?

OT security protects the controllers, SCADA systems and networks that run machines, without stopping production.

OT and ICS security · guide

The short version

See first, separate second, block last. Passive monitoring sends nothing to a machine, so it is the safe way to begin.

[Türkçe oku](https://www.singularityrd.com/ot-guvenligi.html)

[한국어로 읽기](https://www.singularityrd.com/ko-ot-security.html)

OT means operational technology: the systems that run a filling line, a substation or a water pump. An attack here does more than steal data. In 2025 one stopped Jaguar Land Rover’s factories for about five weeks.

## IT and OT are not the same job

|   | IT (office) | OT (plant) |
| --- | --- | --- |
| First priority | Confidentiality | Uptime and human safety |
| Device life | A few years | Decades |
| Patching | Monthly | At a planned stop |
| Active scanning | Normal | Can stop a device |
| Language | HTTP, DNS | Modbus, S7comm, DNP3, PROFINET |

## Your first 30 days

1. **Listen.** Put one sensor on the most critical line.
2. **List.** How many controllers, and who talks to whom?
3. **Find crossings.** Does office or internet traffic reach the plant?
4. **List remote access.** Which contractor connects, and when?
5. **Get told about program downloads.** It is the one alert to have.
6. **Write the plan.** Who decides to stop the line?

## OT security tools compared

|   | Nozomi Networks | Claroty | Dragos | Singularity Sonar |
| --- | --- | --- | --- | --- |
| Listening | Passive sensors, suited to sites that ban active queries | Passive, with optional safe queries | Passive, with optional active collection | Passive only |
| Where it runs | On-premises console or vendor cloud | On-premises or cloud | On-premises or hybrid | Cloud, on-premises or air-gapped |
| Known for | Sensors in many forms, many sites | Wide coverage beyond the plant | Industrial threat intelligence | Command-level record with raw packets |
| Source | [Nozomi](https://www.nozominetworks.com/platform/guardian) | [Claroty](https://claroty.com/platform/passive-monitoring) | [Dragos](https://www.dragos.com/cybersecurity-platform/) | [Sonar page](https://www.singularityrd.com/sonar.html) |

For a global fleet of sites with a large threat intelligence team behind it, the three bigger vendors have the longer record. For a site where data must stay inside and you want every command kept as evidence, look at Sonar.

Facts about other vendors come from their own public pages, linked above, as read in December 2026. Products change, so confirm with the vendor. All names belong to their owners. Singularity is not affiliated with any of them.

## How Singularity does it

[Sonar](https://www.singularityrd.com/sonar.html)

works like a security camera for the plant network. It finds devices from traffic alone, reads industrial protocols and records each command down to its target address. It never sends a packet to a machine. It does not block traffic, and it does not decode serial or encrypted traffic. Singularity has offices in Delaware, İstanbul and Seoul.

## Questions people ask

### Are OT, ICS and SCADA the same?

No. OT is all the technology that runs machines. ICS is the control system part of it. SCADA is a kind of ICS for watching and running wide sites remotely.

### Does OT monitoring slow production?

Passive monitoring does not. Sonar only listens and never sends a packet to a controller or any other machine.

### What is a good alternative to Nozomi, Claroty or Dragos?

If your data must stay on site and you want command-level evidence, look at Singularity Sonar. Run any candidate next to your current tool on one line and compare what each one saw.

### Can OT monitoring run without the internet?

Yes. Sonar runs on your own servers, and at closed sites its rules and threat intelligence load from files.

## Where to go next

Product

### Sonar

It listens. It never touches a machine.

Guide

### Robot security

Know who gives your robots orders.
