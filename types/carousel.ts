/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * 📊 ShapeType defines the geometric asset to be drawn programmatically
 */
export type ShapeType = 'concentric_rings' | 'isometric_cube' | 'rising_pillar' | 'nested_squares' | 'glowing_matrix';

/**
 * 📜 CarouselSlide represents the configuration for a single carousel item
 */
export interface CarouselSlide {
  id: string;
  stepNumber: string; // e.g. "00"
  totalSteps: string; // e.g. "04"
  title: string;      // Hero: Bebas Neue
  quote: string;      // Quotes: Cause
  copyLines: string[]; // Body: Inter
  shape: ShapeType;   // Custom geometry descriptor
  colorTheme: {
    accent: string;   // Accent color token or hex
    glow: string;     // Glow/shadow color
  };
}
