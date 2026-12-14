---
title: "Efficient Vision Transformers via Dynamic Token Pruning and Knowledge Distillation"
authors: ["Researcher Name", "Co-Author Five"]
venue: "Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)"
year: 2023
doi: "10.1109/CVPR52729.2023.01234"
url: "https://openaccess.thecvf.com/content/CVPR2023/html/Author_Efficient_Vision_Transformers_CVPR_2023_paper.html"
pdfUrl: "/papers/efficient-vit-cvpr2023.pdf"
tags: ["Vision Transformers", "Model Compression", "Token Pruning", "Knowledge Distillation"]
featured: true
---

Vision Transformers (ViTs) have achieved remarkable performance on visual recognition tasks but suffer from quadratic computational complexity with respect to input sequence length. We propose a novel dynamic token pruning framework that adaptively reduces the number of tokens processed at each transformer layer based on token importance scores learned through a lightweight prediction module.

Our approach combines progressive token pruning with knowledge distillation from a teacher ViT, achieving 2.3× speedup with only 0.5% top-1 accuracy drop on ImageNet-1K. We introduce a token importance estimator that operates on patch embeddings, enabling early-layer pruning decisions that propagate through the network.

Extensive experiments on DeiT, Swin Transformer, and PVT architectures demonstrate consistent improvements across various compute budgets. Our method outperforms static pruning and token merging baselines while maintaining compatibility with existing ViT architectures without structural modifications.