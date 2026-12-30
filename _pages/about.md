---
permalink: /
title: ""
excerpt: "Yanpeng Jia is an algorithm engineer working on 4D Gaussian Splatting, generative reconstruction, and controllable synthetic data for autonomous driving."
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

<section class="hero" id="about" aria-labelledby="hero-title">
  <p class="eyebrow">3D Vision · Generative Reconstruction · Autonomous Driving</p>
  <h1 id="hero-title">Yanpeng Jia <span>贾彦鹏</span></h1>
  <p class="hero__lead">I build editable 4D world representations and turn them into reliable training data for autonomous driving.</p>
  <p class="hero__bio">I am an Algorithm Engineer in the X Research Department at JD Logistics. My current work combines 4D Gaussian Splatting, diffusion models, and perception to reconstruct dynamic driving scenes and synthesize safety-critical corner cases. Previously, I focused on LiDAR odometry, dynamic SLAM, and robot localization.</p>
  <div class="hero__actions">
    <a class="button button--primary" href="#projects"><i class="fas fa-layer-group" aria-hidden="true"></i> Explore selected projects</a>
    <a class="button button--secondary" href="mailto:yaepiii@126.com"><i class="fas fa-envelope" aria-hidden="true"></i> Get in touch</a>
  </div>
  <ul class="research-tags" aria-label="Research interests">
    <li>4D Gaussian Splatting</li>
    <li>World Models</li>
    <li>Generative Diffusion Models</li>
    <li>FeedForward Reconstruction</li>
    <li>LiDAR SLAM</li>
  </ul>
</section>

<section class="page-section" id="projects" aria-labelledby="projects-title">
  <div class="section-heading">
    <div>
      <p class="section-kicker">From reconstruction to downstream impact</p>
      <h2 id="projects-title">Selected Projects</h2>
    </div>
    <span class="section-heading__meta">JD Logistics · 2026</span>
  </div>

  <article class="project-card project-card--comparison">
    <div class="project-card__media">
      <div class="video-compare" data-video-compare style="--compare-position: 50%; --compare-ratio: 5 / 4;">
        <div class="video-compare__stage">
          <video class="video-compare__video video-compare__video--after" data-compare-after muted loop playsinline autoplay preload="auto" aria-label="Video after our fixer model restoration">
            <source src="assets/videos/project-4dgs-nvs-after.mp4" type="video/mp4">
          </video>
          <div class="video-compare__before" data-compare-before-layer>
            <video class="video-compare__video" data-compare-before muted loop playsinline autoplay preload="auto" aria-label="Original video before restoration">
              <source src="assets/videos/project-4dgs-nvs-before.mp4" type="video/mp4">
            </video>
          </div>
          <span class="video-compare__label video-compare__label--before"><i class="fas fa-video" aria-hidden="true"></i> Before Fix</span>
          <span class="video-compare__label video-compare__label--after"><i class="fas fa-magic" aria-hidden="true"></i> After Fix</span>
          <div class="video-compare__divider" aria-hidden="true">
            <span class="video-compare__handle"><i class="fas fa-chevron-left"></i><i class="fas fa-chevron-right"></i></span>
          </div>
          <input class="video-compare__range" data-compare-range type="range" min="0" max="100" step="0.1" value="50" aria-label="Compare videos before and after restoration" aria-valuetext="50% original video, 50% edited video">
        </div>
        <div class="video-compare__footer">
          <span><i class="fas fa-exchange-alt" aria-hidden="true"></i> our fixer model restoration comparison</span>
          <button class="video-compare__toggle" data-compare-toggle type="button" aria-label="Pause comparison videos" aria-pressed="false">
            <i class="fas fa-pause" aria-hidden="true"></i><span>Pause</span>
          </button>
        </div>
      </div>
    </div>
    <div class="project-card__content">
      <p class="project-card__index">01 / Synthetic data for map perception</p>
      <h3>Geometry-Consistent Novel-View Synthesis for Autonomous Driving</h3>
      <p>Developed an end-to-end 4DGS pipeline for JD autonomous vehicles and created <strong>our fixer model</strong>, a diffusion-based restoration and refinement model that uses geometry, camera, and multi-view conditions to suppress artifacts and cross-camera haze in extrapolated views.</p>
      <ul class="project-card__highlights">
        <li>Extended DriveStudio with fisheye-aware rendering, distortion-aware LiDAR supervision, road-specific Gaussian modeling, and robust rigid/non-rigid reconstruction.</li>
        <li>Introduced progressive novel-view training and built NVS Studio for data curation, trajectory editing, generation, and monitoring.</li>
      </ul>
      <dl class="project-metrics" aria-label="Project outcomes">
        <div><dt>Synthetic frames</dt><dd>400K+</dd></div>
        <div><dt>F1 vs. production model</dt><dd>+4.25 <span>pp</span></dd></div>
        <div><dt>F1 vs. baseline</dt><dd>+1.66 <span>pp</span></dd></div>
      </dl>
      <p class="project-card__note">Corner-case evaluation for real-time map perception (RMP).</p>
    </div>
  </article>

  <article class="project-card project-card--comparison">
    <div class="project-card__media">
      <div class="video-compare" data-video-compare style="--compare-position: 50%;">
        <div class="video-compare__stage">
          <video class="video-compare__video video-compare__video--after" data-compare-after muted loop playsinline autoplay preload="auto" aria-label="Edited video showing the adjusted vehicle trajectory">
            <source src="assets/videos/project-4dgs-motion-after.mp4" type="video/mp4">
          </video>
          <div class="video-compare__before" data-compare-before-layer>
            <video class="video-compare__video" data-compare-before muted loop playsinline autoplay preload="auto" aria-label="Original video before motion editing">
              <source src="assets/videos/project-4dgs-motion-before.mp4" type="video/mp4">
            </video>
          </div>
          <span class="video-compare__label video-compare__label--before"><i class="fas fa-video" aria-hidden="true"></i> Before</span>
          <span class="video-compare__label video-compare__label--after"><i class="fas fa-magic" aria-hidden="true"></i> After</span>
          <div class="video-compare__divider" aria-hidden="true">
            <span class="video-compare__handle"><i class="fas fa-chevron-left"></i><i class="fas fa-chevron-right"></i></span>
          </div>
          <input class="video-compare__range" data-compare-range type="range" min="0" max="100" step="0.1" value="50" aria-label="Compare original and edited videos" aria-valuetext="50% original video, 50% edited video">
        </div>
        <div class="video-compare__footer">
          <span><i class="fas fa-exchange-alt" aria-hidden="true"></i> Motion trajectory comparison</span>
          <button class="video-compare__toggle" data-compare-toggle type="button" aria-label="Pause comparison videos" aria-pressed="false">
            <i class="fas fa-pause" aria-hidden="true"></i><span>Pause</span>
          </button>
        </div>
      </div>
    </div>
    <div class="project-card__content">
      <p class="project-card__index">02 / Long-tail data for 3D object detection</p>
      <h3>Controllable 4DGS Motion Editing for Rare Traffic Behaviors</h3>
      <p>Built a controllable data engine for synthesizing creeping-motion scenarios with precisely defined positions and velocities. The workflow combines editable-actor mining, interactive trajectory authoring, 4DGS rendering, and our fixer model refinement to improve speed estimation for rare but safety-critical behaviors.</p>
      <ul class="project-card__highlights">
        <li>Distilled motion primitives from 50+ real incidents and developed tools for selecting editable actors and authoring speed-consistent trajectories.</li>
        <li>Validated the data on both standard detection benchmarks and simulation replays derived from real accident cases.</li>
      </ul>
      <dl class="project-metrics" aria-label="Project outcomes">
        <div><dt>Synthetic frames</dt><dd>50K+</dd></div>
        <div><dt>Velocity error (mAVE)</dt><dd>-14.40%</dd></div>
        <div><dt>Incident replay pass rate</dt><dd>+13.67 <span>pp</span></dd></div>
      </dl>
      <p class="project-card__note">Pass-rate gain over baseline on the 28-case creeping-motion replay set with edited-data weighting.</p>
    </div>
  </article>
</section>

<section class="page-section" id="news" aria-labelledby="news-title">
  <div class="section-heading">
    <div>
      <p class="section-kicker">Recent updates</p>
      <h2 id="news-title">News</h2>
    </div>
  </div>
  <ol class="news-list">
    <li><time datetime="2026-07">Jul 2026</time><p>Joined the X Research Department at JD Logistics as an Algorithm Engineer.</p></li>
    <li><time datetime="2026-02">Feb 2026</time><p>STEP-Mover was accepted by <strong>IEEE Transactions on Instrumentation and Measurement</strong>.</p></li>
    <li><time datetime="2026-01">Jan 2026</time><p>DE-Planner was accepted by <strong>Robot (机器人)</strong>.</p></li>
    <li><time datetime="2025-11">Nov 2025</time><p>M2UD was accepted by <strong>The International Journal of Robotics Research</strong>.</p></li>
    <li><time datetime="2025-05">May 2025</time><p>Fusion Scene Context was accepted by <strong>IROS 2025</strong>.</p></li>
  </ol>
  <details class="news-archive">
    <summary>Earlier news <i class="fas fa-chevron-down" aria-hidden="true"></i></summary>
    <ol class="news-list">
      <li><time datetime="2025-04">Apr 2025</time><p>TRLO was accepted by <strong>IEEE Transactions on Instrumentation and Measurement</strong>.</p></li>
      <li><time datetime="2025-02">Feb 2025</time><p>Our work on general robust LiDAR SLAM for ground robots was accepted by <strong>Robot (机器人)</strong>.</p></li>
      <li><time datetime="2024-08">Aug 2024</time><p>C-LOAM was accepted by <strong>IEEE ICUS 2024</strong>.</p></li>
      <li><time datetime="2024-04">Apr 2024</time><p>CAD-Mesher was accepted by <strong>IEEE Transactions on Multimedia</strong>.</p></li>
    </ol>
  </details>
</section>

<section class="page-section" id="experience" aria-labelledby="experience-title">
  <div class="section-heading">
    <div>
      <p class="section-kicker">Background</p>
      <h2 id="experience-title">Experience & Education</h2>
    </div>
  </div>
  <div class="journey-grid">
    <div>
      <h3 class="journey-grid__title">Experience</h3>
      <article class="journey-item">
        <p class="journey-item__date">Jul 2026 — Present</p>
        <h4>Algorithm Engineer</h4>
        <p>X Research Department, JD Logistics</p>
        <p class="journey-item__location">Beijing, China</p>
      </article>
    </div>
    <div>
      <h3 class="journey-grid__title">Education</h3>
      <article class="journey-item">
        <p class="journey-item__date">Sep 2023 — Jun 2026</p>
        <h4>M.S. in Robotics</h4>
        <p>Shenyang Institute of Automation, Chinese Academy of Sciences</p>
        <p class="journey-item__location">State Key Laboratory of Robotics · Shenyang, China</p>
      </article>
      <article class="journey-item">
        <p class="journey-item__date">Sep 2019 — Jun 2023</p>
        <h4>B.Eng. in Mechanical Engineering</h4>
        <p>Harbin Institute of Technology, Weihai</p>
        <p class="journey-item__location">Weihai, China</p>
      </article>
    </div>
  </div>
</section>

<section class="page-section" id="publications" aria-labelledby="publications-title">
  <div class="section-heading">
    <div>
      <p class="section-kicker">Research publications</p>
      <h2 id="publications-title">Selected Publications</h2>
    </div>
    <a class="section-heading__link" href="https://scholar.google.com/citations?user=DhtAFkwAAAAJ">Google Scholar <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i></a>
  </div>

  <article class="paper-box">
    <div class="paper-box-image"><span class="badge">Robot · 2026</span><img src="images/de-planner.png" alt="DE-Planner dynamic UAV navigation framework" loading="lazy" decoding="async"></div>
    <div class="paper-box-text">
      <h3>DE-Planner: 一种面向无人机导航的高效端到端动态规划器</h3>
      <p class="paper-authors">姚嘉伟, <strong>贾彦鹏</strong>, 曹风魁*, 孙平, 朱先圆, 王挺</p>
      <ul>
        <li>提出基于蒙特卡洛聚类跟踪的点云处理框架，将动态障碍物识别结果反馈至神经网络，提升动态环境下的路径规划质量。</li>
        <li>设计混合轨迹代价策略与动态加权终端感知机制，增强对局部危险区域的响应和目标导向，提高无人机飞行的安全性与效率。</li>
      </ul>
    </div>
  </article>

  <article class="paper-box">
    <div class="paper-box-image"><span class="badge">Under Review</span><img src="images/cvat.png" alt="CVAT curved voxel association triangle descriptor" loading="lazy" decoding="async"></div>
    <div class="paper-box-text">
      <h3><a href="https://yaepiii.github.io/CVAT/">CVAT: A Curved Voxel Association Triangle Descriptor for Universal LiDAR Place Recognition</a></h3>
      <p class="paper-authors"><strong>Yanpeng Jia</strong>, Shaocong Wang*, Ting Wang*, Xianyuan Zhu, Shiliang Shao</p>
      <p class="paper-links"><a href="https://yaepiii.github.io/CVAT/"><i class="fas fa-link" aria-hidden="true"></i> Project page</a></p>
      <ul>
        <li>Introduced a universal curved-voxel descriptor for multi-modal LiDARs, combining a lightweight curved-surface representation with a discriminative triangle descriptor that captures local occupancy and spatial topology.</li>
        <li>Proposed FOV alignment and triangle-matching verification for robust place recognition and accurate 6-DoF pose estimation across large differences in viewpoint, FOV, and point-cloud density.</li>
      </ul>
    </div>
  </article>

  <article class="paper-box">
    <div class="paper-box-image"><span class="badge">IEEE T-IM</span><img src="images/step_mover.png" alt="STEP-Mover static point-cloud environment measurement" loading="lazy" decoding="async"></div>
    <div class="paper-box-text">
      <h3><a href="https://arxiv.org/pdf/2503.12387">STEP-Mover: Stratified and Tiered Multi-scale Descriptor for Efficient Static Pointcloud Environment Measurement</a></h3>
      <p class="paper-authors"><strong>Yanpeng Jia</strong>, Ting Wang*, Shiliang Shao*, Xieyuanli Chen, Hao Liu</p>
      <p class="paper-links"><a href="https://yaepiii.github.io/STEP-Mover/"><i class="fas fa-link" aria-hidden="true"></i> Project page</a> <a href="https://arxiv.org/pdf/2503.12387"><i class="fas fa-file-lines" aria-hidden="true"></i> Paper</a></p>
      <ul>
        <li>Progressively localizes potentially dynamic regions in a prior map through a coarse-to-fine-to-refine strategy using multi-scale descriptors.</li>
        <li>Recovers static regions outside the current field of view with high-point extension and refines ground recovery using coarse ground priors.</li>
      </ul>
    </div>
  </article>

  <article class="paper-box">
    <div class="paper-box-image"><span class="badge">IROS 2025</span><img src="images/fusion_scene_context.png" alt="Fusion Scene Context multi-view LiDAR representation" loading="lazy" decoding="async"></div>
    <div class="paper-box-text">
      <h3><a href="https://ieeexplore.ieee.org/stamp/stamp.jsp?tp=&arnumber=11246014">Fusion Scene Context: Robust and Efficient LiDAR Place Recognition Across Season</a></h3>
      <p class="paper-authors">Fengkui Cao<sup>†</sup>, <strong>Yanpeng Jia<sup>†</sup></strong>, Ting Wang*, Xieyuanli Chen, Hesheng Wang</p>
      <p class="paper-links"><a href="https://ieeexplore.ieee.org/stamp/stamp.jsp?tp=&arnumber=11246014"><i class="fas fa-file-lines" aria-hidden="true"></i> Paper</a></p>
      <ul>
        <li>Introduced a compact LiDAR image representation that fuses bird's-eye and surround-view projection geometry while preserving scene edges and layouts.</li>
        <li>Combined multi-view scan context into a global descriptor without deep learning, enabling online place recognition on a single CPU across diverse environments.</li>
      </ul>
    </div>
  </article>

  <article class="paper-box">
    <div class="paper-box-image"><span class="badge">IJRR 2025</span><img src="images/m2ud.png" alt="M2UD ground robot localization and mapping dataset" loading="lazy" decoding="async"></div>
    <div class="paper-box-text">
      <h3><a href="https://journals.sagepub.com/doi/abs/10.1177/02783649251401224">M2UD: A Multi-model, Multi-scenario, Uneven-terrain Dataset for Ground Robot with Localization and Mapping Evaluation</a></h3>
      <p class="paper-authors"><strong>Yanpeng Jia</strong>, Shiyi Wang, Shiliang Shao*, Yue Wang, Fu Zhang, Ting Wang*</p>
      <p class="paper-links"><a href="https://yaepiii.github.io/M2UD/"><i class="fas fa-link" aria-hidden="true"></i> Project page</a> <a href="https://journals.sagepub.com/doi/abs/10.1177/02783649251401224"><i class="fas fa-file-lines" aria-hidden="true"></i> Paper</a></p>
      <ul>
        <li>Provides 58 sequences across 12 categories and more than 50 km of trajectories, spanning urban areas, rural regions, open fields, long corridors, and mixed scenarios.</li>
        <li>Includes challenging conditions such as darkness, smoke, snow, sand, and dust to support the development of robust SLAM systems.</li>
      </ul>
    </div>
  </article>

  <article class="paper-box">
    <div class="paper-box-image"><span class="badge">Robot · 2025</span><img src="images/gr-loam++.png" alt="GR-LOAM++ robust ground robot LiDAR SLAM" loading="lazy" decoding="async"></div>
    <div class="paper-box-text">
      <h3>面向地面机器人的通用鲁棒激光 SLAM 技术</h3>
      <p class="paper-authors"><strong>贾彦鹏</strong>, 王挺, 邵士亮*, 王少聪, 王世逸, 曹风魁</p>
      <p class="paper-links"><a href="https://yaepiii.github.io/GR-LOAM_Plus_Plus/"><i class="fas fa-link" aria-hidden="true"></i> 项目主页</a></p>
      <ul>
        <li>在 <a href="https://www.sciencedirect.com/science/article/pii/S0921889021000440">GR-LOAM</a> 和 <a href="https://ieeexplore.ieee.org/abstract/document/10654559">RGC-SLAM</a> 基础上，改进地面分割与特征提取，使算法适配多种型号的激光雷达。</li>
        <li>融合强度特征以及几何与强度相似性约束，提升复杂场景下的定位与建图鲁棒性。</li>
      </ul>
    </div>
  </article>

  <article class="paper-box">
    <div class="paper-box-image"><span class="badge">IEEE T-MM</span><img src="images/cad-mesher.png" alt="CAD-Mesher dense mesh mapping in dynamic environments" loading="lazy" decoding="async"></div>
    <div class="paper-box-text">
      <h3><a href="https://ieeexplore.ieee.org/stamp/stamp.jsp?tp=&arnumber=11194258">CAD-Mesher: A Convenient, Accurate, Dense Mesh-based Mapping Module in SLAM for Dynamic Environments</a></h3>
      <p class="paper-authors"><strong>Yanpeng Jia</strong>, Fengkui Cao*, Ting Wang*, Yandong Tang, Shiliang Shao, Lianqing Liu</p>
      <p class="paper-links"><a href="https://yaepiii.github.io/CAD-Mesher/"><i class="fas fa-link" aria-hidden="true"></i> Project page</a> <a href="https://ieeexplore.ieee.org/stamp/stamp.jsp?tp=&arnumber=11194258"><i class="fas fa-file-lines" aria-hidden="true"></i> Paper</a></p>
      <ul>
        <li>Developed an accurate, temporally consistent dense meshing module for dynamic environments.</li>
        <li>Designed a plug-and-play module that integrates with diverse LiDAR odometry systems to improve pose estimation and filter dynamic objects.</li>
      </ul>
    </div>
  </article>

  <article class="paper-box">
    <div class="paper-box-image"><span class="badge">IEEE T-IM</span><img src="images/trlo.png" alt="TRLO dynamic object tracking and removal" loading="lazy" decoding="async"></div>
    <div class="paper-box-text">
      <h3><a href="https://ieeexplore.ieee.org/stamp/stamp.jsp?tp=&arnumber=10981980">TRLO: An Efficient LiDAR Odometry with 3D Dynamic Object Tracking and Removal</a></h3>
      <p class="paper-authors"><strong>Yanpeng Jia</strong>, Ting Wang*, Xieyuanli Chen, Shiliang Shao</p>
      <p class="paper-links"><a href="https://yaepiii.github.io/TRLO/"><i class="fas fa-link" aria-hidden="true"></i> Project page</a> <a href="https://ieeexplore.ieee.org/stamp/stamp.jsp?tp=&arnumber=10981980"><i class="fas fa-file-lines" aria-hidden="true"></i> Paper</a></p>
      <ul>
        <li>Filters dynamic objects with a 3D multi-object tracker and improves pose estimation through bounding-box posture consistency constraints.</li>
      </ul>
    </div>
  </article>

  <article class="paper-box">
    <div class="paper-box-image"><span class="badge">ICUS 2024</span><img src="images/c-loam.png" alt="C-LOAM compact LiDAR odometry and mapping" loading="lazy" decoding="async"></div>
    <div class="paper-box-text">
      <h3><a href="https://ieeexplore.ieee.org/stamp/stamp.jsp?tp=&arnumber=10839822">A Compact LiDAR Odometry and Mapping with Dynamic Removal</a></h3>
      <p class="paper-authors">Meifeng Zhang, <strong>Yanpeng Jia</strong>*, Shiliang Shao*, Shiyi Wang</p>
      <p class="paper-links"><a href="https://yaepiii.github.io/C-LOAM/"><i class="fas fa-link" aria-hidden="true"></i> Project page</a> <a href="https://ieeexplore.ieee.org/stamp/stamp.jsp?tp=&arnumber=10839822"><i class="fas fa-file-lines" aria-hidden="true"></i> Paper</a></p>
      <ul>
        <li>Combines dynamic-object filtering, ground extraction, and range-image segmentation in a compact LiDAR odometry pipeline.</li>
        <li>Improves pose estimation with ground-normal and vertical-axis constraints.</li>
      </ul>
    </div>
  </article>
</section>

<section class="page-section service-section" id="service" aria-labelledby="service-title">
  <div class="section-heading">
    <div>
      <p class="section-kicker">Community</p>
      <h2 id="service-title">Academic Service</h2>
    </div>
  </div>
  <div class="service-grid">
    <div><h3>Conference Reviewer</h3><p>CVPR · ICCV · ECCV · IROS · ICRA · ICUS · ASCC</p></div>
    <div><h3>Journal Reviewer</h3><p>IEEE T-RO · RA-L · T-MM · T-ITS · T-IV · T-IM · 机器人</p></div>
  </div>
</section>

<footer class="site-footer">
  <p>© 2026 Yanpeng Jia</p>
  <a href="#about">Back to top <i class="fas fa-arrow-up" aria-hidden="true"></i></a>
</footer>
