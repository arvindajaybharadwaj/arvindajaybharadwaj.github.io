---
title: HG-GPM for Intrusion Detection
tag: Provenance graphs
group: Research
status: Ongoing
---

A single system event can look harmless even when it forms part of an intrusion. I’m studying how to detect suspicious sequences of events in provenance graphs, which record how processes, files and other system entities interact.

I extended Neural Graph Pattern Machines to follow connections in both directions while respecting event timing. Bidirectional walks raised mean average precision from 0.736 to 0.843 on UNICORN Wget but hurt performance on ATLASv2. I also found that 49–67% of transitions repeated, limiting how much new information longer walks captured.
