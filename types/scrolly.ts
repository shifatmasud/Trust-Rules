/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ScrollyShapeType = 
  | 'trust_eye' 
  | 'stable_balance' 
  | 'harmonic_waves' 
  | 'infinite_loop' 
  | 'shield_star';

export interface ScrollySectionData {
  id: string;
  stepNumber: string; // e.g. "01"
  totalSteps: string; // e.g. "05"
  title: string;      // Hero: Bebas Neue
  quote: string;      // Quotes: Cause / Serif
  copyLines: string[]; // Body: Inter
  shape: ScrollyShapeType; // Geometry visual type
  colorTheme: {
    accent: string;   // Accent hexadecimal color
    glow: string;     // Glow shadow color
  };
}
