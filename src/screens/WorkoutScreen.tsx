import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ChevronRight,
  Clock,
  LogOut,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  CharacterPlaybackStatus,
  CharacterPose,
  preloadPoseSequence,
} from '../components/CharacterPose';
import { EXERCISE_MAP, PREP_SECONDS, SIDE_SWITCH_SECONDS } from '../data/exercises';
import { IncompleteSession, SessionRecord, SoundSettings } from '../types';
import {
  CHARACTER_CROSSFADE_TRANSITION,
  CHARACTER_SPRING,
  CUE_SPRING,
  GENTLE_SPRING,
  REDUCED_FADE_TRANSITION,
  SHEET_SPRING,
  springOrReduced,
} from '../utils/motion';
import {
  playBreathGuide,
  prefetchCoaching,
  speakCoaching,
  stopCoachingSpeech,
  subscribeSpeaking,
  triggerFeedback,
} from '../utils/audioHaptics';
import {
  formatDurationShort,
  formatTimerMMSS,
  isShortOrEmptySession,
  toLocalDateISO,
} from '../utils/storage';

interface WorkoutScreenProps {
  initialSession: IncompleteSession;
  soundSettings: SoundSettings;
  onToggleSound: () => void;
  onSaveForLater: (session: IncompleteSession) => void;
  onCompleteSession: (record: SessionRecord) => void;
  onDiscardAndExit: () => void;
}

export const WorkoutScreen: React.FC<WorkoutScreenProps> = ({
  initialSession,
  soundSettings,
  onToggleSound,
  onSaveForLater,
  onCompleteSession,
  onDiscardAndExit,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const { soundEnabled, vibrationEnabled, voiceTone, voiceSpeed, breathGuideAudio, voiceCountdown } =
    soundSettings;

  const [session, setSession] = useState<IncompleteSession>(initialSession);
  const [isPaused, setIsPaused] = useState(false);
  const [showExitSheet, setShowExitSheet] = useState(false);
  const [replayTrigger, setReplayTrigger] = useState(0);
  const [livePlaybackRep, setLivePlaybackRep] = useState<number | null>(null);
  const [liveBreathPhase, setLiveBreathPhase] = useState<'inhale' | 'exhale'>('inhale');
  const [livePlaybackPhase, setLivePlaybackPhase] = useState<'moving' | 'holding' | 'done'>('moving');
  const [isCoachSpeaking, setIsCoachSpeaking] = useState(false);

  const soundRef = useRef(soundEnabled);
  const vibRef = useRef(vibrationEnabled);
  const voiceToneRef = useRef(voiceTone);
  const voiceSpeedRef = useRef(voiceSpeed);
  const voiceCountdownRef = useRef(voiceCountdown);
  soundRef.current = soundEnabled;
  vibRef.current = vibrationEnabled;
  voiceToneRef.current = voiceTone;
  voiceSpeedRef.current = voiceSpeed;
  voiceCountdownRef.current = voiceCountdown;

  const sessionRef = useRef(session);
  sessionRef.current = session;
  const hasFinishedRef = useRef(false);
  const spokenBeatsRef = useRef<Set<string>>(new Set());
  const lastBreathSoundRef = useRef<string>('');
  const completedIndicesRef = useRef<Set<number>>(
    new Set(Array.from({ length: Math.max(0, initialSession.completedMovements) }, (_, i) => i))
  );

  const commitSession = (next: IncompleteSession) => {
    sessionRef.current = next;
    setSession(next);
  };

  const currentItem = session.movements[session.currentIndex];
  const currentExercise = currentItem ? EXERCISE_MAP[currentItem.exerciseId] : undefined;
  const nextItem = session.movements[session.currentIndex + 1];
  const nextExercise = nextItem ? EXERCISE_MAP[nextItem.exerciseId] : undefined;

  // Preload active sequence frames during prep and preload next movement
  useEffect(() => {
    if (currentExercise) {
      preloadPoseSequence(session.gender, currentExercise.poseId);
    }
    if (nextExercise) {
      preloadPoseSequence(session.gender, nextExercise.poseId);
    }
  }, [session.gender, currentExercise, nextExercise]);

  // Auto-pause on tab hide / screen lock / window blur
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) {
        setIsPaused(true);
      }
    };
    const handleBlur = () => {
      setIsPaused(true);
    };
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('blur', handleBlur);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('blur', handleBlur);
    };
  }, []);

  // Subscribe to live voice coach speaking state for subtle animated bars
  useEffect(() => {
    const unsub = subscribeSpeaking(setIsCoachSpeaking);
    return () => {
      unsub();
      stopCoachingSpeech();
    };
  }, []);

  // Stop speech cleanly on pause, mute, or exit sheet
  useEffect(() => {
    if (isPaused || showExitSheet || !soundEnabled) {
      stopCoachingSpeech();
    }
  }, [isPaused, showExitSheet, soundEnabled]);

  // Proactively prefetch upcoming Turkish studio TTS clips for instant zero-latency coaching
  useEffect(() => {
    if (!soundEnabled || !currentExercise) return;
    const cue = session.gender === 'male' ? currentExercise.cueMale : currentExercise.cueFemale;
    const lines: string[] = [
      `${currentExercise.name}. ${currentExercise.setupText}`,
      cue,
      currentExercise.holdPrompts[0],
      currentExercise.holdPrompts[1],
    ];
    if (currentExercise.bilateral) {
      lines.push('Sağ taraf tamamlandı. Derin bir nefes al ve sol taraf için hazırlan.');
      lines.push(`Sol tarafa geçiyoruz. ${cue}`);
    }
    if (voiceCountdown) {
      lines.push('Üç', 'İki', 'Bir');
    }
    if (nextExercise) {
      lines.push(`${nextExercise.name}. ${nextExercise.setupText}`);
    }
    prefetchCoaching(lines, soundEnabled, {
      gender: session.gender,
      voiceTone,
    });
  }, [
    currentExercise,
    nextExercise,
    session.gender,
    soundEnabled,
    voiceTone,
    voiceCountdown,
  ]);

  // Speak calm Turkish coaching intro on phase / movement / side transitions
  useEffect(() => {
    if (isPaused || showExitSheet || !soundEnabled || !currentExercise) return;
    const cue = session.gender === 'male' ? currentExercise.cueMale : currentExercise.cueFemale;
    const timer = window.setTimeout(() => {
      if (session.phase === 'prep') {
        speakCoaching(`${currentExercise.name}. ${currentExercise.setupText}`, soundRef.current, {
          gender: session.gender,
          voiceTone: voiceToneRef.current,
          voiceSpeed: voiceSpeedRef.current,
        });
      } else if (session.phase === 'side_switch') {
        speakCoaching(
          'Sağ taraf tamamlandı. Derin bir nefes al ve sol taraf için hazırlan.',
          soundRef.current,
          {
            gender: session.gender,
            voiceTone: voiceToneRef.current,
            voiceSpeed: voiceSpeedRef.current,
          }
        );
      } else if (session.phase === 'active') {
        const prefix =
          currentExercise.bilateral && session.side === 'left'
            ? 'Sol tarafa geçiyoruz. '
            : '';
        speakCoaching(`${prefix}${cue}`, soundRef.current, {
          gender: session.gender,
          voiceTone: voiceToneRef.current,
          voiceSpeed: voiceSpeedRef.current,
        });
      }
    }, 240);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session.currentIndex, session.phase, session.side, isPaused, showExitSheet, soundEnabled]);

  // Multi-beat live coaching during active holds (posture check, mid-hold release, calm 3-2-1 countdown)
  useEffect(() => {
    if (
      isPaused ||
      showExitSheet ||
      !soundEnabled ||
      session.phase !== 'active' ||
      !currentExercise ||
      !currentItem
    ) {
      return;
    }

    const baseKey = `${session.currentIndex}-${session.side}`;
    const speakOpts = {
      gender: session.gender,
      voiceTone: voiceToneRef.current,
      voiceSpeed: voiceSpeedRef.current,
      interrupt: false,
    };

    // 1) Calm spoken 3, 2, 1 transition countdown
    if (voiceCountdown && session.remainingSec >= 1 && session.remainingSec <= 3) {
      const cdKey = `${baseKey}-cd-${session.remainingSec}`;
      if (!spokenBeatsRef.current.has(cdKey)) {
        spokenBeatsRef.current.add(cdKey);
        const word =
          session.remainingSec === 3 ? 'Üç' : session.remainingSec === 2 ? 'İki' : 'Bir';
        speakCoaching(word, soundRef.current, {
          ...speakOpts,
          interrupt: true,
        });
      }
      return;
    }

    if (currentExercise.mode !== 'hold') return;

    // 2) Early alignment check on longer holds (>= 34s)
    if (currentItem.durationSec >= 34) {
      const alignSec = Math.floor(currentItem.durationSec * 0.68);
      const alignKey = `${baseKey}-align`;
      if (session.remainingSec === alignSec && !spokenBeatsRef.current.has(alignKey)) {
        spokenBeatsRef.current.add(alignKey);
        speakCoaching(currentExercise.holdPrompts[0], soundRef.current, speakOpts);
        return;
      }
    }

    // 3) Mid-hold deepening breath cue (>= 22s)
    if (currentItem.durationSec >= 22) {
      const midSec = Math.floor(currentItem.durationSec * 0.42);
      const midKey = `${baseKey}-mid`;
      if (session.remainingSec === midSec && !spokenBeatsRef.current.has(midKey)) {
        spokenBeatsRef.current.add(midKey);
        speakCoaching(currentExercise.holdPrompts[1], soundRef.current, speakOpts);
      }
    }
  }, [
    session.remainingSec,
    session.phase,
    session.currentIndex,
    session.side,
    session.gender,
    isPaused,
    showExitSheet,
    soundEnabled,
    voiceCountdown,
    currentExercise,
    currentItem,
  ]);

  // Soft harmonic breath soundscape synced cleanly to the character's 4s inhale / 4s exhale chest rhythm
  useEffect(() => {
    if (
      isPaused ||
      showExitSheet ||
      !soundEnabled ||
      !breathGuideAudio ||
      session.phase !== 'active' ||
      livePlaybackPhase !== 'holding' ||
      session.remainingSec <= 4
    ) {
      return;
    }
    const breathKey = `${session.currentIndex}-${session.side}-${liveBreathPhase}-${Math.floor(
      session.remainingSec / 3
    )}`;
    if (lastBreathSoundRef.current === breathKey) return;
    lastBreathSoundRef.current = breathKey;
    playBreathGuide(liveBreathPhase, true);
  }, [
    liveBreathPhase,
    livePlaybackPhase,
    session.phase,
    session.currentIndex,
    session.side,
    session.remainingSec,
    isPaused,
    showExitSheet,
    soundEnabled,
    breathGuideAudio,
  ]);

  const finishWorkout = (finalSession: IncompleteSession, forcedPartial = false) => {
    if (hasFinishedRef.current) return;
    hasFinishedRef.current = true;

    const isPartial =
      forcedPartial ||
      finalSession.skippedCount > 0 ||
      finalSession.completedMovements < finalSession.movements.length;

    stopCoachingSpeech();
    triggerFeedback('complete', soundRef.current, vibRef.current);
    if (soundRef.current) {
      window.setTimeout(() => {
        speakCoaching(
          isPartial
            ? 'Seans sonlandırıldı. Kendine ayırdığın bu güzel zaman için tebrikler.'
            : 'Harika iş çıkardın. Tüm hareketleri başarıyla tamamladın, bedenine çok iyi baktın.',
          true,
          {
            gender: finalSession.gender,
            voiceTone: voiceToneRef.current,
            voiceSpeed: voiceSpeedRef.current,
          }
        );
      }, 420);
    }

    const record: SessionRecord = {
      id: `rec-${Date.now()}`,
      sourceType: finalSession.sourceType,
      sourceId: finalSession.sourceId,
      title: finalSession.title,
      dateISO: toLocalDateISO(),
      completedAt: new Date().toISOString(),
      status: isPartial ? 'partial' : 'completed',
      completedMovements: finalSession.completedMovements,
      totalMovements: finalSession.movements.length,
      skippedCount: finalSession.skippedCount,
      activeSeconds: finalSession.activeElapsedSec,
      totalSeconds: Math.max(finalSession.activeElapsedSec, finalSession.totalElapsedSec),
      gender: finalSession.gender,
    };
    onCompleteSession(record);
  };

  // Main 1-second timer loop (pure state transitions, zero side-effects inside updaters)
  useEffect(() => {
    if (isPaused || showExitSheet) return;

    const timer = window.setInterval(() => {
      if (hasFinishedRef.current) return;
      const prev = sessionRef.current;
      const item = prev.movements[prev.currentIndex];
      const ex = item ? EXERCISE_MAP[item.exerciseId] : undefined;
      if (!item || !ex) return;

      const nextRemaining = prev.remainingSec - 1;
      const isActivePhase = prev.phase === 'active';
      const newActiveElapsed = isActivePhase ? prev.activeElapsedSec + 1 : prev.activeElapsedSec;
      const newTotalElapsed = prev.totalElapsedSec + 1;

      if (nextRemaining > 0 && nextRemaining <= 3) {
        // Avoid overlapping beep tone with spoken "3, 2, 1" during active phase
        const playToneTick = !(isActivePhase && voiceCountdownRef.current);
        triggerFeedback('tick', soundRef.current && playToneTick, vibRef.current);
      }

      if (nextRemaining > 0) {
        let nextReps = prev.remainingReps;
        if (isActivePhase && ex.mode === 'reps') {
          const totalReps = item.reps ?? ex.defaultReps ?? 10;
          const ratio = nextRemaining / Math.max(1, item.durationSec);
          nextReps = Math.max(1, Math.ceil(totalReps * ratio));
        }
        commitSession({
          ...prev,
          remainingSec: nextRemaining,
          remainingReps: nextReps,
          activeElapsedSec: newActiveElapsed,
          totalElapsedSec: newTotalElapsed,
          updatedAt: new Date().toISOString(),
        });
        return;
      }

      // Phase finished (remainingSec reached 0)
      if (prev.phase === 'prep') {
        triggerFeedback('start', soundRef.current, vibRef.current);
        commitSession({
          ...prev,
          phase: 'active',
          side: ex.bilateral ? 'right' : 'none',
          remainingSec: item.durationSec,
          remainingReps: ex.mode === 'reps' ? (item.reps ?? ex.defaultReps ?? 10) : undefined,
          activeElapsedSec: newActiveElapsed,
          totalElapsedSec: newTotalElapsed,
          updatedAt: new Date().toISOString(),
        });
        return;
      }

      if (prev.phase === 'side_switch') {
        triggerFeedback('start', soundRef.current, vibRef.current);
        commitSession({
          ...prev,
          phase: 'active',
          side: 'left',
          remainingSec: item.durationSec,
          remainingReps: ex.mode === 'reps' ? (item.reps ?? ex.defaultReps ?? 10) : undefined,
          activeElapsedSec: newActiveElapsed,
          totalElapsedSec: newTotalElapsed,
          updatedAt: new Date().toISOString(),
        });
        return;
      }

      if (ex.bilateral && prev.side === 'right') {
        triggerFeedback('side_switch', soundRef.current, vibRef.current);
        commitSession({
          ...prev,
          phase: 'side_switch',
          side: 'left',
          remainingSec: SIDE_SWITCH_SECONDS,
          activeElapsedSec: newActiveElapsed,
          totalElapsedSec: newTotalElapsed,
          updatedAt: new Date().toISOString(),
        });
        return;
      }

      completedIndicesRef.current.add(prev.currentIndex);
      const updatedCompleted = Math.min(
        prev.movements.length,
        Math.max(prev.completedMovements, completedIndicesRef.current.size)
      );
      const nextIndex = prev.currentIndex + 1;

      if (nextIndex >= prev.movements.length) {
        const finalState: IncompleteSession = {
          ...prev,
          completedMovements: updatedCompleted,
          activeElapsedSec: newActiveElapsed,
          totalElapsedSec: newTotalElapsed,
        };
        commitSession(finalState);
        finishWorkout(finalState, false);
        return;
      }

      triggerFeedback('side_switch', soundRef.current, vibRef.current);
      commitSession({
        ...prev,
        currentIndex: nextIndex,
        phase: 'prep',
        side: 'none',
        remainingSec: PREP_SECONDS,
        remainingReps: undefined,
        completedMovements: updatedCompleted,
        activeElapsedSec: newActiveElapsed,
        totalElapsedSec: newTotalElapsed,
        updatedAt: new Date().toISOString(),
      });
    }, 1000);

    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPaused, showExitSheet]);

  const handleSkipPrep = () => {
    const prev = sessionRef.current;
    const item = prev.movements[prev.currentIndex];
    const ex = item ? EXERCISE_MAP[item.exerciseId] : undefined;
    if (!item || !ex) return;
    setIsPaused(false);
    triggerFeedback('start', soundRef.current, vibRef.current);
    commitSession({
      ...prev,
      phase: 'active',
      side: ex.bilateral ? 'right' : 'none',
      remainingSec: item.durationSec,
      remainingReps: ex.mode === 'reps' ? (item.reps ?? ex.defaultReps ?? 4) : undefined,
    });
  };

  const handleSkipSideSwitchOnly = () => {
    const prev = sessionRef.current;
    const item = prev.movements[prev.currentIndex];
    const ex = item ? EXERCISE_MAP[item.exerciseId] : undefined;
    if (!item || !ex) return;
    setIsPaused(false);
    triggerFeedback('start', soundRef.current, vibRef.current);
    commitSession({
      ...prev,
      phase: 'active',
      side: 'left',
      remainingSec: item.durationSec,
      remainingReps: ex.mode === 'reps' ? (item.reps ?? ex.defaultReps ?? 4) : undefined,
    });
  };

  const handleNextMovement = () => {
    if (hasFinishedRef.current) return;
    const prev = sessionRef.current;
    const nextSkipped = prev.skippedCount + 1;
    const nextIndex = prev.currentIndex + 1;
    setIsPaused(false);
    setLivePlaybackRep(null);
    if (nextIndex >= prev.movements.length) {
      const finalState: IncompleteSession = {
        ...prev,
        skippedCount: nextSkipped,
      };
      commitSession(finalState);
      finishWorkout(finalState, true);
      return;
    }
    commitSession({
      ...prev,
      currentIndex: nextIndex,
      phase: 'prep',
      side: 'none',
      remainingSec: PREP_SECONDS,
      remainingReps: undefined,
      skippedCount: nextSkipped,
    });
  };

  const handlePreviousMovement = () => {
    const prev = sessionRef.current;
    const item = prev.movements[prev.currentIndex];
    const ex = item ? EXERCISE_MAP[item.exerciseId] : undefined;
    if (!item || !ex) return;

    setIsPaused(false);
    setLivePlaybackRep(null);
    if (prev.currentIndex === 0) {
      setReplayTrigger((k) => k + 1);
      commitSession({
        ...prev,
        phase: 'active',
        side: ex.bilateral ? 'right' : 'none',
        remainingSec: item.durationSec,
        remainingReps: ex.mode === 'reps' ? (item.reps ?? ex.defaultReps ?? 10) : undefined,
      });
      return;
    }
    const targetIndex = prev.currentIndex - 1;
    const targetItem = prev.movements[targetIndex];
    const targetEx = EXERCISE_MAP[targetItem.exerciseId];
    setReplayTrigger((k) => k + 1);
    commitSession({
      ...prev,
      currentIndex: targetIndex,
      phase: 'active',
      side: targetEx?.bilateral ? 'right' : 'none',
      remainingSec: targetItem.durationSec,
      remainingReps:
        targetEx?.mode === 'reps' ? (targetItem.reps ?? targetEx.defaultReps ?? 10) : undefined,
    });
  };

  // Keyboard shortcuts for desktop accessibility
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Escape') {
        e.preventDefault();
        setShowExitSheet((open) => {
          const next = !open;
          if (next) setIsPaused(true);
          else setIsPaused(false);
          return next;
        });
        return;
      }
      if (showExitSheet) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setIsPaused((p) => !p);
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        handleNextMovement();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        handlePreviousMovement();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showExitSheet]);

  if (!currentItem || !currentExercise) {
    return null;
  }

  const handleExitButton = () => {
    setIsPaused(true);
    setShowExitSheet(true);
  };

  const handleSaveForLater = () => {
    onSaveForLater({
      ...sessionRef.current,
      updatedAt: new Date().toISOString(),
    });
  };

  const handleDiscardWithoutSaving = () => {
    if (hasFinishedRef.current) return;
    hasFinishedRef.current = true;
    stopCoachingSpeech();
    onDiscardAndExit();
  };

  const handleSavePartialSession = () => {
    finishWorkout(sessionRef.current, true);
  };

  const isLowProgressExit = isShortOrEmptySession(
    session.completedMovements,
    session.activeElapsedSec
  );

  const coachingCue =
    session.gender === 'male' ? currentExercise.cueMale : currentExercise.cueFemale;

  const phaseTotalSec =
    session.phase === 'prep'
      ? PREP_SECONDS
      : session.phase === 'side_switch'
      ? SIDE_SWITCH_SECONDS
      : currentItem.durationSec;

  const phaseProgressPct = Math.min(
    100,
    Math.max(0, ((phaseTotalSec - session.remainingSec) / Math.max(1, phaseTotalSec)) * 100)
  );

  // Progressive physiotherapist narration that evolves calmly across the movement duration
  const activeNarrationText = (() => {
    if (phaseProgressPct < 28) return coachingCue;
    if (phaseProgressPct < 56) return currentExercise.holdPrompts[0];
    if (phaseProgressPct < 82) return currentExercise.holdPrompts[1];
    return currentExercise.holdPrompts[2];
  })();

  return (
    <div className="min-h-dvh bg-[#FCFBF9] flex flex-col justify-between px-4 sm:px-6 pt-4 pb-6 max-w-2xl mx-auto relative">
      {/* Top Progress Header */}
      <header>
        <div className="flex items-center justify-between mb-3">
          <button
            type="button"
            onClick={handleExitButton}
            aria-label="Seans menüsü"
            className="w-11 h-11 -ml-2 flex items-center justify-center rounded-xl text-[#2D1E18] hover:bg-[#FAF4EE] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <span className="text-sm font-bold text-[#2D1E18] tabular-nums">
            Hareket {session.currentIndex + 1} / {session.movements.length}
          </span>
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Sesi kapat' : 'Sesi aç'}
            className="w-11 h-11 -mr-2 flex items-center justify-center rounded-xl text-[#6B574E] hover:text-[#2D1E18] hover:bg-[#FAF4EE] transition-colors cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </button>
        </div>

        {/* Segmented Progress Bar */}
        <div
          className="grid gap-1.5"
          style={{ gridTemplateColumns: `repeat(${session.movements.length}, minmax(0, 1fr))` }}
        >
          {session.movements.map((m, idx) => (
            <div
              key={m.id}
              className={`h-1.5 rounded-full transition-colors ${
                idx <= session.currentIndex ? 'bg-[#C85A32]' : 'bg-[#F2E5DC]'
              }`}
            />
          ))}
        </div>
      </header>

      {/* Center Stage with Persistent Overlapping Framer Motion Character Cross-Fade */}
      <main className="flex-1 flex flex-col items-center justify-center text-center py-4">
        {/* Phase Header & Movement Title */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`hdr-${session.currentIndex}-${session.phase}-${session.side}`}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={springOrReduced(prefersReducedMotion, CUE_SPRING)}
            className="flex flex-col items-center"
          >
            {session.phase === 'prep' ? (
              <>
                <div className="flex flex-wrap items-center justify-center gap-2 mb-2">
                  <span className="px-3.5 py-1 rounded-full bg-[#E3EEEC] text-xs font-bold text-[#2D1E18]">
                    Hazırlık
                  </span>
                  <span className="px-3.5 py-1 rounded-full bg-[#FAF4EE] text-xs font-semibold text-[#6B574E] tabular-nums">
                    {currentExercise.mode === 'reps'
                      ? `${currentItem.reps ?? currentExercise.defaultReps ?? 4} yavaş tekrar`
                      : `${currentItem.durationSec} sn sabit dur`}
                  </span>
                  {currentExercise.bilateral && (
                    <span className="px-3.5 py-1 rounded-full bg-[#F9EAE4] text-xs font-semibold text-[#2D1E18]">
                      Sağ taraf ile başla
                    </span>
                  )}
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#2D1E18] tracking-tight">
                  {currentExercise.name}
                </h1>
              </>
            ) : session.phase === 'side_switch' ? (
              <>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#2D1E18] tracking-tight">
                  {currentExercise.name}
                </h1>
                <span className="mt-2 px-4 py-1.5 rounded-full bg-[#F9EAE4] text-sm font-bold text-[#2D1E18]">
                  Taraf değiştir
                </span>
              </>
            ) : (
              <>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#2D1E18] tracking-tight">
                  {currentExercise.name}
                </h1>
                <div className="mt-2 min-h-[28px] flex flex-wrap items-center justify-center gap-2">
                  {currentExercise.bilateral && (
                    <span className="px-4 py-1 rounded-full bg-[#F9EAE4] text-xs font-bold text-[#2D1E18]">
                      {session.side === 'left' ? 'Sol taraf' : 'Sağ taraf'}
                    </span>
                  )}
                  {currentExercise.mode === 'reps' && session.remainingReps !== undefined ? (
                    <span className="px-4 py-1 rounded-full bg-[#E3EEEC] text-xs font-bold text-[#2D1E18] tabular-nums">
                      {(() => {
                        const total = currentItem.reps ?? currentExercise.defaultReps ?? 10;
                        const remaining =
                          livePlaybackRep !== null
                            ? Math.max(1, total - livePlaybackRep + 1)
                            : session.remainingReps;
                        return `Kalan tekrar: ${remaining} / ${total}`;
                      })()}
                    </span>
                  ) : (
                    <span className="px-4 py-1 rounded-full bg-[#E3EEEC] text-xs font-bold text-[#2D1E18] tabular-nums">
                      Sabit dur · {session.remainingSec} sn
                    </span>
                  )}
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Overlapping Character Cross-Fade Stage (zero blank gap between poses, phases & sides) */}
        <div
          className={`relative my-2 w-full flex items-center justify-center transition-[height] duration-300 ${
            session.phase === 'active'
              ? 'h-[350px] sm:h-[384px]'
              : session.phase === 'prep'
              ? 'h-[288px] sm:h-[320px]'
              : 'h-[244px] sm:h-[276px]'
          }`}
        >
          <AnimatePresence initial={false}>
            <motion.div
              key={`char-${session.currentIndex}-${session.phase}-${session.side}-${session.gender}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: session.phase === 'active' && isPaused ? 0.45 : 1 }}
              exit={{ opacity: 0 }}
              transition={
                prefersReducedMotion ? REDUCED_FADE_TRANSITION : CHARACTER_CROSSFADE_TRANSITION
              }
              style={{ willChange: 'opacity' }}
              className="absolute inset-0 flex items-center justify-center"
            >
              {session.phase === 'prep' ? (
                <CharacterPose
                  gender={session.gender}
                  poseId={currentExercise.poseId}
                  side={currentExercise.bilateral ? 'right' : 'none'}
                  archColor="petrol"
                  size="hero"
                  showMotionCues
                  animateMode={isPaused ? 'paused' : 'preview'}
                />
              ) : session.phase === 'side_switch' ? (
                <CharacterPose
                  gender={session.gender}
                  poseId={currentExercise.seated ? 'seated_neutral' : 'neutral'}
                  archColor="petrol"
                  size="hero"
                />
              ) : (
                <CharacterPose
                  gender={session.gender}
                  poseId={currentExercise.poseId}
                  side={session.side}
                  archColor="peach"
                  size="workout"
                  showMotionCues
                  targetReps={
                    currentExercise.mode === 'reps'
                      ? (currentItem.reps ?? currentExercise.defaultReps ?? 10)
                      : undefined
                  }
                  totalDurationSec={currentItem.durationSec}
                  remainingSec={session.remainingSec}
                  replayTrigger={replayTrigger}
                  onPlaybackStatusChange={(st: CharacterPlaybackStatus) => {
                    if (st.currentRep !== undefined) {
                      setLivePlaybackRep(st.currentRep);
                    }
                    if (st.breathPhase) {
                      setLiveBreathPhase(st.breathPhase);
                    }
                    setLivePlaybackPhase(st.phase);
                  }}
                  animateMode={
                    isPaused ? 'paused' : currentExercise.mode === 'reps' ? 'reps' : 'hold'
                  }
                />
              )}
            </motion.div>
          </AnimatePresence>

          <AnimatePresence>
            {session.phase === 'active' && isPaused && (
              <motion.button
                type="button"
                onClick={() => setIsPaused(false)}
                aria-label="Egzersize devam et"
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.88 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                transition={springOrReduced(prefersReducedMotion, SHEET_SPRING)}
                className="absolute inset-0 m-auto w-20 h-20 rounded-full bg-[#C85A32]/90 text-white flex items-center justify-center shadow-lg cursor-pointer z-30"
              >
                <Play className="w-8 h-8 fill-current ml-0.5" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Phase-Specific Timer, Briefing & Coaching Panel */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`body-${session.currentIndex}-${session.phase}-${session.side}`}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={springOrReduced(prefersReducedMotion, GENTLE_SPRING)}
            className="w-full flex flex-col items-center"
          >
            {session.phase === 'prep' ? (
              <>
                {/* Structured Pre-Movement Briefing Card */}
                <div className="w-full max-w-md rounded-2xl bg-[#FAF4EE] border border-[#2D1E18]/8 px-4 py-3.5 text-left mb-3 space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#C85A32]">
                    Harekete başlamadan önce
                  </p>
                  <p className="text-xs sm:text-sm text-[#2D1E18] leading-relaxed">
                    <span className="font-bold">Duruş: </span>
                    {currentExercise.setupText}
                  </p>
                  <ol className="space-y-1.5 pt-0.5">
                    {currentExercise.prepSteps.map((step, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#6B574E] leading-relaxed"
                      >
                        <span className="w-5 h-5 rounded-full bg-white border border-[#2D1E18]/10 text-[#C85A32] font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                  <div className="pt-2 mt-1 border-t border-[#2D1E18]/8 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] sm:text-xs">
                    <p className="text-[#2D1E18]/85 leading-snug">
                      <span className="font-bold text-[#2E6F68]">Hissedeceğin bölge: </span>
                      {currentExercise.feelZone}
                    </p>
                    <p className="text-[#6B574E] leading-snug">
                      <span className="font-bold text-[#C85A32]">Dikkat: </span>
                      {currentExercise.avoidTip}
                    </p>
                  </div>
                </div>

                <p className="text-xs font-medium text-[#6B574E] mb-0.5">
                  {isPaused ? 'Okumak için duraklatıldı' : 'Başlamaya kalan'}
                </p>
                <div className="text-4xl sm:text-5xl font-extrabold text-[#2D1E18] tabular-nums tracking-tight mb-3">
                  {formatTimerMMSS(session.remainingSec)}
                </div>

                <div className="w-full max-w-md flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setIsPaused((p) => !p)}
                    className="flex-1 h-12 rounded-2xl bg-[#FAF4EE] hover:bg-[#F2E5DC] text-[#2D1E18] font-semibold text-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {isPaused ? (
                      <>
                        <Play className="w-4 h-4 fill-current" />
                        <span>Devam et</span>
                      </>
                    ) : (
                      <>
                        <Pause className="w-4 h-4" />
                        <span>Duraklat ve oku</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleSkipPrep}
                    className="flex-1 h-12 rounded-2xl bg-[#C85A32] hover:bg-[#B34B26] text-white font-bold text-sm sm:text-base transition-colors cursor-pointer shadow-xs"
                  >
                    Hazırım, Başla
                  </button>
                </div>
              </>
            ) : session.phase === 'side_switch' ? (
              <>
                <p className="text-sm font-medium text-[#6B574E] mb-1">
                  Nefes al ve sol taraf için hazırlan
                </p>
                <div className="text-5xl sm:text-6xl font-extrabold text-[#2D1E18] tabular-nums tracking-tight mb-3">
                  {formatTimerMMSS(session.remainingSec)}
                </div>

                <p className="text-xs sm:text-sm text-[#6B574E] max-w-md px-3 mb-4 leading-relaxed">
                  {coachingCue}
                </p>

                <button
                  type="button"
                  onClick={handleSkipSideSwitchOnly}
                  className="w-full max-w-xs h-12 rounded-2xl bg-[#C85A32] hover:bg-[#B34B26] text-white font-bold text-base transition-colors cursor-pointer"
                >
                  Sol Tarafa Başla
                </button>
              </>
            ) : (
              <>
                {/* Big Timer + Sleek Spring Phase Progress Bar */}
                <div className="mt-1 w-full max-w-[220px] flex flex-col items-center">
                  <div className="text-5xl sm:text-6xl font-extrabold text-[#2D1E18] tabular-nums tracking-tight">
                    {formatTimerMMSS(session.remainingSec)}
                  </div>
                  <div className="w-full h-1.5 bg-[#F2E5DC] rounded-full overflow-hidden mt-2">
                    <motion.div
                      className="h-full bg-[#C85A32] rounded-full"
                      initial={false}
                      animate={{ width: `${phaseProgressPct}%` }}
                      transition={springOrReduced(prefersReducedMotion, GENTLE_SPRING)}
                    />
                  </div>
                </div>

                {/* Live Breathing & Progressive Coach Narration Card */}
                <div className="w-full max-w-md mt-3 rounded-2xl bg-[#FAF4EE]/95 border border-[#2D1E18]/8 px-4 py-3 text-left">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2 min-w-0">
                      <motion.span
                        aria-hidden="true"
                        animate={{
                          scale: prefersReducedMotion
                            ? 1
                            : liveBreathPhase === 'inhale'
                            ? 1.18
                            : 0.86,
                          backgroundColor: liveBreathPhase === 'inhale' ? '#C85A32' : '#2E6F68',
                        }}
                        transition={springOrReduced(prefersReducedMotion, CHARACTER_SPRING)}
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                      />
                      <span className="text-[11px] font-bold uppercase tracking-wide text-[#2D1E18]/75 truncate">
                        {currentExercise.mode === 'hold' && livePlaybackPhase === 'holding'
                          ? liveBreathPhase === 'inhale'
                            ? 'Derin nefes al · 4 sn'
                            : 'Yavaşça nefes ver · 4 sn'
                          : currentExercise.mode === 'reps'
                          ? 'Akıcı nefes ritmi'
                          : 'Pozisyona yerleş'}
                      </span>
                      {isCoachSpeaking && (
                        <span className="inline-flex items-end gap-0.5 h-3 ml-0.5" aria-label="Koç konuşuyor">
                          <span className="w-0.5 h-2 rounded-full bg-[#C85A32] animate-pulse" />
                          <span className="w-0.5 h-3 rounded-full bg-[#C85A32] animate-pulse [animation-delay:120ms]" />
                          <span className="w-0.5 h-1.5 rounded-full bg-[#C85A32] animate-pulse [animation-delay:240ms]" />
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        speakCoaching(activeNarrationText, true, {
                          gender: session.gender,
                          voiceTone,
                          voiceSpeed,
                          interrupt: true,
                        })
                      }
                      aria-label="Yönlendirmeyi tekrar dinle"
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-bold text-[#C85A32] hover:bg-[#F9EAE4] transition-colors shrink-0 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Dinle</span>
                    </button>
                  </div>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.p
                      key={activeNarrationText}
                      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -3 }}
                      transition={springOrReduced(prefersReducedMotion, CUE_SPRING)}
                      className="text-sm text-[#2D1E18] leading-relaxed font-medium"
                    >
                      {activeNarrationText}
                    </motion.p>
                  </AnimatePresence>
                  <div className="flex items-center justify-between gap-2 mt-1.5 pt-1.5 border-t border-[#2D1E18]/6 text-[11px]">
                    <span className="text-[#6B574E] truncate">{currentExercise.breathCue}</span>
                    <span className="font-semibold text-[#2E6F68] shrink-0">
                      {currentExercise.feelZone.split(' ve ')[0]}
                    </span>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Controls */}
      {session.phase === 'active' && (
        <footer className="space-y-4">
          {isPaused ? (
            <button
              type="button"
              onClick={() => setIsPaused(false)}
              className="w-full h-13 rounded-2xl bg-[#C85A32] hover:bg-[#B34B26] text-white font-bold text-base flex items-center justify-center gap-2 shadow-md cursor-pointer"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Devam et</span>
            </button>
          ) : (
            <div className="flex items-center justify-center gap-6">
              <button
                type="button"
                onClick={handlePreviousMovement}
                aria-label="Önceki hareket"
                className="w-13 h-13 rounded-full bg-[#FAF4EE] hover:bg-[#F9EAE4] text-[#2D1E18] flex items-center justify-center transition-colors cursor-pointer"
              >
                <SkipBack className="w-5 h-5 fill-current" />
              </button>

              <button
                type="button"
                onClick={() => setIsPaused(true)}
                aria-label="Duraklat"
                className="w-16 h-16 rounded-full bg-[#C85A32] hover:bg-[#B34B26] text-white flex items-center justify-center shadow-md active:scale-95 transition-all cursor-pointer"
              >
                <Pause className="w-7 h-7 fill-current" />
              </button>

              <button
                type="button"
                onClick={handleNextMovement}
                aria-label="Sonraki hareket"
                className="w-13 h-13 rounded-full bg-[#FAF4EE] hover:bg-[#F9EAE4] text-[#2D1E18] flex items-center justify-center transition-colors cursor-pointer"
              >
                <SkipForward className="w-5 h-5 fill-current" />
              </button>
            </div>
          )}

          {/* Next Up Preview Card */}
          {nextExercise && (
            <button
              type="button"
              onClick={handleNextMovement}
              className="w-full flex items-center justify-between gap-3 p-2.5 pr-4 rounded-2xl bg-[#FAF4EE] hover:bg-[#F9EAE4] transition-colors text-left cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-11 h-11 rounded-xl bg-white flex items-center justify-center shrink-0 overflow-hidden">
                  <AnimatePresence initial={false}>
                    <motion.div
                      key={`next-${session.gender}-${nextExercise.poseId}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={
                        prefersReducedMotion
                          ? REDUCED_FADE_TRANSITION
                          : CHARACTER_CROSSFADE_TRANSITION
                      }
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <CharacterPose
                        gender={session.gender}
                        poseId={nextExercise.poseId}
                        archColor="none"
                        size="thumb"
                        className="w-10 h-10"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-[#C85A32]">Sıradaki</p>
                  <p className="text-sm font-bold text-[#2D1E18] truncate">{nextExercise.name}</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#6B574E] shrink-0" />
            </button>
          )}
        </footer>
      )}

      {/* Exit Confirmation Sheet ("Seanstan çıkmak istiyor musun?") */}
      <AnimatePresence>
        {showExitSheet && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={REDUCED_FADE_TRANSITION}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#2D1E18]/50 backdrop-blur-xs"
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.97 }}
              transition={springOrReduced(prefersReducedMotion, SHEET_SPRING)}
              className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl"
            >
              <div className="w-10 h-1.5 bg-[#2D1E18]/15 rounded-full mx-auto mb-4 sm:hidden" />
              <h2 className="text-xl font-bold text-[#2D1E18] text-center text-balance">
                Seanstan çıkmak istiyor musun?
              </h2>
              <p className="text-xs font-medium text-[#6B574E] text-center mt-1.5 tabular-nums">
                {session.completedMovements}/{session.movements.length} hareket tamamlandı ·{' '}
                {formatDurationShort(session.activeElapsedSec)} aktif süre
              </p>
              {isLowProgressExit && (
                <p className="text-xs text-[#6B574E] bg-[#FAF4EE] rounded-2xl px-3.5 py-2.5 mt-3 text-center leading-relaxed">
                  {session.completedMovements === 0
                    ? 'Henüz hareket tamamlanmadığı için bu seans varsayılan olarak geçmişe kaydedilmez.'
                    : 'Seans süresi çok kısa olduğu için varsayılan olarak geçmişe kaydedilmez.'}
                </p>
              )}

              <div className="space-y-2.5 mt-5">
                <button
                  type="button"
                  onClick={() => {
                    setShowExitSheet(false);
                    setIsPaused(false);
                  }}
                  className="w-full h-12 rounded-2xl bg-[#C85A32] hover:bg-[#B34B26] text-white font-semibold text-base flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Devam et</span>
                </button>

                <button
                  type="button"
                  onClick={handleSaveForLater}
                  className="w-full h-12 rounded-2xl bg-[#FAF4EE] hover:bg-[#F9EAE4] text-[#2D1E18] font-semibold text-base flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Clock className="w-4 h-4" />
                  <span>Sonra devam et</span>
                </button>

                {isLowProgressExit ? (
                  <>
                    <button
                      type="button"
                      onClick={handleDiscardWithoutSaving}
                      className="w-full h-12 rounded-2xl bg-[#2D1E18] hover:bg-[#1F1410] text-white font-semibold text-base flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>Kaydetmeden çık</span>
                    </button>

                    <div className="pt-1 border-t border-[#2D1E18]/8">
                      <button
                        type="button"
                        onClick={handleSavePartialSession}
                        className="w-full min-h-11 py-2 px-3 rounded-2xl bg-white border border-[#2D1E18]/12 hover:bg-[#FAF4EE] text-[#6B574E] hover:text-[#2D1E18] font-semibold text-sm flex flex-col items-center justify-center transition-colors cursor-pointer"
                      >
                        <span className="flex items-center gap-1.5">
                          <LogOut className="w-3.5 h-3.5" />
                          <span>Kısmi seansı kaydet</span>
                        </span>
                        <span className="text-[11px] font-normal text-[#6B574E] mt-0.5 tabular-nums">
                          {session.completedMovements}/{session.movements.length} hareket ve{' '}
                          {formatDurationShort(session.activeElapsedSec)} geçmişe eklenir
                        </span>
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={handleSavePartialSession}
                      className="w-full min-h-12 py-2 px-3 rounded-2xl bg-[#FAF4EE] hover:bg-[#F9EAE4] text-[#2D1E18] font-semibold text-base flex flex-col items-center justify-center transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <LogOut className="w-4 h-4" />
                        <span>Kısmi seansı kaydet</span>
                      </span>
                      <span className="text-[11px] font-normal text-[#6B574E] tabular-nums">
                        {session.completedMovements}/{session.movements.length} hareket ve{' '}
                        {formatDurationShort(session.activeElapsedSec)} geçmişe eklenir
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={handleDiscardWithoutSaving}
                      className="w-full h-11 rounded-2xl bg-white border border-[#2D1E18]/12 hover:bg-[#FAF4EE] text-[#6B574E] hover:text-[#2D1E18] font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>Kaydetmeden çık</span>
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
