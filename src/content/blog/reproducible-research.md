---
title: "Building Reproducible Research Pipelines: From Experiment to Publication"
date: "2024-01-20"
excerpt: "A practical framework for reproducible ML research covering experiment tracking, environment management, data versioning, and automated reporting."
tags: ["Reproducibility", "MLOps", "Experiment Tracking", "Best Practices", "Open Science"]
readingTime: "18 min read"
featured: false
---

Reproducibility is the cornerstone of scientific progress, yet ML research faces unique challenges: non-deterministic GPUs, evolving dependencies, massive datasets, and complex pipelines. This guide presents a battle-tested framework for reproducible research that scales from solo projects to large collaborations.

## The Reproducibility Crisis in ML

Studies show that **60-70% of ML papers are not reproducible** without author assistance. Common failure modes:

- Missing random seeds and non-deterministic operations
- Unpinned dependencies leading to environment drift
- Data preprocessing not documented or versioned
- Hyperparameters scattered across scripts and configs
- Compute environment (GPU, CUDA, drivers) not recorded
- Manual steps in the pipeline that can't be automated

## The Reproducibility Stack

### Layer 1: Configuration Management

**Hydra** - Hierarchical configuration with overrides:

```yaml
# config.yaml
defaults:
  - model: resnet50
  - dataset: imagenet
  - trainer: default
  - _self_

model:
  name: resnet50
  pretrained: true
  num_classes: 1000

dataset:
  name: imagenet
  data_dir: ${oc.env:DATA_DIR}/imagenet
  batch_size: 256
  num_workers: 8
  train_transform: standard
  val_transform: standard

trainer:
  max_epochs: 100
  accelerator: gpu
  devices: 4
  precision: 16-mixed
  strategy: ddp
  logger: wandb
  callbacks:
    - model_checkpoint
    - early_stopping
    - learning_rate_monitor

seed: 42
```

```python
# train.py
import hydra
from omegaconf import DictConfig, OmegaConf
import pytorch_lightning as pl

@hydra.main(config_path="configs", config_name="config", version_base="1.3")
def train(cfg: DictConfig) -> None:
    # Print resolved config for logging
    print(OmegaConf.to_yaml(cfg))
    
    # Set seeds for reproducibility
    pl.seed_everything(cfg.seed, workers=True)
    
    # Instantiate components from config
    model = hydra.utils.instantiate(cfg.model)
    datamodule = hydra.utils.instantiate(cfg.dataset)
    trainer = pl.Trainer(**cfg.trainer)
    
    trainer.fit(model, datamodule)

if __name__ == "__main__":
    train()
```

**Run with overrides**: `python train.py model.num_classes=100 dataset.batch_size=128 trainer.max_epochs=50`

### Layer 2: Experiment Tracking

**Weights & Biases** (or MLflow, ClearML) for centralized tracking:

```python
import wandb
from pytorch_lightning.loggers import WandbLogger

# Automatic logging of hyperparameters, metrics, gradients, artifacts
wandb_logger = WandbLogger(
    project="medical-ai",
    name=f"{cfg.model.name}-{cfg.dataset.name}-{wandb.util.generate_id()}",
    config=OmegaConf.to_container(cfg, resolve=True),
    tags=["baseline", "imagenet", "resnet50"],
    notes="Initial baseline with standard augmentation",
)

# Log model checkpoints as artifacts
trainer = pl.Trainer(
    logger=wandb_logger,
    callbacks=[
        ModelCheckpoint(
            dirpath="checkpoints/",
            filename="{epoch}-{val_acc:.4f}",
            monitor="val_acc",
            mode="max",
            save_top_k=3,
        )
    ],
)
```

**Key metrics to log automatically**:
- Hyperparameters (all config values)
- Training/validation metrics per epoch
- Learning rate schedules
- Gradient norms and weight histograms
- System metrics (GPU utilization, memory, throughput)
- Model checkpoints and best models
- Predictions on validation set (for qualitative analysis)

### Layer 3: Environment Management

**Conda + pip-tools for reproducible environments**:

```yaml
# environment.yml
name: medical-ai
channels:
  - pytorch
  - nvidia
  - conda-forge
  - defaults
dependencies:
  - python=3.10
  - pytorch=2.1
  - pytorch-cuda=12.1
  - torchvision=0.16
  - torchaudio=2.1
  - pytorch-lightning=2.1
  - monai=1.3
  - wandb=0.16
  - hydra-core=1.3
  - omegaconf=2.3
  - pip
  - pip:
    - -r requirements.txt
```

```text
# requirements.in (source)
torch==2.1.0
torchvision==0.16.0
pytorch-lightning==2.1.0
monai==1.3.0
wandb==0.16.1
hydra-core==1.3.2
omegaconf==2.3.0
timm==0.9.12
einops==0.7.0
scikit-learn==1.3.0
pandas==2.1.0
numpy==1.24.0
```

```bash
# Compile locked requirements
pip-compile requirements.in --output-file=requirements.txt --generate-hashes

# Install exact versions
pip install -r requirements.txt
```

**Docker for complete environment capture**:

```dockerfile
# Dockerfile
FROM nvidia/cuda:12.1-runtime-ubuntu22.04

ENV DEBIAN_FRONTEND=noninteractive
ENV PYTHONUNBUFFERED=1

# Install system dependencies
RUN apt-get update && apt-get install -y --no-install-recommends \
    git curl wget ca-certificates \
    libglib2.0-0 libsm6 libxext6 libxrender-dev libgl1-mesa-glx \
    && rm -rf /var/lib/apt/lists/*

# Install conda
RUN wget https://repo.anaconda.com/miniconda/Miniconda3-latest-Linux-x86_64.sh -O /tmp/miniconda.sh \
    && bash /tmp/miniconda.sh -b -p /opt/conda \
    && rm /tmp/miniconda.sh

ENV PATH=/opt/conda/bin:$PATH

# Copy environment files
COPY environment.yml requirements.txt /tmp/
RUN conda env create -f /tmp/environment.yml && conda clean -afy

ENV CONDA_DEFAULT_ENV=medical-ai
ENV PATH=/opt/conda/envs/medical-ai/bin:$PATH

WORKDIR /workspace
COPY . .

# Record exact environment
RUN conda list --explicit > conda-packages.txt \
    && pip freeze > pip-packages.txt
```

### Layer 4: Data Versioning

**DVC (Data Version Control)** for large datasets:

```bash
# Initialize DVC
dvc init
dvc remote add -d myremote s3://my-bucket/dvc-store

# Track dataset
dvc add data/imagenet/
git add data/imagenet.dvc .gitignore
git commit -m "Add ImageNet dataset"

# Track model checkpoints
dvc add checkpoints/best_model.ckpt
git add checkpoints/best_model.ckpt.dvc .gitignore
git commit -m "Add best model checkpoint"

# Pipeline stages
dvc stage add -n train \
  -d src/train.py -d configs/config.yaml -d data/imagenet/ \
  -o checkpoints/ \
  python src/train.py

dvc repro  # Reproduce entire pipeline
```

**Data documentation with Data Cards**:

```markdown
# Data Card: CheXpert Dataset

## Dataset Summary
- **Source**: Stanford ML Group
- **Version**: 1.0.0 (accessed 2024-01-15)
- **Size**: 224,316 chest X-rays from 65,240 patients
- **Labels**: 14 thoracic pathologies + "No Finding"
- **Split**: Official train/val/test (patient-disjoint)

## Collection
- **Institution**: Stanford Hospital
- **Period**: 2002-2017
- **Demographics**: Age 18-100, 53% female
- **Equipment**: Various GE/Philips/Siemens systems

## Preprocessing
- **Resizing**: 320×320, preserving aspect ratio with padding
- **Normalization**: ImageNet mean/std (0.485, 0.456, 0.406), (0.229, 0.224, 0.225)
- **Augmentation**: Random horizontal flip, rotation ±15°, color jitter

## Ethical Considerations
- **Consent**: Waived (retrospective, de-identified)
- **IRB**: Stanford IRB #45892
- **Bias**: Known demographic imbalances documented in Appendix A
- **License**: Research use only, commercial use requires agreement

## Version History
| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2024-01-15 | Initial release |
```

### Layer 5: Automated Reporting

**Generate paper-ready tables and figures automatically**:

```python
import pandas as pd
import wandb
from scipy import stats

def generate_results_table(runs: list[wandb.apis.public.Run]) -> pd.DataFrame:
    """Aggregate results across seeds/runs for paper tables"""
    results = []
    for run in runs:
        config = run.config
        summary = run.summary
        results.append({
            'model': config.get('model.name'),
            'dataset': config.get('dataset.name'),
            'seed': config.get('seed'),
            'val_acc': summary.get('val_acc'),
            'val_auc': summary.get('val_auc'),
            'train_time_hours': summary.get('_runtime') / 3600,
            'peak_gpu_memory_gb': summary.get('gpu_memory_peak') / 1024**3,
        })
    
    df = pd.DataFrame(results)
    
    # Aggregate across seeds
    agg = df.groupby(['model', 'dataset']).agg({
        'val_acc': ['mean', 'std', 'count'],
        'val_auc': ['mean', 'std'],
        'train_time_hours': 'mean',
        'peak_gpu_memory_gb': 'max',
    }).round(4)
    
    return agg

def statistical_significance(df: pd.DataFrame, baseline: str, metric: str = 'val_acc'):
    """Paired t-test across seeds for significance testing"""
    baseline_scores = df[df['model'] == baseline][metric].values
    results = {}
    for model in df['model'].unique():
        if model == baseline: continue
        model_scores = df[df['model'] == model][metric].values
        if len(baseline_scores) == len(model_scores):
            t_stat, p_val = stats.ttest_rel(baseline_scores, model_scores)
            results[model] = {'t_stat': t_stat, 'p_value': p_val, 'significant': p_val < 0.05}
    return results
```

**LaTeX table generation**:

```python
def to_latex_table(df: pd.DataFrame, caption: str, label: str) -> str:
    """Convert results DataFrame to LaTeX table"""
    latex = df.to_latex(
        caption=caption,
        label=label,
        column_format='l' + 'c' * len(df.columns),
        multicolumn=True,
        multicolumn_format='c',
        escape=False,
    )
    # Add booktabs formatting
    latex = latex.replace('\\toprule', '\\toprule\n\\midrule')
    latex = latex.replace('\\bottomrule', '\\midrule\n\\bottomrule')
    return latex
```

### Layer 6: Computational Reproducibility

**Enforce determinism**:

```python
import torch
import numpy as np
import random
import os

def set_deterministic(seed: int = 42):
    """Set all random seeds and enforce deterministic operations"""
    random.seed(seed)
    np.random.seed(seed)
    torch.manual_seed(seed)
    torch.cuda.manual_seed_all(seed)
    
    # Enforce deterministic algorithms (may impact performance)
    torch.use_deterministic_algorithms(True)
    torch.backends.cudnn.deterministic = True
    torch.backends.cudnn.benchmark = False
    
    # Environment variables for libraries
    os.environ['PYTHONHASHSEED'] = str(seed)
    os.environ['CUBLAS_WORKSPACE_CONFIG'] = ':4096:8'
    
    # For DataLoader workers
    def worker_init_fn(worker_id):
        worker_seed = seed + worker_id
        np.random.seed(worker_seed)
        random.seed(worker_seed)
    
    return worker_init_fn

# Use in DataLoader
dataloader = DataLoader(
    dataset, 
    worker_init_fn=set_deterministic(cfg.seed),
    generator=torch.Generator().manual_seed(cfg.seed)
)
```

**Record compute environment**:

```python
import subprocess
import sys
import torch

def log_environment():
    """Capture complete compute environment"""
    env = {
        'python_version': sys.version,
        'pytorch_version': torch.__version__,
        'cuda_version': torch.version.cuda,
        'cudnn_version': torch.backends.cudnn.version(),
        'gpu_name': torch.cuda.get_device_name(0) if torch.cuda.is_available() else 'CPU',
        'gpu_count': torch.cuda.device_count(),
        'git_commit': subprocess.check_output(['git', 'rev-parse', 'HEAD']).decode().strip(),
        'git_diff': subprocess.check_output(['git', 'diff']).decode(),
        'pip_freeze': subprocess.check_output([sys.executable, '-m', 'pip', 'freeze']).decode(),
    }
    return env
```

## Reproducibility Checklist for Papers

### Before Submission
- [ ] All random seeds set and logged
- [ ] Exact dependency versions pinned (requirements.txt + hashes)
- [ ] Data preprocessing fully documented and versioned
- [ ] Hyperparameters in config files, not hardcoded
- [ ] Training runs tracked with metrics and artifacts
- [ ] Statistical significance tested across multiple seeds (≥5)
- [ ] Compute environment recorded (GPU, CUDA, driver versions)
- [ ] Code released with license (MIT/Apache 2.0 recommended)
- [ ] Data availability statement with access instructions
- [ ] Pre-trained models hosted with DOIs (Zenodo/Figshare)

### For Reviewers
- [ ] Anonymous code release (GitHub + Zenodo DOI)
- [ ] Reproduction README with exact commands
- [ ] Expected runtime and hardware requirements
- [ ] Pre-trained checkpoints for quick validation
- [ ] Docker image or conda environment file

### Post-Publication
- [ ] Archive code + data + environment (Zenodo/Figshare)
- [ ] Respond to reproduction requests within 2 weeks
- [ ] Maintain issue tracker for reproduction bugs
- [ ] Update with errata if issues discovered

## Tools Summary

| Category | Tool | Purpose |
|----------|------|---------|
| Config | Hydra | Hierarchical config with overrides |
| Tracking | W&B / MLflow | Experiment logging, visualization |
| Environment | Conda + pip-tools / Docker | Reproducible dependencies |
| Data | DVC | Data/model versioning, pipelines |
| Orchestration | DVC / Prefect | Pipeline execution |
| Reporting | Custom + Pandas | Automated tables, statistics |
| Archival | Zenodo / Figshare | Long-term DOIs for code/data |

## Final Thoughts

Reproducibility isn't a binary property—it's a spectrum. Start with the basics (seeds, configs, tracking) and incrementally add rigor. The investment pays off: reproducible experiments are easier to debug, extend, and collaborate on.

The most impactful research isn't just novel—it's **buildable upon**. When others can reproduce and extend your work, your influence compounds.

---

*Want to see this in practice? Check out our [Medical AI Toolkit](/projects/medical-ai-toolkit) which implements this full reproducibility stack.*