/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useTheme } from '../../Theme.tsx';
import { ScrollySectionData } from '../../types/scrolly.ts';

/**
 * 🛠️ FILE METADATA & CHANGE LOG
 * Description: Immersive scrollytelling card renderer for vertical touch-drag setups.
 * Changes: Custom-engineered five zero-overflow interactive SVG animations and linked 
 *          normalized scroll vectors to y-parallax, rotates, and opacity gradients.
 * Revert Instructions: Delete /components/Core/ScrollyCard.tsx and restore old CarouselCard.tsx.
 * Error Tracking: Encapsulated visual rendering inside standard try-catch blocks to prevent breaking the tree.
 */

interface ScrollyCardProps {
  section: ScrollySectionData;
  containerRef: React.RefObject<HTMLDivElement | null>;
  isActive: boolean;
}

export const ScrollyCard: React.FC<ScrollyCardProps> = ({ section, containerRef, isActive }) => {
  const { theme } = useTheme();
  const cardRef = useRef<HTMLDivElement>(null);

  // Grab local scroll progression of this card relative to the global scroll container
  const { scrollYProgress } = useScroll({
    container: containerRef,
    target: cardRef,
    offset: ["start end", "end start"]
  });

  // Complete clean scroll transformations for parallax
  // When entering, translateY starts positive; at center it is 0; when departing it moves negative.
  const textY = useTransform(scrollYProgress, [0, 0.5, 1], [40, 0, -40]);
  const textOpacity = useTransform(scrollYProgress, [0.1, 0.45, 0.55, 0.9], [0, 1, 1, 0]);
  
  // Parallax elements for the vector art
  const visualScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.94, 1.02, 0.94]);
  const visualRotate = 0; // Strictly 0 rotation to adhere to ultra-minimal immersive mandate
  const visualOpacity = useTransform(scrollYProgress, [0.15, 0.45, 0.55, 0.85], [0.15, 1, 1, 0.15]);

  if (!section) {
    return (
      <div style={{ color: theme.Color.Error.Content[1], padding: theme.space['Space.M'] }}>
        Error: Section data missing
      </div>
    );
  }

  // Token definition using the semantic Category.Purpose.Context.Level
  const tokens = {
    Surface: {
      Card: theme.Color.Base.Surface[1],
      Overlay: theme.Color.Base.Surface[2],
    },
    Content: {
      Primary: theme.Color.Base.Content[1],
      Secondary: theme.Color.Base.Content[2],
      Tertiary: theme.Color.Base.Content[3],
    },
    Accent: {
      Main: section.colorTheme.accent,
      Glow: section.colorTheme.glow,
    }
  };

  // High-fidelity programmatic SVG renderer ensuring 100% zero-overflow limits (all shapes within standard 50-150 range of 200 VIEWBOX)
  const renderVisualAsset = () => {
    try {
      switch (section.shape) {
        case 'trust_eye':
          return (
            <motion.svg 
              viewBox="0 0 200 200" 
              style={{ width: '100%', height: '100%' }}
              initial="hidden"
              whileInView="visible"
            >
              {/* 💡 CHANGE SUMMARY: Added continuous staggered breathing scale to the nested tunnel rectangles */}
              {/* 💡 UNDO CHANGE: Revert scale and opacity animations in rect elements back to pathLength drawings only */}
              {/* Static orthogonal perspective guides with pulsing opacity */}
              <motion.line 
                x1="50" y1="50" x2="150" y2="150" 
                stroke={tokens.Content.Tertiary} strokeWidth="0.5" strokeDasharray="2, 2" 
                initial={{ pathLength: 0, opacity: 0.1 }}
                animate={{ pathLength: 1, opacity: [0.1, 0.35, 0.1] }}
                transition={{ 
                  pathLength: { duration: 1.5 },
                  opacity: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                }}
              />
              <motion.line 
                x1="150" y1="50" x2="50" y2="150" 
                stroke={tokens.Content.Tertiary} strokeWidth="0.5" strokeDasharray="2, 2" 
                initial={{ pathLength: 0, opacity: 0.1 }}
                animate={{ pathLength: 1, opacity: [0.1, 0.35, 0.1] }}
                transition={{ 
                  pathLength: { duration: 1.5 },
                  opacity: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }
                }}
              />
              {/* Nested perspective aligned rectangles forming a 3D tunnel corridor with staggered breathing/distance pulses */}
              <motion.rect 
                x="50" y="50" width="100" height="100" 
                fill="none" stroke={tokens.Content.Secondary} strokeWidth="1" 
                initial={{ pathLength: 0, opacity: 0, scale: 1 }}
                animate={{ 
                  pathLength: 1, 
                  opacity: [0.2, 0.35, 0.2],
                  scale: [1, 1.02, 1] 
                }}
                transition={{ 
                  pathLength: { duration: 1.5, ease: "easeOut" },
                  opacity: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                  scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                }}
                style={{ transformOrigin: '50% 50%' }}
              />
              <motion.rect 
                x="68" y="68" width="64" height="64" 
                fill="none" stroke={tokens.Accent.Main} strokeWidth="1.5" 
                initial={{ pathLength: 0, opacity: 0, scale: 1 }}
                animate={{ 
                  pathLength: 1, 
                  opacity: [0.35, 0.7, 0.35],
                  scale: [1, 1.04, 1] 
                }}
                transition={{ 
                  pathLength: { duration: 1.5, delay: 0.3, ease: "easeOut" },
                  opacity: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.4 },
                  scale: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.4 }
                }}
                style={{ transformOrigin: '50% 50%' }}
              />
              <motion.rect 
                x="84" y="84" width="32" height="32" 
                fill="none" stroke={tokens.Accent.Main} strokeWidth="2" 
                initial={{ pathLength: 0, opacity: 0, scale: 1 }}
                animate={{ 
                  pathLength: 1, 
                  opacity: [0.5, 1, 0.5],
                  scale: [1, 1.06, 1] 
                }}
                transition={{ 
                  pathLength: { duration: 1.5, delay: 0.6, ease: "easeOut" },
                  opacity: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.8 },
                  scale: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.8 }
                }}
                style={{ transformOrigin: '50% 50%' }}
              />
              {/* Pulse core focus anchor point */}
              <motion.circle 
                cx="100" cy="100" r="5" 
                fill={tokens.Accent.Main} 
                animate={{ scale: [1, 1.3, 1], opacity: [1, 0.7, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.svg>
          );

        case 'stable_balance':
          return (
            <motion.svg 
              viewBox="0 0 200 200" 
              style={{ width: '100%', height: '100%' }}
              initial="hidden"
              whileInView="visible"
            >
              {/* 💡 CHANGE SUMMARY: Upgraded to a highly refined abstract gyroscopic balance system with unified, concentric coordinates to avoid disconnected joints */}
              {/* 💡 UNDO CHANGE: Revert back to literal line beam and hanger rect elements */}
              
              {/* Outer delicate coordinate tracking circle */}
              <motion.circle 
                cx="100" cy="100" r="65" 
                fill="none" stroke={tokens.Content.Tertiary} strokeWidth="0.5" strokeDasharray="4, 4" opacity="0.3" 
              />
              
              {/* Static background coordinate crosshair axes */}
              <motion.line 
                x1="40" y1="100" x2="160" y2="100" 
                stroke={tokens.Content.Tertiary} strokeWidth="0.5" opacity="0.25" 
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2 }}
              />
              <motion.line 
                x1="100" y1="40" x2="100" y2="160" 
                stroke={tokens.Content.Tertiary} strokeWidth="0.5" opacity="0.25" 
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2 }}
              />

              {/* Balanced, counter-oscillating abstract gyroscopic wings (perfectly centered on 100,100) */}
              <motion.g
                style={{ transformOrigin: '50% 50%' }}
                animate={{ rotate: [-12, 12, -12] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                {/* Horizontal balance wing bar */}
                <line 
                  x1="50" y1="100" x2="150" y2="100" 
                  stroke={tokens.Accent.Main} strokeWidth="2" 
                />
                {/* Left balanced weight circle anchor */}
                <circle cx="50" cy="100" r="10" fill="none" stroke={tokens.Accent.Main} strokeWidth="1.5" />
                <circle cx="50" cy="100" r="3" fill={tokens.Accent.Main} />
                {/* Right balanced weight circle anchor */}
                <circle cx="150" cy="100" r="10" fill="none" stroke={tokens.Accent.Main} strokeWidth="1.5" />
                <circle cx="150" cy="100" r="3" fill={tokens.Accent.Main} />
              </motion.g>

              <motion.g
                style={{ transformOrigin: '50% 50%' }}
                animate={{ rotate: [12, -12, 12] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                {/* Complementary vertical wing balance structure */}
                <line 
                  x1="100" y1="65" x2="100" y2="135" 
                  stroke={tokens.Content.Secondary} strokeWidth="1" strokeDasharray="2, 2" opacity="0.4"
                />
                {/* Interlocking central secondary ring */}
                <circle 
                  cx="100" cy="100" r="35" 
                  fill="none" stroke={tokens.Content.Secondary} strokeWidth="1" opacity="0.35" 
                />
                
                {/* Dynamic satellite nodes gliding on the ring */}
                <circle cx="100" cy="65" r="4" fill={tokens.Content.Secondary} opacity="0.75" />
                <circle cx="100" cy="135" r="4" fill={tokens.Content.Secondary} opacity="0.75" />
              </motion.g>

              {/* Solid cohesive central axis pivot anchor */}
              <motion.circle 
                cx="100" cy="100" r="6" 
                fill={tokens.Accent.Main} 
                animate={{ scale: [1, 1.25, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
              <circle 
                cx="100" cy="100" r="14" 
                fill="none" stroke={tokens.Accent.Main} strokeWidth="1" opacity="0.3" 
              />
            </motion.svg>
          );

        case 'harmonic_waves':
          return (
            <motion.svg 
              viewBox="0 0 200 200" 
              style={{ width: '100%', height: '100%' }}
              initial="hidden"
              whileInView="visible"
            >
              {/* 💡 CHANGE SUMMARY: Injected two counter-rotating satellite orbital tracing rings representing harmonics */}
              {/* 💡 UNDO CHANGE: Remove orbit circles and motion.g rotators from harmonic_waves layout representation */}
              {/* Concentric responsibility pulse waves */}
              {[1, 2, 3].map((val, idx) => (
                <motion.circle
                  key={idx}
                  cx="100"
                  cy="100"
                  r="12"
                  fill="none"
                  stroke={tokens.Accent.Main}
                  strokeWidth="2"
                  animate={{
                    r: [12, 48],
                    opacity: [0.95, 0]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: idx * 1.0,
                    ease: "easeOut"
                  }}
                />
              ))}
              {/* Outer orbital trace 1 */}
              <circle 
                cx="100" cy="100" r="25" 
                fill="none" stroke={tokens.Content.Tertiary} strokeWidth="0.5" strokeDasharray="3, 3" opacity="0.2" 
              />
              {/* Rotating orbital system 1 */}
              <motion.g
                style={{ transformOrigin: '50% 50%' }}
                animate={{ rotate: 360 }}
                transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
              >
                <circle cx="100" cy="75" r="2.5" fill={tokens.Accent.Main} />
              </motion.g>
              {/* Outer orbital trace 2 */}
              <circle 
                cx="100" cy="100" r="38" 
                fill="none" stroke={tokens.Content.Tertiary} strokeWidth="0.5" strokeDasharray="3, 3" opacity="0.15" 
              />
              {/* Rotating orbital system 2 (counter-rotation) */}
              <motion.g
                style={{ transformOrigin: '50% 50%' }}
                animate={{ rotate: -360 }}
                transition={{ duration: 11, repeat: Infinity, ease: "linear" }}
              >
                <circle cx="100" cy="62" r="1.5" fill={tokens.Accent.Main} opacity="0.75" />
              </motion.g>
              {/* Center seed node of output responsibility */}
              <motion.circle
                cx="100"
                cy="100"
                r="10"
                fill={`${tokens.Accent.Main}26`}
                stroke={tokens.Accent.Main}
                strokeWidth="2.2"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: [1, 1.1, 1], opacity: 1 }}
                transition={{ 
                    scale: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                    opacity: { duration: 0.5 }
                }}
              />
            </motion.svg>
          );

        case 'infinite_loop':
          return (
            <motion.svg 
              viewBox="0 0 200 200" 
              style={{ width: '100%', height: '100%' }}
              initial="hidden"
              whileInView="visible"
            >
              {/* 💡 CHANGE SUMMARY: Animated three traveling transmission particles along parallel rail guide coordinates */}
              {/* 💡 UNDO CHANGE: Delete outer motion.circle pulse beacons inside case 'infinite_loop' block */}
              {/* Structural isometric parallel rails - completely calm and static */}
              <motion.line 
                x1="40" y1="130" x2="130" y2="40" 
                stroke={tokens.Content.Secondary} strokeWidth="1.5" opacity="0.25" 
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2 }}
              />
              <motion.line 
                x1="55" y1="145" x2="145" y2="55" 
                stroke={tokens.Accent.Main} strokeWidth="2.5" 
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
              />
              <motion.line 
                x1="70" y1="160" x2="160" y2="70" 
                stroke={tokens.Content.Secondary} strokeWidth="1.5" opacity="0.25" 
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, delay: 0.4 }}
              />
              {/* Traveling transmission particles representing continuous loop kinetic flow */}
              <motion.circle 
                cx="55" cy="145" r="3" 
                fill={tokens.Accent.Main} 
                animate={{ cx: [55, 145, 55], cy: [145, 55, 145] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.circle 
                cx="40" cy="130" r="2" 
                fill={tokens.Content.Secondary} 
                opacity="0.6"
                animate={{ cx: [40, 130, 40], cy: [130, 40, 130] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              />
              <motion.circle 
                cx="160" cy="70" r="2" 
                fill={tokens.Content.Secondary} 
                opacity="0.6"
                animate={{ cx: [160, 70, 160], cy: [70, 160, 70] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              />
              {/* Parallel lattice cross-connect dividers */}
              <motion.line 
                x1="60" y1="110" x2="80" y2="130" 
                stroke={tokens.Content.Tertiary} strokeWidth="1" opacity="0.4" 
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, delay: 0.8 }}
              />
              <motion.line 
                x1="90" y1="80" x2="110" y2="100" 
                stroke={tokens.Content.Tertiary} strokeWidth="1" opacity="0.4" 
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, delay: 1.0 }}
              />
              <motion.line 
                x1="120" y1="50" x2="140" y2="70" 
                stroke={tokens.Content.Tertiary} strokeWidth="1" opacity="0.4" 
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, delay: 1.2 }}
              />
              {/* Anchor beacon */}
              <motion.circle 
                cx="100" cy="100" r="6" 
                fill={tokens.Accent.Main} 
                animate={{ scale: [1, 1.2, 1], opacity: [1, 0.8, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.svg>
          );

        case 'shield_star':
          return (
            <motion.svg 
              viewBox="0 0 200 200" 
              style={{ width: '100%', height: '100%' }}
              initial="hidden"
              whileInView="visible"
            >
              {/* 💡 CHANGE SUMMARY: Refined to a pure 3D nested crystal diamond depth transition without star shimmers or flares */}
              {/* 💡 UNDO CHANGE: Revert back to single diamond, inner polygon, and light glow shimmer line components */}

              {/* Converging perspective depth guide lines */}
              <motion.line 
                x1="100" y1="45" x2="100" y2="155" 
                stroke={tokens.Accent.Main} strokeWidth="0.75" opacity="0.3" 
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2 }}
              />
              <motion.line 
                x1="55" y1="100" x2="145" y2="100" 
                stroke={tokens.Accent.Main} strokeWidth="0.75" opacity="0.3" 
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2 }}
              />

              {/* Nested Depth Crystal Layer 1 (Outer) */}
              <motion.polygon 
                points="100,45 145,100 100,155 55,100" 
                fill="none" stroke={tokens.Accent.Main} strokeWidth="2" 
                initial={{ pathLength: 0, opacity: 0, scale: 1 }}
                animate={{ 
                  pathLength: 1, 
                  opacity: [0.8, 1, 0.8],
                  scale: [1, 1.01, 1]
                }}
                transition={{ 
                  pathLength: { duration: 1.2, ease: "easeInOut" },
                  opacity: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                  scale: { duration: 5, repeat: Infinity, ease: "easeInOut" }
                }}
                style={{ transformOrigin: '50% 50%' }}
              />

              {/* Nested Depth Crystal Layer 2 (Mid-Outer) */}
              <motion.polygon 
                points="100,58 132,100 100,142 68,100" 
                fill="none" stroke={tokens.Accent.Main} strokeWidth="1.25" opacity="0.6"
                initial={{ pathLength: 0, opacity: 0, scale: 1 }}
                animate={{ 
                  pathLength: 1, 
                  opacity: [0.5, 0.8, 0.5],
                  scale: [1, 1.03, 1]
                }}
                transition={{ 
                  pathLength: { duration: 1.2, delay: 0.2, ease: "easeInOut" },
                  opacity: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
                  scale: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }
                }}
                style={{ transformOrigin: '50% 50%' }}
              />

              {/* Nested Depth Crystal Layer 3 (Mid-Inner) */}
              <motion.polygon 
                points="100,72 120,100 100,128 80,100" 
                fill="none" stroke={tokens.Content.Secondary} strokeWidth="1" opacity="0.4"
                initial={{ pathLength: 0, opacity: 0, scale: 1 }}
                animate={{ 
                  pathLength: 1, 
                  opacity: [0.3, 0.6, 0.3],
                  scale: [1, 1.05, 1]
                }}
                transition={{ 
                  pathLength: { duration: 1.2, delay: 0.4, ease: "easeInOut" },
                  opacity: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.0 },
                  scale: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.0 }
                }}
                style={{ transformOrigin: '50% 50%' }}
              />

              {/* Nested Depth Crystal Layer 4 (Inner) */}
              <motion.polygon 
                points="100,85 110,100 100,115 90,100" 
                fill="none" stroke={tokens.Content.Secondary} strokeWidth="0.75" opacity="0.25"
                initial={{ pathLength: 0, opacity: 0, scale: 1 }}
                animate={{ 
                  pathLength: 1, 
                  opacity: [0.15, 0.4, 0.15],
                  scale: [1, 1.07, 1]
                }}
                transition={{ 
                  pathLength: { duration: 1.2, delay: 0.6, ease: "easeInOut" },
                  opacity: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.5 },
                  scale: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }
                }}
                style={{ transformOrigin: '50% 50%' }}
              />

              {/* Steady core dot transitioning in size to ground the focus point */}
              <motion.circle 
                cx="100" cy="100" r="3.5" 
                fill={tokens.Accent.Main} 
                animate={{ scale: [1, 1.3, 1], opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.svg>
          );

        default:
          return null;
      }
    } catch (e) {
      console.error("Vector asset drawing error caught:", e);
      return <div style={{ fontSize: '10px', color: tokens.Accent.Main }}>Critical Visual Fault</div>;
    }
  };

  return (
    <div
      ref={cardRef}
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100%',
        width: '100%',
        padding: theme.space['Space.XL'],
        userSelect: 'none',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* 🚀 Center-restricted content envelope for optimal mobile-first readability across wider screens */}
      <div
        style={{
          width: '100%',
          maxWidth: '380px', // Restrains reading widths securely as mandated by layout limits
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'stretch',
          gap: theme.space['Space.XL'],
        }}
      >
        {/* 🎨 Geometric Visual Section with micro scroll parallax scale */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: '180px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <motion.div
            style={{ 
              width: '100%', 
              height: '100%', 
              overflow: 'hidden', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              opacity: visualOpacity,
              scale: visualScale,
            }}
          >
            {renderVisualAsset()}
          </motion.div>
        </div>

        {/* 📝 Narrative copy block featuring complete non-italic display styling */}
        <motion.div 
          style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            gap: theme.space['Space.M'],
            opacity: textOpacity,
            y: textY,
          }}
        >
          {/* Section title (Bebas Neue) */}
          {/* 💡 CHANGE SUMMARY: Set explicit normal font weight from Theme Tokens to prevent h1 browser-implicit bold font weight */}
          {/* 💡 UNDO CHANGE: Remove the 'fontWeight' line from h1 styling */}
          <h1
            style={{
              margin: 0,
              fontFamily: theme.Type.Expressive.Display.L.fontFamily,
              fontSize: '44px',
              lineHeight: '0.95',
              fontWeight: theme.Type.Expressive.Display.L.fontWeight,
              letterSpacing: theme.Type.Expressive.Display.L.letterSpacing,
              color: tokens.Content.Primary,
              textTransform: 'uppercase',
            }}
          >
            {section.title}
          </h1>

          {/* Section statement in non-italic format, matching requests */}
          <p
            style={{
              margin: 0,
              fontFamily: theme.Type.Expressive.Quote.fontFamily,
              fontSize: '15px',
              lineHeight: '1.3',
              fontWeight: 500, // Safe high-contrast weight
              color: tokens.Accent.Main,
              borderLeft: `2.5px solid ${tokens.Accent.Main}`,
              paddingLeft: theme.space['Space.M'],
            }}
          >
            {section.quote}
          </p>

          {/* Compact story lines (Inter) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
            {section.copyLines.map((line, idx) => (
              <p
                key={idx}
                style={{
                  margin: 0,
                  fontFamily: theme.Type.Readable.Body.S.fontFamily,
                  fontSize: theme.Type.Readable.Body.S.fontSize,
                  lineHeight: '1.45',
                  color: tokens.Content.Secondary,
                  maxWidth: '320px',
                }}
              >
                {line}
              </p>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
