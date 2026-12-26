---
title: SpladeX
tag: Information retrieval · Sphinx
group: Research
Code: https://github.com/arvindajaybharadwaj/sphinx-spladex
PyPI: https://pypi.org/project/sphinx-spladex/
Dataset: https://huggingface.co/datasets/Akshat131/CodeDoc-Sphinx-BEIR
Model: https://huggingface.co/Arvind0101/static-query-splade-code-docs
---

A developer can describe what a function does without knowing the terms its documentation uses. Keyword search can miss the right page, and static documentation sites often have no server to run a neural search model. I built SpladeX, a Sphinx extension that expands the search index at build time so the browser can search it without running a model.

On Rust documentation, SpladeX improved Recall@100 by 22.2% and nDCG@10 by 14.2% relative to BM25. I reduced the model’s parameter count by 58.4% through pruning and fine-tuning. Building the index was 17.3× faster and used 83% less peak memory than SPLADE-Code-06B.
