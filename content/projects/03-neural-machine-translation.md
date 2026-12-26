---
title: Neural Machine Translation - Encoder-Decoder with GRUs
tag: Python · PyTorch
group: Other
---

When a translation model generates a sentence one word at a time, an early mistake can affect every word that follows. I trained a GRU encoder–decoder on English–French sentence pairs from Europarl and studied how feeding the decoder the correct previous word during training affected training stability and translation quality on longer sentences.
