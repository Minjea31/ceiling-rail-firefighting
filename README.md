<div align="center">

# Ceiling-Rail Firefighting

**Reinforcement learning for a ceiling-mounted firefighting robot in a simulated warehouse.**

[HTML presentation ↗](https://minjea31.github.io/ceiling-rail-firefighting/?slide=1#presentation) ·
[Video gallery ↗](https://minjea31.github.io/ceiling-rail-firefighting/#demos) ·
[학습 가이드](TRAINING.md) ·
[Quick start](#quick-start)

[![Recorded ceiling-rail firefighting demo](docs/media/fire.gif)](https://minjea31.github.io/ceiling-rail-firefighting/#fire-demo)

</div>

<details>
<summary><strong>Play the full recording in the README</strong></summary>

https://github.com/user-attachments/assets/f0a1a938-5130-4281-b99e-78177227fcae

</details>

## The task

A ceiling-mounted robot navigates a 20×16 m warehouse on a 3×3 rail grid. Every episode can vary the floor fires, obstacles, and damaged rail segments. The policy uses **185 observations** and **9 continuous controls** to move along the rails, aim the nozzle, and put out up to five spreading fires with **42 L of water**.

The reward combines suppression, water efficiency, and progress along usable rails. Once the first fire is out, the policy is rewarded for reaching a spray position, improving aim, and making an effective hit on the next fire. [Environment and reward code](simulation/fire_warehouse_transition.py)

## Results

We trained **24 configurations** using PPO, A2C, or SAC, four network architectures, and either curriculum or mixed-layout training. All configurations used training seed 41. The fixed evaluation included 10 episodes per condition across obstacles present or absent and rails intact or damaged.

| Final candidate | Fully suppressed | Median suppression at 9–10M steps | Mean water used |
| --- | ---: | ---: | ---: |
| PPO · 128×2 · curriculum | 39/40 (97.5%) | 92.5% | 7.3 L |
| **A2C · 128×3 · mixed layouts** | **40/40 (100%)** | **100%** | 8.0 L |

The interactive demo uses the A2C policy. [Results slide ↗](https://minjea31.github.io/ceiling-rail-firefighting/?slide=17#presentation)

## Quick start

Install the CPU Conda environment from the repository root and start the browser demo.

```bash
git clone https://github.com/Minjea31/ceiling-rail-firefighting.git
cd ceiling-rail-firefighting
conda env create -f environment.yml
conda activate firefighting-rl
python -m simulation.fire_playground
```

Open [localhost:8780](http://127.0.0.1:8780/), click the floor to place fires, then select **진압 시작** to run the bundled policy.

## Training

Use separate terminals for independent long-running experiments.

```bash
python -m training.fire_suppression --mode transition-curriculum --from-scratch
python -m training.fire_suppression --mode transition-unified --from-scratch
python -m training.fire_ablation --reward transition
```

[The training guide](TRAINING.md) covers checkpoints, transfer initialization, and a short six-configuration smoke run. The ablation writes CSV data and plots for suppression, water use and hit rate, and training diagnostics.

| Path | Contents |
| --- | --- |
| [simulation/](simulation/) and [models/](models/) | Gymnasium environments and MuJoCo model |
| [training/](training/) and [evaluation/](evaluation/) | PPO training, ablation, and evaluation reports |
| [demo/](demo/) and [checkpoints/](checkpoints/) | Interactive simulator and selected evaluation policies |
| [docs/](docs/) | HTML slide deck and recorded demos |

To open the presentation offline, run `python -m http.server 8000 --directory docs` and visit [localhost:8000](http://127.0.0.1:8000/).
