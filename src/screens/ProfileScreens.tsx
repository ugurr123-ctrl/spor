import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  Bell,
  ChevronRight,
  RotateCw,
  Smartphone,
  Timer,
  User,
  Volume2,
  Wind,
} from 'lucide-react';
import { CHARACTER_SPRING, CUE_SPRING, springOrReduced } from '../utils/motion';
import {
  Gender,
  ReminderSettings,
  SoundSettings,
  VoiceSpeed,
  VoiceTone,
  WeekdayKey,
} from '../types';
import {
  speakCoaching,
  stopCoachingSpeech,
  subscribeSpeaking,
  triggerFeedback,
} from '../utils/audioHaptics';
import { ALL_WEEKDAYS } from '../utils/storage';

interface ProfileScreenProps {
  gender: Gender;
  reminder: ReminderSettings;
  sound: SoundSettings;
  onBack: () => void;
  onOpenCharacter: () => void;
  onOpenReminder: () => void;
  onOpenSound: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  gender,
  reminder,
  sound,
  onBack,
  onOpenCharacter,
  onOpenReminder,
  onOpenSound,
}) => {
  return (
    <div className="px-4 sm:px-6 lg:px-8 pt-4 pb-12 max-w-2xl mx-auto">
      <button
        type="button"
        onClick={onBack}
        aria-label="Geri"
        className="w-11 h-11 -ml-2 flex items-center justify-center rounded-xl text-[#2D1E18] hover:bg-[#FAF4EE] transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-5 h-5" />
      </button>

      <div className="flex items-center justify-between gap-4 mt-1 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#2D1E18]">Profil</h1>
          <p className="text-sm text-[#6B574E] mt-1">
            {gender === 'male' ? 'Erkek 3B karakter aktif' : 'Kadın 3B karakter aktif'}
          </p>
        </div>
        <div className="relative w-28 h-28 shrink-0 flex items-end justify-center">
          <div
            aria-hidden="true"
            className="absolute inset-x-2 bottom-0 top-3 rounded-t-full bg-[#E3EEEC]"
          />
          <img
            src={`/assets/characters/${gender}-rest-v2.png`}
            alt={gender === 'male' ? 'Erkek 3B karakter önizlemesi' : 'Kadın 3B karakter önizlemesi'}
            className="relative z-10 h-[96%] w-auto object-contain mix-blend-multiply select-none"
          />
        </div>
      </div>

      <div className="space-y-3">
        <button
          type="button"
          onClick={onOpenCharacter}
          className="w-full h-16 px-4 rounded-2xl bg-[#FAF4EE] hover:bg-[#F9EAE4] flex items-center justify-between transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <User className="w-5 h-5 text-[#2D1E18]" />
            <div className="text-left">
              <p className="text-base font-bold text-[#2D1E18]">Karakter</p>
              <p className="text-xs text-[#6B574E]">
                {gender === 'male' ? 'Erkek' : 'Kadın'}
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-[#6B574E]" />
        </button>

        <button
          type="button"
          onClick={onOpenReminder}
          className="w-full h-16 px-4 rounded-2xl bg-[#FAF4EE] hover:bg-[#F9EAE4] flex items-center justify-between transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <Bell className="w-5 h-5 text-[#2D1E18]" />
            <div className="text-left">
              <p className="text-base font-bold text-[#2D1E18]">Hatırlatıcı</p>
              <p className="text-xs text-[#6B574E] tabular-nums">
                {reminder.enabled ? `${reminder.time} · ${reminder.days.join(', ')}` : 'Kapalı'}
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-[#6B574E]" />
        </button>

        <button
          type="button"
          onClick={onOpenSound}
          className="w-full h-16 px-4 rounded-2xl bg-[#FAF4EE] hover:bg-[#F9EAE4] flex items-center justify-between transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <Volume2 className="w-5 h-5 text-[#2D1E18]" />
            <div className="text-left">
              <p className="text-base font-bold text-[#2D1E18]">Ses ve titreşim</p>
              <p className="text-xs text-[#6B574E]">
                {sound.soundEnabled ? 'Ses açık' : 'Ses kapalı'} ·{' '}
                {sound.vibrationEnabled ? 'Titreşim açık' : 'Titreşim kapalı'}
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-[#6B574E]" />
        </button>
      </div>
    </div>
  );
};

interface SelectCharacterScreenProps {
  currentGender: Gender;
  onBack: () => void;
  onSaveGender: (gender: Gender) => void;
}

export const SelectCharacterScreen: React.FC<SelectCharacterScreenProps> = ({
  currentGender,
  onBack,
  onSaveGender,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [selected, setSelected] = useState<Gender>(currentGender);
  const [angle, setAngle] = useState<'rest' | '0' | '45' | '315'>('rest');

  const rotateAngle = () => {
    setAngle((prev) =>
      prev === 'rest' ? '45' : prev === '45' ? '0' : prev === '0' ? '315' : 'rest'
    );
  };
  const angleLabel = angle === 'rest' ? '3B Model' : `${angle}°`;

  return (
    <div className="px-4 sm:px-6 lg:px-8 pt-4 pb-10 max-w-2xl mx-auto">
      <button
        type="button"
        onClick={onBack}
        aria-label="Geri"
        className="w-11 h-11 -ml-2 flex items-center justify-center rounded-xl text-[#2D1E18] hover:bg-[#FAF4EE] transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-5 h-5" />
      </button>

      <div className="flex items-center justify-between gap-2 mt-1">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#2D1E18]">
          Karakterini seç
        </h1>
        <button
          type="button"
          onClick={rotateAngle}
          className="px-3 py-1.5 rounded-xl bg-[#FAF4EE] hover:bg-[#F9EAE4] text-xs font-semibold text-[#2D1E18] flex items-center gap-1.5 cursor-pointer"
        >
          <RotateCw className="w-3.5 h-3.5" />
          <span>Açıyı çevir ({angleLabel})</span>
        </button>
      </div>
      <p className="text-sm text-[#6B574E] mt-1 mb-6">
        Uygulamadaki egzersizlerde görünecek karakteri belirle. Öneriler ve egzersiz yönlendirmeleri seçimine göre kişiselleştirilir.
      </p>

      {/* Two Character Cards */}
      <div className="grid grid-cols-2 gap-3.5 mb-5">
        {(['male', 'female'] as Gender[]).map((g) => {
          const active = selected === g;
          const imgSrc =
            angle === 'rest'
              ? `/assets/characters/${g}-rest-v2.png`
              : `/assets/characters/${g}-${angle}.png`;
          return (
            <motion.button
              key={g}
              type="button"
              onClick={() => setSelected(g)}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
              transition={springOrReduced(prefersReducedMotion, CHARACTER_SPRING)}
              className="flex flex-col items-center cursor-pointer group"
            >
              <motion.div
                animate={{
                  scale: prefersReducedMotion ? 1 : active ? 1.015 : 0.99,
                  opacity: active ? 1 : 0.86,
                }}
                transition={springOrReduced(prefersReducedMotion, CHARACTER_SPRING)}
                className={`w-full aspect-[3/4] rounded-3xl p-3 flex items-end justify-center border-2 overflow-hidden ${
                  g === 'male' ? 'bg-[#E3EEEC]' : 'bg-[#F9EAE4]'
                } ${active ? 'border-[#C85A32] shadow-md' : 'border-transparent hover:opacity-100'}`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img
                    key={`${g}-${angle}`}
                    src={imgSrc}
                    alt={g === 'male' ? 'Erkek 3D karakter' : 'Kadın 3D karakter'}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.96, y: 6 }
                    }
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.97, y: -4 }
                    }
                    transition={springOrReduced(prefersReducedMotion, CHARACTER_SPRING)}
                    className={`h-[92%] w-auto object-contain ${
                      angle === 'rest'
                        ? 'mix-blend-multiply'
                        : 'drop-shadow-[0_6px_12px_rgba(45,30,24,0.08)]'
                    }`}
                  />
                </AnimatePresence>
              </motion.div>

              <div className="flex items-center gap-2 mt-3">
                <span
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    active ? 'border-[#C85A32]' : 'border-[#2D1E18]/40'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="selected-gender-dot"
                      transition={springOrReduced(prefersReducedMotion, CUE_SPRING)}
                      className="w-2.5 h-2.5 rounded-full bg-[#C85A32]"
                    />
                  )}
                </span>
                <span className="text-base font-bold text-[#2D1E18]">
                  {g === 'male' ? 'Erkek' : 'Kadın'}
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Personalization Preview Note */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={selected}
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
          transition={springOrReduced(prefersReducedMotion, CUE_SPRING)}
          className="rounded-2xl bg-[#FAF4EE] p-4 mb-6"
        >
          <p className="text-xs font-bold text-[#C85A32]">
            {selected === 'male' ? 'Erkek deneyimi özeti' : 'Kadın deneyimi özeti'}
          </p>
          <p className="text-xs text-[#6B574E] mt-1 leading-relaxed">
            {selected === 'male'
              ? 'Üst sırt, göğüs açma, kalça fleksörü ve hamstring mobilitesini öne çıkaran yönlendirmeler ve erkek 3D model görünür.'
              : 'Boyun-omuz rahatlama, omurga akışı ve zarif duruş dengesini öne çıkaran yönlendirmeler ve kadın 3D model görünür.'}
          </p>
        </motion.div>
      </AnimatePresence>

      <button
        type="button"
        onClick={() => onSaveGender(selected)}
        className="w-full h-12 rounded-2xl bg-[#C85A32] hover:bg-[#B34B26] text-white font-semibold text-base transition-colors cursor-pointer shadow-sm"
      >
        Kaydet
      </button>
    </div>
  );
};

interface ReminderSettingsScreenProps {
  reminder: ReminderSettings;
  onBack: () => void;
  onSave: (settings: ReminderSettings) => Promise<void>;
}

export const ReminderSettingsScreen: React.FC<ReminderSettingsScreenProps> = ({
  reminder,
  onBack,
  onSave,
}) => {
  const [enabled, setEnabled] = useState(reminder.enabled);
  const [days, setDays] = useState<WeekdayKey[]>(reminder.days);
  const [time, setTime] = useState(reminder.time);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const toggleDay = (day: WeekdayKey) => {
    setErrorMsg(null);
    setDays((prev) => (prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]));
  };

  const [saving, setSaving] = useState(false);
  const handleSaveReminder = async () => {
    if (saving) return;
    if (enabled && days.length === 0) {
      setErrorMsg('Hatırlatıcı açıkken en az bir gün seçmelisin.');
      return;
    }
    setErrorMsg(null);
    setSaving(true);
    try { await onSave({ enabled, days, time }); }
    catch (e) { setErrorMsg(e instanceof Error ? e.message : 'Hatırlatıcı kurulamadı. Tekrar dene.'); }
    finally { setSaving(false); }
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8 pt-4 pb-10 max-w-2xl mx-auto">
      <button
        type="button"
        onClick={onBack}
        aria-label="Geri"
        className="w-11 h-11 -ml-2 flex items-center justify-center rounded-xl text-[#2D1E18] hover:bg-[#FAF4EE] transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-5 h-5" />
      </button>

      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#2D1E18] mt-1">
        Hatırlatıcı
      </h1>
      <p className="text-sm text-[#6B574E] mt-1 mb-6">
        Rutinlerini düzenli yapmak için hatırlatıcı kur.
      </p>

      {/* Enable Toggle */}
      <div className="rounded-2xl bg-[#FAF4EE] px-4 py-4 flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Bell className="w-5 h-5 text-[#2D1E18]" />
          <span className="text-base font-bold text-[#2D1E18]">Hatırlatıcıyı aç</span>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={enabled}
          onClick={() => setEnabled((v) => !v)}
          className={`w-12 h-7 rounded-full p-1 transition-colors cursor-pointer ${
            enabled ? 'bg-[#C85A32]' : 'bg-[#D6C7BF]'
          }`}
        >
          <span
            className={`block w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
              enabled ? 'translate-x-5' : 'translate-x-0'
            }`}
          />
        </button>
      </div>

      {/* Days */}
      <div className={`transition-opacity ${enabled ? 'opacity-100' : 'opacity-50'}`}>
        <p className="text-sm font-bold text-[#2D1E18] mb-2.5">Günler</p>
        <div className="grid grid-cols-7 gap-1.5 mb-6">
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

        {/* Time */}
        <p className="text-sm font-bold text-[#2D1E18] mb-2.5">Saat</p>
        <label className="rounded-2xl bg-[#FAF4EE] px-4 py-3.5 flex items-center justify-between mb-8 cursor-pointer">
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="text-2xl font-extrabold text-[#2D1E18] tabular-nums bg-transparent focus:outline-none cursor-pointer"
          />
          <ChevronRight className="w-5 h-5 text-[#6B574E]" />
        </label>
      </div>

      {errorMsg && (
        <p className="text-sm font-semibold text-[#C85A32] mb-3">{errorMsg}</p>
      )}

      <button
        type="button"
        onClick={handleSaveReminder}
        disabled={saving}
        className="w-full h-12 rounded-2xl bg-[#C85A32] hover:bg-[#B34B26] text-white font-semibold text-base transition-colors cursor-pointer shadow-sm"
      >
        Kaydet
      </button>
    </div>
  );
};

interface SoundSettingsScreenProps {
  gender: Gender;
  sound: SoundSettings;
  onBack: () => void;
  onUpdate: (settings: SoundSettings) => void;
}

const VOICE_TONE_OPTIONS: { id: VoiceTone; label: string; desc: string }[] = [
  { id: 'calm', label: 'Sakin', desc: 'Dengeli ve sıcak' },
  { id: 'soft', label: 'Yumuşak', desc: 'Dingin ve hafif' },
  { id: 'energetic', label: 'Enerjik', desc: 'Canlı ve motive' },
];

const VOICE_SPEED_OPTIONS: { id: VoiceSpeed; label: string }[] = [
  { id: 'slow', label: 'Yavaş' },
  { id: 'normal', label: 'Normal' },
  { id: 'fast', label: 'Akıcı' },
];

export const SoundSettingsScreen: React.FC<SoundSettingsScreenProps> = ({
  gender,
  sound,
  onBack,
  onUpdate,
}) => {
  const [isTesting, setIsTesting] = useState(false);

  useEffect(() => {
    const unsub = subscribeSpeaking(setIsTesting);
    return () => {
      unsub();
      stopCoachingSpeech();
    };
  }, []);

  const toggleSound = () => {
    const next = !sound.soundEnabled;
    onUpdate({ ...sound, soundEnabled: next });
    if (next) {
      triggerFeedback('start', true, false);
    } else {
      stopCoachingSpeech();
    }
  };

  const toggleVibration = () => {
    const next = !sound.vibrationEnabled;
    onUpdate({ ...sound, vibrationEnabled: next });
    if (next) {
      triggerFeedback('start', false, true);
    }
  };

  const handlePreviewVoice = (overrideTone?: VoiceTone, overrideSpeed?: VoiceSpeed) => {
    const tone = overrideTone ?? sound.voiceTone;
    const speed = overrideSpeed ?? sound.voiceSpeed;
    speakCoaching(
      'Merhaba. Omuzlarını serbest bırak, derin bir nefes al ve bugünkü esnemeye sakin adımlarla başlayalım.',
      true,
      {
        gender,
        voiceTone: tone,
        voiceSpeed: speed,
      }
    );
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8 pt-4 pb-12 max-w-2xl mx-auto">
      <button
        type="button"
        onClick={onBack}
        aria-label="Geri"
        className="w-11 h-11 -ml-2 flex items-center justify-center rounded-xl text-[#2D1E18] hover:bg-[#FAF4EE] transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-5 h-5" />
      </button>

      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#2D1E18] mt-1">
        Ses ve titreşim
      </h1>
      <p className="text-sm text-[#6B574E] mt-1 mb-6">
        Egzersiz sırasında Türkçe sesli koç anlatımı, nefes ritmi sesi ve geçiş uyarılarını düzenle.
      </p>

      <div className="space-y-3">
        {/* Main Voice & Sound Toggle */}
        <div className="rounded-2xl bg-[#FAF4EE] px-4 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Volume2 className="w-5 h-5 text-[#2D1E18] shrink-0" />
            <div>
              <span className="text-base font-bold text-[#2D1E18] block">Sesli koç ve uyarılar</span>
              <span className="text-xs text-[#6B574E]">
                {gender === 'male' ? 'Erkek koç sesi' : 'Kadın koç sesi'} ve yumuşak geçiş tonları
              </span>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={sound.soundEnabled}
            onClick={toggleSound}
            className={`w-12 h-7 rounded-full p-1 transition-colors cursor-pointer shrink-0 ${
              sound.soundEnabled ? 'bg-[#C85A32]' : 'bg-[#D6C7BF]'
            }`}
          >
            <span
              className={`block w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                sound.soundEnabled ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Studio Voice Controls */}
        <div
          className={`space-y-3 transition-opacity ${
            sound.soundEnabled ? 'opacity-100' : 'opacity-45 pointer-events-none'
          }`}
        >
          {/* Voice Tone */}
          <div className="rounded-2xl bg-[#FAF4EE] p-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-sm font-bold text-[#2D1E18]">Koç ses tonu</p>
                <p className="text-xs text-[#6B574E]">Anlatım atmosferini seç</p>
              </div>
              <button
                type="button"
                onClick={() => handlePreviewVoice()}
                className="px-3.5 py-1.5 rounded-xl bg-white border border-[#2D1E18]/10 hover:bg-[#F9EAE4] text-xs font-bold text-[#C85A32] transition-colors cursor-pointer"
              >
                {isTesting ? 'Dinleniyor...' : 'Sesi test et'}
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {VOICE_TONE_OPTIONS.map((opt) => {
                const active = sound.voiceTone === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      onUpdate({ ...sound, voiceTone: opt.id });
                      handlePreviewVoice(opt.id, sound.voiceSpeed);
                    }}
                    className={`rounded-xl px-2.5 py-2.5 text-left transition-all cursor-pointer border ${
                      active
                        ? 'bg-[#C85A32] text-white border-[#C85A32] shadow-xs'
                        : 'bg-white text-[#2D1E18] border-[#2D1E18]/8 hover:bg-[#F9EAE4]'
                    }`}
                  >
                    <span className="text-xs font-bold block">{opt.label}</span>
                    <span
                      className={`text-[10px] block mt-0.5 ${
                        active ? 'text-white/85' : 'text-[#6B574E]'
                      }`}
                    >
                      {opt.desc}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Voice Speed */}
          <div className="rounded-2xl bg-[#FAF4EE] p-4">
            <p className="text-sm font-bold text-[#2D1E18] mb-2.5">Konuşma hızı</p>
            <div className="grid grid-cols-3 gap-2">
              {VOICE_SPEED_OPTIONS.map((opt) => {
                const active = sound.voiceSpeed === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onUpdate({ ...sound, voiceSpeed: opt.id })}
                    className={`h-10 rounded-xl text-xs font-bold transition-colors cursor-pointer border ${
                      active
                        ? 'bg-[#2D1E18] text-white border-[#2D1E18]'
                        : 'bg-white text-[#2D1E18] border-[#2D1E18]/8 hover:bg-[#F9EAE4]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Breath Guide Audio Toggle */}
          <div className="rounded-2xl bg-[#FAF4EE] px-4 py-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Wind className="w-5 h-5 text-[#2E6F68] shrink-0" />
              <div>
                <span className="text-sm font-bold text-[#2D1E18] block">Nefes ritmi sesi</span>
                <span className="text-xs text-[#6B574E]">
                  4 sn al · 4 sn ver temposunda yumuşak nefes tonu
                </span>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={sound.breathGuideAudio}
              onClick={() => onUpdate({ ...sound, breathGuideAudio: !sound.breathGuideAudio })}
              className={`w-12 h-7 rounded-full p-1 transition-colors cursor-pointer shrink-0 ${
                sound.breathGuideAudio ? 'bg-[#2E6F68]' : 'bg-[#D6C7BF]'
              }`}
            >
              <span
                className={`block w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                  sound.breathGuideAudio ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Spoken 3-2-1 Countdown Toggle */}
          <div className="rounded-2xl bg-[#FAF4EE] px-4 py-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Timer className="w-5 h-5 text-[#C85A32] shrink-0" />
              <div>
                <span className="text-sm font-bold text-[#2D1E18] block">Sesli geri sayım</span>
                <span className="text-xs text-[#6B574E]">
                  Hareket biterken sakin “3, 2, 1” sesli geçişi
                </span>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={sound.voiceCountdown}
              onClick={() => onUpdate({ ...sound, voiceCountdown: !sound.voiceCountdown })}
              className={`w-12 h-7 rounded-full p-1 transition-colors cursor-pointer shrink-0 ${
                sound.voiceCountdown ? 'bg-[#C85A32]' : 'bg-[#D6C7BF]'
              }`}
            >
              <span
                className={`block w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                  sound.voiceCountdown ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Vibration Toggle */}
        <div className="rounded-2xl bg-[#FAF4EE] px-4 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Smartphone className="w-5 h-5 text-[#2D1E18] shrink-0" />
            <div>
              <span className="text-base font-bold text-[#2D1E18] block">Titreşim</span>
              <span className="text-xs text-[#6B574E]">Geçişlerde hafif dokunsal bildirim</span>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={sound.vibrationEnabled}
            onClick={toggleVibration}
            className={`w-12 h-7 rounded-full p-1 transition-colors cursor-pointer shrink-0 ${
              sound.vibrationEnabled ? 'bg-[#C85A32]' : 'bg-[#D6C7BF]'
            }`}
          >
            <span
              className={`block w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                sound.vibrationEnabled ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
};
