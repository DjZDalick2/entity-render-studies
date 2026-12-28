# The Entity · Rendering studies

[![Rendering tests](https://github.com/DjZDalick2/entity-render-studies/actions/workflows/tests.yml/badge.svg?branch=main)](https://github.com/DjZDalick2/entity-render-studies/actions/workflows/tests.yml)

[Explore the sculpture](https://dz-entity-room.pages.dev/) · [Inspect the assembly](https://dz-entity-room.pages.dev/behind-the-design#assembly) · [Read the case study](https://dz-entity-room.pages.dev/behind-the-design#engineering)

How does a ray find its next facet? What happens when a camera turns past 360°? These four small JavaScript examples isolate decisions from **The Entity**, an interactive light sculpture by Derek Z.

## Try it in the room

1. [Open the bedroom](https://dz-entity-room.pages.dev/#room). Choose **Camera → Macro**, then **Spin** while the camera is moving. The zoom finishes before the sculpture turns.
2. Choose **View from bed** and open **Lighting**. Lower the halo, then switch between **Daylight**, **Midnight** and **Blackout**. Watch how the room changes while the two dimmer values stay fixed.

## Run in a terminal

Use Node.js 20 or newer. The examples have no dependencies and make no network requests. GitHub Actions runs both commands on Node.js 22 for every push and pull request.

```sh
node demo.mjs
node --test studies.test.mjs
```

| File | What to look for | Try changing |
| --- | --- | --- |
| [Crystal](crystal.mjs) | A ray starts inside an octahedron. Each bounce finds the nearest outward plane and reflects about its normal. | Pass `false` to `nextFace` to visit every plane. |
| [Camera](camera.mjs) | An eased turn takes the short path across the angular seam. | Swap the start and end poses. |
| [Lighting](lighting.mjs) | Two independently dimmed lights follow one envelope sampled from elapsed seconds. | Set the eye brightness to zero and watch the halo values. |
| [Timing](timing.mjs) | Elapsed time yields average fps. The 95th percentile helps expose slow frames. | Add a 50 ms gap to the example timestamps. |

## Why check the lookup?

A faster search is useful only when it keeps the right face. The [tests](studies.test.mjs) trace 4,096 repeatable rays and compare the candidate search with a full scan. The sample excludes the single opposite face for each direction octant. The remaining seven candidates still include every plane the ray could hit.

The live shader uses a finer spatial grid and groups of four planes. Its separate check covered 53,248 rays. The [live breakdown](https://dz-entity-room.pages.dev/behind-the-design#engineering) explains the 21.7% mean candidate count across that grid. The demo uses synthetic timestamps for its timing example.

## Scope

These are simplified teaching examples, written with AI assistance. The original 3D assets, game artwork and full WebGL application are outside this repository.
