import React, { useState } from 'react';
import { ChevronRight, Laptop, Moon, Play, Sun } from 'lucide-react';
import { CharacterAvatar, CharacterPose } from '../components/CharacterPose';
import { EXERCISE_MAP } from '../data/exercises';
import { ROUTINE_MAP, computeMovementsEstimatedTotalSeconds } from '../data/routines';
import { CustomProgram, Gender, IncompleteSession, RoutineDefinition } from '../types';
import { formatMinutesRounded, getWeekdayKey } from '../utils/storage';

interface TodayScreenProps {
  gender: Gender;
  incompleteSession: IncompleteSession | null;
  programs: CustomProgram[];
  onOpenProfile: () => void;
  onResumeIncomplete: () => void;
  onStartRoutine: (routine: RoutineDefinition) => void;
  onStartProgram: (program: CustomProgram) => void;
  onOpenRoutineDetail: (routineId: string) => void;
}

const FIXED_QUICK_CARDS = [
  {
    id: 'sabah-esnemesi',
    title: 'Sabah Esnemesi',
    icon: Sun,
    cardClass: 'bg-[#C85A32] text-white',
    iconClass: 'text-white',
    subClass: 'text-white/90',
  },
  {
    id: 'masa-basi-rahatlama',
    title: 'Masa Başı Rahatlama',
    icon: Laptop,
    cardClass: 'bg-[#F9EAE4] text-[#2D1E18]',
    iconClass: 'text-[#2D1E18]',
    subClass: 'text-[#6B574E]',
  },
  {
    id: 'uyku-oncesi-esneme',
    title: 'Uyku Öncesi Esneme',
    icon: Moon,
    cardClass: 'bg-[#FAF4EE] text-[#2D1E18]',
    iconClass: 'text-[#2D1E18]',
    subClass: 'text-[#6B574E]',
  },
] as const;

export const TodayScreen: React.FC<TodayScreenProps> = ({
  gender,
  incompleteSession,
  programs,
  onOpenProfile,
  onResumeIncomplete,
  onStartRoutine,
  onStartProgram,
  onOpenRoutineDetail,
}) => {
  const todayKey = getWeekdayKey();
  const scheduledToday = programs.filter((p) => p.days.includes(todayKey));
  const [selectedPlanIdx, setSelectedPlanIdx] = useState(0);

  const safeSelectedPlanIdx = Math.min(selectedPlanIdx, Math.max(0, scheduledToday.length - 1));
  const activeScheduled =
    scheduledToday.length > 0 ? scheduledToday[safeSelectedPlanIdx] : null;

  // Personalized daily suggestion based on selected gender & hour
  const hour = new Date().getHours();
  const suggestedRoutineId =
    hour < 12
      ? gender === 'male'
        ? 'omuz-rahatlatma-rutini'
        : 'sabah-esnemesi'
      : hour < 18
      ? gender === 'male'
        ? 'kalca-acilisi'
        : 'masa-basi-boyun-molasi'
      : 'uyku-oncesi-esneme';

  const suggestedRoutine = ROUTINE_MAP[suggestedRoutineId] ?? ROUTINE_MAP['sabah-esnemesi'];

  const incompleteExercise = incompleteSession
    ? EXERCISE_MAP[incompleteSession.movements[incompleteSession.currentIndex]?.exerciseId]
    : undefined;
  const scheduledFirstExercise = activeScheduled
    ? EXERCISE_MAP[activeScheduled.movements[0]?.exerciseId]
    : undefined;

  return (
    <div className="px-4 sm:px-6 lg:px-8 pt-4 pb-24 md:pb-10 max-w-4xl mx-auto">
      {/* Top Header */}
      <header className="flex items-center justify-between mb-4">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#2D1E18]">Bugün</h1>
        <button
          type="button"
          onClick={onOpenProfile}
          aria-label="Profil ve karakter ayarları"
          className="flex items-center gap-2 rounded-full p-1 hover:bg-[#F9EAE4]/60 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C85A32]"
        >
          <span className="hidden sm:inline text-xs font-medium text-[#6B574E] pl-2">
            Profil
          </span>
          <CharacterAvatar gender={gender} size="md" />
        </button>
      </header>

      {/* Main Responsive Grid: Top Priority Hero + Quick Routines */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Top Priority Card */}
        <section className="lg:col-span-7" aria-label="Günün öncelikli egzersizi">
          {incompleteSession ? (
            <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-[0_8px_30px_rgba(45,30,24,0.05)] border border-[#2D1E18]/6">
              <div className="grid grid-cols-12 gap-3 items-center">
                <div className="col-span-7 space-y-2.5">
                  <p className="text-xs font-semibold text-[#C85A32]">Yarım kalan seans</p>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#2D1E18] leading-tight text-balance">
                    {incompleteSession.title}
                  </h2>
                  <p className="text-sm text-[#6B574E]">
                    Kaldığın yerden devam etmeye hazırsın.
                  </p>
                </div>
                <div className="col-span-5 flex justify-end">
                  <CharacterPose
                    gender={gender}
                    poseId={incompleteExercise?.poseId ?? 'neck_side'}
                    archColor="petrol"
                    size="card"
                    className="w-32 h-32 sm:w-40 sm:h-40"
                  />
                </div>
              </div>

              {/* Segmented progress */}
              <div className="mt-4">
                <div className="flex items-center justify-between text-xs font-semibold text-[#2D1E18] mb-2">
                  <span>
                    Hareket {incompleteSession.currentIndex + 1} / {incompleteSession.movements.length}
                  </span>
                  <span className="text-[#6B574E]">
                    {incompleteExercise?.name ?? ''}
                  </span>
                </div>
                <div
                  className="grid gap-1.5"
                  style={{
                    gridTemplateColumns: `repeat(${incompleteSession.movements.length}, minmax(0, 1fr))`,
                  }}
                >
                  {incompleteSession.movements.map((m, idx) => (
                    <div
                      key={m.id}
                      className={`h-1.5 rounded-full transition-colors ${
                        idx <= incompleteSession.currentIndex ? 'bg-[#C85A32]' : 'bg-[#F2E5DC]'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={onResumeIncomplete}
                className="mt-5 w-full h-12 rounded-2xl bg-[#C85A32] hover:bg-[#B34B26] active:scale-[0.99] text-white font-semibold text-base flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Devam et</span>
              </button>

              {scheduledToday.length > 0 && (
                <div className="mt-4 pt-4 border-t border-[#2D1E18]/8">
                  <p className="text-xs font-semibold text-[#6B574E] mb-2">
                    Bugüne planlanan programlar ({scheduledToday.length})
                  </p>
                  <div className="space-y-2">
                    {scheduledToday.map((prog) => (
                      <button
                        key={prog.id}
                        type="button"
                        onClick={() => onStartProgram(prog)}
                        className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#FAF4EE] hover:bg-[#F9EAE4] transition-colors text-left cursor-pointer"
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#2D1E18]">{prog.name}</p>
                          <p className="text-xs text-[#6B574E]">
                            {formatMinutesRounded(
                              computeMovementsEstimatedTotalSeconds(prog.movements)
                            )}{' '}
                            · {prog.movements.length} hareket
                          </p>
                        </div>
                        <span className="text-xs font-semibold text-[#C85A32] flex items-center gap-1 whitespace-nowrap">
                          Başla <ChevronRight className="w-4 h-4" />
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : activeScheduled ? (
            <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-[0_8px_30px_rgba(45,30,24,0.05)] border border-[#2D1E18]/6">
              {scheduledToday.length > 1 && (
                <div className="flex items-center gap-1.5 mb-3 overflow-x-auto pb-1">
                  {scheduledToday.map((prog, idx) => (
                    <button
                      key={prog.id}
                      type="button"
                      onClick={() => setSelectedPlanIdx(idx)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                        idx === safeSelectedPlanIdx
                          ? 'bg-[#C85A32] text-white'
                          : 'bg-[#FAF4EE] text-[#6B574E] hover:text-[#2D1E18]'
                      }`}
                    >
                      {prog.name}
                    </button>
                  ))}
                </div>
              )}

              <div className="text-center">
                <p className="text-xs font-semibold text-[#C85A32] mb-1">Bugünkü programın</p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#2D1E18] text-balance">
                  {activeScheduled.name}
                </h2>
                <div className="flex justify-center my-3">
                  <CharacterPose
                    gender={gender}
                    poseId={scheduledFirstExercise?.poseId ?? 'hip_lunge'}
                    archColor="peach"
                    size="hero"
                    animateMode="hold"
                  />
                </div>
                <p className="text-sm font-medium text-[#6B574E] mb-4">
                  {formatMinutesRounded(
                    computeMovementsEstimatedTotalSeconds(activeScheduled.movements)
                  )}{' '}
                  · {activeScheduled.movements.length} hareket
                </p>
                <button
                  type="button"
                  onClick={() => onStartProgram(activeScheduled)}
                  className="w-full h-12 rounded-2xl bg-[#C85A32] hover:bg-[#B34B26] active:scale-[0.99] text-white font-semibold text-base flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Başla</span>
                </button>
              </div>
            </div>
          ) : (
            /* Default Ready Suggestion — Screen 03 Editorial Heritage */
            <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-[0_8px_30px_rgba(45,30,24,0.05)] border border-[#2D1E18]/6">
              <div className="grid grid-cols-12 gap-2 items-center">
                <div className="col-span-6 space-y-3">
                  <h2 className="text-[28px] sm:text-[34px] leading-[1.12] tracking-tight text-[#2D1E18] text-balance">
                    {gender === 'female' ? (
                      <>
                        <span className="font-semibold block">Daha</span>
                        <span className="font-editorial italic block">rahat bir</span>
                        <span className="font-editorial italic font-semibold text-[#C85A32] block">
                          sen.
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="font-semibold block">Daha</span>
                        <span className="font-editorial italic block">esnek bir</span>
                        <span className="font-editorial italic font-semibold text-[#C85A32] block">
                          gün.
                        </span>
                      </>
                    )}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#6B574E] leading-relaxed">
                    {gender === 'female'
                      ? suggestedRoutine.descriptionFemale
                      : suggestedRoutine.descriptionMale}
                  </p>
                  <p className="text-xs font-semibold text-[#2D1E18]">
                    Önerilen: {suggestedRoutine.name} ·{' '}
                    {formatMinutesRounded(
                      computeMovementsEstimatedTotalSeconds(suggestedRoutine.movements)
                    )}
                  </p>
                </div>
                <div className="col-span-6 flex justify-center">
                  <CharacterPose
                    gender={gender}
                    poseId={suggestedRoutine.heroPoseId}
                    archColor={gender === 'male' ? 'petrol' : 'peach'}
                    size="hero"
                    animateMode="hold"
                    className="w-40 h-40 sm:w-52 sm:h-52"
                  />
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onStartRoutine(suggestedRoutine)}
                  className="flex-1 h-12 rounded-2xl bg-[#C85A32] hover:bg-[#B34B26] active:scale-[0.99] text-white font-semibold text-base flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Başla</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenRoutineDetail(suggestedRoutine.id)}
                  className="h-12 px-4 rounded-2xl bg-[#FAF4EE] hover:bg-[#F9EAE4] text-[#2D1E18] font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  İncele
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Right / Bottom Section: Fixed 3 Quick Routine Cards (Screen 03 Layout Preserved) */}
        <section className="lg:col-span-5" aria-label="Hızlı rutinler">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base sm:text-lg font-bold text-[#2D1E18]">Rutini seç</h2>
            <span className="text-xs text-[#6B574E]">
              {gender === 'male' ? 'Erkek rehberliği' : 'Kadın rehberliği'}
            </span>
          </div>

          {/* Exact 3 fixed cards: equal width, narrow gap, left-aligned thin line icons, name middle, duration bottom */}
          <div className="grid grid-cols-3 gap-2.5">
            {FIXED_QUICK_CARDS.map((card) => {
              const Icon = card.icon;
              const routine = ROUTINE_MAP[card.id];
              const durationLabel = routine
                ? formatMinutesRounded(computeMovementsEstimatedTotalSeconds(routine.movements))
                : '5 dk';
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => onOpenRoutineDetail(card.id)}
                  className={`${card.cardClass} rounded-[18px] p-3.5 sm:p-4 flex flex-col justify-between items-start text-left min-h-[126px] sm:min-h-[144px] transition-transform active:scale-[0.97] hover:brightness-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C85A32]`}
                >
                  <Icon className={`w-6 h-6 ${card.iconClass}`} strokeWidth={1.6} />
                  <span className="text-[13px] sm:text-sm font-bold leading-snug mt-3">
                    {card.title}
                  </span>
                  <span className={`text-xs font-medium mt-2 tabular-nums ${card.subClass}`}>
                    {durationLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
