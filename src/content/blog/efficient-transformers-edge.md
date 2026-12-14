---
title: "Deploying Vision Transformers on Edge Devices: Lessons from Production"
date: "2024-02-28"
excerpt: "Practical insights from deploying ViT models on Jetson, Raspberry Pi, and mobile devices. Covers quantization, pruning, compilation, and profiling."
tags: ["Vision Transformers", "Edge Deployment", "Model Optimization", "TensorRT", "ONNX"]
readingTime: "15 min read"
featured: true
---

Vision Transformers have revolutionized computer vision, but their quadratic attention complexity makes edge deployment challenging. After deploying ViT variants across dozens of edge devices in production, here are the hard-won lessons.

## The Edge Deployment Reality

### Device Landscape

| Device | Compute | Memory | Typical Use Case |
|--------|---------|--------|------------------|
| Jetson Orin NX | 100 TOPS | 16GB | Robotics, autonomous systems |
| Jetson Nano | 0.5 TOPS | 4GB | Entry-level edge AI |
| Raspberry Pi 5 | ~2 TOPS | 8GB | IoT, prototyping |
| iPhone 15 Pro | 35 TOPS | 8GB | Mobile apps |
| Snapdragon 8 Gen 3 | 45 TOPS | 12-24GB | Android flagship |

### The ViT Challenge

Standard ViT-B/16: 86M params, 17.6G FLOPs, 384×384 input → **too heavy for most edge devices**.

Even DeiT-Small: 22M params, 4.6G FLOPs → **marginal on Jetson Nano, comfortable on Orin**.

## Optimization Pipeline

### 1. Architecture Selection

Start with efficient architectures designed for edge:

```python
# Recommended edge-friendly ViT variants
from timm import create_model

# MobileViT - hybrid CNN+Transformer, 2.3M params
model = create_model('mobilevit_s', pretrained=True)

# EfficientFormer - metaformer design, 12M params  
model = create_model('efficientformer_l1', pretrained=True)

# EdgeViT - hierarchical attention, 5.3M params
model = create_model('edgevit_xxs', pretrained=True)

# Our EfficientViT with dynamic pruning - 2.1G FLOPs
model = create_model('efficientvit_s', pretrained=True)
```

### 2. Quantization Strategy

**Post-Training Quantization (PTQ)** - Start here:

```python
import torch
from torch.ao.quantization import quantize_dynamic

# Dynamic quantization (weights only) - easiest win
model_quantized = quantize_dynamic(
    model, {torch.nn.Linear}, dtype=torch.qint8
)
# Typical: 15-20% accuracy drop, 2-3x speedup
```

**Quantization Aware Training (QAT)** - Better accuracy:

```python
from torch.ao.quantization import QConfig, default_qconfig
from torch.ao.quantization.quantize_fx import prepare_fx, convert_fx

qconfig = QConfig(
    activation=default_qconfig.activation,
    weight=default_qconfig.weight
)

model_prepared = prepare_fx(model, qconfig_dict={"": qconfig})
# Fine-tune with calibration data
model_qat = convert_fx(model_prepared)
# Typical: 1-3% accuracy drop, 3-4x speedup
```

**INT4 Quantization** - Maximum compression:

```python
# Using bitsandbytes or AWQ for INT4
from auto_gptq import AutoGPTQForCausalLM

# For LLMs/large ViTs - 4-bit weights, 16-bit activations
model_int4 = AutoGPTQForCausalLM.from_quantized(
    "model_path", use_safetensors=True, device="cuda:0"
)
```

### 3. Structural Pruning

Remove redundant attention heads and MLP neurons:

```python
from torch.nn.utils import prune

# Attention head pruning
for block in model.blocks:
    # Compute head importance via gradient × activation
    head_importance = compute_head_importance(block.attn)
    # Prune bottom 30% heads
    prune_heads(block.attn, head_importance, ratio=0.3)

# MLP neuron pruning
for block in model.blocks:
    neuron_importance = compute_neuron_importance(block.mlp)
    prune_neurons(block.mlp, neuron_importance, ratio=0.4)
```

### 4. Knowledge Distillation

Distill from large teacher to small student:

```python
import torch.nn.functional as F

def distillation_loss(student_logits, teacher_logits, labels, alpha=0.7, T=4.0):
    """Combine hard labels with soft teacher predictions"""
    hard_loss = F.cross_entropy(student_logits, labels)
    soft_loss = F.kl_div(
        F.log_softmax(student_logits / T, dim=1),
        F.softmax(teacher_logits / T, dim=1),
        reduction='batchmean'
    ) * (T * T)
    return alpha * soft_loss + (1 - alpha) * hard_loss
```

## Compilation & Runtime

### ONNX Export (Universal Intermediate)

```python
import torch.onnx

dummy_input = torch.randn(1, 3, 224, 224)
torch.onnx.export(
    model, dummy_input, "model.onnx",
    input_names=['input'], output_names=['output'],
    dynamic_axes={'input': {0: 'batch'}, 'output': {0: 'batch'}},
    opset_version=17, do_constant_folding=True
)
```

### TensorRT (NVIDIA GPUs/Jetson)

```python
import tensorrt as trt

# Build engine with FP16
builder = trt.Builder(logger)
config = builder.create_builder_config()
config.set_flag(trt.BuilderFlag.FP16)
config.set_memory_pool_limit(trt.MemoryPoolType.WORKSPACE, 1 << 30)

# Parse ONNX
parser = trt.OnnxParser(network, logger)
parser.parse_from_file("model.onnx")

# Build and serialize
engine = builder.build_serialized_network(network, config)
with open("model.engine", "wb") as f:
    f.write(engine)
```

**TensorRT Tips**:
- Use `trtexec` for quick benchmarking: `trtexec --onnx=model.onnx --fp16 --workspace=1024`
- Enable DLA (Deep Learning Accelerator) on Jetson for power efficiency
- Profile with `nsys` to identify bottlenecks

### Core ML (Apple Silicon)

```python
import coremltools as ct

# Convert from ONNX
mlmodel = ct.convert(
    "model.onnx",
    source="onnx",
    compute_precision=ct.precision.FLOAT16,
    minimum_deployment_target=ct.target.iOS16
)
mlmodel.save("model.mlpackage")
```

### TFLite (Mobile/Embedded)

```python
import tensorflow as tf

# Convert from Keras or SavedModel
converter = tf.lite.TFLiteConverter.from_saved_model("saved_model")
converter.optimizations = [tf.lite.Optimize.DEFAULT]
converter.target_spec.supported_types = [tf.float16]
tflite_model = converter.convert()
```

## Profiling & Benchmarking

### Latency Measurement

```python
import time
import torch

def benchmark(model, input_shape=(1, 3, 224, 224), warmup=10, runs=100):
    model.eval()
    x = torch.randn(input_shape)
    
    # Warmup
    with torch.no_grad():
        for _ in range(warmup):
            _ = model(x)
    
    # Timed runs
    times = []
    with torch.no_grad():
        for _ in range(runs):
            start = time.perf_counter()
            _ = model(x)
            times.append(time.perf_counter() - start)
    
    return {
        'mean_ms': np.mean(times) * 1000,
        'std_ms': np.std(times) * 1000,
        'p99_ms': np.percentile(times, 99) * 1000,
        'fps': 1.0 / np.mean(times)
    }
```

### Memory Profiling

```python
# Peak memory during inference
import torch

torch.cuda.reset_peak_memory_stats()
with torch.no_grad():
    _ = model(x)
peak_memory = torch.cuda.max_memory_allocated() / 1024**2  # MB
print(f"Peak GPU memory: {peak_memory:.1f} MB")
```

### Accuracy Verification

Always verify optimized model matches original:

```python
def verify_accuracy(original, optimized, dataloader, tolerance=1e-3):
    """Check that optimization doesn't break predictions"""
    original.eval()
    optimized.eval()
    
    max_diff = 0.0
    for x, _ in dataloader:
        with torch.no_grad():
            orig_out = original(x)
            opt_out = optimized(x)
            diff = (orig_out - opt_out).abs().max().item()
            max_diff = max(max_diff, diff)
    
    assert max_diff < tolerance, f"Accuracy drift: {max_diff}"
    print(f"Max difference: {max_diff:.6f} ✓")
```

## Production Checklist

- [ ] **Model validation**: Accuracy on held-out test set matches training
- [ ] **Latency budget**: Meets P99 latency requirements under load
- [ ] **Memory budget**: Fits in device memory with headroom for OS/other processes
- [ ] **Power profile**: Thermal throttling tested under sustained load
- [ ] **Numerical stability**: No NaN/Inf outputs on edge-case inputs
- [ ] **Rollback plan**: Can revert to previous model version in <5 minutes
- [ ] **Monitoring**: Latency, error rate, drift detection in production
- [ ] **Documentation**: Model card with intended use, limitations, ethics

## Real-World Results

| Configuration | Device | Latency (ms) | FPS | Accuracy | Power (W) |
|---------------|--------|--------------|-----|----------|-----------|
| DeiT-S FP32 | Jetson Orin | 12.3 | 81 | 79.8% | 18 |
| DeiT-S FP16 TRT | Jetson Orin | 4.1 | 244 | 79.5% | 15 |
| EfficientViT-S FP16 TRT | Jetson Orin | **2.8** | **357** | **79.3%** | **12** |
| MobileViT-S FP16 CoreML | iPhone 15 | 8.2 | 122 | 78.4% | - |
| EfficientViT-S INT4 | Jetson Orin | **1.9** | **526** | 77.8% | 10 |

## Key Takeaways

1. **Architecture choice matters more than optimization**: Start with edge-efficient ViTs
2. **FP16 TensorRT is the sweet spot**: 2-3x speedup with minimal accuracy loss
3. **Dynamic shapes hurt performance**: Use fixed input sizes, pad if necessary
4. **Profile on target hardware**: Desktop GPU numbers don't translate to edge
5. **Automate the pipeline**: CI/CD for model optimization prevents regressions

The gap between research ViTs and production edge ViTs is narrowing rapidly. With the right architecture and optimization pipeline, you can run respectable Vision Transformers on surprisingly modest hardware.

---

*Want to try the optimization pipeline? Check out our [EfficientViT Library](/projects/efficient-vit-library) for ready-to-deploy models and automation scripts.*