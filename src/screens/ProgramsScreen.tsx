import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Check,
  ChevronRight,
  Pencil,
  Play,
  Plus,
  Save,
  Search,
  Trash2,
} from 'lucide-react';
import { CharacterPose } from '../components/CharacterPose';
import { EmptyProgramIllustration } from '../components/Illustrations';
import { BODY_REGIONS, EXERCISES, EXERCISE_MAP } from '../data/exercises';
import {
  ROUTINES,
  computeMovementsEstimatedTotalSeconds,
} from '../data/routines';
import {
  BodyRegionId,
  CustomProgram,
  Gender,
  RoutineMovementItem,
  SessionRecord,
  WeekdayKey,
} from '../types';
import {
  ALL_WEEKDAYS,
  formatDurationShort,
  formatMinutesRounded,
  getWeekDates,
  getWeekdayKey,
} from '../utils/storage';

interface StarterTemplate {
  id: string;
  name: string;
  subtitle: string;
  days: WeekdayKey[];
  exerciseIds: string[];
}

const FEMALE_STARTER_TEMPLATES: StarterTemplate[] = [
  {
    id: 'tpl-f-1',
    name: 'Zarif Duruş ve Boyun',
    subtitle: 'Boyun, omuz ve göğüs rahatlaması',
    days: ['Pzt', 'Çar', 'Cum'],
    exerciseIds: ['neck-forward', 'neck-side', 'shoulder-roll', 'shoulder-open'],
  },
  {
    id: 'tpl-f-2',
    name: 'Kalça ve Bel Akışı',
    subtitle: 'Pelvik denge ve yumuşak omurga',
    days: ['Sal', 'Per', 'Cmt'],
    exerciseIds: ['hip-lunge', 'pigeon-seated', 'cat-cow', 'child-pose'],
  },
];

const MALE_STARTER_TEMPLATES: StarterTemplate[] = [
  {
    id: 'tpl-m-1',
    name: 'Üst Beden ve Omuz Açma',
    subtitle: 'Göğüs, omuz ve sırt mobilitesi',
    days: ['Pzt', 'Çar', 'Cum'],
    exerciseIds: ['shoulder-roll', 'shoulder-open', 'arm-cross', 'chest-clasp'],
  },
  {
    id: 'tpl-m-2',
    name: 'Sırt ve Arka Bacak',
    subtitle: 'Bel sertliği ve hamstring esnemesi',
    days: ['Sal', 'Per', 'Cmt'],
    exerciseIds: ['calf-stretch', 'hip-lunge', 'hamstring-seated', 'cat-cow'],
  },
];

interface ProgramsScreenProps {
  gender: Gender;
  programs: CustomProgram[];
  history: SessionRecord[];
  onStartCreate: () => void;
  onUseTemplate: (template: { name: string; movements: RoutineMovementItem[]; days: WeekdayKey[] }) => void;
  onEditProgram: (programId: string) => void;
  onStartProgram: (program: CustomProgram) => void;
}

export const ProgramsScreen: React.FC<ProgramsScreenProps> = ({
  gender,
  programs,
  history,
  onStartCreate,
  onUseTemplate,
  onEditProgram,
  onStartProgram,
}) => {
  const weekDates = getWeekDates(0);
  const todayKey = getWeekdayKey();
  const templates = gender === 'male' ? MALE_STARTER_TEMPLATES : FEMALE_STARTER_TEMPLATES;

  const handleApplyTemplate = (tpl: StarterTemplate) => {
    const stamp = Date.now();
    const movements: RoutineMovementItem[] = tpl.exerciseIds
      .map((eid, idx): RoutineMovementItem | null => {
        const ex = EXERCISE_MAP[eid];
        if (!ex) return null;
        return {
          id: `tpl-m-${stamp}-${idx}`,
          exerciseId: ex.id,
          durationSec: ex.defaultDurationSec,
          reps: ex.defaultReps,
        };
      })
      .filter((x): x is RoutineMovementItem => x !== null);
    onUseTemplate({ name: tpl.name, movements, days: tpl.days });
  };

  // Check completion/partial status for scheduled programs on each day of current week
  const getDayPlanState = (dayKey: WeekdayKey, dateISO: string): 'completed' | 'partial' | 'scheduled' | 'none' => {
    const scheduled = programs.filter((p) => p.days.includes(dayKey));
    if (scheduled.length === 0) return 'none';
    const dayRecords = history.filter(
      (h) => h.dateISO === dateISO && scheduled.some((p) => p.id === h.sourceId)
    );
    if (dayRecords.some((r) => r.status === 'completed')) return 'completed';
    if (dayRecords.some((r) => r.status === 'partial')) return 'partial';
    return 'scheduled';
  };

  if (programs.length === 0) {
    return (
      <div className="px-4 sm:px-6 lg:px-8 pt-4 pb-24 md:pb-10 max-w-3xl mx-auto">
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="min-w-0">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#2D1E18]">
              Programım
            </h1>
            <p className="text-sm text-[#6B574E] mt-1 leading-relaxed">
              {gender === 'male'
                ? 'Hedefine özel mobilite programı oluştur ve düzenli ilerle.'
                : 'Kendine özel bir egzersiz programı oluştur ve düzenli ilerle.'}
            </p>
          </div>
          <CharacterPose
            gender={gender}
            poseId="shoulder_open"
            archColor="petrol"
            size="card"
            className="w-24 h-24 shrink-0"
          />
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-8 flex flex-col items-center text-center shadow-[0_8px_30px_rgba(45,30,24,0.04)] border border-[#2D1E18]/6">
          <EmptyProgramIllustration />
          <h2 className="text-xl font-bold text-[#2D1E18] mt-3">Henüz bir programın yok.</h2>
          <p className="text-sm text-[#6B574E] mt-1.5 max-w-xs leading-relaxed">
            Hedefine uygun hareketlerle kendi programını oluştur.
          </p>
          <button
            type="button"
            onClick={onStartCreate}
            className="mt-6 w-full max-w-xs h-12 rounded-2xl bg-[#C85A32] hover:bg-[#B34B26] text-white font-semibold text-base flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
          >
            <Plus className="w-5 h-5" />
            <span>Program oluştur</span>
          </button>
        </div>

        {/* Gender-Personalized Quick Templates */}
        <section className="mt-6" aria-label="Önerilen şablonlar">
          <p className="text-xs font-bold text-[#6B574E] mb-2.5">
            {gender === 'male'
              ? 'Erkek profili için hazır program şablonları'
              : 'Kadın profili için hazır program şablonları'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {templates.map((tpl) => {
              const firstEx = EXERCISE_MAP[tpl.exerciseIds[0]];
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => handleApplyTemplate(tpl)}
                  className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#FAF4EE] hover:bg-[#F9EAE4] transition-colors text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shrink-0 overflow-hidden">
                      <CharacterPose
                        gender={gender}
                        poseId={firstEx?.poseId ?? 'shoulder_open'}
                        archColor="none"
                        size="thumb"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#2D1E18] truncate">{tpl.name}</p>
                      <p className="text-xs text-[#6B574E] truncate">{tpl.subtitle}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#C85A32] shrink-0" />
                </button>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8 pt-4 pb-24 md:pb-10 max-w-4xl mx-auto">
      <div className="flex items-center justify-between gap-4 mb-5">
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#2D1E18]">
            Programım
          </h1>
          <p className="text-sm text-[#6B574E] mt-1">
            Oluşturduğun programlarla düzenli egzersiz yap.
          </p>
        </div>
        <CharacterPose
          gender={gender}
          poseId="arm_cross"
          archColor="peach"
          size="card"
          className="w-24 h-24 shrink-0"
        />
      </div>

      {/* Bu hafta plan strip */}
      <section className="mb-6">
        <h2 className="text-sm font-bold text-[#2D1E18] mb-2.5">Bu hafta</h2>
        <div className="bg-[#FAF4EE] rounded-2xl p-3.5 grid grid-cols-7 gap-1.5">
          {weekDates.map((day) => {
            const state = getDayPlanState(day.key, day.dateISO);
            return (
              <div key={day.key} className="flex flex-col items-center gap-1.5">
                <span
                  className={`text-xs font-bold ${
                    day.key === todayKey ? 'text-[#C85A32]' : 'text-[#2D1E18]'
                  }`}
                >
                  {day.key}
                </span>
                <div
                  title={
                    state === 'completed'
                      ? 'Tamamlandı'
                      : state === 'partial'
                      ? 'Kısmen tamamlandı'
                      : state === 'scheduled'
                      ? 'Planlı'
                      : 'Dinlenme'
                  }
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                    state === 'completed'
                      ? 'bg-[#C85A32] text-white'
                      : state === 'partial'
                      ? 'bg-[#F9EAE4] border-2 border-[#C85A32] text-[#C85A32]'
                      : state === 'scheduled'
                      ? 'bg-white border border-[#C85A32]/40 text-[#C85A32]'
                      : 'bg-white/70 text-[#B4A39B]'
                  }`}
                >
                  {state === 'completed' ? (
                    <Check className="w-4 h-4 stroke-[2.5]" />
                  ) : state === 'partial' ? (
                    <span className="w-2.5 h-2.5 rounded-full bg-[#C85A32]" />
                  ) : state === 'scheduled' ? (
                    <span className="w-2 h-2 rounded-full bg-[#C85A32]/50" />
                  ) : (
                    '·'
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Saved Programs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {programs.map((program) => {
          const totalSec = computeMovementsEstimatedTotalSeconds(program.movements);
          const firstEx = EXERCISE_MAP[program.movements[0]?.exerciseId];
          const todayRecords = history.filter(
            (h) => h.sourceId === program.id && h.dateISO === weekDates.find((d) => d.isToday)?.dateISO
          );
          const todayCompleted = todayRecords.some((r) => r.status === 'completed');
          const todayPartial = !todayCompleted && todayRecords.some((r) => r.status === 'partial');

          return (
            <div
              key={program.id}
              className="rounded-3xl bg-[#FAF4EE] p-4 sm:p-5 flex flex-col justify-between gap-4"
            >
              <button
                type="button"
                onClick={() => onEditProgram(program.id)}
                className="flex items-center justify-between gap-3 text-left cursor-pointer group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shrink-0 overflow-hidden">
                    <CharacterPose
                      gender={gender}
                      poseId={firstEx?.poseId ?? 'neck_side'}
                      archColor="none"
                      size="thumb"
                      className="w-14 h-14"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-[#2D1E18] truncate group-hover:text-[#C85A32] transition-colors">
                      {program.name}
                    </h3>
                    <p className="text-xs text-[#6B574E] mt-0.5 tabular-nums">
                      {formatMinutesRounded(totalSec)} · {program.movements.length} hareket
                    </p>
                    <p className="text-xs text-[#6B574E] mt-1 truncate">
                      {program.days.length > 0 ? program.days.join(', ') : 'Elle başlatılır'}
                      {todayCompleted
                        ? ' · Bugün tamamlandı'
                        : todayPartial
                        ? ' · Bugün kısmen tamamlandı'
                        : ''}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-[#6B574E] shrink-0" />
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => onStartProgram(program)}
                  className="h-11 rounded-2xl bg-[#C85A32] hover:bg-[#B34B26] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Başla</span>
                </button>
                <button
                  type="button"
                  onClick={() => onEditProgram(program.id)}
                  className="h-11 rounded-2xl bg-white hover:bg-[#F9EAE4] text-[#2D1E18] font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Pencil className="w-4 h-4" />
                  <span>Düzenle</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add New Program CTA */}
      <button
        type="button"
        onClick={onStartCreate}
        className="mt-5 w-full h-12 rounded-2xl bg-[#FAF4EE] hover:bg-[#F9EAE4] text-[#2D1E18] font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
      >
        <Plus className="w-4 h-4" />
        <span>Program oluştur</span>
      </button>
    </div>
  );
};

interface AddExercisesScreenProps {
  gender: Gender;
  onBack: () => void;
  onConfirmAdd: (items: RoutineMovementItem[]) => void;
}

export const AddExercisesScreen: React.FC<AddExercisesScreenProps> = ({
  gender,
  onBack,
  onConfirmAdd,
}) => {
  const [mode, setMode] = useState<'routines' | 'exercises'>('routines');
  const [regionFilter, setRegionFilter] = useState<BodyRegionId | 'all'>('all');
  const [query, setQuery] = useState('');
  const [selectedRoutineIds, setSelectedRoutineIds] = useState<string[]>([]);
  const [selectedExerciseIds, setSelectedExerciseIds] = useState<string[]>([]);

  const q = query.trim().toLocaleLowerCase('tr');

  const filteredRoutines = useMemo(() => {
    return ROUTINES.filter((r) => {
      if (regionFilter !== 'all' && r.regionId !== regionFilter) return false;
      if (!q) return true;
      return (
        r.name.toLocaleLowerCase('tr').includes(q) ||
        r.movements.some((m) => EXERCISE_MAP[m.exerciseId]?.name.toLocaleLowerCase('tr').includes(q))
      );
    });
  }, [regionFilter, q]);

  const filteredExercises = useMemo(() => {
    return EXERCISES.filter((ex) => {
      if (regionFilter !== 'all' && ex.regionId !== regionFilter) return false;
      if (!q) return true;
      return ex.name.toLocaleLowerCase('tr').includes(q);
    });
  }, [regionFilter, q]);

  const toggleRoutine = (id: string) => {
    setSelectedRoutineIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleExercise = (id: string) => {
    setSelectedExerciseIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const totalSelectedCount = selectedRoutineIds.length + selectedExerciseIds.length;

  const handleConfirm = () => {
    const newItems: RoutineMovementItem[] = [];
    const stamp = Date.now();
    selectedRoutineIds.forEach((rid, rIdx) => {
      const routine = ROUTINES.find((r) => r.id === rid);
      routine?.movements.forEach((m, mIdx) => {
        newItems.push({
          ...m,
          id: `pm-${stamp}-${rIdx}-${mIdx}`,
        });
      });
    });
    selectedExerciseIds.forEach((eid, eIdx) => {
      const ex = EXERCISE_MAP[eid];
      if (!ex) return;
      newItems.push({
        id: `pm-${stamp}-ex-${eIdx}`,
        exerciseId: ex.id,
        durationSec: ex.defaultDurationSec,
        reps: ex.defaultReps,
      });
    });
    onConfirmAdd(newItems);
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8 pt-4 pb-28 max-w-3xl mx-auto">
      <button
        type="button"
        onClick={onBack}
        aria-label="Geri"
        className="w-11 h-11 -ml-2 flex items-center justify-center rounded-xl text-[#2D1E18] hover:bg-[#FAF4EE] transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-5 h-5" />
      </button>

      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#2D1E18] mt-1">
        Hareket ekle
      </h1>
      <p className="text-sm text-[#6B574E] mt-1 mb-4">
        Programına eklemek istediğin hazır rutini veya hareketleri seç.
      </p>

      {/* Search */}
      <div className="relative mb-4">
        <Search className="w-4 h-4 text-[#6B574E] absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Rutin veya hareket ara"
          className="w-full h-11 pl-11 pr-4 rounded-2xl bg-[#FAF4EE] text-sm text-[#2D1E18] placeholder:text-[#8E7A70] focus:outline-none focus:ring-2 focus:ring-[#C85A32]/40"
        />
      </div>

      {/* Mode Switch */}
      <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-[#FAF4EE] mb-3">
        <button
          type="button"
          onClick={() => setMode('routines')}
          className={`h-10 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
            mode === 'routines' ? 'bg-[#C85A32] text-white' : 'text-[#2D1E18]'
          }`}
        >
          Hazır rutinler
        </button>
        <button
          type="button"
          onClick={() => setMode('exercises')}
          className={`h-10 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
            mode === 'exercises' ? 'bg-[#C85A32] text-white' : 'text-[#2D1E18]'
          }`}
        >
          Hareketler
        </button>
      </div>

      {/* Region Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-4">
        <button
          type="button"
          onClick={() => setRegionFilter('all')}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
            regionFilter === 'all' ? 'bg-[#C85A32] text-white' : 'bg-[#FAF4EE] text-[#2D1E18]'
          }`}
        >
          Tümü
        </button>
        {BODY_REGIONS.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setRegionFilter(r.id)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              regionFilter === r.id ? 'bg-[#C85A32] text-white' : 'bg-[#FAF4EE] text-[#2D1E18]'
            }`}
          >
            {r.name}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="space-y-2.5">
        {mode === 'routines'
          ? filteredRoutines.map((routine) => {
              const checked = selectedRoutineIds.includes(routine.id);
              const totalSec = computeMovementsEstimatedTotalSeconds(routine.movements);
              return (
                <button
                  key={routine.id}
                  type="button"
                  onClick={() => toggleRoutine(routine.id)}
                  className={`w-full flex items-center justify-between gap-3 p-3 rounded-2xl transition-colors text-left cursor-pointer ${
                    checked ? 'bg-[#F9EAE4]' : 'bg-[#FAF4EE]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shrink-0 overflow-hidden">
                      <CharacterPose gender={gender} poseId={routine.heroPoseId} archColor="none" size="thumb" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#2D1E18] truncate">{routine.name}</p>
                      <p className="text-xs text-[#6B574E] tabular-nums">
                        {formatMinutesRounded(totalSec)} · {routine.movements.length} hareket
                      </p>
                    </div>
                  </div>
                  <div
                    className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 border ${
                      checked
                        ? 'bg-[#C85A32] border-[#C85A32] text-white'
                        : 'bg-white border-[#2D1E18]/25'
                    }`}
                  >
                    {checked && <Check className="w-4 h-4 stroke-[2.5]" />}
                  </div>
                </button>
              );
            })
          : filteredExercises.map((ex) => {
              const checked = selectedExerciseIds.includes(ex.id);
              const detailMeta =
                ex.mode === 'reps'
                  ? `${ex.defaultReps ?? 8} tekrar · ${ex.defaultDurationSec} sn`
                  : `${ex.defaultDurationSec} sn sabit dur`;
              return (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => toggleExercise(ex.id)}
                  className={`w-full flex items-center justify-between gap-3 p-3 rounded-2xl transition-colors text-left cursor-pointer ${
                    checked ? 'bg-[#F9EAE4]' : 'bg-[#FAF4EE]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shrink-0 overflow-hidden">
                      <CharacterPose gender={gender} poseId={ex.poseId} archColor="none" size="thumb" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#2D1E18] truncate">{ex.name}</p>
                      <p className="text-xs text-[#6B574E] tabular-nums">
                        {ex.bilateral ? `${detailMeta} × 2` : detailMeta}
                      </p>
                    </div>
                  </div>
                  <div
                    className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 border ${
                      checked
                        ? 'bg-[#C85A32] border-[#C85A32] text-white'
                        : 'bg-white border-[#2D1E18]/25'
                    }`}
                  >
                    {checked && <Check className="w-4 h-4 stroke-[2.5]" />}
                  </div>
                </button>
              );
            })}

        {((mode === 'routines' && filteredRoutines.length === 0) ||
          (mode === 'exercises' && filteredExercises.length === 0)) && (
          <div className="rounded-3xl bg-[#FAF4EE] p-8 text-center">
            <p className="text-sm font-bold text-[#2D1E18]">
              Eşleşen {mode === 'routines' ? 'rutin' : 'hareket'} bulunamadı
            </p>
            <p className="text-xs text-[#6B574E] mt-1 mb-4">
              Farklı bir arama kelimesi veya vücut bölgesi seçebilirsin.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setRegionFilter('all');
              }}
              className="px-4 py-2 rounded-xl bg-white text-xs font-semibold text-[#2D1E18] hover:bg-[#F9EAE4] transition-colors cursor-pointer"
            >
              Filtreleri temizle
            </button>
          </div>
        )}
      </div>

      {/* Bottom CTA */}
      <div className="esne-bottom-actions fixed bottom-0 left-0 right-0 z-30 bg-gradient-to-t from-[#FCFBF9] via-[#FCFBF9] to-transparent pt-5 pb-5 px-4">
        <div className="max-w-3xl mx-auto">
          <button
            type="button"
            disabled={totalSelectedCount === 0}
            onClick={handleConfirm}
            className="w-full h-12 rounded-2xl bg-[#C85A32] disabled:bg-[#D9C7BE] hover:bg-[#B34B26] text-white font-semibold text-base transition-colors cursor-pointer disabled:cursor-not-allowed shadow-md"
          >
            Seçilenleri ekle ({totalSelectedCount})
          </button>
        </div>
      </div>
    </div>
  );
};

interface EditProgramScreenProps {
  gender: Gender;
  isExisting: boolean;
  initialName: string;
  initialMovements: RoutineMovementItem[];
  initialDays: WeekdayKey[];
  onBack: () => void;
  onAddMoreExercises: (draft: { name: string; movements: RoutineMovementItem[]; days: WeekdayKey[] }) => void;
  onSave: (data: { name: string; movements: RoutineMovementItem[]; days: WeekdayKey[] }) => void;
  onDelete?: () => void;
}

export const EditProgramScreen: React.FC<EditProgramScreenProps> = ({
  gender,
  isExisting,
  initialName,
  initialMovements,
  initialDays,
  onBack,
  onAddMoreExercises,
  onSave,
  onDelete,
}) => {
  const [name, setName] = useState(initialName);
  const [movements, setMovements] = useState<RoutineMovementItem[]>(initialMovements);
  const [days, setDays] = useState<WeekdayKey[]>(initialDays);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const toggleDay = (day: WeekdayKey) => {
    setDays((prev) => (prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]));
  };

  const moveItem = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= movements.length) return;
    const copy = [...movements];
    const [removed] = copy.splice(idx, 1);
    copy.splice(target, 0, removed);
    setMovements(copy);
  };

  const adjustDuration = (idx: number, delta: number) => {
    setMovements((prev) =>
      prev.map((m, i) =>
        i === idx ? { ...m, durationSec: Math.max(10, Math.min(180, m.durationSec + delta)) } : m
      )
    );
  };

  const removeItem = (idx: number) => {
    setMovements((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSave = () => {
    if (!name.trim()) {
      setErrorMsg('Lütfen programına bir ad ver.');
      return;
    }
    if (movements.length === 0) {
      setErrorMsg('Kaydetmek için en az bir hareket eklemelisin.');
      return;
    }
    setErrorMsg(null);
    onSave({ name: name.trim(), movements, days });
  };

  const estimatedSec = computeMovementsEstimatedTotalSeconds(movements);

  return (
    <div className="px-4 sm:px-6 lg:px-8 pt-4 pb-32 max-w-3xl mx-auto">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          aria-label="Geri"
          className="w-11 h-11 -ml-2 flex items-center justify-center rounded-xl text-[#2D1E18] hover:bg-[#FAF4EE] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        {isExisting && onDelete && (
          confirmDelete ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="px-3 py-1.5 rounded-xl bg-[#FAF4EE] text-xs font-semibold text-[#2D1E18] cursor-pointer"
              >
                Vazgeç
              </button>
              <button
                type="button"
                onClick={onDelete}
                className="px-3 py-1.5 rounded-xl bg-[#C85A32] text-xs font-semibold text-white cursor-pointer"
              >
                Silmeyi onayla
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="px-3 py-2 rounded-xl text-xs font-semibold text-[#C85A32] hover:bg-[#F9EAE4] flex items-center gap-1.5 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              <span>Programı sil</span>
            </button>
          )
        )}
      </div>

      <div className="flex items-center justify-between gap-4 mt-1 mb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#2D1E18]">
            Programı düzenle
          </h1>
          <p className="text-sm text-[#6B574E] mt-1">
            Programının içeriğini, süresini ve hangi günlerde yapacağını belirle.
          </p>
        </div>
        <CharacterPose gender={gender} poseId="shoulder_open" archColor="peach" size="card" className="w-20 h-20 shrink-0" />
      </div>

      {/* Program Name */}
      <label className="block mb-5">
        <span className="text-xs font-bold text-[#2D1E18] mb-1.5 block">Program adı</span>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Örn. Sabah Mobilitesi"
          className="w-full h-12 px-4 rounded-2xl bg-white border border-[#2D1E18]/15 text-base font-semibold text-[#2D1E18] focus:outline-none focus:ring-2 focus:ring-[#C85A32]/40"
        />
      </label>

      {/* Movements Header */}
      <div className="flex items-center justify-between mb-2.5">
        <span className="text-sm font-bold text-[#2D1E18]">
          Hareketler ({movements.length}) · {formatDurationShort(estimatedSec)}
        </span>
        <button
          type="button"
          onClick={() => onAddMoreExercises({ name, movements, days })}
          className="text-xs font-bold text-[#C85A32] hover:underline flex items-center gap-1 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Hareket ekle</span>
        </button>
      </div>

      {/* Movements List */}
      <div className="space-y-2 mb-6">
        {movements.map((item, idx) => {
          const ex = EXERCISE_MAP[item.exerciseId];
          if (!ex) return null;
          return (
            <div
              key={item.id}
              className="flex items-center justify-between gap-2 p-2.5 rounded-2xl bg-[#FAF4EE]"
            >
              <div className="flex items-center gap-2.5 min-w-0 flex-1">
                <span className="text-xs font-bold text-[#6B574E] w-4 text-center tabular-nums">
                  {idx + 1}
                </span>
                <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center shrink-0 overflow-hidden">
                  <CharacterPose gender={gender} poseId={ex.poseId} archColor="none" size="thumb" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#2D1E18] truncate">{ex.name}</p>
                  <p className="text-[11px] text-[#6B574E] tabular-nums">
                    {ex.mode === 'reps'
                      ? `${item.reps ?? ex.defaultReps ?? 8} tekrar · `
                      : 'Sabit dur · '}
                    {ex.bilateral ? `${item.durationSec} sn × 2` : `${item.durationSec} sn`}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => adjustDuration(idx, -5)}
                  aria-label="Süreyi azalt"
                  className="w-8 h-8 rounded-lg bg-white text-xs font-bold text-[#2D1E18] hover:bg-[#F9EAE4] cursor-pointer"
                >
                  -5
                </button>
                <button
                  type="button"
                  onClick={() => adjustDuration(idx, 5)}
                  aria-label="Süreyi artır"
                  className="w-8 h-8 rounded-lg bg-white text-xs font-bold text-[#2D1E18] hover:bg-[#F9EAE4] cursor-pointer"
                >
                  +5
                </button>
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => moveItem(idx, -1)}
                  aria-label="Yukarı taşı"
                  className="w-8 h-8 rounded-lg bg-white text-[#2D1E18] disabled:opacity-30 flex items-center justify-center cursor-pointer"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  disabled={idx === movements.length - 1}
                  onClick={() => moveItem(idx, 1)}
                  aria-label="Aşağı taşı"
                  className="w-8 h-8 rounded-lg bg-white text-[#2D1E18] disabled:opacity-30 flex items-center justify-center cursor-pointer"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => removeItem(idx)}
                  aria-label="Hareketi kaldır"
                  className="w-8 h-8 rounded-lg bg-white text-[#C85A32] hover:bg-[#F9EAE4] flex items-center justify-center cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Days Picker (Optional) */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-bold text-[#2D1E18]">Uygulanacak günler</span>
          <span className="text-xs text-[#6B574E]">İsteğe bağlı</span>
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          {ALL_WEEKDAYS.map((day) => {
            const active = days.includes(day);
            return (
              <button
                key={day}
                type="button"
                onClick={() => toggleDay(day)}
                className={`h-10 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#C85A32] text-white'
                    : 'bg-[#FAF4EE] text-[#2D1E18] hover:bg-[#F9EAE4]'
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>

      {errorMsg && (
        <p className="text-sm font-semibold text-[#C85A32] mb-3">{errorMsg}</p>
      )}

      {/* Save Sticky CTA */}
      <div className="esne-bottom-actions fixed bottom-0 left-0 right-0 z-30 bg-gradient-to-t from-[#FCFBF9] via-[#FCFBF9] to-transparent pt-5 pb-5 px-4">
        <div className="max-w-3xl mx-auto">
          <button
            type="button"
            onClick={handleSave}
            className="w-full h-12 rounded-2xl bg-[#C85A32] hover:bg-[#B34B26] text-white font-semibold text-base flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-md"
          >
            <Save className="w-4 h-4" />
            <span>Kaydet</span>
          </button>
        </div>
      </div>
    </div>
  );
};
