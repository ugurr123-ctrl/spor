import { Capacitor } from '@capacitor/core';
import { Gender } from '../types';

export type ChromaKeyMode = 'none' | 'white' | 'green';

export interface CharacterModelAsset {
  kind: 'model3d';
  /** Public URL to the .glb / .gltf file (e.g. /assets/models/female-shoulder_roll.glb) */
  url: string;
  /** Optional clip name inside a multi-clip rig (e.g. shoulder_roll inside female.glb) */
  clipName?: string;
  /** Optional vertical framing fill ratio inside the stage (default 0.88) */
  fitHeightRatio?: number;
  /** Optional Y-axis rotation offset in degrees (default 0) */
  yawDeg?: number;
  /** Optional vertical offset in stage height units (default 0) */
  offsetY?: number;
  /** Whether this came from a shared gender rig file (e.g. female.glb) */
  isSharedRig?: boolean;
}

export interface CharacterVideoAsset {
  kind: 'video';
  /** Preferred WebM (VP9 alpha) URL if available */
  webmUrl?: string;
  /** Optional Safari HEVC alpha .mov URL if available */
  movUrl?: string;
  /** Optional H.264 .mp4 URL (supports automatic white/green chroma key removal) */
  mp4Url?: string;
  /** Background keying mode ('none' for native alpha webm/mov, 'white' or 'green' for opaque mp4) */
  chromaKey?: ChromaKeyMode;
  /** Chroma key threshold (0-1, default 0.16 for white, 0.28 for green) */
  chromaTolerance?: number;
  /** Framing height percentage inside stage (default 92) */
  heightPct?: number;
  /** Horizontal offset percentage inside stage (default 0) */
  offsetX?: number;
  /** Whether static hold exercises should keep looping gently instead of freezing on the last frame */
  loopInHold?: boolean;
  /** Optional natural playback rate multiplier (default 1) */
  playbackRate?: number;
}

export type CharacterMediaOverride = CharacterModelAsset | CharacterVideoAsset;

export interface CharacterMediaManifestData {
  models: Record<string, CharacterModelAsset>;
  sharedModels: Partial<Record<Gender, CharacterModelAsset>>;
  videos: Record<string, CharacterVideoAsset>;
}

/**
 * Static manifest entries for pure static builds or fine-tuned per-pose overrides.
 * Files placed in `public/assets/models/` or `public/assets/videos/` are ALSO
 * auto-discovered at runtime via `GET /api/character-media` with zero 404 probes.
 *
 * Key format: `${gender}:${poseId}` (e.g. `female:shoulder_roll`, `male:shoulder_roll`).
 */
export const STATIC_CHARACTER_MEDIA_MANIFEST: CharacterMediaManifestData = {
  models: {},
  sharedModels: {},
  videos: {},
};

let runtimeManifest: CharacterMediaManifestData = {
  models: { ...STATIC_CHARACTER_MEDIA_MANIFEST.models },
  sharedModels: { ...STATIC_CHARACTER_MEDIA_MANIFEST.sharedModels },
  videos: { ...STATIC_CHARACTER_MEDIA_MANIFEST.videos },
};

let fetchPromise: Promise<CharacterMediaManifestData> | null = null;
let loadedOnce = false;
const listeners = new Set<() => void>();

function notifyListeners(): void {
  listeners.forEach((cb) => {
    try {
      cb();
    } catch {
      // Ignore subscriber errors
    }
  });
}

export function subscribeCharacterMedia(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getCharacterMediaSnapshot(): CharacterMediaManifestData {
  return runtimeManifest;
}

/**
 * Fetches discovered `.glb` models and `.webm`/`.mov`/`.mp4` videos from `/api/character-media`
 * once per session and merges them with `STATIC_CHARACTER_MEDIA_MANIFEST`.
 * Never throws or spams 404s in static-only deployments.
 */
export function loadCharacterMediaManifest(force = false): Promise<CharacterMediaManifestData> {
  if (Capacitor.isNativePlatform() || typeof window === 'undefined') {
    return Promise.resolve(runtimeManifest);
  }
  if (loadedOnce && !force) {
    return Promise.resolve(runtimeManifest);
  }
  if (fetchPromise && !force) {
    return fetchPromise;
  }

  fetchPromise = fetch('/api/character-media', {
    headers: { Accept: 'application/json' },
    cache: 'no-cache',
  })
    .then(async (res) => {
      if (!res.ok) return runtimeManifest;
      const contentType = res.headers.get('content-type') ?? '';
      if (!contentType.includes('application/json')) return runtimeManifest;
      const discovered = (await res.json()) as Partial<CharacterMediaManifestData>;
      runtimeManifest = {
        models: {
          ...(discovered.models ?? {}),
          ...STATIC_CHARACTER_MEDIA_MANIFEST.models,
        },
        sharedModels: {
          ...(discovered.sharedModels ?? {}),
          ...STATIC_CHARACTER_MEDIA_MANIFEST.sharedModels,
        },
        videos: {
          ...(discovered.videos ?? {}),
          ...STATIC_CHARACTER_MEDIA_MANIFEST.videos,
        },
      };
      loadedOnce = true;
      notifyListeners();
      return runtimeManifest;
    })
    .catch(() => {
      loadedOnce = true;
      return runtimeManifest;
    });

  return fetchPromise;
}

/**
 * Resolves the highest-priority fluid media source for `(gender, poseId)`:
 * 1. Dedicated per-pose 3D model (`{gender}-{poseId}.glb`)
 * 2. Dedicated per-pose 60fps video (`{gender}-{poseId}.webm` / `.mov` / `.mp4`)
 * 3. Shared multi-clip 3D rig (`{gender}.glb` with clip matching `poseId`)
 * 4. `null` -> falls back cleanly to the Retina PNG Canvas Compositor
 */
export function resolveCharacterMedia(
  gender: Gender,
  poseId: string,
  excludeKinds?: ReadonlySet<'model3d' | 'video'>
): CharacterMediaOverride | null {
  const key = `${gender}:${poseId}`;
  const skipModel = excludeKinds?.has('model3d') ?? false;
  const skipVideo = excludeKinds?.has('video') ?? false;

  if (!skipModel && runtimeManifest.models[key]) {
    return runtimeManifest.models[key];
  }

  if (!skipVideo && runtimeManifest.videos[key]) {
    return runtimeManifest.videos[key];
  }

  if (!skipModel && runtimeManifest.sharedModels[gender]) {
    const shared = runtimeManifest.sharedModels[gender]!;
    return {
      ...shared,
      clipName: poseId,
      isSharedRig: true,
    };
  }

  return null;
}
