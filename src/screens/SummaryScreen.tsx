import React from 'react';
import { Check, Clock, FastForward, Home, Layers, Play } from 'lucide-react';
import { CharacterPose } from '../components/CharacterPose';
import { CompletionBadgeIllustration } from '../components/Illustrations';
import { SessionRecord } from '../types';
import { formatDurationShort, getWeekDates } from '../utils/storage';

interface SummaryScreenProps {
  record: SessionRecord;
  history: SessionRecord[];
  onGoToday: () => void;
  onGoProgress: () => void;
}

export const SummaryScreen: React.FC<SummaryScreenProps> = ({
  record,
  history,
  onGoToday,
  onGoProgress,
}) => {
  const isPartial = record.status === 'partial';
  const weekDays = getWeekDates(0);

  const activeDaySet = new Set(
    history.filter((h) => h.completedMovements > 0 || h.activeSeconds > 0).map((h) => h.dateISO)
  );
  const activeDaysThisWeek = weekDays.filter((d) => activeDaySet.has(d.dateISO)).length;

  return (
    <div className="min-h-dvh bg-[#FCFBF9] flex flex-col justify-between pb-8 max-w-2xl mx-auto">
      <div>
        <CompletionBadgeIllustration partial={isPartial} />

        <div className="px-4 sm:px-6 text-center -mt-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#2D1E18] tracking-tight">
            {isPartial ? 'Seans kaydedildi' : 'Rutin tamamlandı'}
          </h1>

          {isPartial ? (
            <p className="inline-block mt-2 px-4 py-1 rounded-full bg-[#F9EAE4] text-xs font-bold text-[#2D1E18]">
              Kısmen tamamlandı
            </p>
          ) : (
            <p className="text-sm text-[#6B574E] mt-1.5">
              {record.title} rutinini başarıyla tamamladın.
            </p>
          )}

          {/* 3 Metric Cards */}
          <div className="grid grid-cols-3 gap-2.5 mt-6">
            <div className="rounded-2xl bg-[#FAF4EE] p-3.5 text-center">
              <div className="flex justify-center mb-1.5 text-[#2D1E18]">
                {isPartial ? <Play className="w-4 h-4" /> : <Layers className="w-4 h-4" />}
              </div>
              <p className="text-base sm:text-lg font-extrabold text-[#2D1E18] tabular-nums">
                {record.completedMovements} / {record.totalMovements}
              </p>
              <p className="text-[11px] text-[#6B574E] mt-0.5">hareket</p>
            </div>

            <div className="rounded-2xl bg-[#FAF4EE] p-3.5 text-center">
              <div className="flex justify-center mb-1.5 text-[#2D1E18]">
                <Clock className="w-4 h-4" />
              </div>
              <p className="text-base sm:text-lg font-extrabold text-[#2D1E18] tabular-nums">
                {formatDurationShort(record.activeSeconds)}
              </p>
              <p className="text-[11px] text-[#6B574E] mt-0.5">Aktif süre</p>
            </div>

            <div className="rounded-2xl bg-[#FAF4EE] p-3.5 text-center">
              <div className="flex justify-center mb-1.5 text-[#2D1E18]">
                {isPartial ? <FastForward className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
              </div>
              {isPartial ? (
                <>
                  <p className="text-base sm:text-lg font-extrabold text-[#2D1E18] tabular-nums">
                    {record.skippedCount} hareket
                  </p>
                  <p className="text-[11px] text-[#6B574E] mt-0.5">atlandı</p>
                </>
              ) : (
                <>
                  <p className="text-base sm:text-lg font-extrabold text-[#2D1E18] tabular-nums">
                    {formatDurationShort(record.totalSeconds)}
                  </p>
                  <p className="text-[11px] text-[#6B574E] mt-0.5">Toplam süre</p>
                </>
              )}
            </div>
          </div>

          {isPartial ? (
            <div className="flex flex-col items-center mt-5">
              <p className="text-xs text-[#6B574E] mb-2 tabular-nums">
                Toplam seans süresi: {formatDurationShort(record.totalSeconds)}
              </p>
              <CharacterPose
                gender={record.gender}
                poseId="shoulder_open"
                archColor="peach"
                size="hero"
                className="w-44 h-44"
              />
            </div>
          ) : (
            /* Weekly Progress Strip */
            <div className="mt-7">
              <p className="text-sm font-bold text-[#2D1E18] mb-3">
                Bu hafta {Math.max(1, activeDaysThisWeek)}. gün
              </p>
              <div className="grid grid-cols-7 gap-2 max-w-sm mx-auto">
                {weekDays.map((day, idx) => {
                  const done = activeDaySet.has(day.dateISO);
                  return (
                    <div key={day.dateISO} className="flex flex-col items-center gap-1.5">
                      <span className="text-xs font-bold text-[#2D1E18]">{day.letter}</span>
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold tabular-nums ${
                          done
                            ? 'bg-[#C85A32] text-white'
                            : 'bg-[#FAF4EE] text-[#6B574E]'
                        }`}
                      >
                        {done ? <Check className="w-4 h-4 stroke-[2.5]" /> : idx + 1}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="px-4 sm:px-6 mt-8 space-y-2.5">
        <button
          type="button"
          onClick={onGoToday}
          className="w-full h-12 rounded-2xl bg-[#C85A32] hover:bg-[#B34B26] text-white font-semibold text-base flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
        >
          <Home className="w-4 h-4" />
          <span>Bugün’e dön</span>
        </button>
        <button
          type="button"
          onClick={onGoProgress}
          className="w-full h-11 rounded-2xl bg-[#FAF4EE] hover:bg-[#F9EAE4] text-[#2D1E18] font-semibold text-sm transition-colors cursor-pointer"
        >
          İlerlemeyi gör
        </button>
      </div>
    </div>
  );
};
