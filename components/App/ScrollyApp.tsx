/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useTheme } from '../../Theme.tsx';
import { ScrollyStage } from '../Section/ScrollyStage.tsx';

/**
 * 🛠️ FILE METADATA & CHANGE LOG
 * Description: Immersive vertical scrollytelling application shell wrapper.
 * Changes: Removed simulated container card to enable full-screen immersive cascading sections.
 * Undo change: Restore the <motion.div> with maxWidth 380px, height 580px, borders, and shadows around ScrollyStage.
 * Error Tracking: Safely checks theme structures to bypass empty context bugs during mounting.
 */

export const ScrollyApp: React.FC = () => {
  const { theme } = useTheme();

  // Root Guard check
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
        backgroundColor: theme.Color.Base.Surface[1], // Fully immersive backing surface
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        position: 'relative',
        transition: `background-color ${theme.time['Time.3x']} ease`,
      }}
    >
      {/* 📱 Full-Screen Immersive Canvas stage */}
      <ScrollyStage />
    </div>
  );
};

export default ScrollyApp;
