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

/** Smooth overlapping opacity cross-fade for 2D pose and exercise character swaps */
export const CROSSFADE_TRANSITION: Transition = {
  duration: 0.32,
  ease: [0.4, 0, 0.2, 1],
};

/** Calm overlapping cross-fade for WorkoutScreen phase, side, and exercise transitions */
export const CHARACTER_CROSSFADE_TRANSITION: Transition = {
  duration: 0.38,
  ease: [0.4, 0, 0.2, 1],
};

export function springOrReduced(
  prefersReduced: boolean | null,
  spring: Transition = GENTLE_SPRING
): Transition {
  return prefersReduced ? REDUCED_FADE_TRANSITION : spring;
}
