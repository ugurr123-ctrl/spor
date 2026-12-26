import React, { Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'framer-motion';
import { ExercisePoseId, Gender } from '../types';
import {
  getCalibratedFrameHeight,
  getCalibratedFrameOffsetX,
  getInbetweenExt,
  getTransitionChain,
} from '../data/inbetweenManifest';
import {
  loadCharacterMediaManifest,
  resolveCharacterMedia,
  subscribeCharacterMedia,
} from '../data/characterMediaManifest';
import {
  CHARACTER_SPRING,
  CROSSFADE_TRANSITION,
  CUE_SPRING,
  REDUCED_FADE_TRANSITION,
  springOrReduced,
} from '../utils/motion';
import {
  areImageUrlsReady,
  getCachedDrawable,
  preloadImageUrls,
  pinImageUrls,
  subscribeImageCache,
  warmImageBitmaps,
} from '../utils/imageCache';
import { CharacterVideoPlayer } from './CharacterVideoPlayer';
import { MotionDirectionCue } from './MotionDirectionCue';
import { isPoseVerifiedFor3D, probeWebGLSupport } from '../three/esneRigRetarget';

const LazyCharacterModel3D = React.lazy(() => import('./CharacterModel3D'));
const LazyProceduralCharacter3D = React.lazy(() => import('./ProceduralCharacter3D'));

type CharacterRenderMode = '3d' | '2d';
const RENDER_MODE_STORAGE_KEY = 'esne-character-render-mode';
const renderModeListeners = new Set<() => void>();

function getStoredRenderMode(): CharacterRenderMode {
  if (typeof window === 'undefined') return '3d';
  try {
    const val = window.localStorage.getItem(RENDER_MODE_STORAGE_KEY);
    return val === '2d' ? '2d' : '3d';
  } catch {
    return '3d';
  }
}

let currentRenderMode: CharacterRenderMode = getStoredRenderMode();

function setGlobalRenderMode(next: CharacterRenderMode): void {
  if (currentRenderMode === next) return;
  currentRenderMode = next;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(RENDER_MODE_STORAGE_KEY, next);
    } catch {
      // Ignore storage quota errors
    }
  }
  renderModeListeners.forEach((cb) => cb());
}

function subscribeRenderMode(cb: () => void): () => void {
  renderModeListeners.add(cb);
  return () => {
    renderModeListeners.delete(cb);
  };
}

interface CharacterAvatarProps {
  gender: Gender;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const CharacterAvatar: React.FC<CharacterAvatarProps> = ({
  gender,
  size = 'md',
  className = '',
}) => {
  const sizeClass =
    size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-14 h-14' : 'w-10 h-10';
  const bg = gender === 'male' ? 'bg-[#E3EEEC]' : 'bg-[#F9EAE4]';
  const src =
    gender === 'male'
      ? '/assets/characters/male-avatar.png'
      : '/assets/characters/female-avatar.png';

  return (
    <div
      className={`${sizeClass} ${bg} rounded-full overflow-hidden border border-[#2D1E18]/10 shrink-0 flex items-end justify-center ${className}`}
    >
      <img
        src={src}
        alt={gender === 'male' ? 'Erkek karakter profili' : 'Kadın karakter profili'}
        className="w-[92%] h-[92%] object-contain object-top scale-125 translate-y-1"
      />
    </div>
  );
};

export type PrepOrPoseId =
  | ExercisePoseId
  | 'neutral'
  | 'seated_neutral'
  | 'celebrate'
  | 'seated_mat_prep'
  | 'cat_mid'
  | 'child_prep'
  | 'calf_prep'
  | 'calf_q1'
  | 'hamstring_prep'
  | 'lunge_prep'
  | 'char45'
  | 'char315'
  | 'pigeon_upright'
  | 'warrior_prep'
  | 'butterfly_up'
  | 'ankle_up';

export interface CharacterPlaybackStatus {
  phase: 'moving' | 'holding' | 'done';
  currentRep?: number;
  totalReps?: number;
  holdRemainingSec?: number;
  breathPhase?: 'inhale' | 'exhale';
  stepCue?: string;
}

interface CharacterPoseProps {
  gender: Gender;
  poseId: PrepOrPoseId;
  side?: 'right' | 'left' | 'none';
  animateMode?: 'idle' | 'preview' | 'hold' | 'reps' | 'paused';
  targetReps?: number;
  totalDurationSec?: number;
  remainingSec?: number;
  replayTrigger?: number;
  onPlaybackStatusChange?: (status: CharacterPlaybackStatus) => void;
  archColor?: 'peach' | 'petrol' | 'none';
  size?: 'thumb' | 'card' | 'hero' | 'workout';
  showMotionCues?: boolean;
  className?: string;
}

const POSE_ASSET_MAP: Record<Exclude<PrepOrPoseId, 'neutral'>, string> = {
  neck_forward: 'neck_forward',
  neck_side: 'neck_side',
  neck_diagonal: 'neck_diagonal',
  shoulder_roll: 'sr_2',
  shoulder_open: 'shoulder_open',
  arm_cross: 'arm_cross',
  tricep_stretch: 'tricep_stretch',
  chest_clasp: 'chest_clasp',
  side_bend_seated: 'side_bend_seated',
  side_bend_floor: 'side_bend_seated',
  cat_cow: 'cat_cow',
  child_pose: 'child_pose',
  cobra: 'cobra',
  seated_twist: 'seated_twist',
  hip_lunge: 'hip_lunge',
  pigeon_seated: 'pigeon_seated',
  butterfly: 'butterfly',
  hamstring_seated: 'hamstring_seated',
  calf_stretch: 'calf_stretch',
  ankle_circle: 'ankle_circle',
  standing_reach: 'standing_reach',
  warrior_flow: 'warrior_flow',
  seated_neutral: 'seated_neutral',
  celebrate: 'standing_reach',
  seated_mat_prep: 'seated_mat_prep',
  cat_mid: 'cat_mid',
  child_prep: 'child_prep',
  calf_prep: 'calf_prep',
  calf_q1: 'calf_q1',
  hamstring_prep: 'hamstring_prep',
  lunge_prep: 'lunge_prep',
  char45: 'char45',
  char315: 'char315',
  pigeon_upright: 'pigeon_upright',
  warrior_prep: 'warrior_prep',
  butterfly_up: 'butterfly_up',
  ankle_up: 'ankle_up',
};

/**
 * Calibrated vertical height % for frames within a sequence so body, head,
 * feet, and wooden stool stay locked on the floor with zero size jumping.
 */
const FRAME_HEIGHT_PCT: Record<string, number> = {
  // Standing poses (head-and-torso scale locked so character never shrinks or grows as arms rise)
  neutral: 84,
  char45: 84,
  char315: 84,
  arms_p1: 84,
  arms_q1: 84,
  arms_mid: 88,
  arms_p2: 92,
  arms_q3: 94,
  standing_reach: 99,
  arm_cross_p1: 84,
  arm_cross_q1: 84,
  arm_cross_mid: 84,
  arm_cross_p2: 84,
  arm_cross_q3: 84,
  arm_cross: 84,
  chest_clasp_p1: 84,
  chest_clasp_q1: 84,
  chest_clasp_mid: 84,
  chest_clasp_q3: 84,
  chest_clasp: 84,
  tricep_p1: 84,
  tricep_prep: 89,
  tricep_stretch: 89,
  calf_q1: 88,
  calf_p1: 88,
  calf_prep: 88,
  calf_q3: 87,
  calf_mid: 86,
  calf_stretch: 86,
  warrior_prep: 82,
  warrior_s1: 84,
  warrior_q1: 82,
  warrior_p1: 96,
  warrior_s2: 94,
  warrior_mid: 95,
  warrior_s3: 81,
  warrior_q3: 92,
  warrior_flow: 81,

  // Stool-seated poses (locked at 90% so stool & legs never shift)
  seated_neutral: 90,
  neck_forward_p1: 90,
  neck_forward_q1: 90,
  neck_forward_mid: 90,
  neck_forward_q3: 90,
  neck_forward: 90,
  neck_side_p1: 89,
  neck_side_q1: 88.4,
  neck_side_mid: 90,
  neck_side_q3: 88.6,
  neck_side: 87.1,
  neck_diagonal_p1: 90,
  neck_diagonal_q1: 90,
  neck_diagonal_mid: 90,
  neck_diagonal_p2: 90,
  neck_diagonal_q3: 90,
  neck_diagonal: 90,
  shoulder_open_p1: 90,
  shoulder_open_q1: 90,
  shoulder_open_mid: 90,
  shoulder_open_q3: 90,
  shoulder_open: 90,
  sr_1: 90,
  sr_1_2: 90,
  sr_2: 90,
  sr_2_3: 90,
  sr_3: 90,
  sr_3_4: 90,
  sr_4: 90,
  sr_4_1: 90,
  pigeon_upright: 90,
  pigeon_p1: 90,
  pigeon_q1: 90,
  pigeon_mid: 90,
  pigeon_q3: 90,
  pigeon_seated: 90,
  ankle_up: 90,
  ankle_up_out: 90,
  ankle_out: 90,
  ankle_out_down: 90,
  ankle_circle: 90,
  ankle_down_in: 90,
  ankle_in: 90,
  ankle_in_up: 90,

  // Mat / floor seated & lunge poses (torso/hip scale locked)
  seated_mat_prep: 78,
  side_bend_p1: 81,
  side_bend_q1: 80,
  side_bend_mid: 98,
  side_bend_q3: 91,
  side_bend_seated: 85,
  seated_twist_p1: 78,
  seated_twist_q1: 78,
  seated_twist_mid: 79,
  seated_twist_q3: 80,
  seated_twist: 80,
  butterfly_up: 78,
  butterfly_q1: 78,
  butterfly_p1: 78,
  butterfly_mid: 78,
  butterfly_q3: 78,
  butterfly: 78,
  hamstring_prep: 76,
  hamstring_q1: 76,
  hamstring_p1: 76,
  hamstring_mid: 76,
  hamstring_q3: 75,
  hamstring_seated: 75,
  lunge_prep: 92,
  hip_lunge_p1: 82,
  hip_lunge_q1: 82,
  hip_lunge_q2: 82,
  hip_lunge_q3: 82,
  hip_lunge_mid: 82,
  hip_lunge: 82,

  // Kneeling & prone floor poses (body-length calibrated)
  child_prep: 78,
  child_pose_p1: 72,
  child_pose_q1: 66,
  child_pose_p2: 56,
  child_pose_mid: 49,
  child_pose_q3: 40,
  child_pose: 37,
  cobra_p1: 43,
  cobra_q1: 49,
  cobra_mid: 51,
  cobra_q3: 57,
  cobra: 63,
  cat_mid: 64,
  cat_cow_q1: 66,
  cat_cow_q3: 64,
  cat_cow: 65,
  cat_round_q1: 62,
  cat_round_q3: 54,
  cat_round: 55,
};

const FEMALE_FRAME_HEIGHT_OVERRIDES: Record<string, number> = {
  tricep_prep: 87,
  tricep_stretch: 87,
  cat_round_q3: 54,
  cat_round: 55,
};

const MALE_FRAME_HEIGHT_OVERRIDES: Record<string, number> = {
  neutral: 85,
  arms_p1: 85,
  arms_q1: 85,
  arm_cross_p1: 85,
  arm_cross_mid: 85,
  arm_cross_q3: 85,
  arm_cross: 85,
  tricep_p1: 85,
  neck_side_p1: 89.8,
  neck_side_q1: 89.6,
  neck_side_q3: 89.1,
  neck_side: 87.7,
  cat_mid: 64,
  cat_round_q1: 62,
  cat_round_q3: 60,
  cat_round: 55,
  child_pose_q1: 66,
  child_pose_q3: 39,
  child_pose: 37,
  cobra_p1: 38,
  cobra_q1: 42,
  cobra_mid: 53,
  cobra_q3: 62,
  cobra: 62,
  side_bend_p1: 85,
  side_bend_q1: 82,
  side_bend_mid: 103,
  side_bend_q3: 92,
  side_bend_seated: 85,
  warrior_prep: 84,
  warrior_s1: 86,
  warrior_q1: 84,
  warrior_p1: 97,
  warrior_mid: 95,
  warrior_s2: 94,
  warrior_q3: 93,
  warrior_s3: 84,
  warrior_flow: 84,
  butterfly_up: 79,
};

function getFrameHeightPct(
  gender: Gender,
  poseId: PrepOrPoseId,
  key: string
): number | undefined {
  const calibrated = getCalibratedFrameHeight(gender, poseId, key);
  if (calibrated !== undefined) {
    return calibrated;
  }
  if (gender === 'male' && MALE_FRAME_HEIGHT_OVERRIDES[key] !== undefined) {
    return MALE_FRAME_HEIGHT_OVERRIDES[key];
  }
  if (gender === 'female' && FEMALE_FRAME_HEIGHT_OVERRIDES[key] !== undefined) {
    return FEMALE_FRAME_HEIGHT_OVERRIDES[key];
  }
  return FRAME_HEIGHT_PCT[key];
}

interface KeyframeStep {
  key: string;
  holdMs: number;
  blendMs: number;
  cue?: string;
}

interface KeyframeSequenceConfig {
  steps: KeyframeStep[];
  stepsFemale?: KeyframeStep[];
  /** Index where looping resumes after the intro hands-down start step (for reps mode) */
  loopStartIndex?: number;
}

const KEYFRAME_SEQUENCES: Partial<Record<ExercisePoseId, KeyframeSequenceConfig>> = {
  // --- Repetitive Movement Sequences (natural calm human tempo, unmistakable motion) ---
  shoulder_roll: {
    loopStartIndex: 1,
    steps: [
      { key: 'seated_neutral', holdMs: 1100, blendMs: 240, cue: 'Ellerini omuzlarına almaya hazırlan' },
      { key: 'sr_1', holdMs: 760, blendMs: 240, cue: 'Dirsekleri öne ve yukarı kaldır' },
      { key: 'sr_1_2', holdMs: 740, blendMs: 240, cue: 'Dirsekleri öne ve yukarı kaldır' },
      { key: 'sr_2', holdMs: 820, blendMs: 240, cue: 'Dirsekleri öne ve yukarı kaldır' },
      { key: 'sr_2_3', holdMs: 760, blendMs: 240, cue: 'Omuzları geriye açıp aşağı indir' },
      { key: 'sr_3', holdMs: 820, blendMs: 240, cue: 'Omuzları geriye açıp aşağı indir' },
      { key: 'sr_3_4', holdMs: 760, blendMs: 240, cue: 'Omuzları geriye açıp aşağı indir' },
      { key: 'sr_4_1', holdMs: 800, blendMs: 240, cue: 'Omuzları geriye açıp aşağı indir' },
    ],
    stepsFemale: [
      { key: 'sr_4_1', holdMs: 1050, blendMs: 240, cue: 'Ellerini omuzlarına yerleştirip hazırlan' },
      { key: 'sr_1', holdMs: 760, blendMs: 240, cue: 'Dirsekleri öne ve yukarı kaldır' },
      { key: 'sr_1_2', holdMs: 740, blendMs: 240, cue: 'Dirsekleri öne ve yukarı kaldır' },
      { key: 'sr_2', holdMs: 820, blendMs: 240, cue: 'Dirsekleri öne ve yukarı kaldır' },
      { key: 'sr_2_3', holdMs: 760, blendMs: 240, cue: 'Omuzları geriye açıp aşağı indir' },
      { key: 'sr_3', holdMs: 820, blendMs: 240, cue: 'Omuzları geriye açıp aşağı indir' },
      { key: 'sr_3_4', holdMs: 760, blendMs: 240, cue: 'Omuzları geriye açıp aşağı indir' },
      { key: 'sr_4_1', holdMs: 800, blendMs: 240, cue: 'Omuzları geriye açıp aşağı indir' },
    ],
  },
  cat_cow: {
    loopStartIndex: 1,
    steps: [
      { key: 'cat_mid', holdMs: 1100, blendMs: 240, cue: 'Nötr masa duruşunda hazırlan' },
      { key: 'cat_cow_q1', holdMs: 680, blendMs: 240, cue: 'Nefes al · Göğsü aç ve beli çukurlaştır' },
      { key: 'cat_cow', holdMs: 1350, blendMs: 240, cue: 'Nefes al · Göğsü aç ve beli çukurlaştır' },
      { key: 'cat_cow_q1', holdMs: 660, blendMs: 240, cue: 'Nefes al · Göğsü aç ve beli çukurlaştır' },
      { key: 'cat_mid', holdMs: 700, blendMs: 240, cue: 'Nefes ver · Sırtını yukarı kubbele' },
      { key: 'cat_round_q1', holdMs: 660, blendMs: 240, cue: 'Nefes ver · Sırtını yukarı kubbele' },
      { key: 'cat_round_q3', holdMs: 660, blendMs: 240, cue: 'Nefes ver · Sırtını yukarı kubbele' },
      { key: 'cat_round', holdMs: 1350, blendMs: 240, cue: 'Nefes ver · Sırtını yukarı kubbele' },
      { key: 'cat_round_q3', holdMs: 660, blendMs: 240, cue: 'Nefes ver · Sırtını yukarı kubbele' },
      { key: 'cat_round_q1', holdMs: 660, blendMs: 240, cue: 'Nefes ver · Sırtını yukarı kubbele' },
      { key: 'cat_mid', holdMs: 700, blendMs: 240, cue: 'Nefes al · Göğsü aç ve beli çukurlaştır' },
    ],
    stepsFemale: [
      { key: 'cat_mid', holdMs: 1100, blendMs: 240, cue: 'Nötr masa duruşunda hazırlan' },
      { key: 'cat_cow_q1', holdMs: 680, blendMs: 240, cue: 'Nefes al · Göğsü aç ve beli çukurlaştır' },
      { key: 'cat_cow', holdMs: 1350, blendMs: 240, cue: 'Nefes al · Göğsü aç ve beli çukurlaştır' },
      { key: 'cat_cow_q1', holdMs: 660, blendMs: 240, cue: 'Nefes al · Göğsü aç ve beli çukurlaştır' },
      { key: 'cat_mid', holdMs: 700, blendMs: 240, cue: 'Nefes ver · Sırtını yukarı kubbele' },
      { key: 'cat_round_q1', holdMs: 660, blendMs: 240, cue: 'Nefes ver · Sırtını yukarı kubbele' },
      { key: 'cat_round_q3', holdMs: 660, blendMs: 240, cue: 'Nefes ver · Sırtını yukarı kubbele' },
      { key: 'cat_round', holdMs: 1350, blendMs: 240, cue: 'Nefes ver · Sırtını yukarı kubbele' },
      { key: 'cat_round_q3', holdMs: 660, blendMs: 240, cue: 'Nefes ver · Sırtını yukarı kubbele' },
      { key: 'cat_round_q1', holdMs: 660, blendMs: 240, cue: 'Nefes ver · Sırtını yukarı kubbele' },
      { key: 'cat_mid', holdMs: 700, blendMs: 240, cue: 'Nefes al · Göğsü aç ve beli çukurlaştır' },
    ],
  },
  ankle_circle: {
    loopStartIndex: 1,
    steps: [
      { key: 'ankle_up', holdMs: 1000, blendMs: 220, cue: 'Parmaklarını kendine çekerek hazırlan' },
      { key: 'ankle_up_out', holdMs: 620, blendMs: 220, cue: 'Bileğini dıştan aşağıya doğru çevir' },
      { key: 'ankle_out', holdMs: 620, blendMs: 220, cue: 'Bileğini dıştan aşağıya doğru çevir' },
      { key: 'ankle_out_down', holdMs: 620, blendMs: 220, cue: 'Bileğini dıştan aşağıya doğru çevir' },
      { key: 'ankle_circle', holdMs: 660, blendMs: 220, cue: 'Bileğini dıştan aşağıya doğru çevir' },
      { key: 'ankle_down_in', holdMs: 620, blendMs: 220, cue: 'İçten yukarıya doğru daireyi tamamla' },
      { key: 'ankle_in', holdMs: 620, blendMs: 220, cue: 'İçten yukarıya doğru daireyi tamamla' },
      { key: 'ankle_in_up', holdMs: 620, blendMs: 220, cue: 'İçten yukarıya doğru daireyi tamamla' },
      { key: 'ankle_up', holdMs: 660, blendMs: 220, cue: 'İçten yukarıya doğru daireyi tamamla' },
    ],
    stepsFemale: [
      { key: 'ankle_up', holdMs: 1000, blendMs: 220, cue: 'Parmaklarını kendine çekerek hazırlan' },
      { key: 'ankle_up_out', holdMs: 680, blendMs: 220, cue: 'Bileğini dıştan aşağıya doğru çevir' },
      { key: 'ankle_out', holdMs: 680, blendMs: 220, cue: 'Bileğini dıştan aşağıya doğru çevir' },
      { key: 'ankle_out_down', holdMs: 680, blendMs: 220, cue: 'Bileğini dıştan aşağıya doğru çevir' },
      { key: 'ankle_circle', holdMs: 720, blendMs: 220, cue: 'Bileğini dıştan aşağıya doğru çevir' },
      { key: 'ankle_down_in', holdMs: 700, blendMs: 220, cue: 'İçten yukarıya doğru daireyi tamamla' },
      { key: 'ankle_in_up', holdMs: 700, blendMs: 220, cue: 'İçten yukarıya doğru daireyi tamamla' },
      { key: 'ankle_up', holdMs: 720, blendMs: 220, cue: 'İçten yukarıya doğru daireyi tamamla' },
    ],
  },

  // --- Static Hold Sequences (clear ~4.5s glide into target stretch, then living breathing hold) ---
  neck_forward: {
    steps: [
      { key: 'seated_neutral', holdMs: 900, blendMs: 280, cue: 'Omuzlar rahat, başını dik tutarak hazırlan' },
      { key: 'neck_forward_p1', holdMs: 560, blendMs: 260, cue: 'Çeneni yavaşça göğsüne doğru eğ' },
      { key: 'neck_forward_q1', holdMs: 560, blendMs: 260, cue: 'Çeneni yavaşça göğsüne doğru eğ' },
      { key: 'neck_forward_mid', holdMs: 560, blendMs: 260, cue: 'Enseni uzatarak son konuma yerleş' },
      { key: 'neck_forward_q3', holdMs: 560, blendMs: 260, cue: 'Enseni uzatarak son konuma yerleş' },
      { key: 'neck_forward', holdMs: 0, blendMs: 0, cue: 'Pozisyonda sabit kal' },
    ],
    stepsFemale: [
      { key: 'seated_neutral', holdMs: 900, blendMs: 280, cue: 'Omuzlar rahat, başını dik tutarak hazırlan' },
      { key: 'neck_forward_p1', holdMs: 560, blendMs: 260, cue: 'Çeneni yavaşça göğsüne doğru eğ' },
      { key: 'neck_forward_q1', holdMs: 560, blendMs: 260, cue: 'Çeneni yavaşça göğsüne doğru eğ' },
      { key: 'neck_forward_mid', holdMs: 560, blendMs: 260, cue: 'Enseni uzatarak son konuma yerleş' },
      { key: 'neck_forward_q3', holdMs: 560, blendMs: 260, cue: 'Enseni uzatarak son konuma yerleş' },
      { key: 'neck_forward', holdMs: 0, blendMs: 0, cue: 'Pozisyonda sabit kal' },
    ],
  },
  neck_side: {
    steps: [
      { key: 'seated_neutral', holdMs: 900, blendMs: 280, cue: 'Omuzlar rahat, başını dik tutarak hazırlan' },
      { key: 'neck_side_p1', holdMs: 560, blendMs: 260, cue: 'Kulağını yavaşça omzuna doğru eğ' },
      { key: 'neck_side_q1', holdMs: 560, blendMs: 260, cue: 'Kulağını yavaşça omzuna doğru eğ' },
      { key: 'neck_side_mid', holdMs: 560, blendMs: 260, cue: 'Karşı omzu aşağıda tutup boynu uzat' },
      { key: 'neck_side_q3', holdMs: 560, blendMs: 260, cue: 'Karşı omzu aşağıda tutup boynu uzat' },
      { key: 'neck_side', holdMs: 0, blendMs: 0, cue: 'Pozisyonda sabit kal' },
    ],
  },
  neck_diagonal: {
    steps: [
      { key: 'seated_neutral', holdMs: 850, blendMs: 260, cue: 'Merkezde derin bir nefes al' },
      { key: 'neck_diagonal_p1', holdMs: 560, blendMs: 240, cue: 'Başını 45° çapraza çevirip elini kaldır' },
      { key: 'neck_diagonal_q1', holdMs: 560, blendMs: 240, cue: 'Başını 45° çapraza çevirip elini kaldır' },
      { key: 'neck_diagonal_mid', holdMs: 560, blendMs: 240, cue: 'Elini başın üzerine yerleştirip çapraz eğ' },
      { key: 'neck_diagonal_q3', holdMs: 560, blendMs: 240, cue: 'Nazikçe esneterek son konuma yerleş' },
      { key: 'neck_diagonal', holdMs: 0, blendMs: 0, cue: 'Pozisyonda sabit kal' },
    ],
    stepsFemale: [
      { key: 'seated_neutral', holdMs: 850, blendMs: 260, cue: 'Merkezde derin bir nefes al' },
      { key: 'neck_diagonal_p1', holdMs: 640, blendMs: 250, cue: 'Başını 45° çapraza çevirip elini kaldır' },
      { key: 'neck_diagonal_mid', holdMs: 640, blendMs: 250, cue: 'Elini başın üzerine yerleştirip çapraz eğ' },
      { key: 'neck_diagonal_q3', holdMs: 640, blendMs: 250, cue: 'Nazikçe esneterek son konuma yerleş' },
      { key: 'neck_diagonal', holdMs: 0, blendMs: 0, cue: 'Pozisyonda sabit kal' },
    ],
  },
  shoulder_open: {
    steps: [
      { key: 'seated_neutral', holdMs: 900, blendMs: 280, cue: 'Eller dizlerde dik oturarak hazırlan' },
      { key: 'shoulder_open_p1', holdMs: 640, blendMs: 260, cue: 'Kollarını yavaşça iki yana açmaya başla' },
      { key: 'shoulder_open_q1', holdMs: 640, blendMs: 260, cue: 'Kollarını yavaşça iki yana açmaya başla' },
      { key: 'shoulder_open_q3', holdMs: 640, blendMs: 260, cue: 'Göğsünü ileri açıp omuzları geriye al' },
      { key: 'shoulder_open', holdMs: 0, blendMs: 0, cue: 'Pozisyonda sabit kal' },
    ],
  },
  arm_cross: {
    steps: [
      { key: 'neutral', holdMs: 850, blendMs: 260, cue: 'Eller aşağıda dik duruşla hazırlan' },
      { key: 'arm_cross_p1', holdMs: 560, blendMs: 240, cue: 'Kolunu göğüs hizasına doğru öne geçir' },
      { key: 'arm_cross_q1', holdMs: 560, blendMs: 240, cue: 'Kolunu göğüs hizasına doğru öne geçir' },
      { key: 'arm_cross_mid', holdMs: 560, blendMs: 240, cue: 'Kolunu omuz hizasında tut' },
      { key: 'arm_cross_q3', holdMs: 560, blendMs: 240, cue: 'Diğer elinle kolunu göğsüne nazikçe çek' },
      { key: 'arm_cross', holdMs: 0, blendMs: 0, cue: 'Pozisyonda sabit kal' },
    ],
    stepsFemale: [
      { key: 'neutral', holdMs: 850, blendMs: 260, cue: 'Eller aşağıda dik duruşla hazırlan' },
      { key: 'arm_cross_p1', holdMs: 480, blendMs: 240, cue: 'Kolunu göğüs hizasına doğru öne geçir' },
      { key: 'arm_cross_q1', holdMs: 480, blendMs: 240, cue: 'Kolunu göğüs hizasına doğru öne geçir' },
      { key: 'arm_cross_mid', holdMs: 480, blendMs: 240, cue: 'Kolunu omuz hizasında tut' },
      { key: 'arm_cross_p2', holdMs: 480, blendMs: 240, cue: 'Diğer elinle kolunu göğsüne nazikçe çek' },
      { key: 'arm_cross_q3', holdMs: 480, blendMs: 240, cue: 'Diğer elinle kolunu göğsüne nazikçe çek' },
      { key: 'arm_cross', holdMs: 0, blendMs: 0, cue: 'Pozisyonda sabit kal' },
    ],
  },
  tricep_stretch: {
    steps: [
      { key: 'neutral', holdMs: 820, blendMs: 240, cue: 'Eller aşağıda dik duruşla hazırlan' },
      { key: 'arms_p1', holdMs: 460, blendMs: 220, cue: 'Kollarını yanlardan yukarı doğru kaldır' },
      { key: 'arms_q1', holdMs: 460, blendMs: 220, cue: 'Kollarını yanlardan yukarı doğru kaldır' },
      { key: 'arms_mid', holdMs: 460, blendMs: 220, cue: 'Kollarını başının üzerine uzat' },
      { key: 'arms_p2', holdMs: 460, blendMs: 220, cue: 'Kollarını başının üzerine uzat' },
      { key: 'arms_q3', holdMs: 480, blendMs: 220, cue: 'Bir dirseğini baş arkasına doğru bük' },
      { key: 'tricep_prep', holdMs: 540, blendMs: 240, cue: 'Diğer elinle dirseğini nazikçe destekle' },
      { key: 'tricep_stretch', holdMs: 0, blendMs: 0, cue: 'Pozisyonda sabit kal' },
    ],
  },
  chest_clasp: {
    steps: [
      { key: 'char315', holdMs: 900, blendMs: 260, cue: 'Dik duruşta omuzlarını serbest bırak' },
      { key: 'chest_clasp_p1', holdMs: 640, blendMs: 260, cue: 'Kollarını kalça arkasına doğru uzat' },
      { key: 'chest_clasp_q1', holdMs: 640, blendMs: 260, cue: 'Kollarını kalça arkasına doğru uzat' },
      { key: 'chest_clasp_q3', holdMs: 660, blendMs: 260, cue: 'Elleri sırtında birleştirip göğsü aç' },
      { key: 'chest_clasp', holdMs: 0, blendMs: 0, cue: 'Pozisyonda sabit kal' },
    ],
    stepsFemale: [
      { key: 'char315', holdMs: 880, blendMs: 260, cue: 'Dik duruşta omuzlarını serbest bırak' },
      { key: 'chest_clasp_q1', holdMs: 560, blendMs: 240, cue: 'Kollarını kalça arkasına doğru uzat' },
      { key: 'chest_clasp_p1', holdMs: 560, blendMs: 240, cue: 'Kollarını kalça arkasına doğru uzat' },
      { key: 'chest_clasp_mid', holdMs: 560, blendMs: 240, cue: 'Elleri sırtında birleştirip göğsü aç' },
      { key: 'chest_clasp_q3', holdMs: 580, blendMs: 240, cue: 'Elleri sırtında birleştirip göğsü aç' },
      { key: 'chest_clasp', holdMs: 0, blendMs: 0, cue: 'Pozisyonda sabit kal' },
    ],
  },
  standing_reach: {
    steps: [
      { key: 'neutral', holdMs: 850, blendMs: 260, cue: 'Ayak tabanlarını yere kökle, dik başla' },
      { key: 'arms_p1', holdMs: 480, blendMs: 240, cue: 'Nefes al · Kollarını yanlardan yukarı kaldır' },
      { key: 'arms_q1', holdMs: 480, blendMs: 240, cue: 'Nefes al · Kollarını yanlardan yukarı kaldır' },
      { key: 'arms_mid', holdMs: 480, blendMs: 240, cue: 'Kolları omuz hizasından gökyüzüne aç' },
      { key: 'arms_p2', holdMs: 480, blendMs: 240, cue: 'Kolları omuz hizasından gökyüzüne aç' },
      { key: 'arms_q3', holdMs: 520, blendMs: 240, cue: 'Tüm omurganı parmak uçlarına uzat' },
      { key: 'standing_reach', holdMs: 0, blendMs: 0, cue: 'Pozisyonda sabit kal' },
    ],
  },
  side_bend_seated: {
    steps: [
      { key: 'seated_mat_prep', holdMs: 850, blendMs: 260, cue: 'Bağdaşta eller dizlerde dik otur' },
      { key: 'side_bend_p1', holdMs: 560, blendMs: 250, cue: 'Bir kolunu yanlardan yukarı doğru kaldır' },
      { key: 'side_bend_q1', holdMs: 560, blendMs: 250, cue: 'Bir kolunu yanlardan yukarı doğru kaldır' },
      { key: 'side_bend_mid', holdMs: 600, blendMs: 250, cue: 'Nefes ver · Gövdeni yavaşça yana eğ' },
      { key: 'side_bend_q3', holdMs: 600, blendMs: 250, cue: 'Nefes ver · Gövdeni yavaşça yana eğ' },
      { key: 'side_bend_seated', holdMs: 0, blendMs: 0, cue: 'Pozisyonda sabit kal' },
    ],
  },
  side_bend_floor: {
    steps: [
      { key: 'seated_mat_prep', holdMs: 850, blendMs: 260, cue: 'Matta dik oturarak nefesini düzenle' },
      { key: 'side_bend_p1', holdMs: 560, blendMs: 250, cue: 'Tek kolunu yukarı doğru uzat' },
      { key: 'side_bend_q1', holdMs: 560, blendMs: 250, cue: 'Tek kolunu yukarı doğru uzat' },
      { key: 'side_bend_mid', holdMs: 600, blendMs: 250, cue: 'Kaburgaları açarak akışkan biçimde yana esne' },
      { key: 'side_bend_q3', holdMs: 600, blendMs: 250, cue: 'Kaburgaları açarak akışkan biçimde yana esne' },
      { key: 'side_bend_seated', holdMs: 0, blendMs: 0, cue: 'Pozisyonda sabit kal' },
    ],
  },
  seated_twist: {
    steps: [
      { key: 'seated_mat_prep', holdMs: 900, blendMs: 280, cue: 'Matta dik oturarak omurganı uzat' },
      { key: 'seated_twist_p1', holdMs: 780, blendMs: 280, cue: 'Elini karşı dize alıp gövdeni döndürmeye başla' },
      { key: 'seated_twist_mid', holdMs: 780, blendMs: 280, cue: 'Bakışını yavaşça omuz hizasından geriye çevir' },
      { key: 'seated_twist', holdMs: 0, blendMs: 0, cue: 'Pozisyonda sabit kal' },
    ],
  },
  child_pose: {
    steps: [
      { key: 'child_prep', holdMs: 850, blendMs: 260, cue: 'Dizlerin üzerinde dik durarak hazırlan' },
      { key: 'child_pose_p1', holdMs: 520, blendMs: 240, cue: 'Ellerini öne alıp kalçanı topuklara indir' },
      { key: 'child_pose_q1', holdMs: 520, blendMs: 240, cue: 'Ellerini öne alıp kalçanı topuklara indir' },
      { key: 'child_pose_p2', holdMs: 520, blendMs: 240, cue: 'Kollarını ileri uzatıp sırtını yere bırak' },
      { key: 'child_pose_mid', holdMs: 520, blendMs: 240, cue: 'Kollarını ileri uzatıp sırtını yere bırak' },
      { key: 'child_pose_q3', holdMs: 540, blendMs: 240, cue: 'Alnını mata yaklaştırıp tamamen gevşe' },
      { key: 'child_pose', holdMs: 0, blendMs: 0, cue: 'Pozisyonda sabit kal' },
    ],
    stepsFemale: [
      { key: 'child_prep', holdMs: 850, blendMs: 260, cue: 'Dizlerin üzerinde dik durarak hazırlan' },
      { key: 'child_pose_p1', holdMs: 580, blendMs: 250, cue: 'Ellerini öne alıp kalçanı topuklara indir' },
      { key: 'child_pose_p2', holdMs: 580, blendMs: 250, cue: 'Kollarını ileri uzatıp sırtını yere bırak' },
      { key: 'child_pose_mid', holdMs: 580, blendMs: 250, cue: 'Kollarını ileri uzatıp sırtını yere bırak' },
      { key: 'child_pose_q3', holdMs: 580, blendMs: 250, cue: 'Alnını mata yaklaştırıp tamamen gevşe' },
      { key: 'child_pose', holdMs: 0, blendMs: 0, cue: 'Pozisyonda sabit kal' },
    ],
  },
  cobra: {
    steps: [
      { key: 'child_pose', holdMs: 850, blendMs: 260, cue: 'Yerde derin nefes alarak hazırlan' },
      { key: 'cobra_p1', holdMs: 580, blendMs: 260, cue: 'Yüzüstü uzan, ellerini göğüs yanına al' },
      { key: 'cobra_q1', holdMs: 580, blendMs: 260, cue: 'Göğsünü ve başını yerden nazikçe yükselt' },
      { key: 'cobra_mid', holdMs: 580, blendMs: 260, cue: 'Göğsünü ve başını yerden nazikçe yükselt' },
      { key: 'cobra_q3', holdMs: 580, blendMs: 260, cue: 'Omuzları kulaklardan uzak tutup göğsü aç' },
      { key: 'cobra', holdMs: 0, blendMs: 0, cue: 'Pozisyonda sabit kal' },
    ],
  },
  hip_lunge: {
    steps: [
      { key: 'lunge_prep', holdMs: 850, blendMs: 260, cue: 'Hazırlık hamlesinde dengeni kur' },
      { key: 'hip_lunge_p1', holdMs: 520, blendMs: 240, cue: 'Arka dizini yavaşça yere doğru alçalt' },
      { key: 'hip_lunge_q1', holdMs: 520, blendMs: 240, cue: 'Arka dizini yavaşça yere doğru alçalt' },
      { key: 'hip_lunge_q2', holdMs: 520, blendMs: 240, cue: 'Kalçanı öne bırakıp gövdeni dikleştir' },
      { key: 'hip_lunge_q3', holdMs: 520, blendMs: 240, cue: 'Kalçanı öne bırakıp gövdeni dikleştir' },
      { key: 'hip_lunge_mid', holdMs: 520, blendMs: 240, cue: 'Ön kalça fleksörünü derinlemesine uzat' },
      { key: 'hip_lunge', holdMs: 0, blendMs: 0, cue: 'Pozisyonda sabit kal' },
    ],
    stepsFemale: [
      { key: 'lunge_prep', holdMs: 900, blendMs: 250, cue: 'Hazırlık hamlesinde dengeni kur' },
      { key: 'hip_lunge_p1', holdMs: 700, blendMs: 250, cue: 'Arka dizini yavaşça yere doğru alçalt' },
      { key: 'hip_lunge_q1', holdMs: 700, blendMs: 250, cue: 'Kalçanı öne bırakıp gövdeni dikleştir' },
      { key: 'hip_lunge_mid', holdMs: 700, blendMs: 250, cue: 'Ön kalça fleksörünü derinlemesine uzat' },
      { key: 'hip_lunge', holdMs: 0, blendMs: 0, cue: 'Pozisyonda sabit kal' },
    ],
  },
  warrior_flow: {
    steps: [
      { key: 'warrior_prep', holdMs: 860, blendMs: 240, cue: 'Geniş duruşta kollar yanda hazırlan' },
      { key: 'warrior_s1', holdMs: 560, blendMs: 230, cue: 'Dizlerini hafifçe büküp kolları iki yana aç' },
      { key: 'warrior_q1', holdMs: 580, blendMs: 230, cue: 'Dizlerini hafifçe büküp kolları iki yana aç' },
      { key: 'warrior_mid', holdMs: 600, blendMs: 230, cue: 'Nefes al · Kolları V şeklinde yükselt' },
      { key: 'warrior_s2', holdMs: 620, blendMs: 230, cue: 'Ön dizini büküp kolları yukarı uzat' },
      { key: 'warrior_s3', holdMs: 620, blendMs: 230, cue: 'Kolları omuz hizasına doğru iki yana aç' },
      { key: 'warrior_flow', holdMs: 0, blendMs: 0, cue: 'Pozisyonda sabit kal' },
    ],
    stepsFemale: [
      { key: 'warrior_prep', holdMs: 860, blendMs: 240, cue: 'Geniş duruşta kollar yanda hazırlan' },
      { key: 'warrior_s1', holdMs: 560, blendMs: 230, cue: 'Dizlerini hafifçe büküp kolları iki yana aç' },
      { key: 'warrior_q1', holdMs: 580, blendMs: 230, cue: 'Dizlerini hafifçe büküp kolları iki yana aç' },
      { key: 'warrior_p1', holdMs: 600, blendMs: 230, cue: 'Nefes al · Kolları V şeklinde yükselt' },
      { key: 'warrior_mid', holdMs: 620, blendMs: 230, cue: 'Ön dizini büküp kolları yukarı uzat' },
      { key: 'warrior_s3', holdMs: 620, blendMs: 230, cue: 'Kolları omuz hizasına doğru iki yana aç' },
      { key: 'warrior_flow', holdMs: 0, blendMs: 0, cue: 'Pozisyonda sabit kal' },
    ],
  },
  pigeon_seated: {
    steps: [
      { key: 'seated_neutral', holdMs: 850, blendMs: 260, cue: 'Dik oturarak bacağını kaldırmaya hazırlan' },
      { key: 'pigeon_p1', holdMs: 520, blendMs: 240, cue: 'Ayak bileğini diğer dizinin üzerine yerleştir' },
      { key: 'pigeon_upright', holdMs: 520, blendMs: 240, cue: 'Ayak bileğini diğer dizinin üzerine yerleştir' },
      { key: 'pigeon_q1', holdMs: 520, blendMs: 240, cue: 'Sırtın düzken gövdeni yavaşça öne eğ' },
      { key: 'pigeon_mid', holdMs: 520, blendMs: 240, cue: 'Sırtın düzken gövdeni yavaşça öne eğ' },
      { key: 'pigeon_q3', holdMs: 540, blendMs: 240, cue: 'Dış kalçadaki esnemeyi nazikçe derinleştir' },
      { key: 'pigeon_seated', holdMs: 0, blendMs: 0, cue: 'Pozisyonda sabit kal' },
    ],
    stepsFemale: [
      { key: 'pigeon_p1', holdMs: 850, blendMs: 260, cue: 'Ayak bileğini diğer dizinin üzerine yerleştir' },
      { key: 'pigeon_upright', holdMs: 560, blendMs: 240, cue: 'Ayak bileğini diğer dizinin üzerine yerleştir' },
      { key: 'pigeon_q1', holdMs: 560, blendMs: 240, cue: 'Sırtın düzken gövdeni yavaşça öne eğ' },
      { key: 'pigeon_mid', holdMs: 560, blendMs: 240, cue: 'Sırtın düzken gövdeni yavaşça öne eğ' },
      { key: 'pigeon_q3', holdMs: 580, blendMs: 240, cue: 'Dış kalçadaki esnemeyi nazikçe derinleştir' },
      { key: 'pigeon_seated', holdMs: 0, blendMs: 0, cue: 'Pozisyonda sabit kal' },
    ],
  },
  butterfly: {
    steps: [
      { key: 'butterfly_up', holdMs: 850, blendMs: 260, cue: 'Ayak tabanlarını birleştirip dik otur' },
      { key: 'butterfly_q1', holdMs: 580, blendMs: 260, cue: 'Dizlerini yavaşça iki yana açmaya başla' },
      { key: 'butterfly_p1', holdMs: 580, blendMs: 260, cue: 'Dizlerini yavaşça iki yana açmaya başla' },
      { key: 'butterfly_mid', holdMs: 580, blendMs: 260, cue: 'İç bacakları nefesle tamamen rahat bırak' },
      { key: 'butterfly_q3', holdMs: 580, blendMs: 260, cue: 'İç bacakları nefesle tamamen rahat bırak' },
      { key: 'butterfly', holdMs: 0, blendMs: 0, cue: 'Pozisyonda sabit kal' },
    ],
  },
  hamstring_seated: {
    steps: [
      { key: 'hamstring_prep', holdMs: 850, blendMs: 260, cue: 'Tek bacağın önde düz, dik otur' },
      { key: 'hamstring_q1', holdMs: 580, blendMs: 260, cue: 'Ellerini bacağın boyunca ileri kaydır' },
      { key: 'hamstring_p1', holdMs: 580, blendMs: 260, cue: 'Ellerini bacağın boyunca ileri kaydır' },
      { key: 'hamstring_mid', holdMs: 580, blendMs: 260, cue: 'Sırtın düzken göğsünü bacağına yaklaştır' },
      { key: 'hamstring_q3', holdMs: 580, blendMs: 260, cue: 'Sırtın düzken göğsünü bacağına yaklaştır' },
      { key: 'hamstring_seated', holdMs: 0, blendMs: 0, cue: 'Pozisyonda sabit kal' },
    ],
  },
  calf_stretch: {
    steps: [
      { key: 'calf_p1', holdMs: 850, blendMs: 260, cue: 'Adım pozisyonunda dengeni bul' },
      { key: 'calf_prep', holdMs: 580, blendMs: 260, cue: 'Ön dizini büküp gövdeni öne eğ' },
      { key: 'calf_q1', holdMs: 580, blendMs: 260, cue: 'Ön dizini büküp gövdeni öne eğ' },
      { key: 'calf_q3', holdMs: 580, blendMs: 260, cue: 'Arka topuğunu yere doğru güçlüce bastır' },
      { key: 'calf_mid', holdMs: 580, blendMs: 260, cue: 'Arka topuğunu yere doğru güçlüce bastır' },
      { key: 'calf_stretch', holdMs: 0, blendMs: 0, cue: 'Pozisyonda sabit kal' },
    ],
    stepsFemale: [
      { key: 'calf_prep', holdMs: 900, blendMs: 250, cue: 'Adım pozisyonunda dengeni bul' },
      { key: 'calf_q1', holdMs: 700, blendMs: 250, cue: 'Ön dizini büküp gövdeni öne eğ' },
      { key: 'calf_q3', holdMs: 700, blendMs: 250, cue: 'Arka topuğunu yere doğru güçlüce bastır' },
      { key: 'calf_mid', holdMs: 700, blendMs: 250, cue: 'Arka topuğunu yere doğru güçlüce bastır' },
      { key: 'calf_stretch', holdMs: 0, blendMs: 0, cue: 'Pozisyonda sabit kal' },
    ],
  },
};

export function getPrepPoseForExercise(
  poseId: ExercisePoseId,
  seated: boolean
): PrepOrPoseId {
  switch (poseId) {
    case 'shoulder_roll':
    case 'shoulder_open':
    case 'neck_forward':
    case 'neck_side':
    case 'neck_diagonal':
      return 'seated_neutral';
    case 'pigeon_seated':
      return 'pigeon_upright';
    case 'ankle_circle':
      return 'ankle_up';
    case 'standing_reach':
    case 'tricep_stretch':
    case 'arm_cross':
      return 'neutral';
    case 'chest_clasp':
      return 'char315';
    case 'warrior_flow':
      return 'warrior_prep';
    case 'side_bend_seated':
    case 'side_bend_floor':
    case 'seated_twist':
      return 'seated_mat_prep';
    case 'butterfly':
      return 'butterfly_up';
    case 'cat_cow':
      return 'cat_mid';
    case 'child_pose':
      return 'child_prep';
    case 'cobra':
      return 'child_pose';
    case 'calf_stretch':
      return 'calf_q1';
    case 'hamstring_seated':
      return 'hamstring_prep';
    case 'hip_lunge':
      return 'lunge_prep';
    default:
      return seated ? 'seated_neutral' : poseId;
  }
}

function getAssetUrl(gender: Gender, key: string): string {
  if (key === 'neutral') {
    return gender === 'male'
      ? '/assets/characters/male-0.png'
      : '/assets/characters/female-0.png';
  }
  if (key === 'char45') {
    return gender === 'male'
      ? '/assets/characters/male-45.png'
      : '/assets/characters/female-45.png';
  }
  if (key === 'char315') {
    return gender === 'male'
      ? '/assets/characters/male-315.png'
      : '/assets/characters/female-315.png';
  }
  const ext = getInbetweenExt(gender, key);
  return `/assets/poses/${gender}-${key}.${ext}`;
}

interface ExpandedSequence {
  steps: KeyframeStep[];
  loopStartIndex?: number;
  primaryIndices: number[];
  primaryCount: number;
}

const TURNAROUND_PEAK_KEYS = new Set(['cat_cow', 'cat_round']);

function expandSequenceWithInbetweens(
  seq: KeyframeSequenceConfig,
  gender: Gender
): ExpandedSequence {
  const baseSteps = gender === 'female' && seq.stepsFemale ? seq.stepsFemale : seq.steps;
  const expanded: KeyframeStep[] = [];
  const primaryIndices: number[] = [];
  let expandedLoopStart: number | undefined = undefined;

  for (let i = 0; i < baseSteps.length; i++) {
    if (seq.loopStartIndex === i) {
      expandedLoopStart = expanded.length;
    }
    const step = baseSteps[i];
    const nextKey =
      i < baseSteps.length - 1
        ? baseSteps[i + 1].key
        : seq.loopStartIndex !== undefined
        ? baseSteps[seq.loopStartIndex].key
        : undefined;

    const totalMs = step.holdMs + step.blendMs;
    const chain =
      nextKey && nextKey !== step.key && totalMs > 0
        ? getTransitionChain(gender, step.key, nextKey)
        : [];

    if (totalMs <= 0) {
      expanded.push(step);
      primaryIndices.push(i);
      continue;
    }

    const segCount = 1 + chain.length;
    const isCyclic = seq.loopStartIndex !== undefined;
    const isIntro = i === 0;
    const isTurnaround = isCyclic && TURNAROUND_PEAK_KEYS.has(step.key);
    // Continuous zero-stutter glide: grounded start & cyclic turnaround peaks pause
    // calmly, while every moving transition and sub-frame flows continuously (holdMs = 0)
    // with constant-opacity blending so limbs glide smoothly without pulsing or blinking.
    const pauseBudget = isIntro
      ? Math.round(totalMs * 0.42)
      : isTurnaround
      ? Math.round(totalMs * 0.18)
      : 0;
    const moveBudget = Math.max(segCount * 16, totalMs - pauseBudget);
    const segBudget = moveBudget / segCount;

    expanded.push({
      ...step,
      holdMs: pauseBudget,
      blendMs: segBudget,
    });
    primaryIndices.push(i);

    for (let c = 0; c < chain.length; c++) {
      expanded.push({
        key: chain[c].key,
        holdMs: 0,
        blendMs: segBudget,
        cue: step.cue,
      });
      primaryIndices.push(i);
    }
  }

  return {
    steps: expanded,
    loopStartIndex: expandedLoopStart,
    primaryIndices,
    primaryCount: baseSteps.length,
  };
}

const HOME_PRIORITY_POSES: ExercisePoseId[] = [
  'standing_reach',
  'neck_side',
  'child_pose',
];

export function getPoseSequenceUrls(gender: Gender, poseId: ExercisePoseId): string[] {
  const seq = KEYFRAME_SEQUENCES[poseId];
  const keys = new Set<string>();
  if (seq) {
    expandSequenceWithInbetweens(seq, gender).steps.forEach((s) => keys.add(s.key));
  } else {
    keys.add(POSE_ASSET_MAP[poseId] ?? poseId);
  }
  return Array.from(keys).map((fk) => getAssetUrl(gender, fk));
}

/**
 * Collects every character & movement sprite URL (base poses, prep poses,
 * canonical angles, and all generated intermediate frames) split into
 * immediate-visibility priority assets and remaining background assets.
 */
export function getAllPoseAssetUrls(gender: Gender): {
  priorityUrls: string[];
  remainingUrls: string[];
} {
  const prioritySet = new Set<string>([
    `/assets/characters/${gender}-avatar.png`,
    getAssetUrl(gender, 'neutral'),
    getAssetUrl(gender, 'char45'),
    getAssetUrl(gender, 'char315'),
  ]);

  HOME_PRIORITY_POSES.forEach((poseId) => {
    getPoseSequenceUrls(gender, poseId).forEach((url) => prioritySet.add(url));
  });

  const remainingSet = new Set<string>();
  const addRemaining = (url: string) => {
    if (!prioritySet.has(url)) {
      remainingSet.add(url);
    }
  };

  // Base static pose keyframes preload before dense sub-frames so cards & previews appear instantly
  Object.values(POSE_ASSET_MAP).forEach((assetKey) => {
    addRemaining(getAssetUrl(gender, assetKey));
  });

  (Object.keys(KEYFRAME_SEQUENCES) as ExercisePoseId[]).forEach((poseId) => {
    getPoseSequenceUrls(gender, poseId).forEach(addRemaining);
  });

  return {
    priorityUrls: Array.from(prioritySet),
    remainingUrls: Array.from(remainingSet),
  };
}

export function preloadPoseSequence(gender: Gender, poseId: ExercisePoseId): void {
  if (typeof window === 'undefined') return;
  if (currentRenderMode === '3d' && probeWebGLSupport().supported && isPoseVerifiedFor3D(poseId)) return;
  void preloadImageUrls(getPoseSequenceUrls(gender, poseId), 3);
}

function cosineEase(t: number): number {
  const u = Math.max(0, Math.min(1, t));
  return 0.5 - 0.5 * Math.cos(Math.PI * u);
}

/** Gentle whole-arc human acceleration/deceleration so stretches begin and settle organically */
function easeWholeArc(p: number): number {
  const u = Math.max(0, Math.min(1, p));
  return 0.18 * u + 0.82 * cosineEase(u);
}

interface MotionProfile {
  breathScaleY: number;
  breathScaleX: number;
  exhaleTiltDeg: number;
  exhaleSwayX: number;
  exhaleSinkY: number;
  transTiltDeg: number;
  transShiftX: number;
  cycleKind?: 'hold' | 'circular' | 'wave';
}

const DEFAULT_MOTION_PROFILE: MotionProfile = {
  breathScaleY: 0.013,
  breathScaleX: 0.005,
  exhaleTiltDeg: 0.35,
  exhaleSwayX: 0.4,
  exhaleSinkY: 0.5,
  transTiltDeg: 0.55,
  transShiftX: 0.8,
  cycleKind: 'hold',
};

const POSE_MOTION_PROFILES: Partial<Record<ExercisePoseId, MotionProfile>> = {
  neck_forward: {
    breathScaleY: 0.012,
    breathScaleX: 0.005,
    exhaleTiltDeg: 0.55,
    exhaleSwayX: 0,
    exhaleSinkY: 0.8,
    transTiltDeg: 0.75,
    transShiftX: 0,
  },
  neck_side: {
    breathScaleY: 0.012,
    breathScaleX: 0.005,
    exhaleTiltDeg: 0.75,
    exhaleSwayX: 0.8,
    exhaleSinkY: 0.4,
    transTiltDeg: 0.9,
    transShiftX: 1.0,
  },
  neck_diagonal: {
    breathScaleY: 0.012,
    breathScaleX: 0.005,
    exhaleTiltDeg: 0.65,
    exhaleSwayX: 0.7,
    exhaleSinkY: 0.5,
    transTiltDeg: 0.85,
    transShiftX: 0.9,
  },
  shoulder_roll: {
    breathScaleY: 0.013,
    breathScaleX: 0.006,
    exhaleTiltDeg: 0.3,
    exhaleSwayX: 0,
    exhaleSinkY: 0.4,
    transTiltDeg: 0.55,
    transShiftX: 0.9,
    cycleKind: 'circular',
  },
  shoulder_open: {
    breathScaleY: 0.017,
    breathScaleX: 0.008,
    exhaleTiltDeg: -0.35,
    exhaleSwayX: 0,
    exhaleSinkY: 0.3,
    transTiltDeg: -0.55,
    transShiftX: 0,
  },
  arm_cross: {
    breathScaleY: 0.014,
    breathScaleX: 0.006,
    exhaleTiltDeg: 0.35,
    exhaleSwayX: 0.5,
    exhaleSinkY: 0.4,
    transTiltDeg: 0.6,
    transShiftX: 0.9,
  },
  tricep_stretch: {
    breathScaleY: 0.016,
    breathScaleX: 0.006,
    exhaleTiltDeg: 0.4,
    exhaleSwayX: 0.4,
    exhaleSinkY: 0.3,
    transTiltDeg: 0.55,
    transShiftX: 0.6,
  },
  chest_clasp: {
    breathScaleY: 0.017,
    breathScaleX: 0.008,
    exhaleTiltDeg: -0.35,
    exhaleSwayX: 0,
    exhaleSinkY: 0.3,
    transTiltDeg: -0.55,
    transShiftX: 0,
  },
  side_bend_seated: {
    breathScaleY: 0.015,
    breathScaleX: 0.007,
    exhaleTiltDeg: 1.15,
    exhaleSwayX: 1.6,
    exhaleSinkY: 0.7,
    transTiltDeg: 1.2,
    transShiftX: 1.6,
  },
  side_bend_floor: {
    breathScaleY: 0.015,
    breathScaleX: 0.007,
    exhaleTiltDeg: 1.2,
    exhaleSwayX: 1.7,
    exhaleSinkY: 0.7,
    transTiltDeg: 1.2,
    transShiftX: 1.6,
  },
  cat_cow: {
    breathScaleY: 0.018,
    breathScaleX: 0.006,
    exhaleTiltDeg: 0.4,
    exhaleSwayX: 0,
    exhaleSinkY: 0.8,
    transTiltDeg: 0.65,
    transShiftX: 0.5,
    cycleKind: 'wave',
  },
  child_pose: {
    breathScaleY: 0.02,
    breathScaleX: 0.009,
    exhaleTiltDeg: 0.25,
    exhaleSwayX: 0,
    exhaleSinkY: 1.2,
    transTiltDeg: 0.6,
    transShiftX: 0.8,
  },
  cobra: {
    breathScaleY: 0.019,
    breathScaleX: 0.008,
    exhaleTiltDeg: -0.45,
    exhaleSwayX: 0,
    exhaleSinkY: 0.4,
    transTiltDeg: -0.7,
    transShiftX: 0.5,
  },
  seated_twist: {
    breathScaleY: 0.015,
    breathScaleX: 0.006,
    exhaleTiltDeg: 0.55,
    exhaleSwayX: 0.7,
    exhaleSinkY: 0.4,
    transTiltDeg: 0.8,
    transShiftX: 1.1,
  },
  hip_lunge: {
    breathScaleY: 0.014,
    breathScaleX: 0.006,
    exhaleTiltDeg: 0.45,
    exhaleSwayX: 1.1,
    exhaleSinkY: 1.4,
    transTiltDeg: 0.7,
    transShiftX: 1.4,
  },
  butterfly: {
    breathScaleY: 0.015,
    breathScaleX: 0.008,
    exhaleTiltDeg: 0.35,
    exhaleSwayX: 0,
    exhaleSinkY: 0.9,
    transTiltDeg: 0.45,
    transShiftX: 0,
  },
  pigeon_seated: {
    breathScaleY: 0.013,
    breathScaleX: 0.005,
    exhaleTiltDeg: 0.7,
    exhaleSwayX: 0.4,
    exhaleSinkY: 0.9,
    transTiltDeg: 0.8,
    transShiftX: 0.5,
  },
  hamstring_seated: {
    breathScaleY: 0.014,
    breathScaleX: 0.006,
    exhaleTiltDeg: 0.9,
    exhaleSwayX: 1.1,
    exhaleSinkY: 1.0,
    transTiltDeg: 0.95,
    transShiftX: 1.4,
  },
  calf_stretch: {
    breathScaleY: 0.013,
    breathScaleX: 0.005,
    exhaleTiltDeg: 0.65,
    exhaleSwayX: 1.1,
    exhaleSinkY: 0.9,
    transTiltDeg: 0.8,
    transShiftX: 1.3,
  },
  ankle_circle: {
    breathScaleY: 0.011,
    breathScaleX: 0.004,
    exhaleTiltDeg: 0.25,
    exhaleSwayX: 0.4,
    exhaleSinkY: 0.3,
    transTiltDeg: 0.4,
    transShiftX: 0.6,
    cycleKind: 'circular',
  },
  standing_reach: {
    breathScaleY: 0.018,
    breathScaleX: 0.007,
    exhaleTiltDeg: -0.25,
    exhaleSwayX: 0,
    exhaleSinkY: 0.4,
    transTiltDeg: -0.45,
    transShiftX: 0,
  },
  warrior_flow: {
    breathScaleY: 0.015,
    breathScaleX: 0.007,
    exhaleTiltDeg: 0.45,
    exhaleSwayX: 1.0,
    exhaleSinkY: 1.3,
    transTiltDeg: 0.75,
    transShiftX: 1.4,
  },
};

const BREATH_CYCLE_MS = 8000; // 4s calm inhale + 4s soft exhale
const MAX_FRAME_DELTA_MS = 80; // Clamp lag or tab-switch spikes so poses never skip intermediate frames
const CANVAS_WIDTH_RATIO = 1.5; // Generous horizontal room for max-w-[134%] + calibrated offsetX
const CANVAS_HEIGHT_RATIO = 1.12; // Generous vertical room for calibrated heights > 100%
const MAX_CANVAS_DPR = 2.5; // Crisp Retina detail without excessive fill-rate cost

/**
 * Uses the continuous zero-stutter timing computed by `expandSequenceWithInbetweens`
 * (grounded calm start hold, brief breath turnarounds on cyclic peaks, and 100%
 * non-stop continuous glide through all intermediate frames).
 */
function getFluidStepTiming(
  step: KeyframeStep,
  _isIntroStep: boolean,
  _isRepsMode: boolean
): { holdMs: number; blendMs: number } {
  const total = step.holdMs + step.blendMs;
  if (total <= 0) return { holdMs: 0, blendMs: 0 };
  return { holdMs: step.holdMs, blendMs: step.blendMs };
}

/**
 * Renders the authentic 3D clay character with a rock-steady floor anchor,
 * 60fps organic breathing & kinematic motion, exact repetition synchronization,
 * and living static holds.
 */
export const CharacterPose: React.FC<CharacterPoseProps> = ({
  gender,
  poseId,
  side = 'none',
  animateMode = 'idle',
  targetReps,
  totalDurationSec,
  remainingSec,
  replayTrigger = 0,
  onPlaybackStatusChange,
  archColor = 'peach',
  size = 'hero',
  showMotionCues = false,
  className = '',
}) => {
  const isLeft = side === 'left';
  const isSequenceEnabled =
    animateMode !== 'idle' && (size === 'workout' || size === 'hero');

  const sequence =
    poseId !== 'neutral' &&
    poseId !== 'seated_neutral' &&
    poseId !== 'celebrate' &&
    poseId !== 'seated_mat_prep' &&
    poseId !== 'cat_mid' &&
    poseId !== 'child_prep' &&
    poseId !== 'calf_prep' &&
    poseId !== 'calf_q1' &&
    poseId !== 'hamstring_prep' &&
    poseId !== 'lunge_prep' &&
    poseId !== 'char45' &&
    poseId !== 'char315' &&
    poseId !== 'pigeon_upright' &&
    poseId !== 'warrior_prep' &&
    poseId !== 'butterfly_up' &&
    poseId !== 'ankle_up'
      ? KEYFRAME_SEQUENCES[poseId]
      : undefined;

  const baseKey =
    poseId === 'neutral'
      ? 'neutral'
      : POSE_ASSET_MAP[poseId] ?? 'seated_neutral';

  const expandedSeq = React.useMemo(
    () => (sequence ? expandSequenceWithInbetweens(sequence, gender) : null),
    [sequence, gender]
  );
  const sequenceSteps = expandedSeq?.steps ?? [];

  // Deduplicate unique asset keys so DOM only mounts the needed sprites once
  const uniqueKeys = React.useMemo(() => {
    if (!isSequenceEnabled || !sequence || sequenceSteps.length === 0) return [baseKey];
    const seen = new Set<string>();
    const list: string[] = [];
    sequenceSteps.forEach((s) => {
      if (!seen.has(s.key)) {
        seen.add(s.key);
        list.push(s.key);
      }
    });
    return list;
  }, [isSequenceEnabled, sequence, sequenceSteps, baseKey]);

  const prefersReducedMotion = useReducedMotion();
  const isLargeStage = size === 'hero' || size === 'workout';

  // Zero-404 runtime discovery for drop-in .glb 3D rigs and 60fps .webm/.mov/.mp4 videos
  const [mediaVersion, setMediaVersion] = useState(0);
  const [failedMediaKinds, setFailedMediaKinds] = useState<Set<'model3d' | 'video'>>(
    () => new Set()
  );

  useEffect(() => {
    setFailedMediaKinds(new Set());
  }, [gender, poseId]);

  useEffect(() => {
    const unsubscribe = subscribeCharacterMedia(() => {
      setMediaVersion((v) => v + 1);
    });
    void loadCharacterMediaManifest();
    return unsubscribe;
  }, []);

  const activeMedia = React.useMemo(() => {
    if (!isLargeStage) return null;
    void mediaVersion;
    return resolveCharacterMedia(gender, poseId, failedMediaKinds);
  }, [isLargeStage, gender, poseId, failedMediaKinds, mediaVersion]);

  const handleMediaFallback = useCallback((kind: 'model3d' | 'video') => {
    setFailedMediaKinds((prev) => {
      if (prev.has(kind)) return prev;
      const next = new Set(prev);
      next.add(kind);
      return next;
    });
  }, []);

  const [renderMode, setRenderMode] = useState<CharacterRenderMode>(() => currentRenderMode);
  const [procedural3DFailed, setProcedural3DFailed] = useState(false);
  const [unverifiedPoseFallback, setUnverifiedPoseFallback] = useState(false);

  const webglAvailable = React.useMemo(() => probeWebGLSupport().supported, []);
  const poseVerified3D = isPoseVerifiedFor3D(poseId);

  useEffect(() => {
    setUnverifiedPoseFallback(false);
  }, [poseId, gender]);

  useEffect(() => {
    return subscribeRenderMode(() => {
      setRenderMode(currentRenderMode);
    });
  }, []);

  const handleProcedural3DFallback = useCallback(
    (reason?: 'no-webgl' | 'load-error' | 'context-lost' | 'unverified-pose') => {
      if (reason === 'unverified-pose') {
        setUnverifiedPoseFallback(true);
        return;
      }
      setProcedural3DFailed(true);
    },
    []
  );

  const canShow3DToggle = Boolean(
    isLargeStage &&
      !activeMedia &&
      webglAvailable &&
      !procedural3DFailed &&
      poseVerified3D &&
      !unverifiedPoseFallback
  );

  const useProcedural3D = Boolean(canShow3DToggle && renderMode === '3d');

  const isFramerSequenceMode = Boolean(
    !activeMedia &&
      !useProcedural3D &&
      isSequenceEnabled &&
      sequence &&
      sequenceSteps.length > 1
  );
  const stageBoxRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const canvasMetricsRef = useRef<{
    stageW: number;
    stageH: number;
    canvasW: number;
    canvasH: number;
    dpr: number;
  }>({ stageW: 0, stageH: 0, canvasW: 0, canvasH: 0, dpr: 1 });
  const lastPaintArgsRef = useRef<{
    fromKey: string;
    toKey: string | null;
    t: number;
  } | null>(null);
  const lastDrawnSigRef = useRef<string>('');

  const progressMsRef = useRef<number>(0);
  const lastIdentityRef = useRef<string>('');
  const lastActiveModeKindRef = useRef<'preview' | 'active'>('active');
  const remainingSecRef = useRef<number | undefined>(remainingSec);
  const prevRemainingSecRef = useRef<number | undefined>(remainingSec);
  remainingSecRef.current = remainingSec;
  const statusCallbackRef = useRef(onPlaybackStatusChange);
  statusCallbackRef.current = onPlaybackStatusChange;

  const modeKind: 'preview' | 'active' =
    animateMode === 'preview'
      ? 'preview'
      : animateMode === 'paused'
      ? lastActiveModeKindRef.current
      : 'active';
  if (animateMode !== 'paused' && animateMode !== 'idle') {
    lastActiveModeKindRef.current = modeKind;
  }

  const [cueText, setCueText] = useState<string | null>(null);
  const [activePrimaryDotIdx, setActivePrimaryDotIdx] = useState<number>(0);
  const [isSettledHold, setIsSettledHold] = useState<boolean>(false);

  const requiredUrls = React.useMemo(
    () => uniqueKeys.map((fk) => getAssetUrl(gender, fk)),
    [gender, uniqueKeys]
  );

  const [isImagesReady, setIsImagesReady] = useState<boolean>(() =>
    areImageUrlsReady(requiredUrls)
  );

  // Immediately prioritize, decode, and promote every frame of this pose to GPU ImageBitmaps
  useEffect(() => {
    // The live 3D renderer does not require dense fallback sprites.
    if (useProcedural3D || activeMedia) return;
    const releasePins = pinImageUrls(requiredUrls);
    const readyNow = areImageUrlsReady(requiredUrls);
    setIsImagesReady(readyNow);

    let cancelled = false;
    const unsubscribe = readyNow
      ? () => {}
      : subscribeImageCache(() => {
          if (!cancelled && areImageUrlsReady(requiredUrls)) {
            setIsImagesReady(true);
          }
        });

    if (isFramerSequenceMode) {
      void warmImageBitmaps(requiredUrls, 4, () => cancelled).then(() => {
        if (!cancelled) {
          setIsImagesReady(true);
        }
      });
    } else if (!readyNow) {
      void preloadImageUrls(requiredUrls, 4, () => cancelled).then(() => {
        if (!cancelled) {
          setIsImagesReady(true);
        }
      });
    }

    return () => {
      cancelled = true;
      unsubscribe();
      releasePins();
    };
  }, [requiredUrls, isFramerSequenceMode, useProcedural3D, activeMedia]);

  // Precomputed frame geometry table (zero per-frame allocations during native-VSync playback)
  const frameMetaMap = React.useMemo(() => {
    const map = new Map<string, { url: string; hPct: number; oxPct: number }>();
    uniqueKeys.forEach((fk) => {
      map.set(fk, {
        url: getAssetUrl(gender, fk),
        hPct: getFrameHeightPct(gender, poseId, fk) ?? 88,
        oxPct: getCalibratedFrameOffsetX(gender, poseId, fk),
      });
    });
    return map;
  }, [gender, poseId, uniqueKeys]);

  const frameMetaMapRef = useRef(frameMetaMap);
  frameMetaMapRef.current = frameMetaMap;
  const genderRef = useRef(gender);
  genderRef.current = gender;
  const poseIdRef = useRef(poseId);
  poseIdRef.current = poseId;
  const sizeRef = useRef(size);
  sizeRef.current = size;

  const syncCanvasSize = React.useCallback((): boolean => {
    const canvas = canvasRef.current;
    const stageEl = stageBoxRef.current;
    if (!canvas || !stageEl) return false;

    const rect = stageEl.getBoundingClientRect();
    const fallbackDim = sizeRef.current === 'workout' ? 320 : 256;
    const stageW = rect.width > 0 ? rect.width : fallbackDim;
    const stageH = rect.height > 0 ? rect.height : fallbackDim;
    const canvasW = stageW * CANVAS_WIDTH_RATIO;
    const canvasH = stageH * CANVAS_HEIGHT_RATIO;
    const dpr = Math.min(
      typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1,
      MAX_CANVAS_DPR
    );
    const pixelW = Math.max(1, Math.round(canvasW * dpr));
    const pixelH = Math.max(1, Math.round(canvasH * dpr));

    const prev = canvasMetricsRef.current;
    const changed =
      canvas.width !== pixelW ||
      canvas.height !== pixelH ||
      Math.abs(prev.stageW - stageW) > 0.25 ||
      Math.abs(prev.stageH - stageH) > 0.25 ||
      prev.dpr !== dpr;

    if (changed) {
      if (canvas.width !== pixelW) canvas.width = pixelW;
      if (canvas.height !== pixelH) canvas.height = pixelH;
      canvasMetricsRef.current = { stageW, stageH, canvasW, canvasH, dpr };
      lastDrawnSigRef.current = '';
    }
    return changed;
  }, []);

  /**
   * Zero-React-render high-DPI GPU canvas compositor:
   * - Draws directly from GPU-resident ImageBitmaps with zero React setState calls and zero DOM src swaps.
   * - Uses mathematically exact premultiplied linear cross-dissolve (`source-over` at `1 - u` followed by
   *   `lighter` at `u`) so stationary body/stool maintains 100.0% solid alpha with zero pulsing or haloing,
   *   while moving limbs glide smoothly at the display's native 60/90/120/144Hz VSync refresh rate.
   */
  const paintCrossfade = React.useCallback(
    (fromKey: string, toKey: string | null, t: number) => {
      const clampedT = toKey && toKey !== fromKey ? Math.max(0, Math.min(1, t)) : 0;
      lastPaintArgsRef.current = { fromKey, toKey, t: clampedT };

      const canvas = canvasRef.current;
      if (!canvas) return;
      if (canvasMetricsRef.current.stageW <= 0) {
        syncCanvasSize();
      }
      const { stageW, stageH, canvasW, canvasH, dpr } = canvasMetricsRef.current;
      if (stageW <= 0 || stageH <= 0) return;

      const isSingleFrom = !toKey || fromKey === toKey || clampedT <= 0.002;
      const isSingleTo = !isSingleFrom && clampedT >= 0.998;
      const effectiveFrom = isSingleTo && toKey ? toKey : fromKey;
      const effectiveTo = isSingleFrom || isSingleTo ? null : toKey;
      const effectiveU = effectiveTo ? clampedT : 0;
      const quantU = effectiveTo ? Math.round(effectiveU * 255) : 0;
      const drawSig = `${genderRef.current}|${poseIdRef.current}|${effectiveFrom}|${
        effectiveTo ?? ''
      }|${quantU}|${canvas.width}x${canvas.height}`;
      if (drawSig === lastDrawnSigRef.current) return;

      const ctx = canvas.getContext('2d', { alpha: true });
      if (!ctx) return;

      const resolveFrame = (frameKey: string) => {
        const meta = frameMetaMapRef.current.get(frameKey);
        const url = meta?.url ?? getAssetUrl(genderRef.current, frameKey);
        const drawable = getCachedDrawable(url);
        if (!drawable) return null;
        const natW =
          drawable instanceof HTMLImageElement ? drawable.naturalWidth : drawable.width;
        const natH =
          drawable instanceof HTMLImageElement ? drawable.naturalHeight : drawable.height;
        if (natW <= 0 || natH <= 0) return null;
        const hPct =
          meta?.hPct ?? getFrameHeightPct(genderRef.current, poseIdRef.current, frameKey) ?? 88;
        const oxPct =
          meta?.oxPct ?? getCalibratedFrameOffsetX(genderRef.current, poseIdRef.current, frameKey);
        return { drawable, natW, natH, hPct, oxPct };
      };

      const drawResolved = (
        resolved: NonNullable<ReturnType<typeof resolveFrame>>,
        alpha: number,
        compositeOp: GlobalCompositeOperation
      ) => {
        const aspect = resolved.natW / resolved.natH;
        const targetH = stageH * (resolved.hPct / 100);
        const maxW = stageW * 1.34;
        let drawW = targetH * aspect;
        let drawH = targetH;
        if (drawW > maxW) {
          drawW = maxW;
          drawH = maxW / aspect;
        }
        const centerX = canvasW * 0.5 + stageW * (resolved.oxPct / 100);
        const drawX = centerX - drawW * 0.5;
        const drawY = canvasH - drawH;
        ctx.globalCompositeOperation = compositeOp;
        ctx.globalAlpha = alpha;
        ctx.drawImage(resolved.drawable, drawX, drawY, drawW, drawH);
      };

      const fromResolved = resolveFrame(effectiveFrom);
      const toResolved = effectiveTo ? resolveFrame(effectiveTo) : null;
      if (!fromResolved && !toResolved) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, canvasW, canvasH);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      if (fromResolved && toResolved) {
        // Exact premultiplied linear interpolation: (1 - u) * P0 + u * P1
        drawResolved(fromResolved, 1 - effectiveU, 'source-over');
        drawResolved(toResolved, effectiveU, 'lighter');
      } else if (fromResolved) {
        drawResolved(fromResolved, 1, 'source-over');
      } else if (toResolved) {
        drawResolved(toResolved, 1, 'source-over');
      }

      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      lastDrawnSigRef.current = drawSig;
    },
    [syncCanvasSize]
  );

  // Keep canvas crisp on mount, pose/side/gender change, and responsive stage resizes
  useLayoutEffect(() => {
    if (!isFramerSequenceMode) return;
    canvasMetricsRef.current.stageW = 0;
    lastDrawnSigRef.current = '';
    syncCanvasSize();
    const firstKey = sequenceSteps[0]?.key ?? baseKey;
    const prevArgs = lastPaintArgsRef.current;
    if (prevArgs && frameMetaMapRef.current.has(prevArgs.fromKey)) {
      paintCrossfade(prevArgs.fromKey, prevArgs.toKey, prevArgs.t);
    } else {
      paintCrossfade(firstKey, null, 0);
    }
  }, [
    isFramerSequenceMode,
    gender,
    poseId,
    side,
    baseKey,
    sequenceSteps,
    isImagesReady,
    syncCanvasSize,
    paintCrossfade,
  ]);

  useEffect(() => {
    if (!isFramerSequenceMode) return;
    const stageEl = stageBoxRef.current;
    if (!stageEl) return;

    const handleResize = () => {
      if (syncCanvasSize() && lastPaintArgsRef.current) {
        const { fromKey, toKey, t } = lastPaintArgsRef.current;
        paintCrossfade(fromKey, toKey, t);
      }
    };

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(handleResize);
      ro.observe(stageEl);
    }
    window.addEventListener('resize', handleResize);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, [isFramerSequenceMode, gender, poseId, side, syncCanvasSize, paintCrossfade]);

  // Sync with external workout timer if user jumps, resets, or resumes saved session
  useEffect(() => {
    const prevRem = prevRemainingSecRef.current;
    prevRemainingSecRef.current = remainingSec;
    if (modeKind !== 'active') return;
    if (remainingSec !== undefined && totalDurationSec !== undefined) {
      const expectedElapsedMs = Math.max(0, totalDurationSec - remainingSec) * 1000;
      const jumpedBackward = prevRem !== undefined && remainingSec > prevRem;
      if (jumpedBackward || Math.abs(progressMsRef.current - expectedElapsedMs) > 2500) {
        progressMsRef.current = expectedElapsedMs;
      }
    }
  }, [remainingSec, totalDurationSec, modeKind]);

  // 60fps continuous timeline interpolation engine driving Framer Motion cross-fade values
  useEffect(() => {
    const identityKey = `${gender}|${poseId}|${side}|${modeKind}|${targetReps ?? ''}|${
      totalDurationSec ?? ''
    }|${replayTrigger}`;
    if (lastIdentityRef.current !== identityKey) {
      lastIdentityRef.current = identityKey;
      progressMsRef.current =
        modeKind === 'active' &&
        remainingSecRef.current !== undefined &&
        totalDurationSec !== undefined
          ? Math.max(0, totalDurationSec - remainingSecRef.current) * 1000
          : 0;
    }

    const setSingleVisible = (visibleKey: string) => {
      paintCrossfade(visibleKey, null, 0);
    };

    if (!isFramerSequenceMode || !sequence || sequenceSteps.length <= 1) {
      setCueText(null);
      return;
    }

    // Wait until every frame in this pose sequence is decoded in memory before starting playback
    if (!isImagesReady) {
      return;
    }

    const steps = sequenceSteps;
    if (prefersReducedMotion) {
      setSingleVisible(baseKey);
      const sec = remainingSecRef.current ?? totalDurationSec;
      setCueText(
        animateMode === 'hold'
          ? sec !== undefined
            ? `Pozisyonda sabit kal · ${sec} sn`
            : 'Pozisyonda sabit kal'
          : null
      );
      return;
    }

    const isPreviewMode = modeKind === 'preview';
    const isRepsMode =
      !isPreviewMode &&
      (animateMode === 'reps' ||
        (animateMode === 'paused' && (targetReps ?? 0) > 0 && sequence.loopStartIndex !== undefined));
    const phaseDurationSec = totalDurationSec ?? (isRepsMode ? (targetReps ?? 4) * 12 : 30);
    const totalPhaseMs = Math.max(1500, phaseDurationSec * 1000);
    const repsTotal = Math.max(1, targetReps ?? 4);
    const loopStart = expandedSeq?.loopStartIndex ?? 0;

    // Design segment lengths
    let rawIntroMs = 0;
    for (let i = 0; i < loopStart; i++) {
      rawIntroMs += steps[i].holdMs + steps[i].blendMs;
    }
    let rawLoopMs = 0;
    for (let i = loopStart; i < steps.length; i++) {
      rawLoopMs += steps[i].holdMs + steps[i].blendMs;
    }

    // For hold mode, entry happens ONCE at a calm, unhurried physiotherapist pace (~5.2-6.0s),
    // cleanly separating the brief grounded start rest from the whole-arc eased glide so motion
    // accelerates smoothly from 0 velocity with uniform sub-frame speed across all frames.
    const rawHoldStartRestMs = steps[0]?.holdMs ?? 0;
    const rawHoldMoveMs = steps
      .slice(0, -1)
      .reduce((acc, s, idx) => acc + (idx === 0 ? 0 : s.holdMs) + s.blendMs, 0);
    const rawHoldEntryMs = rawHoldStartRestMs + rawHoldMoveMs;
    const targetHoldEntryMs = Math.min(6000, Math.max(4600, totalPhaseMs * 0.34));
    const holdEntryScale =
      rawHoldEntryMs > 0 ? targetHoldEntryMs / rawHoldEntryMs : 1;
    const holdStartRestMs = rawHoldStartRestMs * holdEntryScale;
    const holdMoveTotalMs = Math.max(1, rawHoldMoveMs * holdEntryScale);
    const holdEntryTotalMs = holdStartRestMs + holdMoveTotalMs;

    // Preview mode:
    // - Cyclic poses (shoulder_roll, cat_cow, ankle_circle) loop smoothly at a calm, slow human tempo
    // - Static stretches run an unhurried, serene ping-pong: Calm start (1.05s) -> Slow glide IN (5.4s) -> Peak hold (2.6s) -> Slow return OUT (4.6s)
    const isCyclicSequence = sequence.loopStartIndex !== undefined;
    const previewStartRestMs = 1050;
    const previewInMs = 5400;
    const previewPeakHoldMs = 2600;
    const previewOutMs = 4600;
    const previewInScale =
      rawHoldMoveMs > 0 ? previewInMs / rawHoldMoveMs : 1;
    const previewOutScale =
      rawHoldMoveMs > 0 ? previewOutMs / rawHoldMoveMs : 1;
    const previewPingPongCycleMs =
      previewStartRestMs + previewInMs + previewPeakHoldMs + previewOutMs;

    // For reps mode, scale intro + exact repsTotal loops so total equals totalPhaseMs
    const totalDesignRepsMs = rawIntroMs + repsTotal * Math.max(1, rawLoopMs);
    const repsScale = totalPhaseMs / Math.max(1, totalDesignRepsMs);
    const introScaledMs = rawIntroMs * repsScale;
    const repScaledMs = rawLoopMs * repsScale;

    let lastStatusSignature = '';
    let lastCueText: string | null = null;
    let lastPrimaryDotIdx = -1;
    let lastSettled = false;

    const emitStatus = (
      nextStatus: CharacterPlaybackStatus,
      nextCue: string | null,
      stepIndex: number
    ) => {
      const sig = `${nextStatus.phase}|${nextStatus.currentRep ?? ''}|${
        nextStatus.holdRemainingSec ?? ''
      }|${nextStatus.breathPhase ?? ''}|${nextStatus.stepCue ?? ''}`;
      if (sig !== lastStatusSignature) {
        lastStatusSignature = sig;
        statusCallbackRef.current?.(nextStatus);
      }
      if (nextCue !== lastCueText) {
        lastCueText = nextCue;
        setCueText(nextCue);
      }
      const nextDot =
        expandedSeq?.primaryIndices[stepIndex] ??
        Math.min(stepIndex, Math.max(0, (expandedSeq?.primaryCount ?? 1) - 1));
      if (nextDot !== lastPrimaryDotIdx) {
        lastPrimaryDotIdx = nextDot;
        setActivePrimaryDotIdx(nextDot);
      }
      const nextSettled = nextStatus.phase === 'holding' || nextStatus.phase === 'done';
      if (nextSettled !== lastSettled) {
        lastSettled = nextSettled;
        setIsSettledHold(nextSettled);
      }
    };

    /**
     * Computes breath cadence label while keeping character scale 100% locked
     * (zero growing or shrinking during motion, holds, or idle states).
     */
    const applyKinematicMotion = (
      elapsedMs: number,
      _opts: {
        blendImpulse: number;
        isSettledHold: boolean;
        repCycleProgress?: number;
      }
    ): 'inhale' | 'exhale' => {
      const cyclePos = (elapsedMs % BREATH_CYCLE_MS) / BREATH_CYCLE_MS;
      return cyclePos < 0.5 ? 'inhale' : 'exhale';
    };

    const paintBlend = (
      fromKey: string,
      toKey: string,
      u: number
    ): number => {
      paintCrossfade(fromKey, toKey, u);
      return 0;
    };

    /** Evaluates weighted step-timeline forward (0 -> N-1) with continuous 100% uniform GPU glide */
    const paintWeightedForward = (
      elapsedMs: number,
      scale: number,
      skipStartHold = false
    ): number => {
      let rem = elapsedMs / Math.max(0.01, scale);
      let stepIdx = steps.length - 1;
      for (let i = 0; i < steps.length - 1; i++) {
        const segHold = skipStartHold && i === 0 ? 0 : steps[i].holdMs;
        const seg = segHold + steps[i].blendMs;
        if (rem < seg) {
          stepIdx = i;
          break;
        }
        rem -= seg;
      }
      const step = steps[stepIdx];
      const nextIdx = Math.min(steps.length - 1, stepIdx + 1);
      if (nextIdx === stepIdx) {
        setSingleVisible(step.key);
        return stepIdx;
      }
      const holdDesignMs = skipStartHold && stepIdx === 0 ? 0 : step.holdMs;
      const segRealMs = (holdDesignMs + step.blendMs) * scale;
      const remRealMs = rem * scale;
      const holdRealMs = holdDesignMs * scale;
      const blendRealMs = Math.max(1, segRealMs - holdRealMs);
      if (remRealMs <= holdRealMs) {
        setSingleVisible(step.key);
      } else {
        const u = (remRealMs - holdRealMs) / blendRealMs;
        paintBlend(step.key, steps[nextIdx].key, u);
      }
      return remRealMs >= holdRealMs + blendRealMs * 0.5 ? nextIdx : stepIdx;
    };

    /** Evaluates weighted step-timeline in reverse (N-1 -> 0) with continuous 100% uniform GPU glide */
    const paintWeightedReverse = (elapsedMs: number, scale: number): number => {
      let rem = elapsedMs / Math.max(0.01, scale);
      let segIdx = 0;
      for (let i = steps.length - 2; i >= 0; i--) {
        const seg = (i === 0 ? 0 : steps[i].holdMs) + steps[i].blendMs;
        if (rem < seg) {
          segIdx = i;
          break;
        }
        rem -= seg;
      }
      const step = steps[segIdx];
      const fromIdx = segIdx + 1;
      const toIdx = segIdx;
      const segRealMs = Math.max(
        1,
        ((segIdx === 0 ? 0 : step.holdMs) + step.blendMs) * scale
      );
      const remRealMs = rem * scale;
      const u = remRealMs / segRealMs;
      paintBlend(steps[fromIdx].key, steps[toIdx].key, u);
      return u >= 0.5 ? toIdx : fromIdx;
    };

    const applyTimeline = (elapsedMs: number) => {
      if (isPreviewMode) {
        // Cyclic exercises (shoulder_roll, cat_cow, ankle_circle) loop smoothly at a calm slow tempo
        if (isCyclicSequence && rawLoopMs > 0) {
          let stepIdx = 0;
          let localDesignT = 0;
          if (elapsedMs < rawIntroMs) {
            let rem = elapsedMs;
            for (let i = 0; i < loopStart; i++) {
              const seg = steps[i].holdMs + steps[i].blendMs;
              if (rem < seg) {
                stepIdx = i;
                localDesignT = rem;
                break;
              }
              rem -= seg;
            }
          } else {
            const loopOffset = (elapsedMs - rawIntroMs) % Math.max(1, rawLoopMs);
            let rem = loopOffset;
            stepIdx = loopStart;
            for (let i = loopStart; i < steps.length; i++) {
              const seg = steps[i].holdMs + steps[i].blendMs;
              if (rem < seg || i === steps.length - 1) {
                stepIdx = i;
                localDesignT = rem;
                break;
              }
              rem -= seg;
            }
          }
          const step = steps[stepIdx];
          const nextIdx = stepIdx + 1 >= steps.length ? loopStart : stepIdx + 1;
          const fluid = getFluidStepTiming(step, stepIdx < loopStart, true);
          const activeCueStep =
            localDesignT >= fluid.holdMs + fluid.blendMs * 0.45 ? nextIdx : stepIdx;
          let blendImpulse = 0;
          if (localDesignT <= fluid.holdMs || nextIdx === stepIdx) {
            setSingleVisible(step.key);
          } else {
            const u = (localDesignT - fluid.holdMs) / Math.max(1, fluid.blendMs);
            blendImpulse = paintBlend(step.key, steps[nextIdx].key, u);
          }
          const breathPhase = applyKinematicMotion(elapsedMs, {
            blendImpulse,
            isSettledHold: false,
          });
          const rawCue = steps[activeCueStep]?.cue;
          emitStatus(
            { phase: 'moving', breathPhase, stepCue: rawCue },
            rawCue ? `Önizleme · ${rawCue}` : 'Önizleme · Hareketi izle',
            activeCueStep
          );
          return;
        }

        // Static stretch preview: Calm start -> Slow glide IN -> Serene peak hold -> Slow return OUT
        const loopElapsed = elapsedMs % Math.max(1, previewPingPongCycleMs);

        // Phase 1: Calm grounded start posture
        if (loopElapsed < previewStartRestMs) {
          setSingleVisible(steps[0].key);
          const breathPhase = applyKinematicMotion(elapsedMs, {
            blendImpulse: 0,
            isSettledHold: false,
          });
          emitStatus(
            { phase: 'moving', breathPhase, stepCue: steps[0]?.cue },
            steps[0]?.cue ? `Önizleme · ${steps[0].cue}` : 'Önizleme · Hazırlan',
            0
          );
          return;
        }

        // Phase 2: Slow, organic whole-arc eased Glide IN (0 -> steps.length - 1)
        if (loopElapsed < previewStartRestMs + previewInMs) {
          const inElapsed = loopElapsed - previewStartRestMs;
          const easedInMs = easeWholeArc(inElapsed / Math.max(1, previewInMs)) * previewInMs;
          const activeCueStep = paintWeightedForward(easedInMs, previewInScale, true);
          const breathPhase = applyKinematicMotion(elapsedMs, {
            blendImpulse: 0,
            isSettledHold: false,
          });
          const rawCue = steps[activeCueStep]?.cue;
          emitStatus(
            { phase: 'moving', breathPhase, stepCue: rawCue },
            rawCue ? `Önizleme · ${rawCue}` : 'Önizleme · Hareketi izle',
            activeCueStep
          );
          return;
        }

        // Phase 3: Serene peak stretch hold
        if (loopElapsed < previewStartRestMs + previewInMs + previewPeakHoldMs) {
          const finalIdx = steps.length - 1;
          setSingleVisible(steps[finalIdx].key);
          const breathPhase = applyKinematicMotion(
            loopElapsed - (previewStartRestMs + previewInMs),
            {
              blendImpulse: 0,
              isSettledHold: true,
            }
          );
          emitStatus(
            { phase: 'holding', breathPhase, stepCue: 'Hedef poz' },
            'Önizleme · Hedef pozda sakin nefes',
            finalIdx
          );
          return;
        }

        // Phase 4: Slow, mindful whole-arc eased return OUT back to starting pose (steps.length - 1 -> 0)
        const outElapsed = loopElapsed - (previewStartRestMs + previewInMs + previewPeakHoldMs);
        const easedOutMs = easeWholeArc(outElapsed / Math.max(1, previewOutMs)) * previewOutMs;
        const activeCueStep = paintWeightedReverse(easedOutMs, previewOutScale);
        const breathPhase = applyKinematicMotion(elapsedMs, {
          blendImpulse: 0,
          isSettledHold: false,
        });
        emitStatus(
          { phase: 'moving', breathPhase, stepCue: 'Başlangıca dönüş' },
          'Önizleme · Yavaşça başlangıç pozisyonuna dön',
          activeCueStep
        );
        return;
      }

      if (isRepsMode) {
        if (elapsedMs >= totalPhaseMs) {
          const finalIdx = steps.length - 1;
          const finalKey = steps[finalIdx].key;
          setSingleVisible(finalKey);
          const breathPhase = applyKinematicMotion(elapsedMs, {
            blendImpulse: 0,
            isSettledHold: true,
          });
          emitStatus(
            {
              phase: 'done',
              currentRep: repsTotal,
              totalReps: repsTotal,
              breathPhase,
            },
            `${repsTotal} tekrar tamamlandı`,
            finalIdx
          );
          return;
        }

        let stepIdx = 0;
        let localDesignT = 0;
        let currentRep = 1;
        let repCycleProgress: number | undefined;

        if (elapsedMs < introScaledMs) {
          let rem = elapsedMs / repsScale;
          for (let i = 0; i < loopStart; i++) {
            const seg = steps[i].holdMs + steps[i].blendMs;
            if (rem < seg) {
              stepIdx = i;
              localDesignT = rem;
              break;
            }
            rem -= seg;
          }
          currentRep = 1;
        } else {
          const afterIntro = elapsedMs - introScaledMs;
          currentRep = Math.min(
            repsTotal,
            Math.floor(afterIntro / Math.max(1, repScaledMs)) + 1
          );
          const repOffset = afterIntro % Math.max(1, repScaledMs);
          repCycleProgress = repOffset / Math.max(1, repScaledMs);
          let rem = repOffset / repsScale;
          stepIdx = loopStart;
          for (let i = loopStart; i < steps.length; i++) {
            const seg = steps[i].holdMs + steps[i].blendMs;
            if (rem < seg || i === steps.length - 1) {
              stepIdx = i;
              localDesignT = rem;
              break;
            }
            rem -= seg;
          }
        }

        const step = steps[stepIdx];
        const nextIdx =
          stepIdx + 1 >= steps.length
            ? currentRep >= repsTotal
              ? stepIdx
              : loopStart
            : stepIdx + 1;
        const fluid = getFluidStepTiming(step, stepIdx < loopStart, true);
        const activeCueStep =
          localDesignT >= fluid.holdMs + fluid.blendMs * 0.45 ? nextIdx : stepIdx;
        const stepCue = steps[activeCueStep]?.cue ?? '';

        let blendImpulse = 0;
        if (localDesignT <= fluid.holdMs || nextIdx === stepIdx) {
          setSingleVisible(step.key);
        } else {
          const u = (localDesignT - fluid.holdMs) / Math.max(1, fluid.blendMs);
          blendImpulse = paintBlend(step.key, steps[nextIdx].key, u);
        }

        const breathPhase = applyKinematicMotion(elapsedMs, {
          blendImpulse,
          isSettledHold: false,
          repCycleProgress,
        });

        emitStatus(
          {
            phase: 'moving',
            currentRep,
            totalReps: repsTotal,
            breathPhase,
            stepCue,
          },
          stepCue ? `Tekrar ${currentRep}/${repsTotal} · ${stepCue}` : `Tekrar ${currentRep}/${repsTotal}`,
          activeCueStep
        );
        return;
      }

      // --- Static Hold Mode ---
      const externalRemaining = remainingSecRef.current;
      const liveRemainingSec =
        externalRemaining !== undefined
          ? externalRemaining
          : Math.max(0, Math.ceil((totalPhaseMs - elapsedMs) / 1000));

      if (elapsedMs >= holdEntryTotalMs) {
        const finalIdx = steps.length - 1;
        const targetKey = steps[finalIdx].key;
        setSingleVisible(targetKey);
        const breathPhase = applyKinematicMotion(elapsedMs - holdEntryTotalMs, {
          blendImpulse: 0,
          isSettledHold: true,
        });
        const done = externalRemaining === undefined && elapsedMs >= totalPhaseMs;
        const breathLabel =
          breathPhase === 'inhale'
            ? 'Derin nefes al · Göğsü aç'
            : 'Yavaşça ver · Kasları bırak';
        emitStatus(
          {
            phase: done ? 'done' : 'holding',
            holdRemainingSec: liveRemainingSec,
            breathPhase,
          },
          done
            ? `${phaseDurationSec} sn sabit duruş tamamlandı`
            : `${breathLabel} · ${liveRemainingSec} sn`,
          finalIdx
        );
        return;
      }

      let activeCueStep = 0;
      if (elapsedMs <= holdStartRestMs) {
        setSingleVisible(steps[0].key);
        activeCueStep = 0;
      } else {
        const moveElapsed = elapsedMs - holdStartRestMs;
        const easedMoveMs =
          easeWholeArc(moveElapsed / Math.max(1, holdMoveTotalMs)) * holdMoveTotalMs;
        activeCueStep = paintWeightedForward(easedMoveMs, holdEntryScale, true);
      }

      const breathPhase = applyKinematicMotion(elapsedMs, {
        blendImpulse: 0,
        isSettledHold: false,
      });

      const liveStepCue = steps[activeCueStep]?.cue ?? 'Pozisyona yerleş';
      emitStatus(
        {
          phase: 'moving',
          holdRemainingSec: liveRemainingSec,
          breathPhase,
          stepCue: liveStepCue,
        },
        liveStepCue,
        activeCueStep
      );
    };

    // Paint current progress immediately
    applyTimeline(progressMsRef.current);

    if (animateMode === 'paused') {
      return;
    }

    let lastFrameTime: number | null = null;
    let rafId = 0;

    // Native display VSync loop (60/90/120/144Hz) with zero software frame-skip judder
    const tick = (now: number) => {
      if (lastFrameTime === null) {
        lastFrameTime = now;
      } else {
        const rawDelta = Math.max(0, now - lastFrameTime);
        const clampedDelta = Math.min(rawDelta, MAX_FRAME_DELTA_MS);
        progressMsRef.current += clampedDelta;
        lastFrameTime = now;
      }

      const nextElapsed = progressMsRef.current;
      applyTimeline(nextElapsed);

      const shouldContinue = isPreviewMode
        ? true
        : isRepsMode
        ? nextElapsed <= totalPhaseMs + 100
        : remainingSecRef.current === undefined
        ? nextElapsed <= totalPhaseMs + 100
        : (remainingSecRef.current ?? 0) > 0 || nextElapsed <= holdEntryTotalMs + 100;

      if (shouldContinue) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [
    isFramerSequenceMode,
    sequence,
    expandedSeq,
    sequenceSteps,
    uniqueKeys,
    baseKey,
    poseId,
    side,
    gender,
    animateMode,
    modeKind,
    targetReps,
    totalDurationSec,
    replayTrigger,
    prefersReducedMotion,
    isImagesReady,
    paintCrossfade,
  ]);

  const sizeClasses: Record<NonNullable<CharacterPoseProps['size']>, string> = {
    thumb: 'w-12 h-12',
    card: 'w-24 h-24',
    hero: 'w-56 h-56 sm:w-64 sm:h-64',
    workout: 'w-72 h-72 sm:w-80 sm:h-80',
  };

  const isStageVisible = Boolean(activeMedia) || useProcedural3D || isImagesReady;

  const handleExternalMediaStatus = useCallback(
    (status: CharacterPlaybackStatus) => {
      statusCallbackRef.current?.(status);
      setIsSettledHold(status.phase === 'holding' || status.phase === 'done');
      if (animateMode === 'idle') {
        setCueText(null);
      } else if (animateMode === 'preview') {
        setCueText(
          status.stepCue ? `Önizleme · ${status.stepCue}` : 'Önizleme · Hareketi izle'
        );
      } else if (status.phase === 'done' && status.totalReps) {
        setCueText(`${status.totalReps} tekrar tamamlandı`);
      } else if (status.currentRep && status.totalReps) {
        setCueText(
          status.stepCue
            ? `Tekrar ${status.currentRep}/${status.totalReps} · ${status.stepCue}`
            : `Tekrar ${status.currentRep}/${status.totalReps}`
        );
      } else if (status.phase === 'holding') {
        const breathLabel =
          status.breathPhase === 'inhale'
            ? 'Derin nefes al · Göğsü aç'
            : 'Yavaşça ver · Kasları bırak';
        setCueText(
          status.holdRemainingSec !== undefined
            ? `${breathLabel} · ${status.holdRemainingSec} sn`
            : breathLabel
        );
      } else if (status.stepCue) {
        setCueText(status.stepCue);
      }
    },
    [animateMode]
  );

  const stage = (
    <div
      className={`relative flex items-end justify-center select-none ${sizeClasses[size]} ${className}`}
    >
      {archColor !== 'none' && (
        <motion.div
          aria-hidden="true"
          initial={prefersReducedMotion ? false : { opacity: 0.85 }}
          animate={{ opacity: 1 }}
          transition={springOrReduced(prefersReducedMotion, CHARACTER_SPRING)}
          className={`absolute inset-x-3 bottom-1 top-6 rounded-t-full ${
            archColor === 'petrol' ? 'bg-[#E3EEEC]' : 'bg-[#F9EAE4]'
          }`}
        />
      )}

      {/* Clean 3B / 2B view switcher on large interactive stages (only when WebGL + verified 3D pose available) */}
      {canShow3DToggle && (
        <div
          role="group"
          aria-label="Karakter görünüm modu"
          className="absolute top-1.5 right-1.5 z-30 inline-flex items-center rounded-full bg-[#FFFDFB] border border-[#2D1E18]/12 p-0.5 shadow-xs"
        >
          <button
            type="button"
            onClick={() => setGlobalRenderMode('3d')}
            className={`px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide transition-colors cursor-pointer ${
              renderMode === '3d'
                ? 'bg-[#C85A32] text-white'
                : 'text-[#6B574E] hover:text-[#2D1E18]'
            }`}
          >
            3B
          </button>
          <button
            type="button"
            onClick={() => setGlobalRenderMode('2d')}
            className={`px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide transition-colors cursor-pointer ${
              renderMode === '2d'
                ? 'bg-[#C85A32] text-white'
                : 'text-[#6B574E] hover:text-[#2D1E18]'
            }`}
          >
            2B
          </button>
        </div>
      )}

      {/* Rock-Steady Native-VSync Floor-Anchored 3D Clay / Video / 2D Stage */}
      <motion.div
        key={
          useProcedural3D
            ? 'procedural-3d-stage'
            : isLargeStage
            ? `${gender}-${poseId}-${side}`
            : 'static-stage'
        }
        role="img"
        aria-label={
          gender === 'male'
            ? 'Erkek egzersiz karakteri'
            : 'Kadın egzersiz karakteri'
        }
        initial={
          isLargeStage
            ? prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 4 }
            : { opacity: isStageVisible ? 1 : 0 }
        }
        animate={
          isStageVisible
            ? { opacity: 1, y: 0 }
            : isLargeStage && !prefersReducedMotion
            ? { opacity: 0, y: 4 }
            : { opacity: 0 }
        }
        transition={springOrReduced(prefersReducedMotion, CHARACTER_SPRING)}
        className="relative z-10 w-full h-full"
      >
        <div
          className={`relative w-full h-full ${
            isLeft && !useProcedural3D ? '-scale-x-100' : ''
          }`}
        >
          <div
            ref={stageBoxRef}
            className={`relative w-full h-full origin-bottom ${
              useProcedural3D ? '' : 'drop-shadow-[0_8px_14px_rgba(45,30,24,0.08)]'
            }`}
          >
            {activeMedia?.kind === 'model3d' ? (
              <Suspense fallback={null}>
                <LazyCharacterModel3D
                  asset={activeMedia}
                  poseId={poseId}
                  animateMode={animateMode}
                  targetReps={targetReps}
                  totalDurationSec={totalDurationSec}
                  remainingSec={remainingSec}
                  replayTrigger={replayTrigger}
                  prefersReducedMotion={Boolean(prefersReducedMotion)}
                  onPlaybackStatusChange={handleExternalMediaStatus}
                  onFallback={() => handleMediaFallback('model3d')}
                />
              </Suspense>
            ) : activeMedia?.kind === 'video' ? (
              <CharacterVideoPlayer
                asset={activeMedia}
                animateMode={animateMode}
                targetReps={targetReps}
                totalDurationSec={totalDurationSec}
                remainingSec={remainingSec}
                replayTrigger={replayTrigger}
                prefersReducedMotion={Boolean(prefersReducedMotion)}
                onPlaybackStatusChange={handleExternalMediaStatus}
                onFallback={() => handleMediaFallback('video')}
              />
            ) : useProcedural3D ? (
              <Suspense fallback={null}>
                <LazyProceduralCharacter3D
                  gender={gender}
                  poseId={poseId}
                  side={side}
                  animateMode={animateMode}
                  targetReps={targetReps}
                  totalDurationSec={totalDurationSec}
                  remainingSec={remainingSec}
                  replayTrigger={replayTrigger}
                  prefersReducedMotion={Boolean(prefersReducedMotion)}
                  onPlaybackStatusChange={handleExternalMediaStatus}
                  onStepIndexChange={setActivePrimaryDotIdx}
                  onFallback={handleProcedural3DFallback}
                />
              </Suspense>
            ) : isFramerSequenceMode ? (
              <canvas
                ref={canvasRef}
                aria-hidden="true"
                className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[150%] h-[112%] pointer-events-none"
              />
            ) : (
              (() => {
                const calibratedHeight = getFrameHeightPct(gender, poseId, baseKey);
                const offsetX = getCalibratedFrameOffsetX(gender, poseId, baseKey);
                return (
                  <AnimatePresence initial={false}>
                    <motion.img
                      key={`${gender}-${baseKey}`}
                      src={getAssetUrl(gender, baseKey)}
                      alt=""
                      aria-hidden="true"
                      loading="eager"
                      decoding="sync"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={
                        prefersReducedMotion ? REDUCED_FADE_TRANSITION : CROSSFADE_TRANSITION
                      }
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                      style={{
                        ...(offsetX !== 0 && size !== 'thumb'
                          ? { left: `calc(50% + ${offsetX}%)` }
                          : {}),
                        ...(calibratedHeight && size !== 'thumb'
                          ? { height: `${calibratedHeight}%` }
                          : {}),
                        willChange: 'opacity',
                      }}
                      className={`absolute left-1/2 -translate-x-1/2 bottom-0 object-contain object-bottom pointer-events-none ${
                        calibratedHeight && size !== 'thumb'
                          ? 'w-auto max-w-[134%]'
                          : 'max-h-[94%] max-w-[94%] w-auto h-auto'
                      }`}
                    />
                  </AnimatePresence>
                );
              })()
            )}
          </div>

          {/* Subtle Editorial Motion Direction Vector (2D mode only; keeps 3D viewport unobstructed) */}
          {showMotionCues && isSequenceEnabled && sequence && !useProcedural3D && (
            <MotionDirectionCue
              poseId={poseId as ExercisePoseId}
              isSettledHold={isSettledHold}
              compact={size === 'hero'}
            />
          )}
        </div>
      </motion.div>
    </div>
  );

  if (!showMotionCues) {
    return stage;
  }

  const totalStepsCount =
    isSequenceEnabled && useProcedural3D
      ? 3
      : isSequenceEnabled && expandedSeq
      ? expandedSeq.primaryCount
      : 0;
  const activeDotIdx = activePrimaryDotIdx;

  return (
    <div className="flex flex-col items-center select-none">
      {stage}
      {/* Live Breath / Rep / Hold Sync Cue & Step Progress Dots positioned cleanly below the character */}
      <div className="mt-3 min-h-[46px] flex flex-col items-center justify-center gap-1.5 px-2">
        <AnimatePresence mode="wait" initial={false}>
          {cueText && animateMode !== 'idle' && (
            <motion.div
              key={cueText}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -3, scale: 0.98 }}
              transition={springOrReduced(prefersReducedMotion, CUE_SPRING)}
              className="px-4 py-1.5 rounded-full bg-white shadow-xs border border-[#2D1E18]/10 text-center max-w-xs"
            >
              <span className="text-xs font-semibold text-[#C85A32] tabular-nums leading-snug">
                {cueText}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
        {totalStepsCount > 1 && animateMode !== 'idle' && (
          <div className="flex items-center gap-1" aria-hidden="true">
            {Array.from({ length: totalStepsCount }).map((_, idx) => {
              const isActive = idx === activeDotIdx;
              const isPassed = idx < activeDotIdx;
              return (
                <motion.span
                  key={idx}
                  animate={{
                    width: isActive ? 16 : 6,
                    backgroundColor: isActive
                      ? '#C85A32'
                      : isPassed
                      ? '#E89B7C'
                      : '#E6D9D0',
                  }}
                  transition={springOrReduced(prefersReducedMotion, CUE_SPRING)}
                  className="h-1.5 rounded-full"
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
