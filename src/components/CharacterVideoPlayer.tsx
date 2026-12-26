import React, { useEffect, useRef, useState } from 'react';
import { CharacterVideoAsset } from '../data/characterMediaManifest';
import type { CharacterPlaybackStatus } from './CharacterPose';

interface CharacterVideoPlayerProps {
  asset: CharacterVideoAsset;
  animateMode: 'idle' | 'preview' | 'hold' | 'reps' | 'paused';
  targetReps?: number;
  totalDurationSec?: number;
  remainingSec?: number;
  replayTrigger?: number;
  prefersReducedMotion?: boolean;
  onPlaybackStatusChange?: (status: CharacterPlaybackStatus) => void;
  onFallback: () => void;
}

const BREATH_CYCLE_MS = 8000;

function supportsHevcAlpha(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent;
  const isSafari = /^((?!chrome|android).)*safari/i.test(ua);
  const isIos = /iPad|iPhone|iPod/i.test(ua);
  return isSafari || isIos;
}

/**
 * Hardware-accelerated 60fps exercise video player with:
 * - Native alpha transparency for WebM (VP9 alpha) and Safari MOV (HEVC alpha)
 * - Automatic real-time soft white/green chroma-key matting on Canvas2D for opaque MP4 videos
 * - Exact synchronization with workout preview, reps, hold, pause, and replay states
 */
export const CharacterVideoPlayer: React.FC<CharacterVideoPlayerProps> = ({
  asset,
  animateMode,
  targetReps,
  totalDurationSec,
  remainingSec,
  replayTrigger = 0,
  prefersReducedMotion = false,
  onPlaybackStatusChange,
  onFallback,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const statusCallbackRef = useRef(onPlaybackStatusChange);
  statusCallbackRef.current = onPlaybackStatusChange;
  const fallbackRef = useRef(onFallback);
  fallbackRef.current = onFallback;
  const remainingSecRef = useRef(remainingSec);
  remainingSecRef.current = remainingSec;

  const [isReady, setIsReady] = useState(false);

  // Pick optimal source order: Safari HEVC alpha (.mov) -> WebM VP9 alpha -> MP4
  const preferMov = Boolean(asset.movUrl && supportsHevcAlpha());
  const activeSourceUrl: string =
    (preferMov ? asset.movUrl : undefined) ?? asset.webmUrl ?? asset.movUrl ?? asset.mp4Url ?? '';

  const isOpaqueMp4 =
    Boolean(activeSourceUrl) &&
    activeSourceUrl.toLowerCase().endsWith('.mp4') &&
    !asset.webmUrl &&
    !preferMov;

  const chromaMode =
    asset.chromaKey ?? (isOpaqueMp4 ? 'white' : 'none');
  const needsCanvasChroma = chromaMode !== 'none';

  const shouldLoop =
    animateMode === 'preview' ||
    animateMode === 'reps' ||
    (animateMode === 'hold' && Boolean(asset.loopInHold));

  // Reset readiness when source URL changes
  useEffect(() => {
    setIsReady(false);
  }, [activeSourceUrl]);

  // Replay trigger handling
  useEffect(() => {
    const video = videoRef.current;
    if (!video || replayTrigger === 0) return;
    try {
      video.currentTime = 0;
      if (animateMode !== 'paused' && animateMode !== 'idle' && !prefersReducedMotion) {
        void video.play().catch(() => {});
      }
    } catch {
      // Ignore seek errors before metadata
    }
  }, [replayTrigger, animateMode, prefersReducedMotion]);

  // Playback state & repetition speed synchronization
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !activeSourceUrl) return;

    const applyPlaybackState = () => {
      if (prefersReducedMotion || animateMode === 'idle') {
        video.pause();
        if (video.readyState >= 1) {
          const targetT =
            animateMode === 'hold' && Number.isFinite(video.duration) && video.duration > 0
              ? Math.max(0, video.duration - 0.05)
              : 0;
          try {
            video.currentTime = targetT;
          } catch {
            // Ignore seek before buffer ready
          }
        }
        return;
      }

      if (animateMode === 'paused') {
        video.pause();
        return;
      }

      const baseRate = asset.playbackRate ?? 1;
      if (
        animateMode === 'reps' &&
        targetReps &&
        totalDurationSec &&
        Number.isFinite(video.duration) &&
        video.duration > 0.2
      ) {
        // Fit exact number of repetitions cleanly into the workout phase duration
        const desiredClipSec = totalDurationSec / Math.max(1, targetReps);
        const computedRate = (video.duration / desiredClipSec) * baseRate;
        video.playbackRate = Math.max(0.55, Math.min(1.65, computedRate));
      } else {
        video.playbackRate = Math.max(0.5, Math.min(1.75, baseRate));
      }

      video.loop = shouldLoop;
      void video.play().catch(() => {});
    };

    applyPlaybackState();
    video.addEventListener('loadedmetadata', applyPlaybackState);
    return () => {
      video.removeEventListener('loadedmetadata', applyPlaybackState);
    };
  }, [
    activeSourceUrl,
    animateMode,
    targetReps,
    totalDurationSec,
    shouldLoop,
    prefersReducedMotion,
    asset.playbackRate,
  ]);

  // Status reporting loop (rep counter, hold phase, calm breath rhythm)
  useEffect(() => {
    if (animateMode === 'idle' || animateMode === 'paused') return;
    let rafId = 0;
    const startTs = performance.now();
    let lastSig = '';

    const emit = (status: CharacterPlaybackStatus) => {
      const sig = `${status.phase}|${status.currentRep ?? ''}|${
        status.holdRemainingSec ?? ''
      }|${status.breathPhase ?? ''}`;
      if (sig !== lastSig) {
        lastSig = sig;
        statusCallbackRef.current?.(status);
      }
    };

    const tick = (now: number) => {
      const elapsedMs = now - startTs;
      const breathPhase: 'inhale' | 'exhale' =
        (elapsedMs % BREATH_CYCLE_MS) / BREATH_CYCLE_MS < 0.5 ? 'inhale' : 'exhale';
      const video = videoRef.current;

      if (animateMode === 'reps') {
        const totalReps = Math.max(1, targetReps ?? 4);
        const totalMs = Math.max(1000, (totalDurationSec ?? totalReps * 10) * 1000);
        const currentRep = Math.min(
          totalReps,
          Math.floor((elapsedMs / totalMs) * totalReps) + 1
        );
        emit({
          phase: elapsedMs >= totalMs ? 'done' : 'moving',
          currentRep,
          totalReps,
          breathPhase,
        });
      } else if (animateMode === 'hold') {
        const isAtEnd =
          Boolean(video && video.duration > 0 && video.currentTime >= video.duration - 0.12) ||
          elapsedMs > 4500;
        const rem = remainingSecRef.current;
        emit({
          phase: rem !== undefined && rem <= 0 ? 'done' : isAtEnd ? 'holding' : 'moving',
          holdRemainingSec: rem,
          breathPhase,
        });
      } else if (animateMode === 'preview') {
        emit({
          phase: 'moving',
          breathPhase,
        });
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [animateMode, targetReps, totalDurationSec]);

  // Real-time soft chroma-key compositor for opaque white/green-screen MP4 videos
  useEffect(() => {
    if (!needsCanvasChroma) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    let cancelled = false;
    let rafId = 0;
    let vfcId: number | null = null;
    const tolerance = asset.chromaTolerance ?? (chromaMode === 'green' ? 0.28 : 0.14);

    const processFrame = () => {
      if (cancelled) return;
      if (video.readyState >= 2 && video.videoWidth > 0 && video.videoHeight > 0) {
        // Keep matting resolution crisp yet fast on mobile CPUs (max 540px height)
        const maxH = 540;
        const scale = video.videoHeight > maxH ? maxH / video.videoHeight : 1;
        const w = Math.max(1, Math.round(video.videoWidth * scale));
        const h = Math.max(1, Math.round(video.videoHeight * scale));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }

        ctx.drawImage(video, 0, 0, w, h);
        const frame = ctx.getImageData(0, 0, w, h);
        const data = frame.data;

        if (chromaMode === 'white') {
          // Soft white-backdrop key with gentle feathering so cream clothing stays solid
          const hardCut = 255 - Math.round(tolerance * 165); // ~232 default
          const softCut = Math.max(185, hardCut - 26);
          const span = Math.max(1, hardCut - softCut);
          for (let i = 0; i < data.length; i += 4) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            const minCh = r < g ? (r < b ? r : b) : g < b ? g : b;
            const maxCh = r > g ? (r > b ? r : b) : g > b ? g : b;
            const chroma = maxCh - minCh;
            // Pure studio white has very high brightness and near-zero saturation
            if (minCh >= hardCut && chroma <= 18) {
              data[i + 3] = 0;
            } else if (minCh > softCut && chroma <= 28) {
              const tBright = (minCh - softCut) / span;
              const tSat = 1 - chroma / 28;
              const alphaFactor = 1 - Math.min(1, tBright * tSat);
              data[i + 3] = Math.round(data[i + 3] * alphaFactor);
            }
          }
        } else if (chromaMode === 'green') {
          // Smooth green-screen key with green-spill suppression on character edges
          const minGreen = 80;
          const thresh = Math.round(tolerance * 160);
          for (let i = 0; i < data.length; i += 4) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            const maxRB = r > b ? r : b;
            const greenness = g - maxRB;
            if (g > minGreen && greenness > thresh) {
              data[i + 3] = 0;
            } else if (g > minGreen && greenness > thresh * 0.45) {
              const alpha =
                1 - (greenness - thresh * 0.45) / Math.max(1, thresh * 0.55);
              data[i + 3] = Math.round(data[i + 3] * Math.max(0, Math.min(1, alpha)));
              // Suppress green fringe spill
              data[i + 1] = Math.min(g, maxRB + 6);
            }
          }
        }

        ctx.putImageData(frame, 0, 0);
      }

      const rvfc = (video as HTMLVideoElement & {
        requestVideoFrameCallback?: (cb: () => void) => number;
      }).requestVideoFrameCallback;

      if (typeof rvfc === 'function' && !video.paused && !video.ended) {
        vfcId = rvfc.call(video, processFrame);
      } else if (!video.paused && !video.ended) {
        rafId = window.requestAnimationFrame(processFrame);
      }
    };

    const kick = () => {
      if (!cancelled) processFrame();
    };

    video.addEventListener('loadeddata', kick);
    video.addEventListener('play', kick);
    video.addEventListener('seeked', kick);
    kick();

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      const cvfc = (video as HTMLVideoElement & {
        cancelVideoFrameCallback?: (id: number) => void;
      }).cancelVideoFrameCallback;
      if (vfcId !== null && typeof cvfc === 'function') {
        cvfc.call(video, vfcId);
      }
      video.removeEventListener('loadeddata', kick);
      video.removeEventListener('play', kick);
      video.removeEventListener('seeked', kick);
    };
  }, [needsCanvasChroma, chromaMode, asset.chromaTolerance, activeSourceUrl]);

  if (!activeSourceUrl) {
    return null;
  }

  const heightPct = asset.heightPct ?? 92;
  const offsetX = asset.offsetX ?? 0;

  return (
    <>
      <video
        ref={videoRef}
        key={activeSourceUrl}
        src={activeSourceUrl}
        muted
        playsInline
        loop={shouldLoop}
        preload="auto"
        crossOrigin="anonymous"
        onLoadedData={() => setIsReady(true)}
        onError={() => fallbackRef.current()}
        style={{
          ...(offsetX !== 0 ? { left: `calc(50% + ${offsetX}%)` } : {}),
          height: `${heightPct}%`,
        }}
        className={
          needsCanvasChroma
            ? 'sr-only pointer-events-none'
            : `absolute left-1/2 -translate-x-1/2 bottom-0 w-auto max-w-[136%] object-contain object-bottom pointer-events-none transition-opacity duration-200 ${
                isReady ? 'opacity-100' : 'opacity-0'
              }`
        }
      />
      {needsCanvasChroma && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          style={{
            ...(offsetX !== 0 ? { left: `calc(50% + ${offsetX}%)` } : {}),
            height: `${heightPct}%`,
          }}
          className={`absolute left-1/2 -translate-x-1/2 bottom-0 w-auto max-w-[136%] object-contain object-bottom pointer-events-none transition-opacity duration-200 ${
            isReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </>
  );
};
