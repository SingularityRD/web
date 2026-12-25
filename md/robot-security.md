---
title: "Robot cybersecurity: ROS 2, humanoids and quadrupeds"
description: "Robot cybersecurity makes sure only the right people command a robot. How robots get hijacked, why cutting power fails, and eight questions before you buy."
url: https://www.singularityrd.com/robot-security.html
---

# What is robot cybersecurity, and how do you protect a robot?

Robot cybersecurity makes sure a robot takes orders only from the right people, stops safely if hijacked, and can prove what happened.

Robot cybersecurity · guide

The short version

A hijacked laptop loses data. A hijacked robot moves. The order has to be checked before it reaches the motors.

[Türkçe oku](https://www.singularityrd.com/robot-guvenligi.html)

[한국어로 읽기](https://www.singularityrd.com/ko-robot-security.html)

Robots are moving into plants, warehouses and streets. Each one is a computer on wheels or legs. The difference is that this one is heavy, fast and works next to people.

## How robots get hijacked

- **Orders over the network.** Unless DDS Security is switched on, ROS 2 motion traffic is not authenticated. Anyone on the network can say “walk”.
- **Bluetooth and Wi-Fi.** UniPwn (CVE-2025-35027), published in 2025, showed that widely used robots could be taken over through wireless setup.
- **The onboard computer.** New software, changed apps, or defenses switched off.
- **Fooled sensors.** Fake or frozen data makes the robot see the wrong world.

## Why “just cut the power” fails

Cut the motors of a humanoid or a four-legged robot and it falls. If someone is standing there, that can hurt more than the attack. The right response comes in stages: warn, restrict, slow down, pause, safe state.

## Safety is not security

Safety stops a robot from hurting someone by accident. Security stops someone from making it do so. Neither replaces the other, and a good security layer never touches the emergency stop.

## Eight questions before you buy a robot

1. Are motion commands authenticated?
2. Which addresses does it connect to?
3. Can wireless setup be switched off?
4. Are updates signed?
5. How fast are known holes closed?
6. Can its log be changed afterwards?
7. How does it stop if hijacked? Does it fall?
8. Do its alerts reach our security team?

## Selling in Europe

Under the EU Cyber Resilience Act, vulnerability reporting has applied since September 2026, and all duties apply from December 2027. The Machinery Regulation also treats cybersecurity as part of machine safety.

## What tools exist?

Few. [Alias Robotics](https://aliasrobotics.com/ris.php) in Spain offers the Robot Immune System, protection that sits on the robot, and lists collaborative arms, mobile robots, quadrupeds and humanoids among those it has validated. Ask each vendor which robot models and ROS versions it supports today. Facts about other vendors come from their own public pages, linked above, as read in December 2026. Products change, so confirm with the vendor. All names belong to their owners. Singularity is not affiliated with any of them.

## How Singularity does it

[RoboDR](https://www.singularityrd.com/robodr.html)

reads every command sent to the motors and passes, limits or rejects it. It supports Unitree quadrupeds and humanoids and robots running ROS 2. Rules limit dangerous commands automatically. Pausing the robot, a safe state or a rollback needs two people. Every incident goes into a tamper-proof black box.

RoboDR is not a safety-rated component. It complements the robot’s own safety system and never replaces it. Singularity has offices in Delaware, İstanbul and Seoul.

## Questions people ask

### Is ROS 2 secure?

By default its motion traffic is not authenticated. DDS Security adds identity and encryption. You still need to check commands from an authorized computer that has been taken over.

### Can a humanoid robot be hacked?

Yes. In 2025 UniPwn (CVE-2025-35027) showed that widely used robots could be taken over through wireless setup.

### Which robots does RoboDR support?

Unitree quadrupeds and humanoids, and ROS 2 mobile robots and collaborative arms.

### Will RoboDR stop my robot on its own?

Its rules limit dangerous commands automatically. A pause, a safe state or a rollback waits for two people.

## Where to go next

Product

### RoboDR

It checks the order before the motors move.

Guide

### OT security

Protect the plant network around the robot.
