# SVG Motion — Free Animated 2D Silhouette SVGs & Motion Loops

A free, open collection of **animated 2D silhouette SVGs** with rigged motion actions, clean unwatermarked looping MP4s, preview thumbnails, and zero-dependency browser demos.

Use them directly in **YouTube videos, Reels/Shorts, CapCut, Premiere Pro, DaVinci Resolve, websites, mobile apps, and games** — no attribution required.

> Browse live previews, unlock watermark-free **Premium Packs**, or turn a text prompt into a full animated video at **[svg-motion.explisoft.com](https://svg-motion.explisoft.com)**.

---

## 🎬 Animation Showcase

Click any preview below to watch the looping MP4 video (all **178 actors** and **639 MP4 animations** are already in this repo under `actors/<actor-id>/videos/`):

<table>
  <tr>
    <td align="center" width="33%">
      <a href="./actors/albatross-gliding/videos/glide.mp4">
        <img src="./actors/albatross-gliding/preview.webp" alt="Albatross Gliding — glide animation" width="200" />
      </a><br />
      <strong>Albatross Gliding</strong> <em>(animal)</em><br />
      <a href="./actors/albatross-gliding/videos/glide.mp4"><code>glide.mp4</code></a> ·
      <a href="./actors/albatross-gliding/videos/flap.mp4"><code>flap</code></a> ·
      <a href="./actors/albatross-gliding/videos/bank.mp4"><code>bank</code></a>
    </td>
    <td align="center" width="33%">
      <a href="./actors/businessman-briefcase/videos/walk.mp4">
        <img src="./actors/businessman-briefcase/preview.webp" alt="Businessman Briefcase — walk animation" width="200" />
      </a><br />
      <strong>Businessman Briefcase</strong> <em>(character)</em><br />
      <a href="./actors/businessman-briefcase/videos/walk.mp4"><code>walk.mp4</code></a> ·
      <a href="./actors/businessman-briefcase/videos/run.mp4"><code>run</code></a> ·
      <a href="./actors/businessman-briefcase/videos/wave.mp4"><code>wave</code></a>
    </td>
    <td align="center" width="33%">
      <a href="./actors/sailboat-ocean/videos/sail.mp4">
        <img src="./actors/sailboat-ocean/preview.webp" alt="Sailboat Ocean — sail animation" width="200" />
      </a><br />
      <strong>Sailboat Ocean</strong> <em>(vehicle)</em><br />
      <a href="./actors/sailboat-ocean/videos/sail.mp4"><code>sail.mp4</code></a> ·
      <a href="./actors/sailboat-ocean/videos/float_rock.mp4"><code>float_rock</code></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="33%">
      <a href="./actors/campfire-flame/videos/flicker.mp4">
        <img src="./actors/campfire-flame/preview.webp" alt="Campfire Flame — flicker animation" width="200" />
      </a><br />
      <strong>Campfire Flame</strong> <em>(effect)</em><br />
      <a href="./actors/campfire-flame/videos/flicker.mp4"><code>flicker.mp4</code></a> ·
      <a href="./actors/campfire-flame/videos/flare_up.mp4"><code>flare_up</code></a>
    </td>
    <td align="center" width="33%">
      <a href="./actors/coder-laptop/videos/type.mp4">
        <img src="./actors/coder-laptop/preview.webp" alt="Coder Laptop — type animation" width="200" />
      </a><br />
      <strong>Coder Laptop</strong> <em>(character)</em><br />
      <a href="./actors/coder-laptop/videos/type.mp4"><code>type.mp4</code></a> ·
      <a href="./actors/coder-laptop/videos/stretch.mp4"><code>stretch</code></a> ·
      <a href="./actors/coder-laptop/videos/think.mp4"><code>think</code></a>
    </td>
    <td align="center" width="33%">
      <a href="./actors/clock-gear/videos/spin_slow.mp4">
        <img src="./actors/clock-gear/preview.webp" alt="Clock Gear — spin animation" width="200" />
      </a><br />
      <strong>Clock Gear</strong> <em>(prop)</em><br />
      <a href="./actors/clock-gear/videos/spin_slow.mp4"><code>spin_slow.mp4</code></a> ·
      <a href="./actors/clock-gear/videos/tick.mp4"><code>tick</code></a>
    </td>
  </tr>
</table>

> **Tip:** GitHub READMEs don't autoplay relative `.mp4` files inside `<video>` tags, so each thumbnail links directly to its MP4 file. To test interactive SVG animations locally, clone the repo and open any `actors/<actor-id>/example/demo.html` in your browser.

### What's in the Catalog

| Category | Actors | Examples |
| --- | :---: | --- |
| **Animals** | 63 | `albatross-gliding`, `alligator-side`, `bat-flying`, `camel-desert`, `crab-side` |
| **Characters** | 52 | `businessman-briefcase`, `coder-laptop`, `blacksmith-hammer`, `chef-side`, `cowboy-gunslinger` |
| **Vehicles** | 15 | `ambulance-van`, `bicycle-side`, `sailboat-ocean`, `city-bus`, `propeller-plane` |
| **Nature** | 13 | `bamboo-cluster`, `desert-cactus`, `pine-tree`, `sunflower-tall`, `fern-plant` |
| **Props** | 13 | `clock-gear`, `burning-torch`, `ancient-scroll`, `microscope-lab`, `open-book` |
| **Buildings** | 11 | `ancient-sphinx`, `city-block`, `log-cabin`, `streetlamp-vintage`, `watchtower-wood` |
| **Effects** | 11 | `campfire-flame`, `cloud-fluffy`, `lightning-bolt`, `shooting-star`, `whirlpool-swirl` |
| **Total** | **178** | **639 silent, looping H.264 MP4s** |

---

## ✨ What's Included

Every character/object under `actors/<actor-id>/` ships with everything included in a free download pack from the portal:

```text
.
├── catalog.json                  # Machine-readable index of all free actors
├── README.md
└── actors/
    └── <actor-id>/
        ├── <actor-id>.svg        # Clean, sanitized SVG (uses fill="currentColor")
        ├── actions.json          # Rigged motion rules per action (idle, walk, run, ...)
        ├── actor.json            # Metadata (viewBox, anchor, partIds, category, tags, version)
        ├── preview.webp          # Static preview thumbnail
        ├── videos/
        │   ├── <action>.mp4      # Clean, silent, looping H.264 MP4 (no watermark)
        │   └── ...
        ├── example/
        │   ├── animate.js        # Zero-dependency ES module exporting computePartTransform()
        │   └── demo.html         # Double-click standalone interactive browser demo
        ├── README.md             # Per-actor quick start & part IDs
        └── LICENSE.txt           # MIT / CC0 compatible license
```

---

## 🚀 Quick Start

### 1. Preview Instantly (Zero Build Step)
Download or clone this repo and double-click any actor's `example/demo.html` in your browser:
- Switch between available actions (`idle`, `walk`, `run`, `wave`, etc.)
- Test silhouette colors live with the built-in color picker

```bash
git clone https://github.com/<your-username>/svg-motion.git
```

### 2. Use the Looping MP4s in Video Editors
Drop any file from `actors/<actor-id>/videos/<action>.mp4` straight into **CapCut, Premiere Pro, Final Cut, DaVinci Resolve, or After Effects**.
- Format: silent H.264 (`yuv420p`)
- No watermark
- Seamless short loops ready to tile or blend (`Multiply` / `Screen` depending on background)

### 3. Recolor SVGs with CSS
All SVGs use `fill="currentColor"`, so changing the silhouette color is a single CSS property:

```html
<div class="character">
  <!-- Paste contents of actors/<actor-id>/<actor-id>.svg -->
</div>

<style>
  .character {
    color: #0f172a; /* Change to any hex/RGB/CSS variable */
    width: 240px;
  }
</style>
```

### 4. Animate in JavaScript (Zero Dependencies)
Import `computePartTransform()` from any actor's `example/animate.js` and drive matching `<g id="...">` groups using `actions.json`:

```html
<div id="stage"></div>

<script type="module">
  import { computePartTransform } from './actors/man-side-view/example/animate.js';

  const [svgMarkup, actions] = await Promise.all([
    fetch('./actors/man-side-view/man-side-view.svg').then((r) => r.text()),
    fetch('./actors/man-side-view/actions.json').then((r) => r.json()),
  ]);

  const stage = document.getElementById('stage');
  stage.innerHTML = svgMarkup;
  const svg = stage.querySelector('svg');

  // Preserve original SVG transforms and opacities
  const baseTransforms = new Map();
  const baseOpacities = new Map();
  svg.querySelectorAll('g[id]').forEach((g) => {
    baseTransforms.set(g.id, g.getAttribute('transform') || '');
    if (g.hasAttribute('opacity')) baseOpacities.set(g.id, g.getAttribute('opacity'));
  });

  const actionName = Object.keys(actions)[0];
  const rules = actions[actionName] ?? [];
  const start = performance.now();

  function tick(now) {
    const t = (now - start) / 1000;

    svg.querySelectorAll('g[id]').forEach((g) => {
      g.setAttribute('transform', baseTransforms.get(g.id) || '');
      if (baseOpacities.has(g.id)) g.setAttribute('opacity', baseOpacities.get(g.id));
      else g.removeAttribute('opacity');
    });

    for (const rule of rules) {
      const group = svg.querySelector(`#${CSS.escape(rule.id)}`);
      if (!group) continue;
      const { transform, opacity } = computePartTransform(rule, t);
      const current = group.getAttribute('transform') || '';
      if (transform) group.setAttribute('transform', current ? `${current} ${transform}` : transform);
      if (typeof opacity === 'number') group.setAttribute('opacity', String(opacity));
    }

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
</script>
```

---

## 🧠 How `actions.json` Motion Rules Work

Each action in `actions.json` maps to an array of `PartRule` objects targeting `<g id="<id>">` elements at time `t` (in seconds):

```json
{
  "walk": [
    { "id": "leg_left", "pivot": [97, 118], "motion": "swing", "amplitude": 24, "speed": 6, "phase": 0 },
    { "id": "leg_right", "pivot": [103, 118], "motion": "swing", "amplitude": 24, "speed": 6, "phase": 3.14159 },
    { "id": "torso", "pivot": [100, 120], "motion": "bob", "amplitude": 4.2, "speed": 12, "phase": 0 }
  ]
}
```

| Motion Type | Formula | Notes |
| --- | --- | --- |
| `swing` / `sway` | `rotate(baseAngle + sin(t * speed + phase) * amplitude, px, py)` | Pendulum rotation for limbs, tails, arms, wings |
| `hold` | `rotate(baseAngle, px, py)` | Static pose offset; supports optional `opacity` |
| `bob` | `translate(0, -abs(sin((t * speed) / 2 + phase)) * amplitude)` | Vertical bounce for walk/run/idle cycles |
| `spin` | `rotate((baseAngle + t * speed) % 360, px, py)` | Continuous rotation for wheels, fans, gears |
| `pulse` | `translate(px, py) scale(1 + sin(t * speed + phase) * amplitude) translate(-px, -py)` | Breathing or glowing scale pulse |
| `flap` | `translate(px, py) scale(1, 0.4 + 0.6 * abs(sin(t * speed + phase))) translate(-px, -py)` | Wing-flapping vertical squeeze |

> If multiple rules target the same `<g id="...">`, apply their transforms sequentially (compose, don't overwrite).

---

## 📦 Using `catalog.json`

Use `catalog.json` at the repo root to search, filter, or build custom browsers/pipelines over all free actors:

```json
{
  "updatedAt": "2026-12-26T00:00:00.000Z",
  "count": 178,
  "tier": "basic",
  "actors": [
    {
      "actorId": "man-side-view",
      "name": "Man Side View",
      "category": "character",
      "tags": ["human", "man", "silhouette"],
      "actions": ["idle", "walk", "run"],
      "defaultAction": "idle",
      "version": 4,
      "path": "actors/man-side-view"
    }
  ]
}
```

---

## 🎬 Need More Characters or Full Animated Scenes?

This repository contains the **free (`basic`) tier** collection only. Visit **[svg-motion.explisoft.com](https://svg-motion.explisoft.com)** to:
- Preview and search the full catalog with live color/background swatches
- Unlock **Premium Packs** (clean unwatermarked MP4s, SVGs, and commercial license)
- Turn a **text prompt into a ready-to-post 10-second MP4 scene** with automatic mood lighting, ambient particles, and camera motion

---

## 📄 License

All actors in this repository (`tier: "basic"`) are provided under an **MIT / CC0-compatible license** — free for personal and commercial use, modification, and distribution without attribution. See each actor's `LICENSE.txt` for details.

Assets are provided **"as is"** without warranty of any kind.
