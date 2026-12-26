---
title: Posit Arithmetic Hardware Modules
tag: Python · PyRTL
group: Other
---

The posit number format uses a variable number of bits to encode scale, so hardware has to locate the remaining precision bits separately for each input. I built and simulated PyRTL modules that decode posit values, perform addition, multiplication and matrix multiplication, and normalise and round the results.
