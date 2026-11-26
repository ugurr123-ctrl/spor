import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ExercisePoseId } from '../types';
import { CHARACTER_SPRING, REDUCED_FADE_TRANSITION } from '../utils/motion';

interface MotionDirectionCueProps {
  poseId: ExercisePoseId;
  /** Softens cue opacity once the character has settled into a static hold */
  isSettledHold?: boolean;
  /** Subtler scale on smaller hero stages */
  compact?: boolean;
}

interface CuePath {
  d: string;
  /** Optional second arrowhead at start (for bidirectional movements like cat-cow) */
  startArrow?: boolean;
}

/**
 * Minimal, editorial anatomical trajectory vectors aligned to the 100x100
 * character stage. Rendered inside the horizontal-mirror wrapper so bilateral
 * exercises automatically flip to match right/left sides.
 */
const POSE_MOTION_CUES: Record<ExercisePoseId, CuePath[]> = {
  neck_forward: [{ d: 'M 63 14 Q 69 22 64 31' }],
  neck_side: [{ d: 'M 57 9 Q 45 7 35 16' }],
  neck_diagonal: [{ d: 'M 57 10 Q 44 10 35 20' }],
  shoulder_roll: [
    { d: 'M 25 36 A 8 8 0 1 1 32 45' },
    { d: 'M 75 36 A 8 8 0 1 0 68 45' },
  ],
  shoulder_open: [
    { d: 'M 33 41 Q 22 39 11 35' },
    { d: 'M 67 41 Q 78 39 89 35' },
  ],
  arm_cross: [{ d: 'M 65 44 Q 48 40 29 42' }],
  tricep_stretch: [
    { d: 'M 24 38 Q 22 22 35 13' },
    { d: 'M 76 38 Q 78 22 65 13' },
  ],
  chest_clasp: [
    { d: 'M 33 38 Q 25 33 21 26' },
    { d: 'M 60 51 Q 69 54 76 47' },
  ],
  standing_reach: [
    { d: 'M 23 44 Q 17 24 34 8' },
    { d: 'M 77 44 Q 83 24 66 8' },
  ],
  side_bend_seated: [{ d: 'M 78 44 Q 76 16 44 16' }],
  side_bend_floor: [{ d: 'M 78 44 Q 76 16 44 16' }],
  seated_twist: [{ d: 'M 33 50 Q 51 57 70 47' }],
  cat_cow: [{ d: 'M 51 35 L 51 61', startArrow: true }],
  child_pose: [{ d: 'M 43 32 Q 26 46 16 70' }],
  cobra: [{ d: 'M 19 68 Q 21 48 34 34' }],
  hip_lunge: [{ d: 'M 55 56 Q 44 67 32 67' }],
  pigeon_seated: [{ d: 'M 44 26 Q 34 34 28 46' }],
  butterfly: [
    { d: 'M 25 69 Q 17 77 15 86' },
    { d: 'M 75 69 Q 83 77 85 86' },
  ],
  hamstring_seated: [{ d: 'M 47 41 Q 33 49 19 66' }],
  calf_stretch: [
    { d: 'M 43 52 Q 33 54 25 59' },
    { d: 'M 65 76 Q 70 83 74 91' },
  ],
  ankle_circle: [{ d: 'M 15 76 A 9 9 0 1 1 25 87' }],
  warrior_flow: [
    { d: 'M 28 36 Q 19 20 12 40' },
    { d: 'M 72 36 Q 81 20 88 40' },
  ],
};

export const MotionDirectionCue: React.FC<MotionDirectionCueProps> = ({
  poseId,
  isSettledHold = false,
  compact = false,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const paths = POSE_MOTION_CUES[poseId];
  if (!paths || paths.length === 0) return null;

  const markerId = `cue-arrow-${poseId}`;
  const startMarkerId = `cue-arrow-start-${poseId}`;
  const targetOpacity = isSettledHold ? 0.3 : compact ? 0.7 : 0.8;

  return (
    <motion.svg
      key={poseId}
      viewBox="0 0 100 100"
      aria-hidden="true"
      initial={prefersReducedMotion ? { opacity: targetOpacity } : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: targetOpacity, scale: 1 }}
      transition={prefersReducedMotion ? REDUCED_FADE_TRANSITION : CHARACTER_SPRING}
      className="absolute inset-0 w-full h-full pointer-events-none z-20"
    >
      <defs>
        <marker
          id={markerId}
          viewBox="0 0 10 10"
          refX="7"
          refY="5"
          markerWidth="5.2"
          markerHeight="5.2"
          orient="auto-start-reverse"
        >
          <path
            d="M 1.5 1.8 L 8.2 5 L 1.5 8.2"
            fill="none"
            stroke="#C85A32"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </marker>
        <marker
          id={startMarkerId}
          viewBox="0 0 10 10"
          refX="3"
          refY="5"
          markerWidth="5.2"
          markerHeight="5.2"
          orient="auto-start-reverse"
        >
          <path
            d="M 8.5 1.8 L 1.8 5 L 8.5 8.2"
            fill="none"
            stroke="#C85A32"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </marker>
      </defs>

      {paths.map((cue, idx) => (
        <g key={idx}>
          {/* Soft warm halo so trajectory arcs remain crisp over any skin/clothing contrast */}
          <motion.path
            d={cue.d}
            fill="none"
            stroke="#FFFBF7"
            strokeOpacity="0.72"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeDasharray="3.2 3.2"
            initial={prefersReducedMotion ? false : { pathLength: 0.15 }}
            animate={{ pathLength: 1 }}
            transition={prefersReducedMotion ? REDUCED_FADE_TRANSITION : CHARACTER_SPRING}
          />
          <motion.path
            d={cue.d}
            fill="none"
            stroke="#C85A32"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeDasharray="3.2 3.2"
            markerEnd={`url(#${markerId})`}
            markerStart={cue.startArrow ? `url(#${startMarkerId})` : undefined}
            initial={prefersReducedMotion ? false : { pathLength: 0.15 }}
            animate={{ pathLength: 1 }}
            transition={prefersReducedMotion ? REDUCED_FADE_TRANSITION : CHARACTER_SPRING}
          />
        </g>
      ))}
    </motion.svg>
  );
};
