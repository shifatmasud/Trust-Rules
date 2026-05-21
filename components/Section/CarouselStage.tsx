/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowCounterClockwise, Sun, Moon } from 'phosphor-react';
import { useTheme } from '../../Theme.tsx';
import { CarouselCard } from '../Core/CarouselCard.tsx';
import { CarouselSlide } from '../../types/carousel.ts';

/**
 * 🛠️ FILE METADATA & CHANGE LOG
 * Description: Interactive carousel stage processing conveyor offsets and swipe triggers.
 * Changes: Created slide-conveyor, dynamic dot indicators, and modular navigation triggers.
 * Revert Instructions: Run `git rm components/Section/CarouselStage.tsx` to restore state.
 * Error Tracking: Intercepts out-of-bounds slide transitions and drag overflow safely.
 */

// Define Slide Configurations inside the stage for encapsulation stability
const SLIDES: CarouselSlide[] = [
  {
    id: 'start',
    stepNumber: '00',
    totalSteps: '04',
    title: 'TRUST',
    quote: 'We works best when we believe in each other.',
    copyLines: [
      'Trust is like a strong invisible bridge we build.',
      'We build it by keeping promises and being true.',
      'Swipe or tap below to explore how we do it.'
    ],
    shape: 'concentric_rings',
    colorTheme: { accent: '#D9A7F7', glow: 'rgba(217, 167, 247, 0.4)' },
  },
  {
    id: 'accountability',
    stepNumber: '01',
    totalSteps: '04',
    title: 'ACCOUNTABILITY',
    quote: 'Saying "I did it" when things go wrong.',
    copyLines: [
      'If you break a toy, do not blame the dog.',
      "Say: 'I did it, and I will make it right.'",
      'No excuses or finger-pointing, just the truth.'
    ],
    shape: 'isometric_cube',
    colorTheme: { accent: '#64B5F6', glow: 'rgba(100, 181, 246, 0.4)' },
  },
  {
    id: 'responsibility',
    stepNumber: '02',
    totalSteps: '04',
    title: 'RESPONSIBILITY',
    quote: 'If you say you will do it, get it done.',
    copyLines: [
      'If you say you will do a job, you finish it.',
      'You work hard to find a way when it gets tough.',
      'You do not stop halfway or leave it unfinished.'
    ],
    shape: 'rising_pillar',
    colorTheme: { accent: '#6DD78C', glow: 'rgba(109, 215, 140, 0.4)' },
  },
  {
    id: 'reliability',
    stepNumber: '03',
    totalSteps: '04',
    title: 'RELIABILITY',
    quote: 'Like the sun rising every single morning.',
    copyLines: [
      'Reliable is doing it right every single time.',
      'Like the sun rising in the sky every morning.',
      'You are a safe anchor that others can trust.'
    ],
    shape: 'nested_squares',
    colorTheme: { accent: '#FF9800', glow: 'rgba(255, 152, 0, 0.4)' },
  },
  {
    id: 'end',
    stepNumber: '04',
    totalSteps: '04',
    title: 'INTEGRITY',
    quote: 'Doing the right thing when no one is looking.',
    copyLines: [
      'Integrity is when all your actions fit together.',
      'You do the right thing even when no one looks.',
      'Press the refresh button below to start over.'
    ],
    shape: 'glowing_matrix',
    colorTheme: { accent: '#FF453A', glow: 'rgba(255, 69, 58, 0.4)' },
  },
];

export const CarouselStage: React.FC = () => {
  // ERROR TRACKING: Grab reactive context for immersive theme transitions
  const { themeName, setThemeName, theme } = useTheme();
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [dragDirection, setDragDirection] = useState<'left' | 'right' | null>(null);

  // Transition handler with boundary checks
  const handleNext = () => {
    try {
      if (activeIndex < SLIDES.length - 1) {
        setActiveIndex(prev => prev + 1);
      }
    } catch (e) {
      console.error("Index transition next fault:", e);
    }
  };

  const handlePrev = () => {
    try {
      if (activeIndex > 0) {
        setActiveIndex(prev => prev - 1);
      }
    } catch (e) {
      console.error("Index transition prev fault:", e);
    }
  };

  const handleReset = () => {
    setActiveIndex(0);
  };

  // SCROLL-TO-INTERACT: Support mouse wheel / trackpad gestures for intuitive slide traversal.
  // What changed: Added handleWheel handler utilizing a 750ms momentum filter.
  // How to undo: Remove the handleWheel function and the onWheel listener on the outer parent div.
  const lastScrollTime = React.useRef<number>(0);
  const handleWheel = (e: React.WheelEvent) => {
    try {
      const now = Date.now();
      if (now - lastScrollTime.current < 750) return; // Prevent multi-scroll skipping

      const threshold = 20; // High sensitivity trigger for instant interaction feedback
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;

      if (Math.abs(delta) > threshold) {
        if (delta > 0) {
          if (activeIndex < SLIDES.length - 1) {
            handleNext();
            lastScrollTime.current = now;
          }
        } else {
          if (activeIndex > 0) {
            handlePrev();
            lastScrollTime.current = now;
          }
        }
      }
    } catch (err) {
      console.warn("Scroll gesture framework exception:", err);
    }
  };

  // Custom High-Fidelity Pointer Gesture Engine
  const [dragStart, setDragStart] = useState<number | null>(null);
  const [dragOffset, setDragOffset] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const handlePointerDown = (e: React.PointerEvent) => {
    try {
      setDragStart(e.clientX);
      setIsDragging(true);
      setDragOffset(0);
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch (err) {
      console.warn("Pointer capture failed:", err);
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (dragStart === null) return;
    try {
      const offset = e.clientX - dragStart;
      setDragOffset(offset);
    } catch (err) {
      console.warn("Pointer movement track failed:", err);
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStart === null) return;
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch (err) {
      console.warn("Pointer release failed:", err);
    }

    const threshold = 55; // distance required to scroll
    if (dragOffset < -threshold) {
      if (activeIndex < SLIDES.length - 1) {
        handleNext();
      }
    } else if (dragOffset > threshold) {
      if (activeIndex > 0) {
        handlePrev();
      }
    }

    setDragStart(null);
    setDragOffset(0);
    setIsDragging(false);
  };

  // No motion at bounds overflow - completely lock offset to 0 when sliding beyond first / last limits.
  let activeDragOffset = dragOffset;
  if (activeIndex === 0 && dragOffset > 0) {
    activeDragOffset = 0;
  } else if (activeIndex === SLIDES.length - 1 && dragOffset < 0) {
    activeDragOffset = 0;
  }

  const activeSlide = SLIDES[activeIndex] || SLIDES[0];

  return (
    <div
      onWheel={handleWheel}
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* 🔮 Integrated Immersive Top Bar: Minimal and eye-safe, replaces outer clutter */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: `${theme.space['Space.XL']} ${theme.space['Space.XL']} 0 ${theme.space['Space.XL']}`,
          zIndex: 10,
        }}
      >
        <span
          style={{
            fontFamily: theme.Type.Expressive.Data.fontFamily,
            fontSize: '10px',
            color: theme.Color.Base.Content[2],
            letterSpacing: '0.15em',
            fontWeight: 600,
          }}
        >
          TRUST_VECTOR
        </span>
        <button
          onClick={() => {
            try {
              setThemeName(themeName === 'dark' ? 'light' : 'dark');
            } catch (e) {
              console.warn("Theme toggle fault caught:", e);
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
          {themeName === 'dark' ? <Sun size={14} weight="bold" /> : <Moon size={14} weight="bold" />}
        </button>
      </div>

      {/* 🌪️ Slide Conveyor Content Area */}
      <div
        style={{
          flex: '1 1 auto',
          position: 'relative',
          overflow: 'hidden',
          width: '100%',
        }}
      >
        <motion.div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{
            display: 'flex',
            flexDirection: 'row',
            width: `${SLIDES.length * 100}%`,
            height: '100%',
            cursor: isDragging ? 'grabbing' : 'grab',
            touchAction: 'none', // Prevents default browser scroll interference
          }}
          animate={{
            x: `calc(-${(activeIndex * 100) / SLIDES.length}% + ${activeDragOffset}px)`,
          }}
          transition={{
            type: "spring",
            stiffness: 280,
            damping: 26,
          }}
        >
          {SLIDES.map((slide, idx) => (
            <div
              key={slide.id}
              style={{
                width: `${100 / SLIDES.length}%`,
                height: '100%',
                flexShrink: 0,
                overflow: 'hidden', // Contain any potential text/visual leak
                position: 'relative',
              }}
            >
              <CarouselCard slide={slide} isActive={idx === activeIndex} />
            </div>
          ))}
        </motion.div>
      </div>

      {/* 🧭 Foot Controls & Structural State Navigation Bar */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: theme.space['Space.M'],
          padding: `0 ${theme.space['Space.XL']} ${theme.space['Space.XL']} ${theme.space['Space.XL']}`,
        }}
      >
        {/* 1. Progress State Indicators: custom responsive dot strip */}
        <div
          style={{
            display: 'flex',
            gap: '6px',
            justifyContent: 'center',
            alignItems: 'center',
            height: '6px',
          }}
        >
          {SLIDES.map((slide, idx) => {
            const isDotActive = idx === activeIndex;
            return (
              <motion.div
                key={slide.id}
                onClick={() => setActiveIndex(idx)}
                style={{
                  height: '4px',
                  borderRadius: theme.radius['Radius.Full'],
                  cursor: 'pointer',
                  backgroundColor: isDotActive ? activeSlide.colorTheme.accent : theme.Color.Base.Surface[3],
                }}
                animate={{
                  width: isDotActive ? '20px' : '4px',
                }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              />
            );
          })}
        </div>

        {/* 2. Control strip: Next, Prev, Reset triggers */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: theme.space['Space.S'],
          }}
        >
          {/* Previous Button Component */}
          <button
            onClick={handlePrev}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: theme.space['Space.4XL'],
              height: theme.space['Space.4XL'],
              borderRadius: theme.radius['Radius.Full'],
              border: `1px solid ${theme.Color.Base.Surface[3]}`,
              backgroundColor: 'transparent',
              color: activeIndex > 0 ? theme.Color.Base.Content[1] : theme.Color.Base.Content[3],
              cursor: activeIndex > 0 ? 'pointer' : 'not-allowed',
              opacity: activeIndex > 0 ? 1 : 0.4,
              transition: `all ${theme.time['Time.2x']} ease`,
              outline: 'none',
            }}
          >
            <ArrowLeft size={16} weight="bold" />
          </button>

          {/* Core Indicator text */}
          <span
            style={{
              fontFamily: theme.Type.Expressive.Data.fontFamily,
              fontSize: '10px',
              letterSpacing: theme.Type.Expressive.Data.letterSpacing,
              color: theme.Color.Base.Content[2],
            }}
          >
            {activeIndex === SLIDES.length - 1 ? (
              <span
                onClick={handleReset}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  cursor: 'pointer',
                  color: activeSlide.colorTheme.accent,
                }}
              >
                RESET <ArrowCounterClockwise size={12} />
              </span>
            ) : (
              `STEP ${SLIDES[activeIndex].stepNumber}`
            )}
          </span>

          {/* Next Button Component */}
          <button
            onClick={carouselEndHandler()}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: theme.space['Space.4XL'],
              height: theme.space['Space.4XL'],
              borderRadius: theme.radius['Radius.Full'],
              border: `1px solid ${activeIndex < SLIDES.length - 1 ? activeSlide.colorTheme.accent : theme.Color.Base.Surface[3]}`,
              backgroundColor: activeIndex < SLIDES.length - 1 ? `${activeSlide.colorTheme.accent}14` : 'transparent',
              color: activeIndex < SLIDES.length - 1 ? activeSlide.colorTheme.accent : theme.Color.Base.Content[3],
              cursor: activeIndex < SLIDES.length - 1 ? 'pointer' : 'not-allowed',
              opacity: activeIndex < SLIDES.length - 1 ? 1 : 0.4,
              transition: `all ${theme.time['Time.2x']} ease`,
              outline: 'none',
            }}
          >
            <ArrowRight size={16} weight="bold" />
          </button>
        </div>
      </div>
    </div>
  );

  // Modular helper boundary tracker
  function carouselEndHandler() {
    return activeIndex < SLIDES.length - 1 ? handleNext : () => {};
  }
};
