import type { Transition } from 'framer-motion';

/**
 * Calm, softly damped spring presets tuned for stretching & mobility guidance.
 * High enough damping to eliminate jarring bounce while preserving organic,
 * fluid motion across character poses, stage transitions, and sheets.
 */
export const GENTLE_SPRING: Transition = {
  type: 'spring',
  stiffness: 170,
  damping: 26,
  mass: 0.9,
};

export const CHARACTER_SPRING: Transition = {
  type: 'spring',
  stiffness: 145,
  damping: 24,
  mass: 0.95,
};

export const SHEET_SPRING: Transition = {
  type: 'spring',
  stiffness: 230,
  damping: 28,
  mass: 0.85,
};

export const CUE_SPRING: Transition = {
  type: 'spring',
  stiffness: 210,
  damping: 26,
  mass: 0.75,
};

/** Continuous spring config passed to `useSpring` for diaphragmatic breathing kinematics */
export const BREATH_SPRING_CONFIG = {
  stiffness: 85,
  damping: 22,
  mass: 1.2,
} as const;

export const REDUCED_FADE_TRANSITION: Transition = {
  duration: 0.12,
  ease: 'easeOut',
};

export function springOrReduced(
  prefersReduced: boolean | null,
  spring: Transition = GENTLE_SPRING
): Transition {
  return prefersReduced ? REDUCED_FADE_TRANSITION : spring;
}
