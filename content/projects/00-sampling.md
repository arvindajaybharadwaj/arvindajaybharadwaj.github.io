---
title: Adaptive Pattern Sampling for Neural Graph Pattern Machines
tag: Graph learning · Uncertainty
group: Research
status: Under review
---

Neural Graph Pattern Machines predict a node’s label by sampling patterns in its neighbourhood. A fixed budget spends as much computation on an easy prediction as on a difficult one. We tested whether a model’s confidence could tell us which nodes would benefit from more samples.

We reused earlier computations and sampled more patterns for uncertain predictions. Compared with 128 patterns per node, inference was 1.48–2.75× faster and used 59–64% less peak GPU memory. Accuracy stayed within 0.5 percentage points on two of three datasets. On some nodes, confidence was low even when extra samples did little to improve the prediction.
