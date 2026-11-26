export type Gender = 'female' | 'male';

export type BodyRegionId =
  | 'neck-shoulder'
  | 'back-waist'
  | 'chest-arms'
  | 'hip'
  | 'leg-ankle'
  | 'full-body';

export type WeekdayKey = 'Pzt' | 'Sal' | 'Çar' | 'Per' | 'Cum' | 'Cmt' | 'Paz';

export type DurationFilter = 'all' | 'lte5' | '6to10' | 'gt10';

export type ExercisePoseId =
  | 'neck_forward'
  | 'neck_side'
  | 'neck_diagonal'
  | 'shoulder_roll'
  | 'shoulder_open'
  | 'arm_cross'
  | 'tricep_stretch'
  | 'chest_clasp'
  | 'side_bend_seated'
  | 'side_bend_floor'
  | 'cat_cow'
  | 'child_pose'
  | 'cobra'
  | 'seated_twist'
  | 'hip_lunge'
  | 'pigeon_seated'
  | 'butterfly'
  | 'hamstring_seated'
  | 'calf_stretch'
  | 'ankle_circle'
  | 'standing_reach'
  | 'warrior_flow';

export interface ExerciseDefinition {
  id: string;
  name: string;
  regionId: BodyRegionId;
  poseId: ExercisePoseId;
  mode: 'hold' | 'reps';
  defaultDurationSec: number; // per side if bilateral
  defaultReps?: number; // for repetitive movements
  bilateral: boolean;
  seated?: boolean;
  setupText: string;
  prepSteps: [string, string];
  cueFemale: string;
  cueMale: string;
  feelZone: string;
  breathCue: string;
  avoidTip: string;
  holdPrompts: [string, string, string];
}

export interface RoutineMovementItem {
  id: string; // unique instance id within routine/program
  exerciseId: string;
  durationSec: number; // per side if bilateral
  reps?: number;
}

export interface RoutineDefinition {
  id: string;
  name: string;
  regionId: BodyRegionId;
  descriptionFemale: string;
  descriptionMale: string;
  equipment: string; // e.g., "Sandalye gerekir" | "Mat önerilir" | "Ekipman gerekmez"
  recommendedFor: 'both' | 'female' | 'male';
  heroPoseId: ExercisePoseId;
  movements: RoutineMovementItem[];
  isQuickToday?: boolean;
}

export interface CustomProgram {
  id: string;
  name: string;
  movements: RoutineMovementItem[];
  days: WeekdayKey[];
  createdAt: string;
  updatedAt: string;
}

export interface IncompleteSession {
  id: string;
  sourceType: 'routine' | 'program';
  sourceId: string;
  title: string;
  equipment: string;
  gender: Gender;
  movements: RoutineMovementItem[];
  currentIndex: number;
  phase: 'prep' | 'active' | 'side_switch';
  side: 'right' | 'left' | 'none';
  remainingSec: number;
  remainingReps?: number;
  activeElapsedSec: number;
  totalElapsedSec: number;
  completedMovements: number;
  skippedCount: number;
  updatedAt: string;
}

export interface SessionRecord {
  id: string;
  sourceType: 'routine' | 'program';
  sourceId: string;
  title: string;
  dateISO: string; // YYYY-MM-DD
  completedAt: string; // ISO timestamp
  status: 'completed' | 'partial';
  completedMovements: number;
  totalMovements: number;
  skippedCount: number;
  activeSeconds: number;
  totalSeconds: number;
  gender: Gender;
}

export interface ReminderSettings {
  enabled: boolean;
  days: WeekdayKey[];
  time: string; // "08:30"
}

export type VoiceTone = 'calm' | 'soft' | 'energetic';
export type VoiceSpeed = 'slow' | 'normal' | 'fast';

export interface SoundSettings {
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  voiceTone: VoiceTone;
  voiceSpeed: VoiceSpeed;
  breathGuideAudio: boolean;
  voiceCountdown: boolean;
}

export type MainTab = 'today' | 'routines' | 'programs' | 'progress';

export type ScreenRoute =
  | { name: 'tab'; tab: MainTab }
  | { name: 'region_list'; regionId: BodyRegionId }
  | { name: 'routine_detail'; routineId: string; fromTab: MainTab }
  | { name: 'workout'; sessionKey: string }
  | { name: 'summary'; recordId: string }
  | { name: 'add_exercises'; targetProgramId: string | 'new' }
  | { name: 'edit_program'; programId: string | 'new' }
  | { name: 'session_history' }
  | { name: 'profile' }
  | { name: 'select_character' }
  | { name: 'reminder_settings' }
  | { name: 'sound_settings' };

export interface AppState {
  gender: Gender;
  reminder: ReminderSettings;
  sound: SoundSettings;
  programs: CustomProgram[];
  incompleteSession: IncompleteSession | null;
  history: SessionRecord[];
}
