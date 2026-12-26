import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { CharacterModelAsset } from '../data/characterMediaManifest';
import type { CharacterPlaybackStatus } from './CharacterPose';

interface CharacterModel3DProps {
  asset: CharacterModelAsset;
  poseId: string;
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
const _box = new THREE.Box3();
const _size = new THREE.Vector3();
const _center = new THREE.Vector3();

THREE.Cache.enabled = true;

let cachedIsSoftwareGl: boolean | null = null;
function detectSoftwareGl(): boolean {
  if (cachedIsSoftwareGl !== null) return cachedIsSoftwareGl;
  if (typeof document === 'undefined') return false;
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) {
      cachedIsSoftwareGl = true;
      return true;
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    cachedIsSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return cachedIsSoftwareGl;
  } catch {
    cachedIsSoftwareGl = false;
    return false;
  }
}

function normalizeClipKey(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function findMatchingClip(
  clips: THREE.AnimationClip[],
  desiredName: string | undefined,
  allowFirstFallback: boolean
): THREE.AnimationClip | null {
  if (!clips.length) return null;
  if (desiredName) {
    const exact = THREE.AnimationClip.findByName(clips, desiredName);
    if (exact) return exact;
    const targetNorm = normalizeClipKey(desiredName);
    const fuzzy = clips.find((clip) => {
      const norm = normalizeClipKey(clip.name);
      return norm === targetNorm || norm.endsWith(targetNorm) || norm.includes(targetNorm);
    });
    if (fuzzy) return fuzzy;
  }
  return allowFirstFallback ? clips[0] : null;
}

function disposeObject3D(root: THREE.Object3D): void {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) {
      mesh.geometry.dispose();
    }
    if (mesh.material) {
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      mats.forEach((mat) => {
        const std = mat as THREE.MeshStandardMaterial;
        std.map?.dispose();
        std.normalMap?.dispose();
        std.roughnessMap?.dispose();
        std.metalnessMap?.dispose();
        std.aoMap?.dispose();
        std.emissiveMap?.dispose();
        mat.dispose();
      });
    }
  });
}

/**
 * Transparent studio-lit Three.js GLB/glTF skeletal animation player.
 * Automatically grounds models bottom-center, frames them to match the character stage,
 * syncs AnimationMixer clips with workout reps/holds/pause/replay, and disposes cleanly.
 */
export const CharacterModel3D: React.FC<CharacterModel3DProps> = ({
  asset,
  poseId,
  animateMode,
  targetReps,
  totalDurationSec,
  remainingSec,
  replayTrigger = 0,
  prefersReducedMotion = false,
  onPlaybackStatusChange,
  onFallback,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [isReady, setIsReady] = useState(false);

  const animateModeRef = useRef(animateMode);
  animateModeRef.current = animateMode;
  const targetRepsRef = useRef(targetReps);
  targetRepsRef.current = targetReps;
  const totalDurationSecRef = useRef(totalDurationSec);
  totalDurationSecRef.current = totalDurationSec;
  const remainingSecRef = useRef(remainingSec);
  remainingSecRef.current = remainingSec;
  const prefersReducedMotionRef = useRef(prefersReducedMotion);
  prefersReducedMotionRef.current = prefersReducedMotion;
  const statusCallbackRef = useRef(onPlaybackStatusChange);
  statusCallbackRef.current = onPlaybackStatusChange;
  const fallbackRef = useRef(onFallback);
  fallbackRef.current = onFallback;

  const mixerRef = useRef<THREE.AnimationMixer | null>(null);
  const activeActionRef = useRef<THREE.AnimationAction | null>(null);
  const clipDurationRef = useRef<number>(0);
  const elapsedMsRef = useRef<number>(0);

  // Sync playback speed, loop mode & pause state without recreating WebGL context
  useEffect(() => {
    const action = activeActionRef.current;
    const clipDuration = clipDurationRef.current;
    if (!action || clipDuration <= 0) return;

    if (prefersReducedMotion || animateMode === 'idle') {
      action.paused = true;
      action.time = animateMode === 'hold' ? Math.max(0, clipDuration - 0.02) : 0;
      mixerRef.current?.update(0);
      return;
    }

    if (animateMode === 'paused') {
      action.paused = true;
      return;
    }

    if (animateMode === 'hold') {
      action.setLoop(THREE.LoopOnce, 1);
      action.clampWhenFinished = true;
      action.timeScale = 1;
      action.paused = false;
      action.play();
      return;
    }

    if (animateMode === 'reps') {
      const reps = Math.max(1, targetReps ?? 4);
      const totalSec = Math.max(2, totalDurationSec ?? reps * 10);
      const desiredCycleSec = totalSec / reps;
      const rate = clipDuration / desiredCycleSec;
      action.setLoop(THREE.LoopRepeat, Infinity);
      action.clampWhenFinished = false;
      action.timeScale = Math.max(0.55, Math.min(1.65, rate));
      action.paused = false;
      action.play();
      return;
    }

    // Preview mode: calm continuous loop
    action.setLoop(THREE.LoopRepeat, Infinity);
    action.clampWhenFinished = false;
    action.timeScale = 1;
    action.paused = false;
    action.play();
  }, [animateMode, targetReps, totalDurationSec, prefersReducedMotion, isReady]);

  // Replay trigger resets active animation cleanly to frame 0
  useEffect(() => {
    const action = activeActionRef.current;
    if (!action || replayTrigger === 0) return;
    elapsedMsRef.current = 0;
    action.reset();
    if (animateModeRef.current !== 'paused' && !prefersReducedMotionRef.current) {
      action.paused = false;
      action.play();
    }
  }, [replayTrigger]);

  // Initialize isolated WebGLRenderer, studio lighting, RoomEnvironment, and load GLB once per asset URL
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let disposed = false;
    let frameId = 0;
    let timeoutId = 0;
    setIsReady(false);
    elapsedMsRef.current = 0;

    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      fallbackRef.current();
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.pointerEvents = 'none';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Mandatory studio environment map via RoomEnvironment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Warm key + cool sky/ground HemisphereLight + subtle rim light matching clay character look
    const hemiLight = new THREE.HemisphereLight(0xf3f7fa, 0xead7cc, 0.85);
    hemiLight.position.set(0, 6, 0);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e8, 1.45);
    keyLight.position.set(2.4, 4.6, 3.8);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 0.5;
      keyLight.shadow.camera.far = 14;
      keyLight.shadow.camera.left = -2.2;
      keyLight.shadow.camera.right = 2.2;
      keyLight.shadow.camera.top = 2.6;
      keyLight.shadow.camera.bottom = -0.5;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xdcebf0, 0.55);
    rimLight.position.set(-2.6, 2.8, -2.5);
    scene.add(rimLight);

    // Soft transparent ground shadow catcher
    const shadowFloorGeo = new THREE.CircleGeometry(1.4, 32);
    const shadowFloorMat = new THREE.ShadowMaterial({ opacity: 0.14 });
    const shadowFloor = new THREE.Mesh(shadowFloorGeo, shadowFloorMat);
    shadowFloor.rotation.x = -Math.PI / 2;
    shadowFloor.position.y = 0.001;
    shadowFloor.receiveShadow = true;
    scene.add(shadowFloor);

    const camera = new THREE.PerspectiveCamera(32, 1.4, 0.1, 40);
    camera.position.set(0, 1.0, 4.2);
    camera.lookAt(0, 0.9, 0);

    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    syncSize();

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            if (!disposed) {
              syncSize();
              renderer.render(scene, camera);
            }
          })
        : null;
    ro?.observe(container);

    let loadedRoot: THREE.Object3D | null = null;
    let mixer: THREE.AnimationMixer | null = null;
    let lastTs = performance.now();
    let lastStatusSig = '';

    const emitStatus = (status: CharacterPlaybackStatus) => {
      const sig = `${status.phase}|${status.currentRep ?? ''}|${
        status.holdRemainingSec ?? ''
      }|${status.breathPhase ?? ''}`;
      if (sig !== lastStatusSig) {
        lastStatusSig = sig;
        statusCallbackRef.current?.(status);
      }
    };

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            timeoutId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            timeoutId = window.setTimeout(cb, 80);
          }
        };
        timeoutId = window.setTimeout(poll, 5);
      } else {
        timeoutId = window.setTimeout(cb, 80);
      }
    };

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const deltaSec = Math.min(0.1, Math.max(0, (now - lastTs) / 1000));
      lastTs = now;

      const mode = animateModeRef.current;
      const reduced = prefersReducedMotionRef.current;

      if (mixer && mode !== 'paused' && mode !== 'idle' && !reduced) {
        mixer.update(deltaSec);
        elapsedMsRef.current += deltaSec * 1000;

        const breathPhase: 'inhale' | 'exhale' =
          (elapsedMsRef.current % BREATH_CYCLE_MS) / BREATH_CYCLE_MS < 0.5
            ? 'inhale'
            : 'exhale';

        if (mode === 'reps') {
          const totalReps = Math.max(1, targetRepsRef.current ?? 4);
          const totalMs = Math.max(1000, (totalDurationSecRef.current ?? totalReps * 10) * 1000);
          const currentRep = Math.min(
            totalReps,
            Math.floor((elapsedMsRef.current / totalMs) * totalReps) + 1
          );
          emitStatus({
            phase: elapsedMsRef.current >= totalMs ? 'done' : 'moving',
            currentRep,
            totalReps,
            breathPhase,
          });
        } else if (mode === 'hold') {
          const action = activeActionRef.current;
          const dur = clipDurationRef.current;
          const atEnd = Boolean(action && dur > 0 && action.time >= dur - 0.08);
          const rem = remainingSecRef.current;
          emitStatus({
            phase: rem !== undefined && rem <= 0 ? 'done' : atEnd ? 'holding' : 'moving',
            holdRemainingSec: rem,
            breathPhase,
          });
        } else if (mode === 'preview') {
          emitStatus({ phase: 'moving', breathPhase });
        }
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    const loader = new GLTFLoader();
    loader.load(
      asset.url,
      (gltf) => {
        if (disposed) {
          disposeObject3D(gltf.scene);
          return;
        }

        const model = gltf.scene;
        const desiredClipName = asset.clipName ?? poseId;
        const clip = findMatchingClip(
          gltf.animations,
          desiredClipName,
          !asset.isSharedRig
        );

        // If this is a shared multi-clip rig (e.g. female.glb) and it doesn't contain this pose's clip, fall back cleanly
        if (asset.isSharedRig && !clip) {
          disposeObject3D(model);
          fallbackRef.current();
          return;
        }

        model.traverse((child) => {
          const mesh = child as THREE.Mesh;
          if (mesh.isMesh) {
            mesh.castShadow = !isSoftwareGl;
            mesh.receiveShadow = !isSoftwareGl;
            if (mesh.material) {
              const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
              mats.forEach((m) => {
                const std = m as THREE.MeshStandardMaterial;
                if (typeof std.envMapIntensity === 'number') {
                  std.envMapIntensity = Math.min(std.envMapIntensity, 0.75);
                }
              });
            }
          }
        });

        // Ground bottom-center at world origin and normalize height cleanly
        if (asset.yawDeg) {
          model.rotation.y = THREE.MathUtils.degToRad(asset.yawDeg);
        }
        model.updateMatrixWorld(true);
        _box.setFromObject(model);
        _box.getSize(_size);
        _box.getCenter(_center);

        const safeH = Math.max(0.01, _size.y);
        const targetH = 1.8;
        const uniformScale = targetH / safeH;
        model.scale.multiplyScalar(uniformScale);
        model.updateMatrixWorld(true);

        _box.setFromObject(model);
        _box.getCenter(_center);
        model.position.x -= _center.x;
        model.position.z -= _center.z;
        model.position.y -= _box.min.y;
        if (asset.offsetY) {
          model.position.y += asset.offsetY;
        }

        scene.add(model);
        loadedRoot = model;

        // Auto-frame camera so the grounded character fills ~88% of vertical stage height cleanly
        const fitRatio = asset.fitHeightRatio ?? 0.88;
        const halfFovRad = THREE.MathUtils.degToRad(camera.fov * 0.5);
        const dist = (targetH / fitRatio) / (2 * Math.tan(halfFovRad));
        const lookY = targetH * 0.5;
        camera.position.set(0, lookY + 0.08, dist);
        camera.lookAt(0, lookY, 0);
        camera.updateProjectionMatrix();

        if (clip) {
          mixer = new THREE.AnimationMixer(model);
          mixerRef.current = mixer;
          clipDurationRef.current = clip.duration;
          const action = mixer.clipAction(clip);
          activeActionRef.current = action;
          action.reset().play();
          mixer.update(0);
        }

        if (!isSoftwareGl) {
          renderer.compile(scene, camera);
        }

        setIsReady(true);
        lastTs = performance.now();
        tick();
      },
      undefined,
      () => {
        if (!disposed) {
          fallbackRef.current();
        }
      }
    );

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(timeoutId);
      ro?.disconnect();
      mixer?.stopAllAction();
      mixerRef.current = null;
      activeActionRef.current = null;
      clipDurationRef.current = 0;
      if (loadedRoot) {
        scene.remove(loadedRoot);
        disposeObject3D(loadedRoot);
      }
      shadowFloorGeo.dispose();
      shadowFloorMat.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [asset.url, asset.clipName, asset.isSharedRig, asset.fitHeightRatio, asset.yawDeg, asset.offsetY, poseId]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={`absolute left-1/2 -translate-x-1/2 bottom-0 w-[140%] h-full pointer-events-none transition-opacity duration-200 ${
        isReady ? 'opacity-100' : 'opacity-0'
      }`}
    />
  );
};

export default CharacterModel3D;
