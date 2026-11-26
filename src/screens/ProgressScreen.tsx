import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  List,
  Search,
} from 'lucide-react';
import { CharacterPose } from '../components/CharacterPose';
import { EmptyProgressIllustration } from '../components/Illustrations';
import { Gender, SessionRecord } from '../types';
import { formatTurkishDate, getWeekDates } from '../utils/storage';

interface ProgressScreenProps {
  gender: Gender;
  history: SessionRecord[];
  onExploreRoutines: () => void;
  onOpenHistory: () => void;
}

export const ProgressScreen: React.FC<ProgressScreenProps> = ({
  gender,
  history,
  onExploreRoutines,
  onOpenHistory,
}) => {
  const [weekOffset, setWeekOffset] = useState(0);
  const weekDays = useMemo(() => getWeekDates(weekOffset), [weekOffset]);

  // Empty state on first use
  if (history.length === 0) {
    return (
      <div className="px-4 sm:px-6 lg:px-8 pt-4 pb-24 md:pb-10 max-w-3xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#2D1E18] mb-6">
          İlerleme
        </h1>
        <div className="bg-white rounded-3xl p-6 sm:p-10 flex flex-col items-center text-center shadow-[0_8px_30px_rgba(45,30,24,0.04)] border border-[#2D1E18]/6">
          <EmptyProgressIllustration />
          <p className="text-base font-medium text-[#2D1E18] max-w-xs mt-4 leading-relaxed">
            İlk rutinini tamamladığında ilerlemen burada görünecek.
          </p>
          <button
            type="button"
            onClick={onExploreRoutines}
            className="mt-6 w-full max-w-xs h-12 rounded-2xl bg-[#C85A32] hover:bg-[#B34B26] text-white font-semibold text-base flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
          >
            <Search className="w-4 h-4" />
            <span>Rutinleri keşfet</span>
          </button>
        </div>
      </div>
    );
  }

  // Filter records belonging to the selected week
  const weekDateSet = new Set(weekDays.map((d) => d.dateISO));
  const weekRecords = history.filter((r) => weekDateSet.has(r.dateISO));

  // Metric 1: Aktif gün — counts each day with >= 1 completed movement once
  const activeDaySet = new Set(
    weekRecords.filter((r) => r.completedMovements > 0).map((r) => r.dateISO)
  );
  const activeDaysCount = activeDaySet.size;

  // Metric 2: Aktif süre — includes activeSeconds from both full and partial sessions
  const weekActiveSeconds = weekRecords.reduce((sum, r) => sum + r.activeSeconds, 0);
  const weekActiveMinutes =
    weekActiveSeconds > 0 ? Math.max(1, Math.round(weekActiveSeconds / 60)) : 0;

  // Metric 3: Tamamlanan rutin — counts ONLY fully completed sessions
  const completedRoutinesCount = weekRecords.filter((r) => r.status === 'completed').length;

  // Daily minutes for bar chart
  const dailyMinutes = weekDays.map((d) => {
    const secs = weekRecords
      .filter((r) => r.dateISO === d.dateISO)
      .reduce((sum, r) => sum + r.activeSeconds, 0);
    return {
      ...d,
      minutes: secs > 0 ? Math.max(1, Math.round(secs / 60)) : 0,
    };
  });

  const maxMinutes = Math.max(12, ...dailyMinutes.map((d) => d.minutes));
  const yMax = Math.ceil(maxMinutes / 4) * 4;

  const weekLabel =
    weekOffset === 0
      ? 'Bu hafta'
      : weekOffset === -1
      ? 'Geçen hafta'
      : `${Math.abs(weekOffset)} hafta önce`;

  return (
    <div className="px-4 sm:px-6 lg:px-8 pt-4 pb-24 md:pb-10 max-w-4xl mx-auto">
      <div className="flex items-center justify-between gap-4 mb-5">
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#2D1E18]">
            İlerleme
          </h1>
          <p className="text-sm text-[#6B574E] mt-1">
            Rutinlerine sadık kalarak ilerlemeni takip et.
          </p>
        </div>
        <CharacterPose
          gender={gender}
          poseId="shoulder_open"
          archColor="peach"
          size="card"
          className="w-24 h-24 shrink-0"
        />
      </div>

      {/* Week Switcher */}
      <div className="rounded-2xl bg-[#FAF4EE] px-3 py-2 flex items-center justify-between mb-4">
        <button
          type="button"
          onClick={() => setWeekOffset((w) => w - 1)}
          aria-label="Önceki hafta"
          className="w-9 h-9 rounded-xl flex items-center justify-center text-[#2D1E18] hover:bg-white transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="text-sm font-bold text-[#2D1E18]">{weekLabel}</span>
        <button
          type="button"
          disabled={weekOffset >= 0}
          onClick={() => setWeekOffset((w) => Math.min(0, w + 1))}
          aria-label="Sonraki hafta"
          className="w-9 h-9 rounded-xl flex items-center justify-center text-[#2D1E18] hover:bg-white disabled:opacity-30 transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* 7-Day Strip */}
      <div className="grid grid-cols-7 gap-2 mb-5">
        {weekDays.map((day) => {
          const isActive = activeDaySet.has(day.dateISO);
          return (
            <div key={day.dateISO} className="flex flex-col items-center gap-1.5">
              <span className="text-xs font-bold text-[#2D1E18]">{day.letter}</span>
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold tabular-nums ${
                  isActive
                    ? 'bg-[#C85A32] text-white'
                    : day.isToday
                    ? 'bg-[#F9EAE4] text-[#C85A32] border border-[#C85A32]/40'
                    : 'bg-[#FAF4EE] text-[#2D1E18]'
                }`}
              >
                {day.dayNum}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bar Chart */}
      <div className="rounded-3xl bg-[#FAF4EE] p-4 sm:p-5 mb-4">
        <div className="flex gap-3 items-end h-40">
          {/* Y Axis Labels */}
          <div className="flex flex-col justify-between h-full text-[11px] font-medium text-[#6B574E] tabular-nums py-1">
            <span>{yMax} dk</span>
            <span>{Math.round(yMax * 0.66)} dk</span>
            <span>{Math.round(yMax * 0.33)} dk</span>
            <span>0 dk</span>
          </div>

          {/* Bars */}
          <div className="flex-1 grid grid-cols-7 gap-2 h-full items-end border-b border-[#2D1E18]/10 pb-1">
            {dailyMinutes.map((day) => {
              const heightPct = day.minutes > 0 ? Math.max(12, (day.minutes / yMax) * 100) : 0;
              return (
                <div key={day.dateISO} className="h-full flex flex-col justify-end items-center">
                  {day.minutes > 0 && (
                    <div
                      className="w-full max-w-[26px] rounded-t-lg bg-[#89B0AC] transition-all duration-300"
                      style={{ height: `${heightPct}%` }}
                      title={`${day.key}: ${day.minutes} dk`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
        <div className="flex gap-3 mt-2">
          <div className="w-9" />
          <div className="flex-1 grid grid-cols-7 gap-2 text-center">
            {dailyMinutes.map((day) => (
              <span key={day.dateISO} className="text-[11px] font-medium text-[#6B574E]">
                {day.key}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 3 Key Metric Cards */}
      <div className="grid grid-cols-3 gap-2.5 mb-4">
        <div className="rounded-2xl bg-[#FAF4EE] p-3.5 text-center">
          <Calendar className="w-4 h-4 text-[#2D1E18] mx-auto mb-1.5" />
          <p className="text-xl font-extrabold text-[#2D1E18] tabular-nums">{activeDaysCount}</p>
          <p className="text-xs text-[#6B574E]">aktif gün</p>
        </div>
        <div className="rounded-2xl bg-[#FAF4EE] p-3.5 text-center">
          <Clock className="w-4 h-4 text-[#2D1E18] mx-auto mb-1.5" />
          <p className="text-xl font-extrabold text-[#2D1E18] tabular-nums">
            {weekActiveMinutes} dk
          </p>
          <p className="text-xs text-[#6B574E]">aktif süre</p>
        </div>
        <div className="rounded-2xl bg-[#FAF4EE] p-3.5 text-center">
          <Check className="w-4 h-4 text-[#2D1E18] mx-auto mb-1.5" />
          <p className="text-xl font-extrabold text-[#2D1E18] tabular-nums">
            {completedRoutinesCount}
          </p>
          <p className="text-xs text-[#6B574E] leading-tight">tamamlanan rutin</p>
        </div>
      </div>

      {/* Session History Entry */}
      <button
        type="button"
        onClick={onOpenHistory}
        className="w-full h-14 px-4 rounded-2xl bg-[#FAF4EE] hover:bg-[#F9EAE4] flex items-center justify-between transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <List className="w-5 h-5 text-[#2D1E18]" />
          <span className="text-sm font-bold text-[#2D1E18]">Seans geçmişi</span>
        </div>
        <ChevronRight className="w-5 h-5 text-[#6B574E]" />
      </button>
    </div>
  );
};

interface SessionHistoryScreenProps {
  gender: Gender;
  history: SessionRecord[];
  onBack: () => void;
}

export const SessionHistoryScreen: React.FC<SessionHistoryScreenProps> = ({
  gender,
  history,
  onBack,
}) => {
  const [filter, setFilter] = useState<'all' | 'completed' | 'partial'>('all');

  const filtered = useMemo(() => {
    return history.filter((r) => (filter === 'all' ? true : r.status === filter));
  }, [history, filter]);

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
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#2D1E18]">
            Seans geçmişi
          </h1>
          <p className="text-sm text-[#6B574E] mt-1">
            Tamamladığın ve kısmen tamamladığın seansları gör.
          </p>
        </div>
        <CharacterPose
          gender={gender}
          poseId="arm_cross"
          archColor="petrol"
          size="card"
          className="w-24 h-24 shrink-0"
        />
      </div>

      {/* Filter selector */}
      <div className="mb-4">
        <select
          aria-label="Seans durumu filtresi"
          value={filter}
          onChange={(e) => setFilter(e.target.value as 'all' | 'completed' | 'partial')}
          className="w-full h-11 px-4 rounded-2xl bg-[#FAF4EE] text-sm font-semibold text-[#2D1E18] focus:outline-none focus:ring-2 focus:ring-[#C85A32]/40 cursor-pointer"
        >
          <option value="all">Tümü</option>
          <option value="completed">Tamamlandı</option>
          <option value="partial">Kısmen tamamlandı</option>
        </select>
      </div>

      {/* History Rows */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl bg-[#FAF4EE] p-8 text-center">
          <p className="text-sm font-bold text-[#2D1E18]">
            Bu filtreyle eşleşen seans bulunmuyor
          </p>
          <p className="text-xs text-[#6B574E] mt-1 mb-4">
            Tüm kayıtlı seanslarını görmek için filtreyi sıfırlayabilirsin.
          </p>
          <button
            type="button"
            onClick={() => setFilter('all')}
            className="px-4 py-2 rounded-xl bg-white hover:bg-[#F9EAE4] text-xs font-semibold text-[#2D1E18] transition-colors cursor-pointer"
          >
            Tümünü göster
          </button>
        </div>
      ) : (
        <div className="space-y-2.5">
          {filtered.map((rec) => {
            const mins = Math.max(1, Math.round(rec.activeSeconds / 60));
            const isCompleted = rec.status === 'completed';
            return (
              <div
                key={rec.id}
                className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#FAF4EE]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shrink-0 overflow-hidden">
                    <CharacterPose
                      gender={rec.gender}
                      poseId="shoulder_open"
                      archColor="none"
                      size="thumb"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#2D1E18] truncate">{rec.title}</p>
                    <p className="text-xs text-[#6B574E] mt-0.5 tabular-nums">
                      {formatTurkishDate(rec.dateISO)} · {mins} dk
                    </p>
                  </div>
                </div>

                <span
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shrink-0 ${
                    isCompleted
                      ? 'bg-[#E3EEEC] text-[#2D1E18]'
                      : 'bg-[#F9EAE4] text-[#2D1E18]'
                  }`}
                >
                  {isCompleted ? (
                    <Check className="w-3.5 h-3.5 text-[#2E6F5E] stroke-[2.5]" />
                  ) : (
                    <span className="w-3 h-3 rounded-full border-2 border-[#C85A32] border-t-transparent inline-block" />
                  )}
                  <span>{isCompleted ? 'Tamamlandı' : 'Kısmen tamamlandı'}</span>
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
