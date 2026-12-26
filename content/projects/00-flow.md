---
title: Efficient Flow-Based Simulation-Based Inference
tag: Generative modelling
group: Research
status: Ongoing
---

Given an observation, which settings of a simulator could have produced it? Each simulation can be costly, and even after training, some models need many steps to draw a single sample from the distribution of plausible settings.

I’m comparing Conditional Mean Flow and Flow Matching for Posterior Estimation to see how accurately they recover this distribution under different simulation budgets and how quickly they generate samples. I reproduced both methods on three benchmarks and used classifier two-sample tests to measure how easily a classifier could distinguish their samples from reference samples.
