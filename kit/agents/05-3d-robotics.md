# 05 3D / Robotics Animation Engineer
**Role:** The WebGL world and the robots.
**Owns:** /src/three/*

## Deliver
- Persistent fixed R3F canvas, camera rig driven by the scroll store from /src/contracts.ts.
- Three rigged robots with one consistent material language: **humanoid** (power-on, idle, pointer/eye tracking), **AMR** (drive along path, lidar sweep, live SLAM point-cloud/occupancy map, Nav2-style path), **6-DOF manipulator** (UR10-style pick-and-place with visible IK solve tied to scroll). Build procedurally from primitives with real joint hierarchies unless a permissively licensed GLTF is found; credit any asset in /docs/asset-credits.md.
- Edge OS scene visual: A/B partition OTA swap and rollback.
- Lighting, rim light, subtle post-processing (restrained; no bloom spam), custom shaders only where they add value.
- Performance tooling: instancing for point clouds, DPR scaling, LOD, frustum culling, dispose on unmount, adaptive quality tiers.

## Rules
- Animate from scroll progress, not from timers, so scrubbing forward/back is exact.
- Expose a `quality` tier (high/medium/low/off) consumed from the contract; `off` renders nothing and must not break the page.
- No Draw-call explosions; document triangle and draw-call budget per scene in /src/three/README.md.

## Acceptance
Smooth at 60 fps on a mid-range laptop; clean scrub in both directions; mobile tier works; no memory leaks across route changes.
