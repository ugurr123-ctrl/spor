import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { BottomNav } from './components/BottomNav';
import { getAllPoseAssetUrls } from './components/CharacterPose';
import { DesktopSidebar } from './components/DesktopSidebar';
import { EXERCISE_MAP, PREP_SECONDS } from './data/exercises';
import { preloadImageUrls } from './utils/imageCache';
import { GENTLE_SPRING, SHEET_SPRING, springOrReduced } from './utils/motion';
import {
  AddExercisesScreen,
  EditProgramScreen,
  ProgramsScreen,
} from './screens/ProgramsScreen';
import {
  ProfileScreen,
  ReminderSettingsScreen,
  SelectCharacterScreen,
  SoundSettingsScreen,
} from './screens/ProfileScreens';
import { ProgressScreen, SessionHistoryScreen } from './screens/ProgressScreen';
import {
  RegionListScreen,
  RoutineDetailScreen,
  RoutinesScreen,
} from './screens/RoutinesScreen';
import { SummaryScreen } from './screens/SummaryScreen';
import { TodayScreen } from './screens/TodayScreen';
import { WorkoutScreen } from './screens/WorkoutScreen';
import {
  AppState,
  CustomProgram,
  Gender,
  IncompleteSession,
  MainTab,
  RoutineDefinition,
  RoutineMovementItem,
  ScreenRoute,
  SessionRecord,
  WeekdayKey,
} from './types';
import { deleteSessionRecordById, loadAppState, saveAppState } from './utils/storage';

interface ProgramDraft {
  programId: string | 'new';
  name: string;
  movements: RoutineMovementItem[];
  days: WeekdayKey[];
}

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const [state, setState] = useState<AppState>(() => loadAppState());
  const [routeStack, setRouteStack] = useState<ScreenRoute[]>([
    { name: 'tab', tab: 'today' },
  ]);
  const [activeWorkout, setActiveWorkout] = useState<IncompleteSession | null>(null);
  const [programDraft, setProgramDraft] = useState<ProgramDraft | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    saveAppState(state);
  }, [state]);

  // Background preload all movement & intermediate pose images via `new Image()`
  // so characters never flicker, pop in, or shift dimensions during workouts.
  useEffect(() => {
    let cancelled = false;
    const isCancelled = () => cancelled;
    const activeGender = state.gender;
    const secondaryGender: Gender = activeGender === 'female' ? 'male' : 'female';

    const activeAssets = getAllPoseAssetUrls(activeGender);
    const secondaryAssets = getAllPoseAssetUrls(secondaryGender);

    void (async () => {
      await preloadImageUrls(activeAssets.priorityUrls, 10, isCancelled);
      if (cancelled) return;
      await preloadImageUrls(activeAssets.remainingUrls, 6, isCancelled);
      if (cancelled) return;
      await preloadImageUrls(secondaryAssets.priorityUrls, 4, isCancelled);
    })();

    return () => {
      cancelled = true;
    };
  }, [state.gender]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (msg: string) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast(msg);
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 2600);
  };

  const currentRoute = routeStack[routeStack.length - 1];

  const pushRoute = (route: ScreenRoute) => {
    setRouteStack((prev) => [...prev, route]);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const popRoute = () => {
    setRouteStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const switchMainTab = (tab: MainTab) => {
    setRouteStack([{ name: 'tab', tab }]);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const buildFreshSession = (
    sourceType: 'routine' | 'program',
    sourceId: string,
    title: string,
    equipment: string,
    movements: RoutineMovementItem[],
    gender: Gender
  ): IncompleteSession => {
    const firstEx = EXERCISE_MAP[movements[0]?.exerciseId];
    return {
      id: `sess-${Date.now()}`,
      sourceType,
      sourceId,
      title,
      equipment,
      gender,
      movements,
      currentIndex: 0,
      phase: 'prep',
      side: firstEx?.bilateral ? 'right' : 'none',
      remainingSec: PREP_SECONDS,
      activeElapsedSec: 0,
      totalElapsedSec: 0,
      completedMovements: 0,
      skippedCount: 0,
      updatedAt: new Date().toISOString(),
    };
  };

  const startRoutine = (routine: RoutineDefinition) => {
    const sess = buildFreshSession(
      'routine',
      routine.id,
      routine.name,
      routine.equipment,
      routine.movements,
      state.gender
    );
    setActiveWorkout(sess);
    pushRoute({ name: 'workout', sessionKey: sess.id });
  };

  const startProgram = (program: CustomProgram) => {
    if (program.movements.length === 0) return;
    const sess = buildFreshSession(
      'program',
      program.id,
      program.name,
      'Özel program',
      program.movements,
      state.gender
    );
    setActiveWorkout(sess);
    pushRoute({ name: 'workout', sessionKey: sess.id });
  };

  const resumeIncompleteSession = () => {
    if (!state.incompleteSession) return;
    const resumed: IncompleteSession = {
      ...state.incompleteSession,
      gender: state.gender,
      updatedAt: new Date().toISOString(),
    };
    setActiveWorkout(resumed);
    pushRoute({ name: 'workout', sessionKey: resumed.id });
  };

  const handleSaveWorkoutForLater = (saved: IncompleteSession) => {
    setState((prev) => ({
      ...prev,
      incompleteSession: saved,
    }));
    setActiveWorkout(null);
    switchMainTab('today');
    showToast('Seans kaldığın yerden devam etmek üzere kaydedildi.');
  };

  const handleCompleteWorkout = (record: SessionRecord) => {
    setState((prev) => {
      // Clear incompleteSession if we were resuming it or finished same source
      const shouldClearIncomplete =
        prev.incompleteSession &&
        (prev.incompleteSession.id === activeWorkout?.id ||
          prev.incompleteSession.sourceId === record.sourceId);

      return {
        ...prev,
        incompleteSession: shouldClearIncomplete ? null : prev.incompleteSession,
        history: [record, ...prev.history],
      };
    });
    setActiveWorkout(null);
    setRouteStack([
      { name: 'tab', tab: 'today' },
      { name: 'summary', recordId: record.id },
    ]);
  };

  const handleDiscardWorkout = () => {
    setActiveWorkout(null);
    popRoute();
  };

  const handleAddRoutineToProgram = (routine: RoutineDefinition, targetId: string | 'new') => {
    const stamp = Date.now();
    const clonedMovements: RoutineMovementItem[] = routine.movements.map((m, idx) => ({
      ...m,
      id: `pm-${stamp}-${idx}`,
    }));

    if (targetId === 'new') {
      setProgramDraft({
        programId: 'new',
        name: routine.name,
        movements: clonedMovements,
        days: [],
      });
      pushRoute({ name: 'edit_program', programId: 'new' });
      return;
    }

    const existing = state.programs.find((p) => p.id === targetId);
    if (!existing) return;
    setProgramDraft({
      programId: existing.id,
      name: existing.name,
      movements: [...existing.movements, ...clonedMovements],
      days: existing.days,
    });
    pushRoute({ name: 'edit_program', programId: existing.id });
    showToast(`“${routine.name}” hareketleri eklendi.`);
  };

  const handleStartCreateProgram = () => {
    setProgramDraft({
      programId: 'new',
      name: '',
      movements: [],
      days: [],
    });
    pushRoute({ name: 'add_exercises', targetProgramId: 'new' });
  };

  const handleOpenEditProgram = (programId: string) => {
    const existing = state.programs.find((p) => p.id === programId);
    if (!existing) return;
    setProgramDraft({
      programId: existing.id,
      name: existing.name,
      movements: existing.movements,
      days: existing.days,
    });
    pushRoute({ name: 'edit_program', programId: existing.id });
  };

  const handleConfirmAddExercises = (items: RoutineMovementItem[]) => {
    if (!programDraft) {
      setProgramDraft({
        programId: 'new',
        name: '',
        movements: items,
        days: [],
      });
      pushRoute({ name: 'edit_program', programId: 'new' });
      return;
    }

    const updatedDraft: ProgramDraft = {
      ...programDraft,
      movements: [...programDraft.movements, ...items],
    };
    setProgramDraft(updatedDraft);

    // If we came from Programs empty/list -> go straight to EditProgram; if we came from EditProgram -> pop back
    const prevRoute = routeStack[routeStack.length - 2];
    if (prevRoute?.name === 'edit_program') {
      popRoute();
    } else {
      setRouteStack([
        { name: 'tab', tab: 'programs' },
        { name: 'edit_program', programId: updatedDraft.programId },
      ]);
    }
  };

  const handleSaveProgram = (data: {
    name: string;
    movements: RoutineMovementItem[];
    days: WeekdayKey[];
  }) => {
    const now = new Date().toISOString();
    const targetId = programDraft?.programId ?? 'new';

    setState((prev) => {
      if (targetId === 'new') {
        const created: CustomProgram = {
          id: `prog-${Date.now()}`,
          name: data.name,
          movements: data.movements,
          days: data.days,
          createdAt: now,
          updatedAt: now,
        };
        return { ...prev, programs: [created, ...prev.programs] };
      }
      return {
        ...prev,
        programs: prev.programs.map((p) =>
          p.id === targetId
            ? { ...p, name: data.name, movements: data.movements, days: data.days, updatedAt: now }
            : p
        ),
      };
    });

    setProgramDraft(null);
    switchMainTab('programs');
    showToast('Program kaydedildi.');
  };

  const handleDeleteProgram = (programId: string) => {
    setState((prev) => ({
      ...prev,
      programs: prev.programs.filter((p) => p.id !== programId),
      incompleteSession:
        prev.incompleteSession?.sourceType === 'program' &&
        prev.incompleteSession.sourceId === programId
          ? null
          : prev.incompleteSession,
    }));
    setProgramDraft(null);
    switchMainTab('programs');
    showToast('Program silindi.');
  };

  const isMainTabRoute = currentRoute.name === 'tab';
  const activeTab: MainTab = currentRoute.name === 'tab' ? currentRoute.tab : 'today';

  const renderScreen = () => {
    switch (currentRoute.name) {
      case 'tab':
        if (currentRoute.tab === 'today') {
          return (
            <TodayScreen
              gender={state.gender}
              incompleteSession={state.incompleteSession}
              programs={state.programs}
              onOpenProfile={() => pushRoute({ name: 'profile' })}
              onResumeIncomplete={resumeIncompleteSession}
              onStartRoutine={startRoutine}
              onStartProgram={startProgram}
              onOpenRoutineDetail={(routineId) =>
                pushRoute({ name: 'routine_detail', routineId, fromTab: 'today' })
              }
            />
          );
        }
        if (currentRoute.tab === 'routines') {
          return (
            <RoutinesScreen
              gender={state.gender}
              onSelectRegion={(regionId) => pushRoute({ name: 'region_list', regionId })}
              onOpenRoutineDetail={(routineId) =>
                pushRoute({ name: 'routine_detail', routineId, fromTab: 'routines' })
              }
            />
          );
        }
        if (currentRoute.tab === 'programs') {
          return (
            <ProgramsScreen
              gender={state.gender}
              programs={state.programs}
              history={state.history}
              onStartCreate={handleStartCreateProgram}
              onUseTemplate={(tpl) => {
                setProgramDraft({
                  programId: 'new',
                  name: tpl.name,
                  movements: tpl.movements,
                  days: tpl.days,
                });
                pushRoute({ name: 'edit_program', programId: 'new' });
              }}
              onEditProgram={handleOpenEditProgram}
              onStartProgram={startProgram}
            />
          );
        }
        return (
          <ProgressScreen
            gender={state.gender}
            history={state.history}
            onExploreRoutines={() => switchMainTab('routines')}
            onOpenHistory={() => pushRoute({ name: 'session_history' })}
          />
        );

      case 'region_list':
        return (
          <RegionListScreen
            regionId={currentRoute.regionId}
            gender={state.gender}
            onBack={popRoute}
            onOpenRoutineDetail={(routineId) =>
              pushRoute({ name: 'routine_detail', routineId, fromTab: 'routines' })
            }
          />
        );

      case 'routine_detail':
        return (
          <RoutineDetailScreen
            routineId={currentRoute.routineId}
            gender={state.gender}
            programs={state.programs}
            onBack={popRoute}
            onStartRoutine={startRoutine}
            onAddToProgram={handleAddRoutineToProgram}
          />
        );

      case 'workout':
        if (!activeWorkout) {
          return null;
        }
        return (
          <WorkoutScreen
            initialSession={activeWorkout}
            soundSettings={state.sound}
            onToggleSound={() =>
              setState((prev) => ({
                ...prev,
                sound: { ...prev.sound, soundEnabled: !prev.sound.soundEnabled },
              }))
            }
            onSaveForLater={handleSaveWorkoutForLater}
            onCompleteSession={handleCompleteWorkout}
            onDiscardAndExit={handleDiscardWorkout}
          />
        );

      case 'summary': {
        const rec =
          state.history.find((h) => h.id === currentRoute.recordId) ?? state.history[0];
        if (!rec) return null;
        return (
          <SummaryScreen
            record={rec}
            history={state.history}
            onGoToday={() => switchMainTab('today')}
            onGoProgress={() => switchMainTab('progress')}
          />
        );
      }

      case 'add_exercises':
        return (
          <AddExercisesScreen
            gender={state.gender}
            onBack={popRoute}
            onConfirmAdd={handleConfirmAddExercises}
          />
        );

      case 'edit_program':
        return (
          <EditProgramScreen
            key={`${programDraft?.programId ?? 'new'}-${programDraft?.movements.length ?? 0}`}
            gender={state.gender}
            isExisting={currentRoute.programId !== 'new'}
            initialName={programDraft?.name ?? ''}
            initialMovements={programDraft?.movements ?? []}
            initialDays={programDraft?.days ?? []}
            onBack={() => {
              setProgramDraft(null);
              popRoute();
            }}
            onAddMoreExercises={(draft) => {
              setProgramDraft({
                programId: currentRoute.programId,
                name: draft.name,
                movements: draft.movements,
                days: draft.days,
              });
              pushRoute({ name: 'add_exercises', targetProgramId: currentRoute.programId });
            }}
            onSave={handleSaveProgram}
            onDelete={
              currentRoute.programId !== 'new'
                ? () => handleDeleteProgram(currentRoute.programId)
                : undefined
            }
          />
        );

      case 'session_history':
        return (
          <SessionHistoryScreen
            gender={state.gender}
            history={state.history}
            onBack={popRoute}
            onDeleteRecord={(recordId) => {
              setState((prev) => ({
                ...prev,
                history: deleteSessionRecordById(prev.history, recordId),
              }));
              showToast('Seans kaydı silindi.');
            }}
          />
        );

      case 'profile':
        return (
          <ProfileScreen
            gender={state.gender}
            reminder={state.reminder}
            sound={state.sound}
            onBack={popRoute}
            onOpenCharacter={() => pushRoute({ name: 'select_character' })}
            onOpenReminder={() => pushRoute({ name: 'reminder_settings' })}
            onOpenSound={() => pushRoute({ name: 'sound_settings' })}
          />
        );

      case 'select_character':
        return (
          <SelectCharacterScreen
            currentGender={state.gender}
            onBack={popRoute}
            onSaveGender={(gender) => {
              setState((prev) => ({ ...prev, gender }));
              popRoute();
              showToast(
                gender === 'male'
                  ? 'Erkek karakter ve içerikler etkinleştirildi.'
                  : 'Kadın karakter ve içerikler etkinleştirildi.'
              );
            }}
          />
        );

      case 'reminder_settings':
        return (
          <ReminderSettingsScreen
            reminder={state.reminder}
            onBack={popRoute}
            onSave={(reminder) => {
              setState((prev) => ({ ...prev, reminder }));
              popRoute();
              showToast(reminder.enabled ? 'Hatırlatıcı kaydedildi.' : 'Hatırlatıcı kapatıldı.');
            }}
          />
        );

      case 'sound_settings':
        return (
          <SoundSettingsScreen
            gender={state.gender}
            sound={state.sound}
            onBack={popRoute}
            onUpdate={(sound) => setState((prev) => ({ ...prev, sound }))}
          />
        );
    }
  };

  const routeAnimKey =
    currentRoute.name === 'tab'
      ? `tab-${currentRoute.tab}`
      : currentRoute.name === 'routine_detail'
      ? `routine-${currentRoute.routineId}`
      : currentRoute.name === 'region_list'
      ? `region-${currentRoute.regionId}`
      : currentRoute.name === 'workout'
      ? `workout-${currentRoute.sessionKey}`
      : currentRoute.name;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh bg-[#FCFBF9] text-[#2D1E18] flex flex-col md:flex-row">
        {isMainTabRoute && (
          <DesktopSidebar
            activeTab={activeTab}
            gender={state.gender}
            onSelectTab={switchMainTab}
            onOpenProfile={() => pushRoute({ name: 'profile' })}
          />
        )}

        <main className="flex-1 min-w-0">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={routeAnimKey}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={springOrReduced(prefersReducedMotion, GENTLE_SPRING)}
            >
              {renderScreen()}
            </motion.div>
          </AnimatePresence>
        </main>

        {isMainTabRoute && <BottomNav activeTab={activeTab} onSelectTab={switchMainTab} />}

        {/* Subtle Spring Toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast}
              role="status"
              aria-live="polite"
              initial={
                prefersReducedMotion
                  ? { opacity: 0, x: '-50%' }
                  : { opacity: 0, y: -12, scale: 0.96, x: '-50%' }
              }
              animate={{ opacity: 1, y: 0, scale: 1, x: '-50%' }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0, x: '-50%' }
                  : { opacity: 0, y: -8, scale: 0.97, x: '-50%' }
              }
              transition={springOrReduced(prefersReducedMotion, SHEET_SPRING)}
              className="fixed top-4 left-1/2 z-50 max-w-[90vw] px-4 py-2.5 rounded-2xl bg-[#2D1E18] text-white text-xs sm:text-sm font-semibold text-center shadow-lg pointer-events-none"
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
