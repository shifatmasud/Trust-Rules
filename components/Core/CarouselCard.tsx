/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../Theme.tsx';
import { CarouselSlide } from '../../types/carousel.ts';

/**
 * 🛠️ FILE METADATA & CHANGE LOG
 * Description: Individual Card renderer for the minimalist carousel.
 * Changes: Initial creation. Designed high-precision Vector illustrations.
 * Revert Instructions: Run `git rm components/Core/CarouselCard.tsx` to remove the module.
 * Error Tracking: Encapsulated inside interactive React render try-guards.
 */

interface CarouselCardProps {
  slide: CarouselSlide;
  isActive: boolean;
}

export const CarouselCard: React.FC<CarouselCardProps> = ({ slide, isActive }) => {
  const { theme } = useTheme();

  // Unified Error Guard
  if (!slide) {
    return (
      <div style={{ color: theme.Color.Error.Content[1], padding: theme.space['Space.M'] }}>
        Error: Slide data missing
      </div>
    );
  }

  // Define semantic format styles using our Category.Purpose.Context.Level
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
      Main: slide.colorTheme.accent,
      Glow: slide.colorTheme.glow,
    }
  };

  // Modernist, fluid visual selector
  const renderGeometricVisual = () => {
    try {
      switch (slide.shape) {
        case 'concentric_rings':
          return (
            <motion.svg 
              viewBox="0 0 200 200" 
              style={{ width: '100%', height: '100%' }}
              initial="hidden"
              animate="visible"
            >
              <motion.circle
                cx="100"
                cy="100"
                r="55"
                fill="none"
                stroke={tokens.Accent.Main}
                strokeWidth="2"
                strokeDasharray="10, 10"
                style={{ originX: '100px', originY: '100px' }}
                variants={{
                    hidden: { opacity: 0, scale: 0.8 },
                    visible: { opacity: 1, scale: 1, rotate: 360 }
                }}
                transition={{ 
                    rotate: { ease: "linear", duration: 15, repeat: Infinity },
                    default: { duration: 0.8, ease: "easeOut" }
                }}
              />
              <motion.circle
                cx="100"
                cy="100"
                fill="none"
                stroke={tokens.Content.Secondary}
                strokeWidth="1.2"
                opacity="0.35"
                variants={{
                    hidden: { opacity: 0, r: 0 },
                    visible: { opacity: 0.35, r: 44 }
                }}
                animate={{ r: [32, 44, 32] }}
                transition={{ 
                    r: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
                    opacity: { duration: 1 }
                }}
              />
              {[0, 120, 240].map((angle) => (
                <motion.line
                  key={angle}
                  x1="100"
                  y1="100"
                  x2={100 + 55 * Math.cos((angle * Math.PI) / 180)}
                  y2={100 + 55 * Math.sin((angle * Math.PI) / 180)}
                  stroke={tokens.Accent.Main}
                  strokeWidth="1"
                  opacity="0.22"
                  style={{ originX: '100px', originY: '100px' }}
                  initial={{ pathLength: 0 }}
                  animate={{ rotate: 360, pathLength: 1 }}
                  transition={{ 
                      rotate: { ease: "linear", duration: 15, repeat: Infinity },
                      pathLength: { duration: 1.5, ease: "easeInOut" }
                  }}
                />
              ))}
              <motion.circle
                cx="100"
                cy="100"
                r="14"
                fill={`${tokens.Accent.Main}1a`}
                stroke={tokens.Accent.Main}
                strokeWidth="2.5"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [1, 1.15, 1], opacity: 1 }}
                transition={{ 
                    scale: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                    opacity: { duration: 0.5 }
                }}
              />
            </motion.svg>
          );

        case 'isometric_cube':
          return (
            <motion.svg 
              viewBox="0 0 200 200" 
              style={{ width: '100%', height: '100%' }}
              initial="hidden"
              whileInView="visible"
            >
              <motion.g
                style={{ originX: '100px', originY: '100px' }}
                animate={{ rotate: [-6, 6, -6] }}
                transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
              >
                <motion.line 
                    x1="50" y1="120" x2="150" y2="120" 
                    stroke={tokens.Content.Secondary} 
                    strokeWidth="1.5"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 1, ease: "easeInOut" }}
                />
                <motion.circle 
                    cx="50" cy="120" r="3" 
                    fill={tokens.Content.Secondary}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.8, duration: 0.3 }}
                />
                <motion.circle 
                    cx="150" cy="120" r="3" 
                    fill={tokens.Content.Secondary}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.8, duration: 0.3 }}
                />
                <motion.circle
                  r="10"
                  fill={`${tokens.Accent.Main}22`}
                  stroke={tokens.Accent.Main}
                  strokeWidth="2.5"
                  cy="110"
                  initial={{ cx: 100, opacity: 0 }}
                  animate={{ cx: [70, 130, 70], opacity: 1 }}
                  transition={{ 
                      cx: { duration: 6, ease: "easeInOut", repeat: Infinity },
                      opacity: { duration: 1 }
                  }}
                />
                <motion.line 
                    x1="100" y1="80" x2="100" y2="115" 
                    stroke={tokens.Accent.Main} 
                    strokeWidth="1" 
                    strokeDasharray="3, 3" 
                    opacity="0.5" 
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 1, duration: 1.5 }}
                />
              </motion.g>
            </motion.svg>
          );

        case 'rising_pillar':
          return (
            <motion.svg 
              viewBox="0 0 200 200" 
              style={{ width: '100%', height: '100%' }}
              initial="hidden"
              animate="visible"
            >
              <motion.line 
                x1="45" y1="135" x2="155" y2="135" 
                stroke={tokens.Content.Tertiary} 
                strokeWidth="1" 
                opacity="0.4" 
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1 }}
              />
              <motion.path
                d="M 55 120 C 75 120, 75 75, 100 75 C 125 75, 125 120, 145 120"
                fill="none"
                stroke={tokens.Content.Secondary}
                strokeWidth="1.5"
                strokeDasharray="4, 4"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.4 }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />
              <motion.circle 
                cx="55" cy="120" r="3" 
                fill={tokens.Content.Tertiary}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5 }}
              />
              <motion.circle 
                cx="145" cy="120" r="3" 
                fill={tokens.Content.Tertiary}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.5 }}
              />
              <motion.circle
                r="8"
                fill={`${tokens.Accent.Main}22`}
                stroke={tokens.Accent.Main}
                strokeWidth="2.5"
                animate={{
                  cx: [55, 100, 145],
                  cy: [120, 75, 120],
                  scale: [0.85, 1.15, 0.85]
                }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </motion.svg>
          );

        case 'nested_squares':
          return (
            <motion.svg 
              viewBox="0 0 200 200" 
              style={{ width: '100%', height: '100%' }}
              initial="hidden"
              animate="visible"
            >
              <motion.circle
                cx="100"
                cy="100"
                r="40"
                fill="none"
                stroke={tokens.Content.Secondary}
                strokeWidth="1"
                strokeDasharray="4, 4"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.4 }}
                transition={{ duration: 2 }}
              />
              <motion.circle
                cx="100"
                cy="100"
                r="15"
                fill={`${tokens.Accent.Main}22`}
                stroke={tokens.Accent.Main}
                strokeWidth="2.5"
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.8, 1, 0.8]
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.g
                style={{ originX: '100px', originY: '100px' }}
                animate={{ rotate: 360 }}
                transition={{ ease: "linear", duration: 8, repeat: Infinity }}
              >
                <motion.circle
                  cx="100"
                  cy="60"
                  r="6"
                  fill={tokens.Accent.Main}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1 }}
                />
                <motion.path
                  d="M 100 60 A 40 40 0 0 1 128 72"
                  fill="none"
                  stroke={tokens.Accent.Main}
                  strokeWidth="1.5"
                  opacity="0.4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 1.2, duration: 1 }}
                />
              </motion.g>
            </motion.svg>
          );

        case 'glowing_matrix':
          return (
            <motion.svg 
              viewBox="0 0 200 200" 
              style={{ width: '100%', height: '100%' }}
              initial="hidden"
              animate="visible"
            >
              <motion.g
                style={{ originX: '100px', originY: '100px' }}
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <motion.circle
                  cx="100"
                  cy="85"
                  r="28"
                  fill={`${tokens.Accent.Main}0b`}
                  stroke={tokens.Accent.Main}
                  strokeWidth="1.5"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ cy: [85, 88, 85], opacity: 1, scale: 1 }}
                  transition={{ 
                      cy: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
                      default: { duration: 1 }
                  }}
                />
                <motion.circle
                  cx="82"
                  cy="115"
                  r="28"
                  fill={`${tokens.Accent.Main}0b`}
                  stroke={tokens.Accent.Main}
                  strokeWidth="1.5"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ cx: [82, 85, 82], cy: [115, 112, 115], opacity: 1, scale: 1 }}
                  transition={{ 
                      cx: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
                      cy: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
                      default: { duration: 1, delay: 0.2 }
                  }}
                />
                <motion.circle
                  cx="118"
                  cy="115"
                  r="28"
                  fill={`${tokens.Accent.Main}0b`}
                  stroke={tokens.Accent.Main}
                  strokeWidth="1.5"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ cx: [118, 115, 118], cy: [115, 112, 115], opacity: 1, scale: 1 }}
                  transition={{ 
                      cx: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
                      cy: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
                      default: { duration: 1, delay: 0.4 }
                  }}
                />
                <motion.circle
                  cx="100"
                  cy="105"
                  r="8"
                  fill={tokens.Accent.Main}
                  opacity="0.18"
                  initial={{ scale: 0 }}
                  animate={{ scale: [0.85, 1.15, 0.85] }}
                  transition={{ 
                      scale: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
                      default: { duration: 0.5, delay: 0.8 }
                  }}
                />
              </motion.g>
            </motion.svg>
          );

        default:
          return null;
      }
    } catch (e) {
      console.error("Visual render exception caught:", e);
      return <div style={{ fontSize: '10px' }}>Visual Render Error</div>;
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
        width: '100%',
        padding: theme.space['Space.XL'],
        userSelect: 'none',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* 🚀 Header: Counter and Status line */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          marginBottom: theme.space['Space.M'],
        }}
      >
        <span
          style={{
            fontFamily: theme.Type.Expressive.Data.fontFamily,
            fontSize: theme.Type.Expressive.Data.fontSize,
            letterSpacing: theme.Type.Expressive.Data.letterSpacing,
            color: tokens.Content.Tertiary,
          }}
        >
          {slide.stepNumber} // {slide.totalSteps}
        </span>
        <span
          style={{
            fontFamily: theme.Type.Expressive.Data.fontFamily,
            fontSize: '9px',
            letterSpacing: '0.1em',
            color: tokens.Accent.Main,
            textTransform: 'uppercase',
            opacity: isActive ? 1 : 0.4,
          }}
        >
          {isActive ? '● IN_FOCUS' : '○ QUEUED'}
        </span>
      </div>

      {/* 🎨 Geometric Visual First Section */}
      <div
        style={{
          flex: '1 1 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          maxHeight: '220px',
          margin: `${theme.space['Space.M']} 0`,
          position: 'relative',
          overflow: 'hidden', // Contain any potential visual scale leaks
        }}
      >
        <motion.div
          style={{ width: '100%', height: '100%', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          animate={{
            scale: isActive ? 1 : 0.85,
            opacity: isActive ? 1 : 0.3,
          }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {renderGeometricVisual()}
        </motion.div>
      </div>

      {/* 📝 Content Area */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: theme.space['Space.M'] }}>
        {/* Title: Bebas Neue */}
        {/* 💡 CHANGE SUMMARY: Set explicit normal font weight from Theme Tokens to prevent h1 browser-implicit bold font weight */}
        {/* 💡 UNDO CHANGE: Remove the 'fontWeight' line from h1 styling */}
        <h1
          style={{
            margin: 0,
            fontFamily: theme.Type.Expressive.Display.L.fontFamily,
            fontSize: '38px',
            lineHeight: '1.0',
            fontWeight: theme.Type.Expressive.Display.L.fontWeight,
            letterSpacing: theme.Type.Expressive.Display.L.letterSpacing,
            color: tokens.Content.Primary,
            textTransform: 'uppercase',
          }}
        >
          {slide.title}
        </h1>

        {/* Quote Line: Cause fonts */}
        <p
          style={{
            margin: 0,
            fontFamily: theme.Type.Expressive.Quote.fontFamily,
            fontSize: '18px',
            lineHeight: '1.2',
            fontWeight: 300,
            color: tokens.Accent.Main,
            fontStyle: 'italic',
            borderLeft: `2px solid ${tokens.Accent.Main}`,
            paddingLeft: theme.space['Space.M'],
          }}
        >
          "{slide.quote}"
        </p>

        {/* TLDR Copy Lines: Inter fonts (max 3 lines, 40-50 chars per line for extreme brevity!) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          {slide.copyLines.map((line, idx) => (
            <p
              key={idx}
              style={{
                margin: 0,
                fontFamily: theme.Type.Readable.Body.S.fontFamily,
                fontSize: theme.Type.Readable.Body.S.fontSize,
                lineHeight: '1.4',
                color: tokens.Content.Secondary,
                maxWidth: '300px',
              }}
            >
              {line}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};
