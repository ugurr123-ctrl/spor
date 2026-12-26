// Studio Turkish Voice Coach (/api/tts -> Gemini 3.8 Flash Lite TTS with seamless local fallback),
// Spa-like Harmonic Breath Soundscape, Tone Cues, and Haptics

import { Capacitor } from '@capacitor/core';
import { Gender, VoiceSpeed, VoiceTone } from '../types';

export interface SpeakOptions {
  gender?: Gender;
  voiceTone?: VoiceTone;
  voiceSpeed?: VoiceSpeed;
  interrupt?: boolean;
  rate?: number;
}

let audioCtx: AudioContext | null = null;
let cachedTurkishVoice: SpeechSynthesisVoice | null = null;
let voicesInitialized = false;

let activeAudioEl: HTMLAudioElement | null = null;
let speechGeneration = 0;
let isCurrentlySpeaking = false;
let studioTtsTemporarilyUnavailableUntil = 0;

let lastSpokenKey = '';
let lastSpokenAt = 0;

// Client-side LRU cache for studio WAV blob URLs + in-flight request deduplication
const MAX_BLOB_CACHE = 120;
const audioUrlCache = new Map<string, string>();
const inflightTts = new Map<string, Promise<string | null>>();
const speakingListeners = new Set<(speaking: boolean) => void>();

function setSpeakingState(speaking: boolean) {
  if (isCurrentlySpeaking === speaking) return;
  isCurrentlySpeaking = speaking;
  speakingListeners.forEach((cb) => {
    try {
      cb(speaking);
    } catch {
      // Ignore subscriber errors
    }
  });
}

export function subscribeSpeaking(cb: (speaking: boolean) => void): () => void {
  speakingListeners.add(cb);
  cb(isCurrentlySpeaking);
  return () => {
    speakingListeners.delete(cb);
  };
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq: number, durationMs: number, volume = 0.08, delayMs = 0) {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const startTime = ctx.currentTime + delayMs / 1000;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + durationMs / 1000);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + durationMs / 1000 + 0.02);
  } catch {
    // Ignore audio context errors when autoplay blocked
  }
}

/**
 * Plays a gentle, spa-like harmonic breath swell synced to the 4s inhale / 4s exhale rhythm.
 * Ducks smoothly whenever the voice coach is actively speaking.
 */
export function playBreathGuide(phase: 'inhale' | 'exhale', enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const durationSec = 2.6;
    const baseVol = isCurrentlySpeaking ? 0.009 : 0.026;

    // Gentle warm two-note harmonic swell: rising fifth on inhale, resolving sigh on exhale
    const startFreq = phase === 'inhale' ? 293.66 : 392.0; // D4 -> G4 / G4 -> D4
    const endFreq = phase === 'inhale' ? 392.0 : 293.66;
    const overtoneStart = phase === 'inhale' ? 440.0 : 523.25;
    const overtoneEnd = phase === 'inhale' ? 523.25 : 440.0;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(phase === 'inhale' ? 680 : 540, now);
    filter.connect(ctx.destination);

    const spawnVoice = (f0: number, f1: number, peak: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f0, now);
      osc.frequency.exponentialRampToValueAtTime(f1, now + durationSec);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peak, now + durationSec * 0.45);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

      osc.connect(gain);
      gain.connect(filter);
      osc.start(now);
      osc.stop(now + durationSec + 0.05);
    };

    spawnVoice(startFreq, endFreq, baseVol);
    spawnVoice(overtoneStart, overtoneEnd, baseVol * 0.42);
  } catch {
    // Ignore autoplay errors
  }
}

function pickBestTurkishVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;

  const trVoices = voices.filter(
    (v) => v.lang.toLowerCase().startsWith('tr') || v.name.toLowerCase().includes('turkish')
  );
  if (trVoices.length === 0) return null;

  const preferredKeywords = ['natural', 'neural', 'google', 'yelda', 'emel', 'filiz', 'siri', 'online'];
  for (const kw of preferredKeywords) {
    const match = trVoices.find((v) => v.name.toLowerCase().includes(kw));
    if (match) return match;
  }
  return trVoices[0];
}

function ensureVoicesReady() {
  if (voicesInitialized || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  voicesInitialized = true;
  cachedTurkishVoice = pickBestTurkishVoice();
  const handleVoicesChanged = () => {
    cachedTurkishVoice = pickBestTurkishVoice();
  };
  try {
    window.speechSynthesis.addEventListener('voiceschanged', handleVoicesChanged);
  } catch {
    window.speechSynthesis.onvoiceschanged = handleVoicesChanged;
  }
}

function getPlaybackRate(speed: VoiceSpeed = 'normal', overrideRate?: number): number {
  if (overrideRate !== undefined) return overrideRate;
  if (speed === 'slow') return 0.9;
  if (speed === 'fast') return 1.1;
  return 0.99;
}

function cleanSpeechText(text: string): string {
  return text.replace(/·/g, ', ').replace(/\s+/g, ' ').trim();
}

function cacheAudioUrl(key: string, url: string) {
  if (audioUrlCache.has(key)) {
    audioUrlCache.delete(key);
  } else if (audioUrlCache.size >= MAX_BLOB_CACHE) {
    const oldestKey = audioUrlCache.keys().next().value;
    if (oldestKey) {
      const oldUrl = audioUrlCache.get(oldestKey);
      if (oldUrl) URL.revokeObjectURL(oldUrl);
      audioUrlCache.delete(oldestKey);
    }
  }
  audioUrlCache.set(key, url);
}

async function fetchStudioAudioUrl(
  cleanText: string,
  gender: Gender,
  voiceTone: VoiceTone
): Promise<string | null> {
  if (Capacitor.isNativePlatform() || typeof window === 'undefined' || !cleanText) return null;
  if (Date.now() < studioTtsTemporarilyUnavailableUntil) return null;

  const key = `${gender}|${voiceTone}|${cleanText}`;
  const cached = audioUrlCache.get(key);
  if (cached) {
    cacheAudioUrl(key, cached);
    return cached;
  }

  const inflight = inflightTts.get(key);
  if (inflight) return inflight;

  const reqPromise = (async () => {
    try {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 9000);
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: cleanText, gender, voiceTone }),
        signal: controller.signal,
      });
      window.clearTimeout(timeoutId);

      if (!res.ok) {
        if (res.status === 503 || res.status === 404) {
          // Server TTS unavailable; cool down briefly and fall back smoothly to local speech
          studioTtsTemporarilyUnavailableUntil = Date.now() + 60_000;
        }
        return null;
      }

      const blob = await res.blob();
      if (!blob || blob.size < 256) return null;
      const url = URL.createObjectURL(blob);
      cacheAudioUrl(key, url);
      return url;
    } catch {
      return null;
    } finally {
      inflightTts.delete(key);
    }
  })();

  inflightTts.set(key, reqPromise);
  return reqPromise;
}

function speakWithBrowserFallback(
  cleanText: string,
  speed: VoiceSpeed,
  generation: number,
  interrupt: boolean
) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  if (generation !== speechGeneration) return;

  ensureVoicesReady();
  try {
    const synth = window.speechSynthesis;
    if (interrupt) {
      synth.cancel();
    }
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'tr-TR';
    const voice = cachedTurkishVoice ?? pickBestTurkishVoice();
    if (voice) {
      cachedTurkishVoice = voice;
      utterance.voice = voice;
    }
    utterance.rate = speed === 'slow' ? 0.84 : speed === 'fast' ? 1.03 : 0.92;
    utterance.pitch = 1.0;
    utterance.volume = 0.92;
    utterance.onstart = () => {
      if (generation === speechGeneration) setSpeakingState(true);
    };
    utterance.onend = () => {
      if (generation === speechGeneration) setSpeakingState(false);
    };
    utterance.onerror = () => {
      if (generation === speechGeneration) setSpeakingState(false);
    };
    synth.speak(utterance);
  } catch {
    setSpeakingState(false);
  }
}

export function stopCoachingSpeech() {
  speechGeneration += 1;
  if (activeAudioEl) {
    try {
      activeAudioEl.pause();
      activeAudioEl.currentTime = 0;
      activeAudioEl.onended = null;
      activeAudioEl.onerror = null;
    } catch {
      // Ignore audio pause errors
    }
    activeAudioEl = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore synthesis cancel errors
    }
  }
  setSpeakingState(false);
}

/**
 * Silently preloads upcoming studio Turkish TTS clips so workout coaching plays with zero latency.
 */
export function prefetchCoaching(
  texts: string[],
  enabled: boolean,
  options?: { gender?: Gender; voiceTone?: VoiceTone }
) {
  if (!enabled || typeof window === 'undefined') return;
  if (Date.now() < studioTtsTemporarilyUnavailableUntil) return;
  const gender = options?.gender ?? 'female';
  const voiceTone = options?.voiceTone ?? 'calm';

  texts.forEach((t, idx) => {
    const clean = cleanSpeechText(t);
    if (!clean) return;
    // Stagger background prefetches slightly so we never flood the API
    window.setTimeout(() => {
      void fetchStudioAudioUrl(clean, gender, voiceTone);
    }, idx * 280);
  });
}

export function speakCoaching(
  text: string,
  enabled: boolean,
  options?: SpeakOptions
) {
  if (!enabled || !text.trim()) return;
  if (typeof window === 'undefined') return;

  const clean = cleanSpeechText(text);
  const gender = options?.gender ?? 'female';
  const voiceTone = options?.voiceTone ?? 'calm';
  const voiceSpeed = options?.voiceSpeed ?? 'normal';
  const interrupt = options?.interrupt !== false;

  const dedupeKey = `${gender}|${voiceTone}|${clean}`;
  const now = Date.now();
  if (dedupeKey === lastSpokenKey && now - lastSpokenAt < 2200) {
    return;
  }
  lastSpokenKey = dedupeKey;
  lastSpokenAt = now;

  if (!interrupt && isCurrentlySpeaking) {
    return;
  }

  if (interrupt) {
    stopCoachingSpeech();
  }
  const myGen = ++speechGeneration;

  void (async () => {
    const audioUrl = await fetchStudioAudioUrl(clean, gender, voiceTone);
    if (myGen !== speechGeneration) return;

    if (audioUrl) {
      try {
        const audio = new Audio(audioUrl);
        audio.playbackRate = getPlaybackRate(voiceSpeed, options?.rate);
        audio.volume = 0.96;
        activeAudioEl = audio;

        audio.onplay = () => {
          if (myGen === speechGeneration) setSpeakingState(true);
        };
        audio.onended = () => {
          if (myGen === speechGeneration) {
            activeAudioEl = null;
            setSpeakingState(false);
          }
        };
        audio.onerror = () => {
          if (myGen === speechGeneration) {
            activeAudioEl = null;
            setSpeakingState(false);
            speakWithBrowserFallback(clean, voiceSpeed, myGen, true);
          }
        };

        await audio.play();
        return;
      } catch {
        // Autoplay or audio element error -> fall back cleanly
        if (myGen === speechGeneration) {
          activeAudioEl = null;
          setSpeakingState(false);
          speakWithBrowserFallback(clean, voiceSpeed, myGen, true);
        }
        return;
      }
    }

    speakWithBrowserFallback(clean, voiceSpeed, myGen, true);
  })();
}

export function triggerFeedback(
  type: 'start' | 'tick' | 'side_switch' | 'complete',
  soundEnabled: boolean,
  vibrationEnabled: boolean
) {
  if (soundEnabled) {
    if (type === 'start') {
      playTone(523.25, 190, 0.075, 0); // C5
      playTone(659.25, 240, 0.065, 95); // E5
    } else if (type === 'tick') {
      playTone(440, 75, 0.032, 0);
    } else if (type === 'side_switch') {
      playTone(587.33, 190, 0.075, 0); // D5
      playTone(493.88, 240, 0.065, 115); // B4
    } else if (type === 'complete') {
      playTone(523.25, 220, 0.075, 0);
      playTone(659.25, 220, 0.075, 115);
      playTone(783.99, 440, 0.085, 230);
    }
  }

  if (
    vibrationEnabled &&
    typeof navigator !== 'undefined' &&
    typeof navigator.vibrate === 'function'
  ) {
    try {
      if (type === 'start') navigator.vibrate(40);
      else if (type === 'tick') navigator.vibrate(18);
      else if (type === 'side_switch') navigator.vibrate([40, 60, 40]);
      else if (type === 'complete') navigator.vibrate([60, 60, 120]);
    } catch {
      // Ignore vibration permission errors
    }
  }
}
