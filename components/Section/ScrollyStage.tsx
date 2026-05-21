/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'phosphor-react';
import { useTheme } from '../../Theme.tsx';
import { ScrollyCard } from '../Core/ScrollyCard.tsx';
import { ScrollySectionData } from '../../types/scrolly.ts';

/**
 * 🛠️ FILE METADATA & CHANGE LOG
 * Description: Vertical scrollytelling container layer replacing horizontal carousels.
 * Changes: Converted to a fully immersive full-screen cascading setup. Removed header branding and
 *          bottom arrow control bars. Added floating, ultra-minimalist indicators and a floating theme toggle.
 * Undo change: Restore the previous top header and control-row footer div sections.
 * Error Tracking: Employs try-guards during scrolling offsets to prevent boundary lockups.
 */

const SECTIONS: ScrollySectionData[] = [
  {
    id: 'trust',
    stepNumber: '01',
    totalSteps: '05',
    title: 'TRUST',
    quote: 'We work best when we believe in each other.',
    copyLines: [
      'Trust is like a strong invisible bridge we build.',
      'We build it by keeping promises and being true.',
      'Scroll vertically or click indicators to explore.'
    ],
    shape: 'trust_eye',
    colorTheme: { accent: '#D9A7F7', glow: 'rgba(217, 167, 247, 0.4)' },
  },
  {
    id: 'accountability',
    stepNumber: '02',
    totalSteps: '05',
    title: 'ACCOUNTABILITY',
    quote: 'Holding up hands when things go wrong.',
    copyLines: [
      'If you break a toy, do not blame the dog.',
      "Say: 'I did it, and I will make it right.'",
      'No excuses or finger-pointing, just ownership.'
    ],
    shape: 'stable_balance',
    colorTheme: { accent: '#64B5F6', glow: 'rgba(100, 181, 246, 0.4)' },
  },
  {
    id: 'responsibility',
    stepNumber: '03',
    totalSteps: '05',
    title: 'RESPONSIBILITY',
    quote: 'If you say you will do it, get it done.',
    copyLines: [
      'If you say you will do a job, you finish it.',
      'You work hard to find a way when it gets tough.',
      'No halting halfway or leaving details behind.'
    ],
    shape: 'harmonic_waves',
    colorTheme: { accent: '#6DD78C', glow: 'rgba(109, 215, 140, 0.4)' },
  },
  {
    id: 'reliability',
    stepNumber: '04',
    totalSteps: '05',
    title: 'RELIABILITY',
    quote: 'Like the sun rising every single morning.',
    copyLines: [
      'Reliable is doing it right every single time.',
      'Like the cycle of orbit moving in the dark.',
      'You are a safe anchor that others can count on.'
    ],
    shape: 'infinite_loop',
    colorTheme: { accent: '#FF9800', glow: 'rgba(255, 152, 0, 0.4)' },
  },
  {
    id: 'integrity',
    stepNumber: '05',
    totalSteps: '05',
    title: 'INTEGRITY',
    quote: 'Doing the right thing when no one is looking.',
    copyLines: [
      'Integrity is when all actions fit together.',
      'You are honest even when no audience watches.',
      'Click reset at the bottom right to start over.'
    ],
    shape: 'shield_star',
    colorTheme: { accent: '#FF453A', glow: 'rgba(255, 69, 58, 0.4)' },
  },
];

export const ScrollyStage: React.FC = () => {
  const { themeName, setThemeName, theme } = useTheme();
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Monitor scroll height transitions
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    try {
      const top = e.currentTarget.scrollTop;
      const height = e.currentTarget.clientHeight;
      if (height > 0) {
        const index = Math.round(top / height);
        if (index !== activeIndex && index >= 0 && index < SECTIONS.length) {
          setActiveIndex(index);
        }
      }
    } catch (err) {
      console.warn("Scroll intersection tracking failed:", err);
    }
  };

  // Perform smooth vertical snap scroll to target index
  const scrollToSection = (index: number) => {
    try {
      if (containerRef.current) {
        containerRef.current.scrollTo({
          top: index * containerRef.current.clientHeight,
          behavior: 'smooth'
        });
      }
    } catch (err) {
      console.warn("Execute smooth scroll fault:", err);
    }
  };

  const handleReset = () => {
    scrollToSection(0);
  };

  const activeSection = SECTIONS[activeIndex] || SECTIONS[0];

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* 🌞 Floating Minimal Theme Switcher in top-right */}
      <div
        style={{
          position: 'absolute',
          top: theme.space['Space.XL'],
          right: theme.space['Space.XL'],
          zIndex: 100,
        }}
      >
        <button
          onClick={() => {
            try {
              setThemeName(themeName === 'dark' ? 'light' : 'dark');
            } catch (e) {
              console.warn("Theme toggle fault:", e);
            }
          }}
          style={{
            border: 'none',
            background: 'none',
            cursor: 'pointer',
            padding: theme.space['Space.XS'],
            color: theme.Color.Base.Content[2],
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            outline: 'none',
            transition: 'color 0.2s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = theme.Color.Base.Content[1])}
          onMouseLeave={(e) => (e.currentTarget.style.color = theme.Color.Base.Content[2])}
        >
          {themeName === 'dark' ? <Sun size={15} weight="bold" /> : <Moon size={15} weight="bold" />}
        </button>
      </div>

      {/* 🧭 Floating Minimal Step Indicator */}
      <div
        style={{
          position: 'absolute',
          bottom: theme.space['Space.XL'],
          left: theme.space['Space.XL'],
          zIndex: 100,
          pointerEvents: 'none',
        }}
      >
        <span
          style={{
            fontFamily: theme.Type.Expressive.Data.fontFamily,
            fontSize: '9px',
            letterSpacing: '0.15em',
            color: theme.Color.Base.Content[3],
            textTransform: 'uppercase',
          }}
        >
          STEP {activeSection.stepNumber} // {activeSection.totalSteps}
        </span>
      </div>

      {/* 🔄 Floating Minimal Reset Button on Last Step */}
      {activeIndex === SECTIONS.length - 1 && (
        <div
          style={{
            position: 'absolute',
            bottom: theme.space['Space.XL'],
            right: '48px', // offset from the dot pagination rail
            zIndex: 100,
          }}
        >
          <button
            onClick={handleReset}
            style={{
              border: 'none',
              background: 'none',
              cursor: 'pointer',
              fontFamily: theme.Type.Expressive.Data.fontFamily,
              fontSize: '9px',
              letterSpacing: '0.15em',
              color: activeSection.colorTheme.accent,
              outline: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              padding: 0,
            }}
          >
            RESET
          </button>
        </div>
      )}

      {/* 🌪️ Pure CSS Vertical Scroll-Snap Content Deck plus Side Pagination Dots */}
      <div
        style={{
          flex: '1 1 auto',
          position: 'relative',
          overflow: 'hidden',
          width: '100%',
          display: 'flex',
          flexDirection: 'row',
        }}
      >
        {/* Scroll Container */}
        <div
          ref={containerRef}
          onScroll={handleScroll}
          style={{
            flex: '1 1 auto',
            height: '100%',
            overflowY: 'scroll',
            scrollSnapType: 'y mandatory',
            WebkitOverflowScrolling: 'touch',
            scrollbarWidth: 'none', // FireFox
            msOverflowStyle: 'none', // IE
          }}
          className="no-scrollbar" // Excludes chrome scrollbars dynamically
        >
          {SECTIONS.map((section, idx) => (
            <div
              key={section.id}
              style={{
                height: '100%',
                width: '100%',
                scrollSnapAlign: 'start',
                scrollSnapStop: 'always',
                position: 'relative',
                flexShrink: 0,
              }}
            >
              <ScrollyCard 
                section={section} 
                containerRef={containerRef} 
                isActive={idx === activeIndex} 
              />
            </div>
          ))}
        </div>

        {/* Vertical Pagination Dots on Right Rail */}
        <div
          style={{
            position: 'absolute',
            right: '24px',
            top: '50%',
            transform: 'translateY(-50%)',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            zIndex: 15,
            alignItems: 'center',
          }}
        >
          {SECTIONS.map((section, idx) => {
            const isDotActive = idx === activeIndex;
            return (
              <motion.div
                key={section.id}
                onClick={() => scrollToSection(idx)}
                style={{
                  width: '3px',
                  borderRadius: theme.radius['Radius.Full'],
                  cursor: 'pointer',
                  backgroundColor: isDotActive ? activeSection.colorTheme.accent : theme.Color.Base.Surface[3],
                }}
                animate={{
                  height: isDotActive ? '16px' : '3px',
                }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};
