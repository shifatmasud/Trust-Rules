# React 19 Meta Prototype & Design System Starter Kit

[**Remix on AI Studio**](https://ai.studio/apps/4c5ad789-603f-46a9-bdad-8e14663811ed) | [**Vercel Demo**](https://shade-ds.vercel.app/)

## Project Scan Sheet

| Category | Details |
| :--- | :--- |
| **Framework** | React 19.x (ESM via `importmap`), Express Backend |
| **Styling** | JS Object Styles (Architecture-first), No Tailwind/Native CSS |
| **Animation** | Framer Motion (UI Transitions), GSAP (Three.js/Timing) |
| **Typography** | Bebas Neue (Hero), Inter (Standard), JetBrains Mono (Data), Cause (Quotes) |
| **Icons** | Phosphor Icons (Modular Integration) |
| **State Management** | Zustand (Global/Physics), Reaction Bus, React Context (Theme) |
| **Architecture** | **Bidirectional Shade DSL**: Core → Package → Section → Page → App |
| **Key Systems** | High-performance Physics (Rapier), 3D Visualization (Fiber), Floating Windows |
| **Intelligence** | Gemini API Integration (AI Panel), Code Decompiler (Shade DSL) |
| **Visual Design** | State Layer + Ripple Layer Physics, Glassmorphic Panels, Dynamic Tokens |

## Shade DSL (Agent Skill)

This project is equipped with **Shade DSL**, a bidirectional translation layer between React ecosystems and a minimalist, architectural domain-specific language.

-   **Code → DSL**: Extracts the "soul" of a component, simplifying it into DATA, LOGIC, and RENDER segments with an ASCII tree.
-   **DSL → Code**: Generates idiomatic, modular React code from architectural blueprints.

Refer to `/skills/shade_dsl/SKILL.md` for full specifications.

## Directory Structure (ELI10 Version)

We build apps like LEGO. Each piece has a specific size and place!

-   **`Core/`**: Individual LEGO bricks (Buttons, Inputs, Toggles). Simple and pure.
-   **`Package/`**: Small LEGO sets built from bricks (Panels, Windows, Card components).
-   **`Section/`**: Rooms made of sets (The Dock, The Main Stage).
-   **`Page/`**: Full buildings (Home screen).
-   **`App/`**: The entire LEGO City (The full application).
-   **`Framer/`**: The secret workshop where we translate complex designs into code.

## Directory Tree

```
.
├── components/
│   ├── App/
│   │   └── App.tsx
│   ├── Core/
│   │   └── ... (20+ Atomic Components)
│   ├── Package/
│   │   └── ... (15+ Modular Panels)
│   ├── Page/
│   │   └── Home.tsx
│   └── Section/
│       ├── Dock.tsx
│       └── Stage.tsx
├── Framer/
│   ├── Decompiled_Architecture.tsx
│   └── ... (Design System Sync)
├── README.md
├── noteBook.md
├── bugReport.md
└── index.tsx
```

## Recent Updates

- **Immersive Redesign & Slide Offset Fix (2026-05-21)**: Stripped outer gridlines, telemetry metrics, and simulated bezel frames to craft an ultra-clean, immersive stage canvas. Resolved the major horizontal carousel offset bug by dynamically scaling translation percentages relative to the slide count.
- **ColorPicker Stability**: Fixed depth-shifting issue where spatial blobs would change `z-index` on hover. The palette rings and blobs now maintain stable layering.
- **Accordion Refinement**: Optimized `Accordion.tsx` for a "soft fill" aesthetic. Removed body background colors for a seamless, transparent expansion that integrates better with the glassmorphic environment.
- **Transition Stabilization**: Relocated Lean Mode windows into an `AnimatePresence` block inside `Home.tsx`, ensuring smooth exit animations when switching between UI modes.
- **Physics & 3D Sync**: Integrated kinematic hero cubes with GSAP timelines for deterministic rotation while maintaining dynamic Rapier physics collisions.
- **Dynamic Slider Tooltips**: Enhanced `RangeSlider.tsx` with visceral physical feedback. The tooltip now uses `useSpring` on normalized velocity-based rotation (up to 60° lag) with a heavy inertia feel (`mass: 2.5`, `stiffness: 15`) and precise pivot anchoring on the handle.
- **System Documentation**: Synchronized all Tier-3 documentation files to match the current 50+ component architecture and the React 19 environment.

## 📱 Interactive Core Carousel (Latest Release)

- **Summary**: Implemented a responsive, 5-slide interactive carousel centered within a glassmorphic 400x600px mobile-first simulator. It defines core operational ethics: Accountability, Responsibility, and Reliability, paired with fluid non-representational vector geometry and Bebas Neue headings.
- **Architecture (IPO)**:
  - **Inputs**: Touch swiping vectors, arrow button clicks, global theme toggles.
  - **Process**: Active slide indexing (0-4), threshold-based spring physics, and semantic variable mapping.
  - **Outputs**: Parallax animated geometric SVGs, ELI5 copywriting layout.
- **Action List**: See codebase commit log for step-by-step assembly trace.

To launch, interact directly with the centered terminal emulator card inside the web browser frame.

---

## 🌿 Simplified ELI5 Carousel & Fluid Geometric Visuals (2026-05-21 Update)

- **Summary**: Upgraded the interactive carousel with simplified, high-fidelity ELI5 copy and fully custom, fluid, non-distracting geometric visual animations (Bridge Connections, Gravity Balancing Cradle, Path climbing, Constant circular orbit, and overlapping Venn breathing) representing each slide.
- **Architecture (IPO)**:
  - **Inputs**: Horizontal guest touchvectors, dot taps, arrow navigation trigger events, theme switchers.
  - **Process**: Active slide indexing mapping to custom, loop-based vector keyframe coordinates; rendering 40–50 char single-line explanations.
  - **Outputs**: Buttery-smooth Framer Motion SVG tracks, elegant Bebas Neue headers, cohesive Inter label text alignment.
- **Action List**:
  1. Audited slide copy strings and streamlined them to 40-50 chars per line for quick conceptual comprehension.
  2. Substituted literal high-noise wireframe geometry in `CarouselCard.tsx` with clean, low-friction fluid motion shapes.
  3. Verified production server assets and bundled client components safely.

## 📐 Safe SVG Bounds Redesign & Clipping Prevention (2026-05-21 Update 3)

- **Summary**: Redesigned all animated SVG vector elements inside `CarouselCard.tsx` to operate strictly within the center of the viewport canvas, protecting elements from clipping at the border of their container cards.
- **Architecture (IPO)**:
  - **Inputs**: Real-time vector shape parameters (`concentric_rings`, `isometric_cube`, `rising_pillar`, `nested_squares`, `glowing_matrix`).
  - **Process**: Narrowed horizontal and vertical limits from the previous `30`-`170` scale range down to a safe, margin-insulated `50`-`150` coordinate block relative to the `200` viewBox.
  - **Outputs**: Centered, beautiful geometries with generous outer negative space that remain perfectly intact and completely contained during scale and rotation cycles.
- **Action List**:
  1. Redesigned `concentric_rings` outer circle radius to a safe `55px` to keep it securely in play.
  2. Tightened the balanced balance cradle coordinates (`isometric_cube`) and scaled back the sphere track bounds to `70`-`130`.
  3. Narrowed the path coordinates on `rising_pillar` curve to `55` to `145` with shorter altitudes.
  4. Contracted the constant satellite orbit circle (`nested_squares`) down to a tighter `40px` radius.
  5. Scaled back overlapping Venn diagram spheres on the `glowing_matrix` to `28px` to ensure zero boundary clipping.

## 🌀 Scroll-to-Interact Precision Momentum Engine (2026-05-21 Update 4)

- **Summary**: Integrated a non-intrusive trackpad and mouse wheel Scroll interaction engine that lets users navigate slides by simply scrolling up/down or left/right with their fingers or scrolling devices.
- **Architecture (IPO)**:
  - **Inputs**: Trackpad or physical scroll wheel `WheelEvent` dispatch vectors (`deltaX` and `deltaY`).
  - **Process**: Merges axis projections to detect dominant scroll angles, applies a highly tunable sensitivity threshold, and guards index advances with a 750ms momentum filter.
  - **Outputs**: Seamless momentum-based transitions between slides, strictly respecting standard mobile touch behaviors.
- **Action List**:
  1. Created a custom wheel listener `handleWheel` inside the `CarouselStage` component.
  2. Established a `React.useRef` momentum timestamp tracker to secure slides from double-skipping or chaotic scrolling.
  3. Attached the `onWheel` trigger safely to the outer page framework container.

## 🛑 Rigid Boundary Clamping & Zero Overscroll Motion (2026-05-21 Update 5)

- **Summary**: Completely locked slide list offsets at first (`activeIndex === 0`) and last slides to completely prevent the slider list from translating or bouncing out into blank spaces.
- **Architecture (IPO)**:
  - **Inputs**: Pointer drag actions beyond index bounds.
  - **Process**: Intercepts active drag-offset state computation and instantly zeroes out any positive drag-offsets on the first slide or negative drag-offsets on the terminal slide.
  - **Outputs**: Solid, unmoving, pixel-contained edges with absolutely zero drift or bounds-leakage.
- **Action List**:
  1. Modified boundary formulas in `CarouselStage.tsx` to lock `activeDragOffset = 0` on edge transgressions.
  2. Verified compiled production binaries.

##  verticale Vertical Scrollytelling & Zero-Overflow Vector Redesign (2026-05-21 Update 6)

- **Summary**: Swapped Carousel slider with vertical CSS scroll-snapping scrollytelling card deck driving micro scroll parallax transformations and leak-proof static vector art.
- **Architecture (IPO)**:
  - **Inputs**: Vertical swipe, trackpad swipe, arrow up/down button clicks, vertical navigation rail clicks.
  - **Process**: Mapping `useScroll` target progress values over linear curves to drive translation layers, scale factors, and opacity values dynamically; scroll-intersections update state index.
  - **Outputs**: Pure CSS vertical scroll-snap motion and dynamic interactive sidebar pagination rail indicators.
- **Action List**:
  1. Created types in `/types/scrolly.ts` to coordinate scrollytelling slide settings.
  2. Developed `/components/Core/ScrollyCard.tsx` implementing five leak-proof SVG models and their micro-parallax translate vectors.
  3. Formulated `/components/Section/ScrollyStage.tsx` running vertical snapping containers and dot rail alignments.
  4. Constructed `/components/App/ScrollyApp.tsx` restricting bounds to `380x580` mobile simulation specifications.
  5. Mounted `/components/App/ScrollyApp.tsx` in `/index.tsx` client loader.

## 🌌 Immersive Full-Screen Cascading & Zero-Rotation Upgrades (2026-05-21 Update 7)

- **Summary**: Upgraded the scrollytelling deck to a fully immersive, screen-filling vertical cascading presentation. Eliminated individual simulated card frames, italic display styles, and redundant arrow navigation bars. Stripped all vector rotations (except for concentric pulses on the Responsibility chapter), substituting them with unmoving, high-contrast, minimalist 2D/3D wireframe geometries.
- **Architecture (IPO)**:
  - **Inputs**: Vertical scrolls, side rail pagination indicator taps, floating theme toggles.
  - **Process**: Mapping layout positions onto viewport bounds containing aligned narrative blocks and unbudging isometric SVG drawings.
  - **Outputs**: Responsive, margins-insulated, non-italicized typographic hierarchy, pristine vector wireframes, floating micro controls.
- **Action List**:
  1. Removed `maxWidth: 380px` limits and box border aesthetics in `/components/App/ScrollyApp.tsx` to let the stage fill the screen.
  2. Deleted redundant bottom control arrows and top headers in `/components/Section/ScrollyStage.tsx`.
  3. Integrated floating, ultra-minimal step counters and last-slide reset triggers inside `ScrollyStage.tsx`.
  4. Removed italic typography assignments and text badges like `● ACTIVE_DECK` in `/components/Core/ScrollyCard.tsx`.
  5. Remade all vector graphics as unmoving, pristine, 2D/3D isometric outlines (tunneled squares, balanced loads, parallel rails, and crystal diamonds).

## 🔮 Zero-Clipping SVG Motion Animations & Path-Drawing Upgrades (2026-05-21 Update 8)

- **Summary**: Upgraded all interactive SVG graphics to use modern, high-fidelity entry animations, vector path drafting, and progressive staggered delays. Built using robust safety coordinates to secure 100% boundary containment without clipping.
- **Architecture (IPO)**:
  - **Inputs**: Component initialization triggers, scroll checkpoints, select action toggles.
  - **Process**: Mapping layout paths over delayed enter structures, animating strokes (`pathLength` and `opacity`), and applying state variables.
  - **Outputs**: Beautiful, motion-based outlines seamlessly unfolding on screen across the design ecosystem.
- **Action List**:
  1. Refined `/components/Core/Select.tsx` polylines and checkboxes to animate smoothly with custom path-length drawings.
  2. Rebuilt `/components/Core/CarouselCard.tsx` and `ScrollyCard.tsx` layout configurations to trigger clean enter sequences.
  3. Restored technical line markings, indicators and abstract wave-guides in `/components/Package/SystemSpec.tsx` and `/components/Section/Stage.tsx` coordinates.

## 🎡 Fluid Looping Motion & Kinetic Figure Vector Upgrades (2026-05-21 Update 9)

- **Summary**: Upgraded all five scrolly storytelling figure visuals with high-fidelity, fluid looping motions to eliminate their lifeless, static state. Implemented multi-layered staggered depth breaths, phase-aligned mechanical balance sways, counter-rotating orbit satellites, kinetic rail signal pulses, and shimmering star cross flare glints.
- **Architecture (IPO)**:
  - **Inputs**: Active card scroll intersection indices, global design tokens, automatic layout entry mounts.
  - **Process**: Applies synchronized, continuous Framer Motion timelines (breathing scales, compensating physical balance offsets, orbital rotations, linear pulse paths, radiating shimmer coordinates) centered around (100, 100) origin points in 200x200 viewBox spaces.
  - **Outputs**: Organic, rhythmic, and high-fidelity vector figure visuals that breathe new life into scrolly storytelling steps.
- **Action List**:
  1. Enhanced `trust_eye` with individual, staggered breathing scales for each nested tunnel rectangle.
  2. Animated `stable_balance` via a mechanical balancing sway: rocking the main beam and bobbing the left and right load hanger groups in fluid opposition.
  3. Augmented `harmonic_waves` with two subtle, counter-rotating orbital satellite nodes representing harmonics.
  4. Animated `infinite_loop` using traveling kinetic energy coordinate pulses flowing continuously along the outer and central parallel isometric rails.
  5. Embellished `shield_star` with a radiating and glinting crystal cross-shimmer star flare that breathes and sparkles gently.

## 🌀 Abstract gyroscopic balances & Pure 3D wireframe depth transitions (2026-05-21 Update 10)

- **Summary**: Transformed the Accountability figure into a beautifully connected abstract gyroscopic balance system to remove jointless disconnected issues. Rebuilt the Integrity figure to utilize elegant concentric 3D visual wireframe crystal deep-depth transitions and deleted all unrequested star shimmer flares.
- **Architecture (IPO)**:
  - **Inputs**: Card relative scroll positions, theme dynamic tokens, mounting layout transitions.
  - **Process**: Draws crosshair axes, concentric balanced elements rotating synchronously at center origins, and layered crystal polygon facets breathing on the scale-depth axis.
  - **Outputs**: Elevated, highly cohesive abstract scrollytelling artwork that responds gracefully with zero joints disconnection.
- **Action List**:
  1. Modified `stable_balance` coordinate structures to build a perfectly centered dual gyroscopic balance ring and oscillating balance bars.
  2. Redesigned `shield_star` polygons to feature four nested concentric crystal diamond wireframes connected with convergent focus lines.
  3. Excluded cross-shimmer and diagonal star flares from `shield_star` to fit clean minimalist depth animations.

## 🎯 Percentage-Based Transform Origin Standardization (2026-05-21 Update 11)

- **Summary**: Standardized all SVG rotation and scaling elements to use percentage-based transform coordinates instead of absolute values.
- **Architecture (IPO)**:
  - **Inputs**: Custom vector shapes with motion properties.
  - **Process**: Replaced `originX` and `originY` definitions in style blocks with standard percentage mapping (`transformOrigin: "50% 50%"`).
  - **Outputs**: Highly robust cross-browser responsive scaling and rotation coordinates.
- **Action List**:
  1. Replaced `originX: '100px', originY: '100px'` with `transformOrigin: '50% 50%'` on all motion rects, groups, and polygons.

## 🔠 Standardized Regular Bebas Neue Display Headers (2026-05-21 Update 12)

- **Summary**: Stripped away browser-implicit bold weights applied to Bebas Neue text layers, setting standard regular display weights (`400`) from our Token system.
- **Architecture (IPO)**:
  - **Inputs**: Display typography entries, card headings.
  - **Process**: Prescribes explicit `fontWeight: theme.Type.Expressive.Display.L.fontWeight` from token declarations to counteract browser standards.
  - **Outputs**: Clean, ultra-fine Swiss-modern display headings with superior spacing.
- **Action List**:
  1. Overrode native browser headings bold override inside CarouselCard and ScrollyCard.
  2. Stabilized Bebas Neue styles in SystemSpec assets and copy blocks.


