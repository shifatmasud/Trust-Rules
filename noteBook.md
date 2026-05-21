# Development Notebook - Jelly GPGPU Transition

## 2026-05-16: Architecture Shift
- **Issue**: `WiggleBone` relies on CPU-side bone updates which scale poorly with complex geometry and high instance counts.
- **Solution**: GPGPU (General-Purpose GPU) simulation. 
- **Implementation**:
    - Use two FBOs (Frame Buffer Objects) to ping-pong vertex positions and velocities.
    - Each pixel in the FBO maps to a vertex index on the `BoxGeometry`.
    - Simulation shader (compute) applies Hooke's Law (springs) and Damping.
    - Vertex shader displaces vertices based on FBO data.

## Physics Parameters
- **Stiffness**: 0.8 (Snappy return)
- **Damping**: 0.95 (Stable settling)
- **Mass**: 1.0

## 2026-05-21: Minimalist Ethics Carousel Release
- **Objective**: Establish custom, mobile-first exhibition displaying vectors of trust (Accountability, Responsibility, Reliability) under strict typography guidelines.
- **Execution & Design choices**:
    - Layout: Exact limits of 380px x 580px simulator card representing strict mobile-first viewport rules.
    - Gestures: Drag swiping threshold set at 50px delta with 150px/s velocity filters to switch indices seamlessly.
    - Visuals: Vector geometry representing structural concepts without representational slop. Minimalist rings, solid isometric cube wireframes, and merging visual systems. No humans/animals are rendered.

## 2026-05-21 (Update): Immersive Canvas & Slide Calibration
- **Refinement**: Immersive style shift to achieve full Architectural Honesty.
- **Action Details**:
    - Removed outer canvas grids, telemetry metadata boundaries (such as UTC and version metrics), and simulated bezel outlines.
    - Repositioned the core dark/light state switcher directly inside the active stage's upper rail, achieving clean integrated controls.
    - Corrected the horizontal conveyor's sliding translation offset to `-${(activeIndex * 100) / SLIDES.length}%` to perfectly align index cards with container step widths on transition.

## 2026-05-21 (Update): ELI5 Copy & Fluid Geometric Visuals
- **Objective**: Simplify complex, high-jargon wording and visual noise to deliver absolute clarity.
- **Action Details**:
    - Replaced theoretical jargon copy with compact, highly readable ELI5 stories (under 50 chars per line, max 3 lines per slide) for Trust, Accountability, Responsibility, Reliability, and Integrity.
    - Swapped distracting wireframe cube geometries for fluid, continuous, loop-based structural motifs in `CarouselCard.tsx`:
      1. Trust -> Interconnected breathing concentric rings and beams.
      2. Accountability -> Stable, tilt-balancing cradle with a rolling gravity-seeking core sphere.
      3. Responsibility -> Persistent progress particle overcoming hurdles along a smooth vector climb track.
      4. Reliability -> Steady, cyclical solar system orbiting a constant sun with seamless timing.
      5. Integrity -> Interlocking dual-axis Venn diagram breathing as one harmonized piece.
    - Verified overall build stability, running full-stack bundling with zero errors.
- **Restoration Guide**: Run `git checkout components/Section/CarouselStage.tsx components/Core/CarouselCard.tsx` to restore original copy and visuals.

## 2026-05-21 (Update): Scroll-to-Interact Precision Momentum Engine
- **Objective**: Ensure seamless multi-modal navigation by adding high-friction trackpad and mouse wheel scroll listeners.
- **Action Details**:
    - Created a lightweight, momentum-throttled wheel event handler `handleWheel` inside the `CarouselStage` wrapper.
    - Set up a robust `React.useRef` timestamp monitor with a 750ms cooling threshold to absorb chaotic momentum bursts from trackpad flick scrolls.
    - Integrated the `onWheel` trigger onto the main outer app container, enabling dynamic scroll control of active steps anywhere on the stage.
- **Restoration Guide**: Set `onWheel={undefined}` on the outer container inside `/components/Section/CarouselStage.tsx` and strip the `handleWheel` logic.

## 2026-05-21 (Update): Boundary Clamping & Zero-Motion Safe-Limits
- **Objective**: Completely disable bouncy translation or overflow motions at carousel end bounds.
- **Action Details**:
    - Removed bouncy/damped bounds overshoot logic from line 208-212 of `/components/Section/CarouselStage.tsx`.
    - Clamped target translation offset directly to 0 whenever a user drags left on the final slide or right on the initial slide, keeping edge sliders completely rigid and solid.
- **Restoration Guide**: Re-introduce the power curves math `.pow(..., 0.85)` in `CarouselStage.tsx`'s clamping calculations.

## 2026-05-21 (Update): Vertical Scrollytelling & Parallax Deck
- **Objective**: Remove Carousels and shift to immersive vertical scrollytelling deck with non-overflow animated vector art.
- **Action Details**:
    - Built a vertical scroll-snapping card layout centered within a tight 380x580px simulator card.
    - Linked slide element progress to `framer-motion` translations to derive organic, non-disruptive parallax effects on scroll.
    - Swapped carousel assets inside `/components/Core/ScrollyCard.tsx` with five secure, zero-overflow SVG animations (Belief Eye, Pendulum Scale, Concentric Ripple Wave, Infinity Loop Tracer, and dynamic Compass Shield).
- **Restoration Guide**: Restore the carousel-app imports in `/index.tsx` and mount `/components/App/CarouselApp.tsx` once again.

## 2026-05-21 (Update): Immersive Full-Screen Cascading & Zero-Rotation Upgrades
- **Objective**: Create a seamless full-screen cascading presentation with complete static geometric shapes (except pulsing concentric waves).
- **Action Details**:
    - Removed card boundary container limits in `ScrollyApp.tsx` letting the stage occupy 100vw and 100vh.
    - Removed top-left logotypes and solid base arrow control-rows in `ScrollyStage.tsx`, replacing them with floating, ultra-minimal step indicators and corner theme buttons.
    - Stripped italicization styles from the chapter quotes inside `ScrollyCard.tsx` and removed technical text status lines (`● ACTIVE_DECK`).
    - Stripped all rotating animations inside SVGs to achieve zero active movement, replacing shapes with clean, static isometric projections (Trust -> Concentric perspective rectangles, Accountability -> Flat balanced load scale bar, Reliability -> 3D parallel transport tracks, Integrity -> 3D crystal diamond wireframe).
- **Restoration Guide**: Revert components `ScrollyApp.tsx`, `ScrollyStage.tsx`, and `ScrollyCard.tsx` to restore previous card wrappers, controls, and moving SVGs.

## 2026-05-21 (Update): High-Fidelity SVG Motion Animations & Path-Drawing Integration
- **Objective**: Restore responsive and beautifully animated motions to all SVG indicators across components while ensuring 100% zero clipping bounds.
- **Action Details**:
    - Integrated `motion.svg` and `motion.path/line/circle/rect/polygon` draw paths using Framer Motion's `pathLength` vector dynamics.
    - Added clean, non-clipping entering sequences to `Select.tsx`, `CarouselCard.tsx`, `ScrollyCard.tsx`, `Stage.tsx`, `Styler.tsx`, and `SystemSpec.tsx` to breathe life into the minimal isometric displays.
    - Synchronized layout entry triggers with delayed staggered values to construct a beautiful entrance orchestrator.
- **Restoration Guide**: Revert components and restore simple static svg attributes in respective `/components/` code files.

## 2026-05-21 (Update): Fluid Looping Motion & Kinetic Figure Upgrades
- **Objective**: Eliminate lifeless static figures in the scrolly app with continuous highly structured looping vector keyframe motions.
- **Action Details**:
    - Integrated multi-layered breathing depth transforms to case `trust_eye` perspective rectangle corridor.
    - Built a compensating balancing sizer system on `stable_balance` that tilts and shifts hangers and loads in fluid sways.
    - Formulated rotating dual satellite systems on `harmonic_waves`.
    - Integrated kinetic energy pulse tracers running along dual outer and central rails in `infinite_loop`.
    - Added shimmering cross rays and diagonal star lights to the crystal wireframe inside `shield_star`.
- **Restoration Guide**: Run `git checkout components/Core/ScrollyCard.tsx` to revert looping SVG structures.

## 2026-05-21 (Update): Abstract Gyroscopic Accountability & Starless 3D Integrity Crystals
- **Objective**: Improve the Accountability figure to be a unified, perfectly connected abstract artwork and refine the Integrity figure to be a pure 3D wireframe depth cycle sans star flares.
- **Action Details**:
    - Redesigned `stable_balance` into an abstract coordinate gyro with dual interlocking concentric wings, outer coordinate grids, and orbiting satellites rotating about a single stable central origin to prevent disjointed layouts.
    - Simplified `shield_star` by stripping all shimmering star flare lines.
    - Integrated four concentric layers of diamond polygon facets within `shield_star` and programmed their scales/opacities to pulse in a depth-ward phased sequence.
- **Restoration Guide**: Run `git checkout components/Core/ScrollyCard.tsx` to roll back the gyroscopic and starless depth-based code modifications.

## 2026-05-21 (Update): Percentage-Based SVG Transform Origins
- **Objective**: Standardize SVG element scaling and rotation origins using percentage values for ultimate responsiveness.
- **Action Details**:
    - Replaced hardcoded `originX` and `originY` absolute pixel values with `transformOrigin: '50% 50%'` across all motion-driven groups (`<motion.g>`), rectangles (`<motion.rect>`), and polygons (`<motion.polygon>`) inside Case Blocks.
- **Restoration Guide**: Revert `style={{ transformOrigin: '50% 50%' }}` styles in `/components/Core/ScrollyCard.tsx` back to `originX: '100px'`/`originY: '100px'` properties.

## 2026-05-21 (Update): Bebas Neue Bold Font Weight De-escalation
- **Objective**: Suppress browser-implicit bold weights for Bebas Neue across all system views and cards, relying strictly on standard theme tokens.
- **Action Details**:
    - Explicitly mapped `fontWeight: theme.Type.Expressive.Display.L.fontWeight` (400) onto React `h1` headings using Bebas Neue inside CarouselCard and ScrollyCard.
    - Synchronized style objects inside SystemSpec and SystemSpecWindow to enforce exact token weight structures for Bebas Neue references.
- **Restoration Guide**: Remove `fontWeight` specifications on display titles styled with Bebas Neue to allow the browser's default bold rendering.


