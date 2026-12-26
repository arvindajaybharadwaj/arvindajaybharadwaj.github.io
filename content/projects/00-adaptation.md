---
title: Amortized Weight Adaptation for GNNs under Distribution Shift
tag: Graph learning · Test-time adaptation
group: Research
status: Ongoing
---

A graph neural network trained on data from one region or time period can lose accuracy when the data changes. Adapting the model to each new graph takes repeated optimisation steps. I wanted to know whether a generator could predict the weight updates directly.

Across three GNN architectures, I tested two ways to generate low-rank updates. Hypernetworks were 7.4–27.3× faster than iterative adaptation and diffusion models were 2.9–8.1× faster. Diffusion models generalised better than hypernetworks across regions, but worse across time periods.
