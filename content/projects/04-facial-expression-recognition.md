---
title: Facial Expression Recognition via Transfer Learning
tag: Python · PyTorch
group: Other
---

Some expressions appear far more often than others in FER-2013, so overall accuracy can hide which expressions a model struggles to recognise. I fine-tuned ResNet-18 with data augmentation and regularisation, reaching about 70% validation accuracy. I used a confusion matrix to identify which pairs of expressions the model most often confused.
