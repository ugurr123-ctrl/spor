import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, Bookmark, ChevronLeft, ChevronRight, Clock, Layers, Play, RotateCcw, Search, X } from 'lucide-react';
import {
  CharacterPlaybackStatus,
  CharacterPose,
  preloadPoseSequence,
} from '../components/CharacterPose';
import { EmptySearchIllustration } from '../components/Illustrations';
import { BODY_REGIONS, EXERCISE_MAP } from '../data/exercises';
import {
  ROUTINES,
  ROUTINE_MAP,
  computeMovementsEstimatedTotalSeconds,
  getRoutinesByRegion,
} from '../data/routines';
import {
  BodyRegionId,
  CustomProgram,
  DurationFilter,
  Gender,
  RoutineDefinition,
} from '../types';
import {
  GENTLE_SPRING,
  REDUCED_FADE_TRANSITION,
  SHEET_SPRING,
  springOrReduced,
} from '../utils/motion';
import { formatDurationShort, formatMinutesRounded } from '../utils/storage';

interface RoutinesScreenProps {
  gender: Gender;
  onSelectRegion: (regionId: BodyRegionId) => void;
  onOpenRoutineDetail: (routineId: string) => void;
}

export const RoutinesScreen: React.FC<RoutinesScreenProps> = ({
  gender,
  onSelectRegion,
  onOpenRoutineDetail,
}) => {
  const [query, setQuery] = useState('');

  const personalizedPicks = useMemo(() => {
    return ROUTINES.filter((r) => r.recommendedFor === gender && !r.isQuickToday).slice(0, 3);
  }, [gender]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr');
    if (!q) return null;

    return ROUTINES.map((routine) => {
      const nameMatch = routine.name.toLocaleLowerCase('tr').includes(q);
      const matchedExercise = routine.movements
        .map((m) => EXERCISE_MAP[m.exerciseId])
        .find((ex) => ex && ex.name.toLocaleLowerCase('tr').includes(q));
      if (!nameMatch && !matchedExercise) return null;
      return {
        routine,
        matchedExerciseName: !nameMatch && matchedExercise ? matchedExercise.name : null,
      };
    }).filter((x): x is { routine: RoutineDefinition; matchedExerciseName: string | null } => x !== null);
  }, [query]);

  return (
    <div className="px-4 sm:px-6 lg:px-8 pt-4 pb-24 md:pb-10 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 mb-4">
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#2D1E18]">
            Rutinler
          </h1>
          <p className="text-sm text-[#6B574E] mt-1">
            {gender === 'male'
              ? 'Bölgeye göre mobilite ve esneme rutinlerini keşfet.'
              : 'Bölgeye göre esneme rutinlerini keşfet.'}
          </p>
        </div>
        <CharacterPose
          gender={gender}
          poseId="shoulder_open"
          archColor="petrol"
          size="card"
          className="w-24 h-24 sm:w-28 sm:h-28 shrink-0"
        />
      </div>

      {/* Search Bar */}
      <div className="relative mb-5">
        <Search className="w-4.5 h-4.5 text-[#6B574E] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Rutin veya hareket ara"
          aria-label="Rutin veya hareket ara"
          className="w-full h-12 pl-11 pr-11 rounded-2xl bg-[#FAF4EE] border border-[#2D1E18]/8 text-sm text-[#2D1E18] placeholder:text-[#8E7A70] focus:outline-none focus:ring-2 focus:ring-[#C85A32]/40 focus:bg-white transition-all"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Aramayı temizle"
            className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-xl text-[#6B574E] hover:text-[#2D1E18] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Search Results vs 6 Body Regions Grid */}
      {searchResults ? (
        searchResults.length === 0 ? (
          <div className="py-10 flex flex-col items-center text-center">
            <EmptySearchIllustration />
            <h2 className="text-lg font-bold text-[#2D1E18] mt-3">Sonuç bulunamadı</h2>
            <p className="text-sm text-[#6B574E] mt-1 mb-5">
              Aradığın hareket veya rutin için farklı bir kelime dene.
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="px-6 py-3 rounded-2xl bg-[#F9EAE4] hover:bg-[#F3DDD3] text-sm font-semibold text-[#2D1E18] flex items-center gap-2 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
              <span>Aramayı temizle</span>
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-xs font-semibold text-[#6B574E]">
              {searchResults.length} sonuç bulundu
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {searchResults.map(({ routine, matchedExerciseName }) => {
                const totalSec = computeMovementsEstimatedTotalSeconds(routine.movements);
                return (
                  <button
                    key={routine.id}
                    type="button"
                    onClick={() => onOpenRoutineDetail(routine.id)}
                    className="w-full flex items-center gap-3.5 p-3 rounded-2xl bg-[#FAF4EE] hover:bg-[#F9EAE4] transition-colors text-left cursor-pointer"
                  >
                    <div className="w-16 h-16 rounded-xl bg-white flex items-center justify-center shrink-0 overflow-hidden">
                      <CharacterPose
                        gender={gender}
                        poseId={routine.heroPoseId}
                        archColor="none"
                        size="thumb"
                        className="w-14 h-14"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-[#2D1E18] truncate">{routine.name}</p>
                      <p className="text-xs text-[#6B574E] mt-0.5 tabular-nums">
                        {formatMinutesRounded(totalSec)} · {routine.movements.length} hareket
                      </p>
                      {matchedExerciseName && (
                        <p className="text-xs font-medium text-[#C85A32] mt-1 truncate">
                          Hareket: {matchedExerciseName}
                        </p>
                      )}
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#6B574E] shrink-0" />
                  </button>
                );
              })}
            </div>
          </div>
        )
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
            {BODY_REGIONS.map((region) => {
              const count = getRoutinesByRegion(region.id).length;
              return (
                <button
                  key={region.id}
                  type="button"
                  onClick={() => onSelectRegion(region.id)}
                  className="relative overflow-hidden rounded-[22px] p-4 text-left flex flex-col justify-between min-h-[138px] sm:min-h-[156px] transition-transform active:scale-[0.98] hover:brightness-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C85A32]"
                  style={{ backgroundColor: region.tintBg }}
                >
                  <div className="relative z-10 max-w-[65%]">
                    <h2 className="text-base sm:text-lg font-bold text-[#2D1E18] leading-snug">
                      {region.name}
                    </h2>
                    <p className="text-[11px] font-medium text-[#6B574E] mt-1">
                      {count} rutin
                    </p>
                  </div>
                  <div className="absolute right-1 bottom-0 pointer-events-none">
                    <CharacterPose
                      gender={gender}
                      poseId={region.poseId}
                      archColor="none"
                      size="card"
                      className="w-24 h-24 sm:w-28 sm:h-28"
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Gender-Personalized Picks */}
          <section className="mt-7" aria-label="Sana özel öneriler">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-[#2D1E18]">
                {gender === 'male' ? 'Erkek profili için öne çıkanlar' : 'Kadın profili için öne çıkanlar'}
              </h2>
              <span className="text-xs text-[#6B574E]">Kişisel seçim</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {personalizedPicks.map((routine) => {
                const totalSec = computeMovementsEstimatedTotalSeconds(routine.movements);
                return (
                  <button
                    key={routine.id}
                    type="button"
                    onClick={() => onOpenRoutineDetail(routine.id)}
                    className="flex items-center gap-3 p-3 rounded-2xl bg-[#FAF4EE] hover:bg-[#F9EAE4] transition-colors text-left cursor-pointer"
                  >
                    <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center shrink-0 overflow-hidden">
                      <CharacterPose
                        gender={gender}
                        poseId={routine.heroPoseId}
                        archColor="none"
                        size="thumb"
                        className="w-12 h-12"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-[#2D1E18] truncate">{routine.name}</p>
                      <p className="text-xs text-[#6B574E] mt-0.5 tabular-nums">
                        {formatMinutesRounded(totalSec)} · {routine.movements.length} hareket
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </>
      )}
    </div>
  );
};

interface RegionListScreenProps {
  regionId: BodyRegionId;
  gender: Gender;
  onBack: () => void;
  onOpenRoutineDetail: (routineId: string) => void;
}

const DURATION_FILTERS: { id: DurationFilter; label: string }[] = [
  { id: 'all', label: 'Tümü' },
  { id: 'lte5', label: '≤ 5 dk' },
  { id: '6to10', label: '6–10 dk' },
  { id: 'gt10', label: '10 dk üzeri' },
];

export const RegionListScreen: React.FC<RegionListScreenProps> = ({
  regionId,
  gender,
  onBack,
  onOpenRoutineDetail,
}) => {
  const [filter, setFilter] = useState<DurationFilter>('all');
  const region = BODY_REGIONS.find((r) => r.id === regionId) ?? BODY_REGIONS[0];

  const routines = useMemo(() => {
    const base = getRoutinesByRegion(regionId);
    const sorted = [...base].sort((a, b) => {
      const aScore = a.recommendedFor === gender ? 0 : a.recommendedFor === 'both' ? 1 : 2;
      const bScore = b.recommendedFor === gender ? 0 : b.recommendedFor === 'both' ? 1 : 2;
      return aScore - bScore;
    });

    return sorted.filter((r) => {
      const totalSec = computeMovementsEstimatedTotalSeconds(r.movements);
      const mins = totalSec / 60;
      if (filter === 'lte5') return mins <= 5;
      if (filter === '6to10') return mins > 5 && mins <= 10;
      if (filter === 'gt10') return mins > 10;
      return true;
    });
  }, [regionId, filter, gender]);

  return (
    <div className="px-4 sm:px-6 lg:px-8 pt-4 pb-12 max-w-3xl mx-auto">
      <button
        type="button"
        onClick={onBack}
        aria-label="Geri"
        className="w-11 h-11 -ml-2 flex items-center justify-center rounded-xl text-[#2D1E18] hover:bg-[#FAF4EE] transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-5 h-5" />
      </button>

      <div className="flex items-center justify-between gap-4 mt-1 mb-5">
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#2D1E18]">
            {region.name}
          </h1>
          <p className="text-sm text-[#6B574E] mt-1 leading-relaxed">
            {gender === 'male' ? region.maleTagline : region.femaleTagline}
          </p>
        </div>
        <CharacterPose
          gender={gender}
          poseId={region.poseId}
          archColor="peach"
          size="card"
          className="w-28 h-28 shrink-0"
        />
      </div>

      {/* Duration Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-4">
        {DURATION_FILTERS.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? 'bg-[#C85A32] text-white'
                  : 'bg-[#FAF4EE] text-[#2D1E18] hover:bg-[#F9EAE4]'
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Routine List */}
      {routines.length === 0 ? (
        <div className="rounded-3xl bg-[#FAF4EE] p-8 text-center">
          <p className="text-base font-bold text-[#2D1E18]">
            Bu süre aralığında rutin bulunmuyor
          </p>
          <p className="text-sm text-[#6B574E] mt-1 mb-4">
            Diğer süre filtrelerini seçerek tüm rutinleri görebilirsin.
          </p>
          <button
            type="button"
            onClick={() => setFilter('all')}
            className="px-5 py-2.5 rounded-xl bg-[#C85A32] text-white text-sm font-semibold cursor-pointer"
          >
            Tümünü göster
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {routines.map((routine) => {
            const totalSec = computeMovementsEstimatedTotalSeconds(routine.movements);
            const isGenderMatch = routine.recommendedFor === gender;
            return (
              <button
                key={routine.id}
                type="button"
                onClick={() => onOpenRoutineDetail(routine.id)}
                className="w-full flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#FAF4EE] hover:bg-[#F9EAE4] transition-colors text-left cursor-pointer"
              >
                <div className="w-16 h-16 rounded-xl bg-white flex items-center justify-center shrink-0 overflow-hidden">
                  <CharacterPose
                    gender={gender}
                    poseId={routine.heroPoseId}
                    archColor="none"
                    size="thumb"
                    className="w-14 h-14"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-base font-bold text-[#2D1E18] truncate">{routine.name}</p>
                  <p className="text-xs text-[#6B574E] mt-1 tabular-nums">
                    {formatMinutesRounded(totalSec)} · {routine.movements.length} hareket
                    {isGenderMatch ? ' · Sana özel öneri' : ''}
                  </p>
                </div>
                <ChevronRight className="w-5 h-5 text-[#6B574E] shrink-0" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

interface RoutineDetailScreenProps {
  routineId: string;
  gender: Gender;
  programs: CustomProgram[];
  onBack: () => void;
  onStartRoutine: (routine: RoutineDefinition) => void;
  onAddToProgram: (routine: RoutineDefinition, programId: string | 'new') => void;
}

export const RoutineDetailScreen: React.FC<RoutineDetailScreenProps> = ({
  routineId,
  gender,
  programs,
  onBack,
  onStartRoutine,
  onAddToProgram,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [showAddSheet, setShowAddSheet] = useState(false);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const [previewSide, setPreviewSide] = useState<'right' | 'left'>('right');
  const [previewReplayKey, setPreviewReplayKey] = useState(0);
  const [playbackStatus, setPlaybackStatus] = useState<CharacterPlaybackStatus | null>(null);

  const routine = ROUTINE_MAP[routineId] ?? ROUTINES[0];
  const totalSec = computeMovementsEstimatedTotalSeconds(routine.movements);

  const previewItem = previewIndex !== null ? routine.movements[previewIndex] : undefined;
  const previewEx = previewItem ? EXERCISE_MAP[previewItem.exerciseId] : undefined;

  useEffect(() => {
    setPreviewSide('right');
    setPreviewReplayKey((k) => k + 1);
    setPlaybackStatus(null);
  }, [previewIndex]);

  useEffect(() => {
    if (previewIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPreviewIndex(null);
      } else if (e.key === 'ArrowRight') {
        setPreviewIndex((i) =>
          i === null ? null : Math.min(routine.movements.length - 1, i + 1)
        );
      } else if (e.key === 'ArrowLeft') {
        setPreviewIndex((i) => (i === null ? null : Math.max(0, i - 1)));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewIndex, routine.movements.length]);

  // Preload full pose sequences for instant preview & workout start
  useEffect(() => {
    routine.movements.forEach((m) => {
      const ex = EXERCISE_MAP[m.exerciseId];
      if (!ex) return;
      preloadPoseSequence(gender, ex.poseId);
    });
  }, [routine, gender]);

  return (
    <div className="px-4 sm:px-6 lg:px-8 pt-4 pb-32 max-w-3xl mx-auto">
      <button
        type="button"
        onClick={onBack}
        aria-label="Geri"
        className="w-11 h-11 -ml-2 flex items-center justify-center rounded-xl text-[#2D1E18] hover:bg-[#FAF4EE] transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-5 h-5" />
      </button>

      {/* Header */}
      <div className="flex items-center justify-between gap-4 mt-1 mb-4">
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#2D1E18] text-balance">
            {routine.name}
          </h1>
          <p className="text-sm text-[#6B574E] mt-1.5 leading-relaxed">
            {gender === 'male' ? routine.descriptionMale : routine.descriptionFemale}
          </p>
        </div>
        <CharacterPose
          gender={gender}
          poseId={routine.heroPoseId}
          archColor="peach"
          size="card"
          animateMode="hold"
          className="w-28 h-28 sm:w-32 sm:h-32 shrink-0"
        />
      </div>

      {/* Info Strip */}
      <div className="grid grid-cols-3 gap-2 mb-5">
        <div className="rounded-xl bg-[#FAF4EE] px-3 py-2.5 flex items-center gap-2">
          <Clock className="w-4 h-4 text-[#C85A32] shrink-0" />
          <span className="text-xs font-semibold text-[#2D1E18] tabular-nums truncate">
            {formatDurationShort(totalSec)}
          </span>
        </div>
        <div className="rounded-xl bg-[#FAF4EE] px-3 py-2.5 flex items-center gap-2">
          <Layers className="w-4 h-4 text-[#C85A32] shrink-0" />
          <span className="text-xs font-semibold text-[#2D1E18] tabular-nums truncate">
            {routine.movements.length} hareket
          </span>
        </div>
        <div className="rounded-xl bg-[#FAF4EE] px-3 py-2.5 flex items-center justify-center text-center">
          <span className="text-xs font-semibold text-[#2D1E18] leading-tight">
            {routine.equipment}
          </span>
        </div>
      </div>

      {/* Movements List (Interactive tap opens live Movement Preview!) */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold text-[#6B574E]">
          Önizlemek için bir harekete dokun
        </span>
      </div>
      <div className="space-y-2.5">
        {routine.movements.map((item, idx) => {
          const ex = EXERCISE_MAP[item.exerciseId];
          if (!ex) return null;
          const timeLabel = ex.bilateral
            ? `${item.durationSec} sn × 2`
            : `${item.durationSec} sn`;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setPreviewIndex(idx)}
              className="w-full flex items-center justify-between gap-3 p-3 rounded-2xl bg-[#FAF4EE] hover:bg-[#F9EAE4] transition-colors text-left cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shrink-0 overflow-hidden">
                  <CharacterPose
                    gender={gender}
                    poseId={ex.poseId}
                    archColor="none"
                    size="thumb"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#2D1E18] truncate">{ex.name}</p>
                  <p className="text-xs text-[#6B574E] truncate">
                    {ex.bilateral
                      ? ex.mode === 'reps'
                        ? `Sağ ve sol · ${item.reps ?? ex.defaultReps} tekrar`
                        : `Sağ ve sol · ${item.durationSec} sn sabit dur`
                      : ex.mode === 'reps'
                      ? `${item.reps ?? ex.defaultReps} tekrar`
                      : `${item.durationSec} sn sabit dur`}
                  </p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-lg bg-white text-xs font-bold text-[#2D1E18] tabular-nums shrink-0">
                {timeLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* Sticky Action Bar */}
      <div className="esne-bottom-actions fixed bottom-0 left-0 right-0 z-30 bg-gradient-to-t from-[#FCFBF9] via-[#FCFBF9] to-transparent pt-5 pb-5 px-4">
        <div className="max-w-3xl mx-auto space-y-2.5">
          <button
            type="button"
            onClick={() => onStartRoutine(routine)}
            className="w-full h-12 rounded-2xl bg-[#C85A32] hover:bg-[#B34B26] active:scale-[0.99] text-white font-semibold text-base flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Başla</span>
          </button>
          <button
            type="button"
            onClick={() => setShowAddSheet(true)}
            className="w-full h-12 rounded-2xl bg-[#FAF4EE] hover:bg-[#F9EAE4] text-[#2D1E18] font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Bookmark className="w-4 h-4" />
            <span>Programıma ekle</span>
          </button>
        </div>
      </div>

      {/* Full-Screen Movement Preview */}
      <AnimatePresence>
        {previewIndex !== null && previewItem && previewEx && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={previewEx.name}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
            transition={springOrReduced(prefersReducedMotion, GENTLE_SPRING)}
            className="fixed inset-0 z-50 bg-[#FCFBF9] flex flex-col justify-between px-4 sm:px-6 lg:px-8 pt-4 pb-6 overflow-y-auto"
          >
          {/* Top Header & Progress Segments */}
          <header className="w-full max-w-2xl mx-auto">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setPreviewIndex(null)}
                aria-label="Kapat"
                className="w-11 h-11 -ml-2 flex items-center justify-center rounded-xl text-[#2D1E18] hover:bg-[#FAF4EE] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>

              <p className="text-sm font-bold text-[#2D1E18] tabular-nums">
                Hareket {previewIndex + 1} / {routine.movements.length}
              </p>

              <button
                type="button"
                onClick={() => setPreviewIndex(null)}
                aria-label="Önizlemeyi kapat"
                className="w-11 h-11 -mr-2 flex items-center justify-center rounded-xl text-[#6B574E] hover:text-[#2D1E18] hover:bg-[#FAF4EE] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              className="grid gap-1.5 mt-3"
              style={{
                gridTemplateColumns: `repeat(${routine.movements.length}, minmax(0, 1fr))`,
              }}
            >
              {routine.movements.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setPreviewIndex(idx)}
                  aria-label={`${idx + 1}. harekete geç`}
                  className={`h-1.5 rounded-full transition-colors cursor-pointer ${
                    idx === previewIndex
                      ? 'bg-[#C85A32]'
                      : idx < previewIndex
                      ? 'bg-[#E89B7C]'
                      : 'bg-[#F2E5DC]'
                  }`}
                />
              ))}
            </div>
          </header>

          {/* Center Full-Screen Stage */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.main
              key={previewItem.id}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 16, scale: 0.985 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -16, scale: 0.985 }}
              transition={springOrReduced(prefersReducedMotion, GENTLE_SPRING)}
              className="flex-1 flex flex-col items-center justify-center text-center py-4 w-full max-w-2xl mx-auto"
            >
            <h2 className="text-2xl sm:text-3xl font-bold text-[#2D1E18] tracking-tight">
              {previewEx.name}
            </h2>

            <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
              <span className="px-3.5 py-1 rounded-full bg-[#E3EEEC] text-xs font-bold text-[#2D1E18] tabular-nums">
                {previewEx.mode === 'reps'
                  ? `${previewItem.reps ?? previewEx.defaultReps ?? 10} tekrar · ${previewItem.durationSec} sn`
                  : `${previewItem.durationSec} sn sabit dur`}
              </span>
              {previewEx.mode === 'reps' ? (
                <span className="px-3.5 py-1 rounded-full bg-[#F9EAE4] text-xs font-bold text-[#C85A32] tabular-nums">
                  {playbackStatus?.phase === 'done'
                    ? `${previewItem.reps ?? previewEx.defaultReps ?? 10}/${
                        previewItem.reps ?? previewEx.defaultReps ?? 10
                      } tekrar tamamlandı`
                    : `Tekrar ${playbackStatus?.currentRep ?? 1} / ${
                        previewItem.reps ?? previewEx.defaultReps ?? 10
                      }`}
                </span>
              ) : (
                <span className="px-3.5 py-1 rounded-full bg-[#F9EAE4] text-xs font-bold text-[#C85A32] tabular-nums">
                  {playbackStatus?.phase === 'done'
                    ? `${previewItem.durationSec} sn sabit duruş tamamlandı`
                    : playbackStatus?.phase === 'holding'
                    ? `Sabit dur · ${playbackStatus.holdRemainingSec ?? previewItem.durationSec} sn`
                    : `Pozisyona geç · ${previewItem.durationSec} sn sabit dur`}
                </span>
              )}
            </div>

            {previewEx.bilateral && (
              <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#FAF4EE] mt-3">
                <button
                  type="button"
                  onClick={() => {
                    setPreviewSide('right');
                    setPreviewReplayKey((k) => k + 1);
                  }}
                  className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    previewSide === 'right'
                      ? 'bg-[#C85A32] text-white'
                      : 'text-[#6B574E] hover:text-[#2D1E18]'
                  }`}
                >
                  Sağ taraf
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPreviewSide('left');
                    setPreviewReplayKey((k) => k + 1);
                  }}
                  className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    previewSide === 'left'
                      ? 'bg-[#C85A32] text-white'
                      : 'text-[#6B574E] hover:text-[#2D1E18]'
                  }`}
                >
                  Sol taraf
                </button>
              </div>
            )}

            <div className="my-3 flex items-center justify-center">
              <CharacterPose
                gender={gender}
                poseId={previewEx.poseId}
                side={previewEx.bilateral ? previewSide : 'none'}
                archColor="peach"
                size="workout"
                showMotionCues
                targetReps={
                  previewEx.mode === 'reps'
                    ? (previewItem.reps ?? previewEx.defaultReps ?? 10)
                    : undefined
                }
                totalDurationSec={previewItem.durationSec}
                replayTrigger={previewReplayKey}
                onPlaybackStatusChange={setPlaybackStatus}
                animateMode={previewEx.mode === 'reps' ? 'reps' : 'preview'}
                className="sm:w-80 sm:h-80"
              />
            </div>

            <div className="flex flex-col items-center gap-2.5 w-full max-w-md">
              <button
                type="button"
                onClick={() => setPreviewReplayKey((k) => k + 1)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FAF4EE] hover:bg-[#F9EAE4] text-xs font-semibold text-[#2D1E18] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#C85A32]" />
                <span>Hareketi baştan izle</span>
              </button>

              <div className="w-full rounded-2xl bg-[#FAF4EE] border border-[#2D1E18]/8 px-4 py-3 text-left space-y-2">
                <p className="text-xs sm:text-sm text-[#2D1E18] leading-relaxed">
                  <span className="font-bold">Duruş: </span>
                  {previewEx.setupText}
                </p>
                <ol className="space-y-1.5">
                  {previewEx.prepSteps.map((step, i) => (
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
                <p className="text-xs text-[#6B574E] pt-1 border-t border-[#2D1E18]/6">
                  {gender === 'male' ? previewEx.cueMale : previewEx.cueFemale}
                </p>
              </div>
            </div>
            </motion.main>
          </AnimatePresence>

          {/* Bottom Controls */}
          <footer className="w-full max-w-2xl mx-auto pt-2 space-y-2.5">
            <div className="flex items-center gap-3">
              <button
                type="button"
                disabled={previewIndex === 0}
                onClick={() => setPreviewIndex((i) => (i === null ? null : Math.max(0, i - 1)))}
                className="flex-1 h-12 rounded-2xl bg-[#FAF4EE] hover:bg-[#F9EAE4] disabled:opacity-40 disabled:pointer-events-none text-[#2D1E18] font-semibold text-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Önceki</span>
              </button>
              <button
                type="button"
                disabled={previewIndex >= routine.movements.length - 1}
                onClick={() =>
                  setPreviewIndex((i) =>
                    i === null ? null : Math.min(routine.movements.length - 1, i + 1)
                  )
                }
                className="flex-1 h-12 rounded-2xl bg-[#FAF4EE] hover:bg-[#F9EAE4] disabled:opacity-40 disabled:pointer-events-none text-[#2D1E18] font-semibold text-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Sonraki</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setPreviewIndex(null);
                onStartRoutine(routine);
              }}
              className="w-full h-12 rounded-2xl bg-[#C85A32] hover:bg-[#B34B26] text-white font-semibold text-base flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-md"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Rutini başlat</span>
            </button>
          </footer>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add to Program Bottom Sheet */}
      <AnimatePresence>
        {showAddSheet && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={REDUCED_FADE_TRANSITION}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#2D1E18]/45 backdrop-blur-xs p-0 sm:p-4"
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.97 }}
              transition={springOrReduced(prefersReducedMotion, SHEET_SPRING)}
              className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-5 shadow-xl"
            >
              <div className="w-10 h-1.5 bg-[#2D1E18]/15 rounded-full mx-auto mb-4 sm:hidden" />
              <h2 className="text-lg font-bold text-[#2D1E18]">Programıma ekle</h2>
              <p className="text-sm text-[#6B574E] mt-1 mb-4">
                “{routine.name}” hareketlerini mevcut bir programına ekle veya yeni program oluştur.
              </p>

              <div className="space-y-2 max-h-60 overflow-y-auto mb-4">
                {programs.map((prog) => (
                  <button
                    key={prog.id}
                    type="button"
                    onClick={() => {
                      setShowAddSheet(false);
                      onAddToProgram(routine, prog.id);
                    }}
                    className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-[#FAF4EE] hover:bg-[#F9EAE4] text-left cursor-pointer"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#2D1E18]">{prog.name}</p>
                      <p className="text-xs text-[#6B574E]">{prog.movements.length} hareket</p>
                    </div>
                    <span className="text-xs font-semibold text-[#C85A32]">Ekle</span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setShowAddSheet(false);
                    onAddToProgram(routine, 'new');
                  }}
                  className="w-full flex items-center justify-center gap-2 p-3.5 rounded-2xl bg-[#C85A32] hover:bg-[#B34B26] text-white font-semibold text-sm cursor-pointer"
                >
                  <span>+ Yeni program oluştur</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowAddSheet(false)}
                className="w-full h-11 rounded-2xl bg-[#FAF4EE] text-[#2D1E18] font-semibold text-sm cursor-pointer"
              >
                Vazgeç
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
