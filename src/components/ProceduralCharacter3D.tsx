import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Gender } from '../types';
import {
  createDriverSkeleton,
  createStudioProps,
  EsneLoadedRig,
  isPoseVerifiedFor3D,
  loadEsneGlbRig,
  probeWebGLSupport,
  retargetDriverToEsneRig,
  StudioProps,
} from '../three/esneRigRetarget';
import {
  applyPoseToRig,
  getPoseSpec,
  PoseAnimationSpec,
} from '../three/stretchPoseLibrary';
import type { CharacterPlaybackStatus } from './CharacterPose';

export interface ProceduralCharacter3DProps {
  gender: Gender;
  poseId: string;
  side?: 'right' | 'left' | 'none';
  animateMode: 'idle' | 'preview' | 'hold' | 'reps' | 'paused';
  targetReps?: number;
  totalDurationSec?: number;
  remainingSec?: number;
  replayTrigger?: number;
  prefersReducedMotion?: boolean;
  onPlaybackStatusChange?: (status: CharacterPlaybackStatus) => void;
  onStepIndexChange?: (stepIdx: number) => void;
  onFallback?: (reason?: 'no-webgl' | 'load-error' | 'context-lost' | 'unverified-pose') => void;
}

const BREATH_CYCLE_MS = 8000;
const MAX_FRAME_DELTA_MS = 80;

function cosineEase(t: number): number {
  const u = Math.max(0, Math.min(1, t));
  return 0.5 - 0.5 * Math.cos(Math.PI * u);
}

function easeSmoothArc(p: number): number {
  const u = Math.max(0, Math.min(1, p));
  return 0.16 * u + 0.84 * cosineEase(u);
}

// Reusable module-scope math helper (zero GC inside animation loop)
const _camTarget = new THREE.Vector3();

/**
 * Interactive Three.js live 3D viewer powered by Esne's real rigged Hunyuan GLB
 * characters (`esne-female-rig-v2.glb`, `esne-male-rig-v2.glb`) via anatomically
 * aligned world-delta retargeting from an invisible bone-only driver skeleton.
 * Zero procedural character meshes are ever rendered on screen.
 */
export const ProceduralCharacter3D: React.FC<ProceduralCharacter3DProps> = ({
  gender,
  poseId,
  side = 'none',
  animateMode,
  targetReps,
  totalDurationSec,
  remainingSec,
  replayTrigger = 0,
  prefersReducedMotion = false,
  onPlaybackStatusChange,
  onStepIndexChange,
  onFallback,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [isModelLoading, setIsModelLoading] = useState(true);

  const propsRef = useRef({
    gender,
    poseId,
    side,
    animateMode,
    targetReps,
    totalDurationSec,
    remainingSec,
    replayTrigger,
    prefersReducedMotion,
    onPlaybackStatusChange,
    onStepIndexChange,
    onFallback,
  });
  propsRef.current = {
    gender,
    poseId,
    side,
    animateMode,
    targetReps,
    totalDurationSec,
    remainingSec,
    replayTrigger,
    prefersReducedMotion,
    onPlaybackStatusChange,
    onStepIndexChange,
    onFallback,
  };

  const progressMsRef = useRef(0);
  const lastIdentityRef = useRef('');
  const prevRemainingSecRef = useRef<number | undefined>(remainingSec);
  const lastActiveModeRef = useRef<'preview' | 'active'>('active');
  const userOrbitYawRef = useRef(0);

  // Guard unverified poses immediately without tearing down WebGL for other poses
  useEffect(() => {
    if (!isPoseVerifiedFor3D(poseId)) {
      propsRef.current.onFallback?.('unverified-pose');
    }
  }, [poseId]);

  // Sync with external workout timer jumps / resets
  useEffect(() => {
    const prevRem = prevRemainingSecRef.current;
    prevRemainingSecRef.current = remainingSec;
    if (animateMode === 'preview' || animateMode === 'idle') return;
    if (remainingSec !== undefined && totalDurationSec !== undefined) {
      const expectedMs = Math.max(0, totalDurationSec - remainingSec) * 1000;
      const jumpedBackward = prevRem !== undefined && remainingSec > prevRem;
      if (jumpedBackward || Math.abs(progressMsRef.current - expectedMs) > 2500) {
        progressMsRef.current = expectedMs;
      }
    }
  }, [remainingSec, totalDurationSec, animateMode]);

  // Reset timeline & user drag offset when pose/side/replay/gender changes
  useEffect(() => {
    const modeKind: 'preview' | 'active' =
      animateMode === 'preview'
        ? 'preview'
        : animateMode === 'paused'
        ? lastActiveModeRef.current
        : 'active';
    if (animateMode !== 'paused' && animateMode !== 'idle') {
      lastActiveModeRef.current = modeKind;
    }
    const idKey = `${gender}|${poseId}|${side}|${modeKind}|${targetReps ?? ''}|${
      totalDurationSec ?? ''
    }|${replayTrigger}`;
    if (lastIdentityRef.current !== idKey) {
      lastIdentityRef.current = idKey;
      userOrbitYawRef.current = 0;
      progressMsRef.current =
        modeKind === 'active' &&
        remainingSec !== undefined &&
        totalDurationSec !== undefined
          ? Math.max(0, totalDurationSec - remainingSec) * 1000
          : 0;
    }
  }, [
    gender,
    poseId,
    side,
    animateMode,
    targetReps,
    totalDurationSec,
    remainingSec,
    replayTrigger,
  ]);

  // Single stable WebGLRenderer + Scene lifecycle; loads ONLY the selected gender GLB
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const webglInfo = probeWebGLSupport();
    if (!webglInfo.supported) {
      propsRef.current.onFallback?.('no-webgl');
      return;
    }

    const isSoftwareGl = webglInfo.isSoftwareGl;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      propsRef.current.onFallback?.('no-webgl');
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.touchAction = 'pan-y';
    container.appendChild(renderer.domElement);

    const domEl = renderer.domElement;
    const scene = new THREE.Scene();

    // Studio IBL environment reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.56;
    pmremGenerator.dispose();

    // Warm/cool 3-point clay studio lighting
    const hemiLight = new THREE.HemisphereLight(0xf3f7f8, 0xd4b29c, 1.05);
    hemiLight.position.set(0, 6, 0);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff6ec, 1.48);
    keyLight.position.set(2.4, 4.4, 3.2);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 12;
    const d = 1.65;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    keyLight.shadow.radius = 3;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffe1cc, 0.7);
    rimLight.position.set(-2.6, 2.8, -2.6);
    scene.add(rimLight);

    const camera = new THREE.PerspectiveCamera(31, 1, 0.1, 30);
    camera.position.set(0.45, 1.12, 3.05);
    camera.lookAt(0, 0.82, 0);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    // Pure bone-only invisible pose driver skeleton (zero meshes, never added to scene)
    const driverJoints = createDriverSkeleton();

    // Studio environment props only (birch stool, yoga mat, soft contact shadow)
    const studioProps: StudioProps = createStudioProps(
      propsRef.current.gender,
      maxAnisotropy
    );
    scene.add(studioProps.group);

    // Active real Hunyuan GLB character state
    let disposed = false;
    let contextLost = false;
    let activeRig: EsneLoadedRig | null = null;
    let loadingGender: Gender | null = null;
    let loadAbort: AbortController | null = null;

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      propsRef.current.onFallback?.('context-lost');
    };
    const handleContextRestored = () => {
      contextLost = false;
    };
    domEl.addEventListener('webglcontextlost', handleContextLost, false);
    domEl.addEventListener('webglcontextrestored', handleContextRestored, false);

    const ensureSelectedGenderLoaded = (targetGender: Gender) => {
      if (activeRig?.gender === targetGender) return;
      if (loadingGender === targetGender) return;

      // Cancel any superseded in-flight request (rapid gender switch safety)
      loadAbort?.abort();
      const abort = new AbortController();
      loadAbort = abort;
      loadingGender = targetGender;
      setIsModelLoading(true);

      // Immediately detach & dispose previous gender GLB so only selected gender resides on GPU
      if (activeRig) {
        scene.remove(activeRig.modelWrapper);
        activeRig.dispose();
        activeRig = null;
      }

      loadEsneGlbRig(targetGender, maxAnisotropy, abort.signal)
        .then((loaded) => {
          if (disposed || abort.signal.aborted || loadingGender !== targetGender) {
            loaded.dispose();
            return;
          }
          activeRig = loaded;
          loadingGender = null;
          scene.add(loaded.modelWrapper);
          if (!isSoftwareGl && !contextLost) {
            renderer.compile(scene, camera);
          }
          setIsModelLoading(false);
        })
        .catch((err) => {
          if (disposed || abort.signal.aborted) return;
          if (err instanceof DOMException && err.name === 'AbortError') return;
          loadingGender = null;
          setIsModelLoading(false);
          propsRef.current.onFallback?.('load-error');
        });
    };

    ensureSelectedGenderLoaded(propsRef.current.gender);

    // Subtle horizontal drag-to-inspect (never blocks vertical scroll)
    let isDragging = false;
    let dragStartX = 0;
    let dragStartYaw = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragStartX = e.clientX;
      dragStartYaw = userOrbitYawRef.current;
      domEl.setPointerCapture?.(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStartX;
      userOrbitYawRef.current = THREE.MathUtils.clamp(
        dragStartYaw - dx * 0.012,
        -1.35,
        1.35
      );
    };
    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      domEl.releasePointerCapture?.(e.pointerId);
    };
    const onDoubleClick = () => {
      userOrbitYawRef.current = 0;
    };

    domEl.addEventListener('pointerdown', onPointerDown);
    domEl.addEventListener('pointermove', onPointerMove);
    domEl.addEventListener('pointerup', onPointerUp);
    domEl.addEventListener('pointercancel', onPointerUp);
    domEl.addEventListener('dblclick', onDoubleClick);

    const updateSize = () => {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    updateSize();

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(updateSize);
      ro.observe(container);
    }
    window.addEventListener('resize', updateSize);

    // Smooth camera state
    let curAzimuth = 0.18;
    let curElevation = 0.16;
    let curDistance = 3.05;
    let curTargetY = 0.82;
    let cameraInitialized = false;

    let lastStatusSig = '';
    let lastStepIdx = -1;

    const emitStatus = (status: CharacterPlaybackStatus, stepIdx: number) => {
      const sig = `${status.phase}|${status.currentRep ?? ''}|${
        status.holdRemainingSec ?? ''
      }|${status.breathPhase ?? ''}|${status.stepCue ?? ''}`;
      if (sig !== lastStatusSig) {
        lastStatusSig = sig;
        propsRef.current.onPlaybackStatusChange?.(status);
      }
      if (stepIdx !== lastStepIdx) {
        lastStepIdx = stepIdx;
        propsRef.current.onStepIndexChange?.(stepIdx);
      }
    };

    const evaluatePoseSegment = (
      spec: PoseAnimationSpec,
      progress01: number,
      mirror: boolean,
      breathWave: number
    ): { stepIdx: number; cue: string } => {
      const p = Math.max(0, Math.min(1, progress01));
      if (spec.mid) {
        if (p < 0.5) {
          applyPoseToRig(driverJoints, spec.start, spec.mid, p * 2, {
            mirror,
            breathWave,
          });
        } else {
          applyPoseToRig(driverJoints, spec.mid, spec.peak, (p - 0.5) * 2, {
            mirror,
            breathWave,
          });
        }
      } else {
        applyPoseToRig(driverJoints, spec.start, spec.peak, p, {
          mirror,
          breathWave,
        });
      }
      const stepIdx = p < 0.25 ? 0 : p < 0.78 ? 1 : 2;
      const cue =
        stepIdx === 0
          ? spec.cues?.start ?? 'Pozisyona hazırlan'
          : stepIdx === 1
          ? spec.cues?.mid ?? 'Yavaşça esnemeye gir'
          : spec.cues?.peak ?? 'Hedef pozda sakin nefes';
      return { stepIdx, cue };
    };

    let frameHandle = 0;
    let isTimeoutHandle = false;
    let lastTickNow: number | null = null;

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
            isTimeoutHandle = true;
            frameHandle = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            isTimeoutHandle = true;
            frameHandle = window.setTimeout(cb, 80);
          }
        };
        isTimeoutHandle = true;
        frameHandle = window.setTimeout(poll, 5);
      } else {
        isTimeoutHandle = true;
        frameHandle = window.setTimeout(cb, 80);
      }
    };

    const tick = (now: number) => {
      if (disposed) return;

      const p = propsRef.current;

      // Ensure only the currently selected gender model is loaded on GPU
      ensureSelectedGenderLoaded(p.gender);

      const rawDtMs = lastTickNow === null ? 16 : Math.max(0, now - lastTickNow);
      lastTickNow = now;
      const dtMs = Math.min(rawDtMs, MAX_FRAME_DELTA_MS);
      const dtSec = dtMs / 1000;

      if (p.animateMode !== 'paused') {
        progressMsRef.current += dtMs;
      }
      const elapsedMs = progressMsRef.current;
      const spec = getPoseSpec(p.poseId);
      const mirror = p.side === 'left';

      // Calm 4s inhale / 4s exhale breath wave
      const breathPos = (elapsedMs % BREATH_CYCLE_MS) / BREATH_CYCLE_MS;
      const breathPhase: 'inhale' | 'exhale' = breathPos < 0.5 ? 'inhale' : 'exhale';
      const breathWave = p.prefersReducedMotion
        ? 0
        : Math.sin(breathPos * Math.PI * 2);

      const isPreview = p.animateMode === 'preview';
      const isIdle = p.animateMode === 'idle';
      const isReps =
        !isPreview &&
        !isIdle &&
        (p.animateMode === 'reps' ||
          (p.animateMode === 'paused' && (p.targetReps ?? 0) > 0 && Boolean(spec.cyclic)));

      if (isIdle || p.prefersReducedMotion) {
        applyPoseToRig(driverJoints, spec.peak, spec.peak, 1, {
          mirror,
          breathWave,
        });
      } else if (spec.cyclic) {
        const introMs = 1100;
        if (isPreview) {
          const cycleMs = 4600;
          if (elapsedMs < introMs) {
            const u = easeSmoothArc(elapsedMs / introMs);
            applyPoseToRig(driverJoints, spec.start, spec.peak, u, {
              mirror,
              breathWave,
              cyclic: spec.cyclic,
              cyclicPhase: 0,
              cyclicIntensity: 0,
            });
            emitStatus(
              { phase: 'moving', breathPhase, stepCue: spec.cues?.start },
              0
            );
          } else {
            const after = elapsedMs - introMs;
            const ramp = Math.min(1, after / 650);
            const phase01 = (after % cycleMs) / cycleMs;
            applyPoseToRig(driverJoints, spec.peak, spec.peak, 1, {
              mirror,
              breathWave,
              cyclic: spec.cyclic,
              cyclicPhase: phase01,
              cyclicIntensity: easeSmoothArc(ramp),
            });
            const stepIdx = phase01 < 0.5 ? 1 : 2;
            emitStatus(
              {
                phase: 'moving',
                breathPhase,
                stepCue: stepIdx === 1 ? spec.cues?.mid : spec.cues?.peak,
              },
              stepIdx
            );
          }
        } else {
          const repsTotal = Math.max(1, p.targetReps ?? 4);
          const totalPhaseMs = Math.max(
            2000,
            (p.totalDurationSec ?? repsTotal * 12) * 1000
          );
          const effectiveIntroMs = Math.min(introMs, totalPhaseMs * 0.14);
          const loopBudgetMs = Math.max(1000, totalPhaseMs - effectiveIntroMs);
          const repMs = loopBudgetMs / repsTotal;

          if (elapsedMs >= totalPhaseMs) {
            applyPoseToRig(driverJoints, spec.peak, spec.peak, 1, {
              mirror,
              breathWave,
            });
            emitStatus(
              {
                phase: 'done',
                currentRep: repsTotal,
                totalReps: repsTotal,
                breathPhase,
              },
              2
            );
          } else if (elapsedMs < effectiveIntroMs) {
            const u = easeSmoothArc(elapsedMs / Math.max(1, effectiveIntroMs));
            applyPoseToRig(driverJoints, spec.start, spec.peak, u, {
              mirror,
              breathWave,
            });
            emitStatus(
              {
                phase: 'moving',
                currentRep: 1,
                totalReps: repsTotal,
                breathPhase,
                stepCue: spec.cues?.start,
              },
              0
            );
          } else {
            const after = elapsedMs - effectiveIntroMs;
            const currentRep = Math.min(repsTotal, Math.floor(after / repMs) + 1);
            const phase01 = (after % repMs) / repMs;
            const ramp = Math.min(1, after / 500);
            applyPoseToRig(driverJoints, spec.peak, spec.peak, 1, {
              mirror,
              breathWave,
              cyclic: spec.cyclic,
              cyclicPhase: phase01,
              cyclicIntensity: easeSmoothArc(ramp),
            });
            const stepIdx = phase01 < 0.5 ? 1 : 2;
            emitStatus(
              {
                phase: 'moving',
                currentRep,
                totalReps: repsTotal,
                breathPhase,
                stepCue: stepIdx === 1 ? spec.cues?.mid : spec.cues?.peak,
              },
              stepIdx
            );
          }
        }
      } else if (isPreview) {
        const restMs = 950;
        const inMs = 4400;
        const holdMs = 2400;
        const outMs = 3800;
        const totalCycle = restMs + inMs + holdMs + outMs;
        const loopT = elapsedMs % totalCycle;

        if (loopT < restMs) {
          applyPoseToRig(driverJoints, spec.start, spec.start, 0, {
            mirror,
            breathWave,
          });
          emitStatus(
            { phase: 'moving', breathPhase, stepCue: spec.cues?.start },
            0
          );
        } else if (loopT < restMs + inMs) {
          const pIn = easeSmoothArc((loopT - restMs) / inMs);
          const { stepIdx, cue } = evaluatePoseSegment(spec, pIn, mirror, breathWave);
          emitStatus({ phase: 'moving', breathPhase, stepCue: cue }, stepIdx);
        } else if (loopT < restMs + inMs + holdMs) {
          applyPoseToRig(driverJoints, spec.peak, spec.peak, 1, {
            mirror,
            breathWave,
          });
          emitStatus(
            { phase: 'holding', breathPhase, stepCue: spec.cues?.peak ?? 'Hedef poz' },
            2
          );
        } else {
          const pOut = 1 - easeSmoothArc((loopT - (restMs + inMs + holdMs)) / outMs);
          const { stepIdx } = evaluatePoseSegment(spec, pOut, mirror, breathWave);
          emitStatus(
            { phase: 'moving', breathPhase, stepCue: 'Başlangıca dönüş' },
            stepIdx
          );
        }
      } else if (isReps) {
        const repsTotal = Math.max(1, p.targetReps ?? 4);
        const totalPhaseMs = Math.max(2000, (p.totalDurationSec ?? repsTotal * 10) * 1000);
        const repMs = totalPhaseMs / repsTotal;
        const currentRep = Math.min(repsTotal, Math.floor(elapsedMs / repMs) + 1);
        const phase01 = (elapsedMs % repMs) / repMs;
        const wave =
          phase01 < 0.5 ? easeSmoothArc(phase01 * 2) : easeSmoothArc((1 - phase01) * 2);
        const { stepIdx, cue } = evaluatePoseSegment(spec, wave, mirror, breathWave);
        emitStatus(
          {
            phase: elapsedMs >= totalPhaseMs ? 'done' : 'moving',
            currentRep,
            totalReps: repsTotal,
            breathPhase,
            stepCue: cue,
          },
          stepIdx
        );
      } else {
        const phaseDurationSec = p.totalDurationSec ?? 30;
        const totalPhaseMs = Math.max(1500, phaseDurationSec * 1000);
        const liveRemainingSec =
          p.remainingSec !== undefined
            ? p.remainingSec
            : Math.max(0, Math.ceil((totalPhaseMs - elapsedMs) / 1000));
        const startRestMs = 650;
        const entryMoveMs = Math.min(4800, Math.max(3600, totalPhaseMs * 0.28));
        const entryTotalMs = startRestMs + entryMoveMs;

        if (elapsedMs < startRestMs) {
          applyPoseToRig(driverJoints, spec.start, spec.start, 0, {
            mirror,
            breathWave,
          });
          emitStatus(
            {
              phase: 'moving',
              holdRemainingSec: liveRemainingSec,
              breathPhase,
              stepCue: spec.cues?.start,
            },
            0
          );
        } else if (elapsedMs < entryTotalMs) {
          const pIn = easeSmoothArc((elapsedMs - startRestMs) / entryMoveMs);
          const { stepIdx, cue } = evaluatePoseSegment(spec, pIn, mirror, breathWave);
          emitStatus(
            {
              phase: 'moving',
              holdRemainingSec: liveRemainingSec,
              breathPhase,
              stepCue: cue,
            },
            stepIdx
          );
        } else {
          applyPoseToRig(driverJoints, spec.peak, spec.peak, 1, {
            mirror,
            breathWave,
          });
          const done = p.remainingSec === undefined && elapsedMs >= totalPhaseMs;
          emitStatus(
            {
              phase: done ? 'done' : 'holding',
              holdRemainingSec: liveRemainingSec,
              breathPhase,
            },
            2
          );
        }
      }

      // Context prop visibility & orientation (only display alongside loaded real GLB mesh)
      const isLongMatPose =
        spec.prop === 'mat' &&
        (p.poseId === 'hip_lunge' ||
          Math.abs(driverJoints.root.rotation.x) > 0.7 ||
          Math.abs(driverJoints.pelvis.rotation.x) > 0.7);
      studioProps.group.visible = Boolean(activeRig);
      if (activeRig) {
        studioProps.setStoolHeightForGender(activeRig.gender);
      }
      studioProps.stoolGroup.visible = spec.prop === 'stool';
      studioProps.matGroup.visible = spec.prop === 'mat';
      studioProps.matGroup.rotation.y = isLongMatPose ? Math.PI / 2 : 0;
      studioProps.shadowMesh.position.y = spec.prop === 'mat' ? 0.021 : 0.002;
      studioProps.shadowMesh.scale.setScalar(
        spec.prop === 'mat' ? (isLongMatPose ? 1.18 : 1.05) : 0.92
      );

      // Retarget driver pose onto the real 22-bone Hunyuan SkinnedMesh
      if (activeRig) {
        retargetDriverToEsneRig(driverJoints, activeRig, spec.groundMode);
      }

      // Smoothly damp camera framing to ideal pose viewpoint (+ optional user drag)
      const baseAzimuth =
        mirror && Math.abs(spec.cameraAzimuth) > 0.35
          ? -spec.cameraAzimuth
          : spec.cameraAzimuth;
      const targetAzimuth = baseAzimuth + userOrbitYawRef.current;
      const targetElevation = spec.cameraElevation ?? 0.16;
      const targetDistance = spec.cameraDistance ?? 3.05;
      const targetY = spec.cameraTargetY ?? 0.82;

      if (!cameraInitialized) {
        curAzimuth = targetAzimuth;
        curElevation = targetElevation;
        curDistance = targetDistance;
        curTargetY = targetY;
        cameraInitialized = true;
      } else {
        const lambda = 7.5;
        curAzimuth = THREE.MathUtils.damp(curAzimuth, targetAzimuth, lambda, dtSec);
        curElevation = THREE.MathUtils.damp(curElevation, targetElevation, lambda, dtSec);
        curDistance = THREE.MathUtils.damp(curDistance, targetDistance, lambda, dtSec);
        curTargetY = THREE.MathUtils.damp(curTargetY, targetY, lambda, dtSec);
      }

      const horizDist = Math.cos(curElevation) * curDistance;
      camera.position.set(
        Math.sin(curAzimuth) * horizDist,
        curTargetY + Math.sin(curElevation) * curDistance,
        Math.cos(curAzimuth) * horizDist
      );
      _camTarget.set(0, curTargetY, 0);
      camera.lookAt(_camTarget);

      if (!contextLost) {
        renderer.render(scene, camera);
      }

      if (isSoftwareGl) {
        afterDraw(() => tick(performance.now()));
      } else {
        isTimeoutHandle = false;
        frameHandle = window.requestAnimationFrame(tick);
      }
    };

    isTimeoutHandle = false;
    frameHandle = window.requestAnimationFrame(tick);

    return () => {
      disposed = true;
      loadAbort?.abort();
      if (isTimeoutHandle) {
        window.clearTimeout(frameHandle);
      } else {
        window.cancelAnimationFrame(frameHandle);
      }
      ro?.disconnect();
      window.removeEventListener('resize', updateSize);
      domEl.removeEventListener('webglcontextlost', handleContextLost);
      domEl.removeEventListener('webglcontextrestored', handleContextRestored);
      domEl.removeEventListener('pointerdown', onPointerDown);
      domEl.removeEventListener('pointermove', onPointerMove);
      domEl.removeEventListener('pointerup', onPointerUp);
      domEl.removeEventListener('pointercancel', onPointerUp);
      domEl.removeEventListener('dblclick', onDoubleClick);

      if (activeRig) {
        scene.remove(activeRig.modelWrapper);
        activeRig.dispose();
        activeRig = null;
      }
      scene.remove(studioProps.group);
      studioProps.dispose();
      envRT.dispose();
      renderer.dispose();
      if (domEl.parentNode === container) {
        container.removeChild(domEl);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="relative w-full h-full cursor-grab active:cursor-grabbing"
      title="3B karakteri yatay sürükleyerek çevirebilir, çift tıklayarak sıfırlayabilirsin"
    >
      {isModelLoading && (
        <div
          aria-live="polite"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="w-7 h-7 rounded-full border-2 border-[#C85A32]/25 border-t-[#C85A32] animate-spin" />
        </div>
      )}
    </div>
  );
};

export default ProceduralCharacter3D;
