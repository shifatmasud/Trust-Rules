/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../Theme.tsx';
import { CarouselStage } from '../Section/CarouselStage.tsx';

/**
 * 🛠️ FILE METADATA & CHANGE LOG
 * Description: Immersive mobile-first application frame coordinating theme states.
 * Changes: Removed outer grid lines, bezel lines, and telemetry meters. Minimalist immersive approach.
 * Revert Instructions: Run `git restore components/App/CarouselApp.tsx` to roll back telemetry visuals.
 * Error Tracking: Employs a visual fallback if root context fails to provide valid tokens.
 */

export const CarouselApp: React.FC = () => {
  const { themeName, theme } = useTheme();

  // Safety fallback to prevent stylesheet crashes
  if (!theme || !theme.Color) {
    return (
      <div style={{ padding: '40px', textAlign: 'center', fontFamily: 'sans-serif' }}>
        Severe Theme Configuration Error: Context not found.
      </div>
    );
  }

  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        backgroundColor: theme.Color.Base.Surface[2], // Smooth, immersive background
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        position: 'relative',
        transition: `background-color ${theme.time['Time.3x']} ease`,
      }}
    >
      {/* 📱 Immersive, Minimal Mobile-First Stage Viewport (Max: 400px x 600px always) */}
      <motion.div
        initial={{ opacity: 0, y: 15, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{
          width: '100%',
          maxWidth: '380px', // Perfect bounds to avoid horizontal viewport crop
          height: '580px',   // Fits inside all target screen aspect rates beautifully
          backgroundColor: theme.Color.Base.Surface[1], // Card Canvas
          borderRadius: '16px', // Clean, premium edge radius
          border: `1px solid ${theme.Color.Base.Surface[3]}`,
          boxShadow: `0 16px 32px -8px ${themeName === 'dark' ? 'rgba(0,0,0,0.5)' : 'rgba(0,0,0,0.06)'}`,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          transition: `
            background-color ${theme.time['Time.3x']} ease,
            border-color ${theme.time['Time.3x']} ease,
            box-shadow ${theme.time['Time.3x']} ease
          `,
        }}
      >
        {/* Core Carousel Stage */}
        <CarouselStage />
      </motion.div>
    </div>
  );
};

export default CarouselApp;
