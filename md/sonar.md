---
title: "Sonar: security for factory and OT networks | Singularity"
description: "Sonar shows what is happening on your factory or industrial (OT) network: every device, every suspicious move, with evidence. Production never stops."
url: https://www.singularityrd.com/sonar.html
---

# Sonar: Factory network security. See your plant network without stopping production.

Sonar listens to how your machines talk, flags anything suspicious and keeps the evidence. It never sends a single packet to a machine, so production keeps running.

[Book a demo](https://calendly.com/anill-yagiz/singularity)[Watch it happen](https://www.singularityrd.com/sonar.html#story)

42 days

average time ransomware goes unnoticed on an industrial network. With full visibility: 5 days. Dragos, OT/ICS Cybersecurity Year in Review 2026

## An intruder walks from office to PLC

A plant on a weekday night. An attacker already inside the office network opens a remote desktop session toward the production floor.

22:10

- **Without Sonar**: The session crosses from the office into the plant network. The firewall lets it pass.
- **With Sonar**: Sonar flags the session crossing from the office into the plant and scores it.

22:25

- **Without Sonar**: Controllers across the site are scanned one by one. Nothing records it.
- **With Sonar**: Sonar sees a device that is not in the inventory scanning Modbus and S7 controllers.

22:40

- **Without Sonar**: A program file lands on the engineering workstation. Nobody checks it.
- **With Sonar**: Sonar pulls the file off the wire, scans it and adds it to the incident.

23:05

- **Without Sonar**: A new program is written to a PLC and a line stops. Nobody knows who wrote it.
- **With Sonar**: The program download raises a severity 85 alert. The whole chain sits on one timeline.

- **Without Sonar**: Unsure how far it spread, the plant stops everything.
- **With Sonar**: The team knows which devices were reached, packet by packet.

## It listens. It never touches a machine.

Three things a plant would never have noticed, heard from the network traffic alone.

Sonar, an example

1. Hears A session crossing from the office into the plant Scored
2. Hears An unlisted device scanning the controllers Unknown
3. Pulls A file off the wire, and scans it Attached
4. Alerts A new program written to a PLC Severity 85
5. Joins All four on one timeline One incident

You know which devices were reached. The rest can keep running.

## Six reasons to choose Sonar

### Know every device on your site, from traffic alone

Most sites cannot say how many controllers they run or who each one talks to. Sonar builds the inventory by listening, with no active scanning. An unlisted device shows up the moment it talks, and every alert names the machine: “the filling PLC in cell 3”.

Inventory in detail

- IP, MAC address, vendor and services for every device
- Each device mapped to its site, role and segment
- A map of who talks to whom
- Unlisted devices and services in their own table
- Import your list, or add devices by hand or CSV

### Know who wrote to the PLC, and what

A PLC (programmable logic controller) is the small computer that runs a machine. A firewall sees traffic reach it but keeps no record of the command. Sonar reads the languages industrial machines speak and records each command down to its function and target address.

Commands in detail

- Modbus, S7comm, EtherNet/IP, PROFINET and OPC UA
- DNP3, IEC 60870-5-104 and IEEE C37.118 for energy
- BACnet, BSAP, ROC Plus and GENISYS for buildings, utilities, rail
- Remote screen (VNC) sessions decoded and recorded
- Other protocols listed with a best-guess identification

### See how far an attack reached before shutting down

In 2025 a cyberattack on Jaguar Land Rover stopped its factories for about five weeks. When nobody can see how far an attack has reached, stopping everything is the only safe choice. Sonar keeps the traffic record that answers the question.

Scope in detail

- Traffic crossing from the office or internet into the site
- Program downloads to controllers, with sender and source
- Files on the wire extracted and scanned automatically
- One incident view from entry to impact, with raw packets

### The incident to check first, not thousands of records

Your team cannot read every connection. Sonar scores each incident from 0 to 100, tuned to your site. After a few weeks of learning your normal traffic, it also flags what departs from it, with no labeled data needed.

Priorities in detail

- Cleartext passwords, old protocols, VPNs and tunnels
- Sensitive-country connections, odd domain names, large transfers
- Threat intelligence matches from MISP and STIX/TAXII feeds
- New protocols, unusual commands and unexpected file types
- Sudden traffic spikes, or silence from a stopped device

### Answer the regulator, the auditor and the insurer

Türkiye’s Law No. 7545 (2025) requires cyber incidents to be reported to the state without delay, and withholding information can mean one to three years in prison. Sonar stores every session with its raw packets, so the record is ready when someone asks.

Evidence in detail

- Search back in time across captured traffic
- Incidents classified with MITRE ATT&CK for ICS
- Chain, packets and files exported together; PCAP for Wireshark
- Management report with risks ranked by priority
- Incidents sent to your SIEM, or as AutoSecOps cases

### Production never notices Sonar is there

The production manager’s first question is about downtime. Sonar connects to a switch mirror port or a network tap and only listens. It never sends a packet to a machine, so it adds no load and no downtime risk. On-premises, your data stays on site.

Zero intervention in detail

- Sensors from a small industrial PC to a rack server
- Many sites report to one hub on your premises
- Air-gapped: intelligence and rules loaded from offline files
- Local accounts, LDAP or single sign-on (SSO)
- REST API and your own detection rules

## Your site, before and after Sonar

| What changes | Before | With Sonar |
| --- | --- | --- |
| Writes to the PLC | Firewall saw traffic but kept no record | Command, sender and target address on record |
| Unlisted devices | Nobody can say what is on site | Flagged the moment they talk |
| Ransomware unnoticed | 42 days on average (Dragos, 2026) | 5 days with full visibility (Dragos, 2026) |
| Packet evidence | No record to show | Every session stored with its raw packets |
| When an attack hits | Shut everything down to be safe | The traffic record shows how far it reached |

## One site, a few weeks, a clear report

### Pick listening points

Together we choose the site, the switch and the segment, and agree what success looks like.

### Connect the sensor

We handle installation. All we need from your team is a mirror port and a few hours of site access.

### Listen quietly

A few weeks of passive monitoring brings up inventory gaps, insecure protocols and the first findings.

### Report and go live

Findings, a risk score and a remediation list, in a report ready for management.

## What Sonar will not do

### Block traffic

Sonar monitors and alerts. It does not block traffic or close ports. Your team decides what to do.

### Decode serial or encrypted traffic

Serial protocols and encrypted traffic are not decoded. Sonar sees encrypted sessions but not what is inside them.

### Scan your devices

Sonar never scans actively. Devices that never talk on the network can be added by hand or by CSV.

### Know your normal on day one

Anomaly detection needs a few weeks of your traffic. The first weeks are a learning period.

## Straight answers about Sonar

### What exactly is Sonar?

Sonar is Singularity’s passive security monitoring for factory and other industrial (OT, operational technology) networks. It works like a security camera for the plant network: it maps every device, reads industrial protocols such as Modbus and DNP3, alerts on suspicious activity and keeps packet-level evidence.

### Does Sonar run in the cloud or on our own servers?

Both. The sensor listens on site, and the central hub runs in the cloud or on your own servers, on Docker, Kubernetes or an installation image. On-premises it needs no internet connection. At air-gapped sites, threat intelligence and rules are loaded from offline files. Packets and files stay on the sensor that captured them.

### Can Sonar slow down or stop our production?

No. Sonar only listens, through a switch mirror port or a network tap. It never sends a single packet to a PLC, HMI or other machine, so it adds no device load and no risk of downtime.

### Will Sonar block anything or act on its own?

No. Sonar monitors, scores and alerts; it does not block traffic or close ports. Your people see the incident with its evidence and decide what to do. Incidents can also flow into your SIEM or become tracked cases in AutoSecOps.

### We already have a firewall. Why do we need Sonar?

A firewall sees traffic pass but keeps no record of which device sent which command. Sonar records every command down to its target address, flags devices missing from your inventory and stores raw packets, so you can prove what happened to an auditor, insurer or regulator.

Read more: [OT security tools compared](https://www.singularityrd.com/ot-security.html) · [Türkçe rehber](https://www.singularityrd.com/ot-guvenligi.html) · [한국어 안내](https://www.singularityrd.com/ko-ot-security.html)

## Every feature of Sonar

For your evaluation team: 48 capabilities in 7 groups.

### Asset inventory

- Devices found from traffic alone, with no active scanning
- IP, MAC address, vendor and running services for each device
- Each device mapped to its site, role and segment
- See who talks to whom across the site
- Unlisted devices and services shown in their own table
- Import your existing list, or add devices manually or by CSV

### Industrial protocols decoded

- Commands recorded down to function and target address
- Energy and grid: DNP3, IEC 60870-5-104, IEEE C37.118, ANSI C12.22
- Manufacturing and process: Modbus, S7comm, EtherNet/IP (CIP), PROFINET, OPC UA
- Also EtherCAT, Omron FINS, GE SRTP and HART-IP
- Oil, gas, water, building and rail: BSAP, ROC Plus, BACnet, GENISYS
- Remote screen sessions (VNC) decoded and recorded
- Other protocols listed separately, with a best-guess identification

### Threat detection

- Program downloads to controllers (PLCs), with who sent them and from where
- Traffic crossing from the office network or internet into the site
- Cleartext passwords and old, insecure protocols
- Services on non-standard ports, VPNs and tunnels
- Connections to sensitive countries and random-looking domain names
- Large transfers and unusually long connections
- Threat intelligence matches, such as Tor exit nodes
- Files crossing the network extracted and scanned automatically

### Scoring and machine learning

- Every incident scored for severity from 0 to 100
- Scoring and sensitive-country list tuned to your site
- Learns your site’s normal in a few weeks; no labeled data needed
- Protocols never seen on site before
- Unusual commands, results or user names
- File types that should not move across the site
- Sudden traffic spikes or silence, such as a stopped device

### Evidence and reporting

- Every session stored with its raw packets
- Search back in time across all captured traffic
- One incident view from entry to impact, with raw packets
- Incidents classified with MITRE ATT&CK for ICS
- Incident chain, packets and files exported together; PCAP for Wireshark
- Dashboards as PDF and scheduled reports
- Management report with risks ranked by priority

### Integrations

- Sends incidents to your SIEM and SOC
- Incidents become tracked cases in AutoSecOps
- Threat intelligence from MISP and STIX/TAXII feeds
- REST API for your own tools
- Add your own detection rules and scripts
- Upload saved traffic captures (PCAP) for analysis

### Deployment and access

- Sensor listens on a mirror (SPAN) port or network TAP
- Sensors from a small industrial PC to a rack server
- Central hub on-premises: Docker, Kubernetes or installation image (ISO)
- Sensors across multiple sites report to one hub
- Air-gapped: intelligence and rules loaded from offline files
- Encrypted console and sensor-to-hub traffic
- Local accounts, LDAP or single sign-on (SSO)

- **Deployment**: Passive site sensors; hub in the cloud, on-premises or air-gapped
- **Hardware**: Sensor from 4 cores, 8 GB RAM; hub from 8 cores, 24 GB RAM
- **Works with**: SIEM and SOC tools, AutoSecOps, MISP, STIX/TAXII, REST API
- **Evidence for**: Incident reporting under Türkiye’s Law No. 7545, audits and insurers
- **Access control**: Local accounts, LDAP or SSO; encrypted console and sensor traffic
- **Data**: Packets and files stay on the sensor; on-premises, nothing flows outward
- **Built for**: Manufacturing plants, Energy and grid, Oil, gas and water, Building and rail, Defense and public sector
- **Works with**: Modbus, DNP3, S7comm, EtherNet/IP, OPC UA, IEC 104, AutoSecOps

## See your site. Keep production running.

Pick one site. We connect, listen for a few weeks and show management what we find. Book a demo.

[Book a demo](https://calendly.com/anill-yagiz/singularity)

Architecture, deployment and integration details are shared under NDA.

Next **RoboDR** Robot securityMeet RoboDR
