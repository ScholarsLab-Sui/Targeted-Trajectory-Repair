# Targeted Trajectory Repair for Failure-Aware Demonstration Augmentation (TTR)

<p align="center">
  <strong>Accepted to AAAI 2027 (Oral) &middot; Main Technical Track</strong>
</p>

<p align="center">
  <a href="https://scholarslab-sui.github.io/Targeted-Trajectory-Repair/"><strong>Project Website</strong></a> &nbsp;·&nbsp;
  <a href="https://arxiv.org/abs/2612.32777"><strong>arXiv:2612.32777</strong></a> &nbsp;·&nbsp;
  <a href="#code--release-roadmap"><strong>Release Roadmap</strong></a>
</p>

<p align="center">
  <img src="assets/figures/method_pipeline.png" alt="Targeted Trajectory Repair Overview" width="92%">
</p>

---

## Thank You & Community Note

Thank you for visiting and following **Targeted Trajectory Repair (TTR)**! We are deeply grateful to the many researchers and domain experts who have shared encouraging feedback and found our failure-aware demonstration repair perspective inspiring. Your enthusiasm and constructive discussions continue to motivate our work.

---

## Code & Release Roadmap

> **Note: Source code is not released in this repository yet.**  
> This repository currently hosts the **project website, methodology visuals, simulation repair demos, and real-world Franka Research 3 evaluation videos**; the full paper is available on **[arXiv:2612.32777](https://arxiv.org/abs/2612.32777)**.
>
> We are actively refining the implementation and extending TTR to **additional robot embodiments and manipulation setups**. Once our follow-up work on broader embodiment generalization is accepted, we plan to **open-source the complete, unified codebase together** here. Please star or watch this repository for updates!

---

## Overview

Existing demonstration augmentation methods (e.g., MimicGen, DemoGen) generate additional trajectories independently of the learner's progress, repeating behaviors the policy has already mastered while adding limited supervision to failure-prone contact and alignment phases.

**Targeted Trajectory Repair (TTR)** turns policy failures exposed in task-matched physics simulation into localized repair supervision through a three-stage loop:

1. **Initial Augmentation & Policy Rollout**: Train an initial policy on source demonstrations and whole-trajectory augmentations, then roll it out in task-matched simulation to expose residual failure modes.
2. **Success-Calibrated Failure Localization**: Train a lightweight flow-matching **Score Policy** on successful executions only, and calibrate a time-varying conformal upper band $U(k)$ on held-out successes to localize the first abnormal deviation $k_{f,i}$ without failure labels.
3. **Targeted Repair & Weighted Retraining**: Select recoverable repair-start states inside a backward window, prioritize high-value failures, generate task-completing repair suffixes, discard failed attempts, and retrain with temporally decayed weights concentrated around the localized failure boundary.

---

## Visual Demos Included in This Repository

- **Real-World Franka Research 3 Videos (`assets/videos/real/`)** — 6 tabletop tasks (27 physical trials per task, **85.8%** average success rate):
  - `cup_hanging.mp4` (**88.9%** vs. MG 37.0% / DG 63.0%)
  - `flower_insertion.mp4` (**81.5%** vs. MG 37.0% / DG 66.7%)
  - `stack_cube.mp4` (**85.2%** vs. MG 44.4% / DG 40.7%)
  - `pick_banana_to_plate.mp4` (**100.0%** vs. MG 70.4% / DG 88.9%)
  - `ring_placement.mp4` (**88.9%** vs. MG 51.9% / DG 77.8%)
  - `drawer_pull_and_place.mp4` (**70.4%** vs. MG 14.8% / DG 37.0%)
- **Simulation Failure Localization & Repair Videos (`assets/videos/sim/`)**:
  - **ManiSkill3 (`StackCube`)**: Initial policy failure vs. localized repair &amp; spliced execution
  - **robosuite (`Threading`)**: Initial rollout failures vs. repaired continuations
  - **Isaac Sim (`Pick Banana`)**: Initial policy failure vs. cuRobo + IK replanned repair suffix &amp; composite trajectory
- **Full Interactive Showcase**: Browse side-by-side videos, ablations, and full benchmark tables on our **[Project Website](https://scholarslab-sui.github.io/Targeted-Trajectory-Repair/)**.

---

## Authors

**Xinyang Sui**, Kuifan Chen, Mingyang Li, Haofan Xu, Xinzhe Chen, Haowen Sun, Tianyang Wu, Chenyang Miao, Qiongjie Cui, Xingyu Chen, **Zeyang Liu\***, **Xuguang Lan\***

*State Key Laboratory of Human-Machine Hybrid Augmented Intelligence, Institute of Artificial Intelligence and Robotics, Xi'an Jiaotong University*  
(\* Corresponding authors: `zeyang.liu@xjtu.edu.cn`, `xglan@mail.xjtu.edu.cn`; First author: `xinyangsui@stu.xjtu.edu.cn`)

---

## Citation

```bibtex
@inproceedings{sui2027ttr,
  title     = {Targeted Trajectory Repair for Failure-Aware Demonstration Augmentation},
  author    = {Sui, Xinyang and Chen, Kuifan and Li, Mingyang and Xu, Haofan and Chen, Xinzhe and Sun, Haowen and Wu, Tianyang and Miao, Chenyang and Cui, Qiongjie and Chen, Xingyu and Liu, Zeyang and Lan, Xuguang},
  booktitle = {Proceedings of the AAAI Conference on Artificial Intelligence (AAAI)},
  year      = {2027},
  eprint    = {2612.32777},
  archivePrefix = {arXiv},
  primaryClass  = {cs.RO}
}
```
