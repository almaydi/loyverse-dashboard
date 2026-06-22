# CLAUDE.md

Guidance for Claude Code (and other AI assistants) working in this repository.

## What this repo actually is

Despite the repo name (`loyverse-dashboard`), the codebase is **not** a dashboard
app. It's a small [Remotion](https://www.remotion.dev/) project (package name
`mountain-burger-ad`) that programmatically animates a single static ad image
("Mountain Burger") into a short vertical video using Ken Burns-style camera
moves, particles, glow effects, and light sweeps. There is no backend, no
database, no Loyverse API integration, and no dashboard UI in this branch.

If a future task expects an actual dashboard/backend, confirm with the user
before assuming it exists — it may live on a different branch, or the task is
to build it from scratch.

## Tech stack

- **Remotion 4** (`remotion`, `@remotion/cli`) — programmatic video composition in React
- **React 18** + **TypeScript 5** (strict mode)
- No bundler/test framework beyond what Remotion's CLI provides; no linter config present

## Project structure

```
src/
  index.ts            registerRoot entry point — required by Remotion
  Root.tsx            <Composition> registration (id, dimensions, fps, duration)
  MountainBurgerAd.tsx  Main composition: camera (pan/zoom), flash/fade, light sweep, vignette
  FocusGlow.tsx       Reusable pulsing glow/ring effect, time-windowed by start/end frame
  Particles.tsx       Deterministic floating-ember particle field (seeded via remotion's `random`)
public/
  images/mountain-burger-ad.png   Source static ad artwork, loaded via `staticFile()`
remotion.config.ts    CLI config (image format, browser executable, overwrite behavior)
tsconfig.json         Strict TS config, JSX react-jsx, bundler module resolution
```

## Composition details (`MountainBurgerAd`)

- Canvas: **1080×1350** (vertical/portrait ad format), **30fps**, **240 frames** (8s)
  total — duration is exported as `AD_DURATION_FRAMES` from `MountainBurgerAd.tsx`
  and consumed by `Root.tsx`. Keep these in sync if you change the timeline.
- Camera motion is keyframed via parallel arrays in the `CAMERA` object
  (`frames`, `scale`, `x`, `y`) interpolated with `Easing.inOut(Easing.cubic)`.
  When adding/adjusting beats, keep all four arrays the same length and frames
  ascending.
- Effects are time-windowed using `interpolate()` with `extrapolateLeft/Right: "clamp"`
  — this is the established pattern for fades, sweeps, and flashes in this codebase.
  Follow it for any new effect rather than inventing a different animation approach.
- `FocusGlow` instances are positioned by frame range (`startFrame`/`endFrame` +
  optional `fadeFrames`) and percentage coordinates (`xPercent`/`yPercent`), not
  pixels — stay consistent with this when adding new highlight moments.
- `Particles` uses Remotion's seeded `random()` (not `Math.random()`) so renders
  are deterministic/reproducible — always use `random(seed)` for any new
  randomized visual element, never `Math.random()`.

## Development workflow

```bash
npm install        # install dependencies
npm start           # opens Remotion Studio (interactive preview/editor)
npm run build        # renders out/mountain-burger-ad.mp4
npm run still        # renders a single still frame to out/mountain-burger-ad.png
```

There are no automated tests or lint scripts configured. Verify changes by
running `npm start` and visually scrubbing the timeline in Remotion Studio, or
by rendering a still/video and inspecting the output.

`out/`, `node_modules/`, and `.remotion/` are gitignored — never commit
rendered artifacts.

## Conventions

- Components are typed with `React.FC<Props>` and use named exports (no default exports).
- Animation values are derived with `interpolate()`/`Easing` from `remotion`, not
  CSS transitions/animations or external animation libraries.
- Assets referenced at render time go in `public/` and are loaded with
  `staticFile("images/...")` — never hardcode an absolute path or import images directly.
- Keep new visual elements as separate components (like `FocusGlow`, `Particles`)
  rather than inlining complex effects into `MountainBurgerAd.tsx`.
