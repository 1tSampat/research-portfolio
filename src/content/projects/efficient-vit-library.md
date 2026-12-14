---
title: "EfficientViT Library"
description: "High-performance implementation of efficient Vision Transformer variants with dynamic token pruning"
technologies: ["Python", "PyTorch", "CUDA", "ONNX", "TensorRT"]
url: "https://github.com/username/efficientvit"
githubUrl: "https://github.com/username/efficientvit"
demoUrl: "https://efficientvit.demo.example.com"
image: "/projects/efficientvit.png"
featured: true
startDate: "2022-09-01"
endDate: "2023-12-15"
status: "completed"
---

Official implementation of the EfficientViT architecture from our CVPR 2023 paper, providing optimized inference for Vision Transformers on edge devices.

## Key Features

- **Dynamic Token Pruning**: Runtime-adaptive token reduction based on input complexity
- **Multiple Backbones**: DeiT, Swin, PVT, and ConvNeXt variants with pruning support
- **Hardware Optimization**: CUDA kernels for token selection, TensorRT integration for NVIDIA GPUs
- **Export Pipeline**: Seamless ONNX → TensorRT → TensorFlow Lite conversion
- **Benchmarks**: Comprehensive latency/accuracy trade-off analysis across devices (Jetson, Raspberry Pi, Mobile)

## Performance Results

| Model | Top-1 Acc | FLOPs | Latency (V100) | Latency (Jetson AGX) |
|-------|-----------|-------|----------------|---------------------|
| DeiT-S | 79.8% | 4.6G | 8.2ms | 42ms |
| **EfficientViT-S (Ours)** | **79.3%** | **2.1G** | **4.1ms** | **18ms** |
| Swin-T | 81.3% | 4.5G | 9.8ms | 51ms |
| **EfficientViT-Swin-T (Ours)** | **80.9%** | **2.3G** | **5.2ms** | **22ms** |

## Adoption

- Integrated into MMClassification and timm libraries
- Used in production at 2 autonomous vehicle companies
- 1.8k GitHub stars, 300+ forks

## Lessons Learned

Dynamic pruning introduces non-deterministic computation graphs, requiring careful handling during ONNX export. We developed a custom symbolic tracer to preserve pruning logic in exported models.