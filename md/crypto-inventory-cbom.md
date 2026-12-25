---
title: "CBOM and crypto inventory: the first post-quantum step"
description: "A CBOM lists every encryption algorithm your software uses and where. How to build one in five steps, what to replace first, and what a code scan cannot see."
url: https://www.singularityrd.com/crypto-inventory-cbom.html
---

# How do you build a CBOM and crypto inventory?

Scan your code and settings for RSA, elliptic curves and other quantum-weak encryption, save the result as a CBOM, then rank it by how long the data must stay secret.

Post-quantum readiness · guide

The short version

CBOM means cryptography bill of materials. It is a list of which algorithm is used, in which file, for what.

[Türkçe oku](https://www.singularityrd.com/kriptografik-envanter.html)

[한국어로 읽기](https://www.singularityrd.com/ko-crypto-inventory.html)

A large quantum computer could break the public-key encryption most software uses today. Attackers can store encrypted data now and open it later. If a secret must last ten years, the clock is already running.

## What the deadlines say

The US plan for national security systems, CNSA 2.0, moves categories of systems to quantum-safe algorithms between 2027 and 2033 ([DigiCert summary](https://www.digicert.com/blog/the-progress-toward-post-quantum-cryptography)). A NIST draft would stop allowing RSA and elliptic curves after 2035 ([Entrust summary](https://www.entrust.com/blog/2026/08/migrating-for-post-quantum-cryptography)). Check the original documents for your own sector.

## Build the inventory in five steps

1. **Scope.** Start with internet-facing systems and long-lived data.
2. **Scan.** Find encryption in source code and settings.
3. **Record.** Save it as a CBOM in CycloneDX format.
4. **Rank.** Sort by data lifetime and exposure.
5. **Repeat.** Check every new change, so the list stays true.

## What to replace, and with what

| In use today | Quantum risk | Direction |
| --- | --- | --- |
| RSA, DSA, Diffie-Hellman | High | ML-KEM, ML-DSA or a hybrid |
| Elliptic curves | High | ML-KEM, ML-DSA or a hybrid |
| AES-256 | Low | Keep it |

## What a code scan cannot see

It sees the software you write. Purchased devices, certificates and hardware security modules need their own check. Ask every supplier for a CBOM too.

## How Fennec does it

[Fennec](https://www.singularityrd.com/fennec.html)

finds quantum-weak encryption, shows the CNSA 2.0 deadline for each finding, gives a readiness score and writes a CycloneDX CBOM, in one run. The same scan finds code flaws, leaked secrets and vulnerable libraries. It runs in the cloud or on-premises, and on-premises your code never leaves. Singularity works from offices in Delaware, İstanbul and Seoul.

## Questions people ask

### What does CBOM stand for?

Cryptography bill of materials. It lists the encryption algorithms in a piece of software and where they are used.

### How is a CBOM different from an SBOM?

An SBOM lists the software components. A CBOM lists the encryption inside them. Both can use the CycloneDX format.

### Can we scan without sending code to the cloud?

Yes. Fennec’s code, secret and crypto scans run fully offline on your own machines. Only dependency checks look up the public OSV database.

### Do we need to replace AES?

AES-256 is considered safe against known quantum attacks. Replace public-key algorithms such as RSA and elliptic curves first.

## Where to go next

Product

### Fennec

Code, secrets, libraries and crypto in one scan.

Guide

### AI penetration testing

Prove which flaws an attacker can really use.
