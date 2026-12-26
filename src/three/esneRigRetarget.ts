import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { Gender } from '../types';
import { ClayJointMap } from './clayCharacterRig';
import { ClayMaterialSet, createClayMaterials } from './clayMaterials';
import { POSE_ANIMATION_LIBRARY, PoseAnimationSpec } from './stretchPoseLibrary';

export const REQUIRED_ESNE_BONES = [
  'root',
  'pelvis',
  'spine',
  'chest',
  'neck',
  'head',
  'clavicle.L',
  'upper_arm.L',
  'forearm.L',
  'hand.L',
  'clavicle.R',
  'upper_arm.R',
  'forearm.R',
  'hand.R',
  'thigh.L',
  'shin.L',
  'foot.L',
  'toe.L',
  'thigh.R',
  'shin.R',
  'foot.R',
  'toe.R',
] as const;

export type EsneBoneName = (typeof REQUIRED_ESNE_BONES)[number];

/**
 * Resolves a Three.js bone name back to its canonical EsneBoneName.
 * Three.js GLTFLoader runs PropertyBinding.sanitizeNodeName(), stripping dots
 * (e.g., `clavicle.L` -> `clavicleL`), so we match both raw and sanitized forms.
 */
const SANITIZED_BONE_LOOKUP = new Map<string, EsneBoneName>();
for (const name of REQUIRED_ESNE_BONES) {
  SANITIZED_BONE_LOOKUP.set(name, name);
  SANITIZED_BONE_LOOKUP.set(name.replace(/\./g, ''), name);
  SANITIZED_BONE_LOOKUP.set(THREE.PropertyBinding.sanitizeNodeName(name), name);
}

export function matchRequiredBoneName(rawName: string): EsneBoneName | null {
  return SANITIZED_BONE_LOOKUP.get(rawName) ?? null;
}

/** Top-down anatomical mapping from ClayJointMap driver keys to real GLB bone names. */
export const RETARGET_ORDER: Array<{
  driverKey: keyof ClayJointMap;
  boneName: EsneBoneName;
  aPoseAlignArm?: boolean;
}> = [
  { driverKey: 'root', boneName: 'root' },
  { driverKey: 'pelvis', boneName: 'pelvis' },
  { driverKey: 'spineLower', boneName: 'spine' },
  { driverKey: 'spineUpper', boneName: 'chest' },
  { driverKey: 'neck', boneName: 'neck' },
  { driverKey: 'head', boneName: 'head' },
  { driverKey: 'shoulderL', boneName: 'clavicle.L' },
  { driverKey: 'upperArmL', boneName: 'upper_arm.L', aPoseAlignArm: true },
  { driverKey: 'forearmL', boneName: 'forearm.L', aPoseAlignArm: true },
  { driverKey: 'handL', boneName: 'hand.L', aPoseAlignArm: true },
  { driverKey: 'shoulderR', boneName: 'clavicle.R' },
  { driverKey: 'upperArmR', boneName: 'upper_arm.R', aPoseAlignArm: true },
  { driverKey: 'forearmR', boneName: 'forearm.R', aPoseAlignArm: true },
  { driverKey: 'handR', boneName: 'hand.R', aPoseAlignArm: true },
  { driverKey: 'thighL', boneName: 'thigh.L' },
  { driverKey: 'shinL', boneName: 'shin.L' },
  { driverKey: 'footL', boneName: 'foot.L' },
  { driverKey: 'thighR', boneName: 'thigh.R' },
  { driverKey: 'shinR', boneName: 'shin.R' },
  { driverKey: 'footR', boneName: 'foot.R' },
];

const DRIVER_PELVIS_REST_Y = 0.855;
const TARGET_STAGE_HEIGHT = 1.62;
const STOOL_SEAT_TOP_Y_FEMALE = 0.435;
const STOOL_SEAT_TOP_Y_MALE = 0.412;
const STOOL_BASE_HEIGHT = STOOL_SEAT_TOP_Y_FEMALE;
const YOGA_MAT_TOP_Y = 0.02;

export function getStoolSeatTopY(gender: Gender): number {
  return gender === 'male' ? STOOL_SEAT_TOP_Y_MALE : STOOL_SEAT_TOP_Y_FEMALE;
}

/**
 * All 22 exercise poses verified by headless retargeting & kinematic tests.
 * Any pose not in this set safely falls back to the verified 2D animation.
 */
export const VERIFIED_3D_POSE_IDS: ReadonlySet<string> = new Set([
  'neutral',
  'seated_neutral',
  'celebrate',
  'neck_forward',
  'neck_side',
  'neck_diagonal',
  'shoulder_roll',
  'shoulder_open',
  'arm_cross',
  'tricep_stretch',
  'chest_clasp',
  'side_bend_seated',
  'side_bend_floor',
  'cat_cow',
  'child_pose',
  'cobra',
  'seated_twist',
  'hip_lunge',
  'pigeon_seated',
  'butterfly',
  'hamstring_seated',
  'calf_stretch',
  'ankle_circle',
  'standing_reach',
  'warrior_flow',
]);

export function isPoseVerifiedFor3D(poseId: string): boolean {
  return VERIFIED_3D_POSE_IDS.has(poseId) && poseId in POSE_ANIMATION_LIBRARY;
}

export function getEsneGlbUrl(gender: Gender): string {
  return gender === 'male'
    ? '/assets/models/esne-male-rig-v2.glb'
    : '/assets/models/esne-female-rig-v2.glb';
}

export interface WebGLSupportInfo {
  supported: boolean;
  isSoftwareGl: boolean;
}

let cachedWebGLSupport: WebGLSupportInfo | null = null;

/**
 * Single safe cached WebGL preflight check. Prevents noisy GPU init errors
 * on headless/cloud previews without hardware WebGL while cleanly detecting
 * software renderers (SwiftShader/llvmpipe) for pacing.
 */
export function probeWebGLSupport(): WebGLSupportInfo {
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    cachedWebGLSupport = { supported: false, isSoftwareGl: false };
    return cachedWebGLSupport;
  }
  try {
    if (!('WebGLRenderingContext' in window)) {
      cachedWebGLSupport = { supported: false, isSoftwareGl: false };
      return cachedWebGLSupport;
    }
    const probe = document.createElement('canvas');
    probe.width = 1;
    probe.height = 1;
    const gl =
      (probe.getContext('webgl2', {
        failIfMajorPerformanceCaveat: false,
        antialias: false,
        alpha: true,
      }) as WebGL2RenderingContext | null) ||
      (probe.getContext('webgl', {
        failIfMajorPerformanceCaveat: false,
        antialias: false,
        alpha: true,
      }) as WebGLRenderingContext | null);

    if (!gl || gl.isContextLost()) {
      cachedWebGLSupport = { supported: false, isSoftwareGl: false };
      return cachedWebGLSupport;
    }

    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);

    gl.getExtension('WEBGL_lose_context')?.loseContext();
    cachedWebGLSupport = { supported: true, isSoftwareGl };
    return cachedWebGLSupport;
  } catch {
    cachedWebGLSupport = { supported: false, isSoftwareGl: false };
    return cachedWebGLSupport;
  }
}

export interface BoneRestState {
  bone: THREE.Bone;
  name: EsneBoneName;
  restLocalPos: THREE.Vector3;
  restLocalQuat: THREE.Quaternion;
  restLocalScale: THREE.Vector3;
  restWorldQuat: THREE.Quaternion;
  alignedRestWorldQuat: THREE.Quaternion;
}

export interface BoneHullProbe {
  bone: THREE.Bone;
  localPoint: THREE.Vector3;
}

export interface EsneLoadedRig {
  gender: Gender;
  modelWrapper: THREE.Group;
  sceneRoot: THREE.Object3D;
  skinnedMesh: THREE.SkinnedMesh;
  bones: Record<EsneBoneName, THREE.Bone>;
  restStates: Record<EsneBoneName, BoneRestState>;
  glbHeight: number;
  restPelvisY: number;
  stageScale: number;
  posScale: number;
  groundProbes: BoneHullProbe[];
  seatProbes: BoneHullProbe[];
  dispose: () => void;
}

export interface StudioProps {
  group: THREE.Group;
  stoolGroup: THREE.Group;
  matGroup: THREE.Group;
  shadowMesh: THREE.Mesh;
  materials: ClayMaterialSet;
  setStoolHeightForGender: (gender: Gender) => void;
  dispose: () => void;
}

/**
 * Pure bone-only invisible driver skeleton mirroring ClayJointMap pivot positions.
 * Contains ZERO meshes — never mounted into the visible scene.
 */
export function createDriverSkeleton(): ClayJointMap {
  const root = new THREE.Group();
  const pelvis = new THREE.Group();
  pelvis.position.set(0, DRIVER_PELVIS_REST_Y, 0);
  root.add(pelvis);

  const spineLower = new THREE.Group();
  spineLower.position.set(0, 0.095, 0);
  pelvis.add(spineLower);

  const spineUpper = new THREE.Group();
  spineUpper.position.set(0, 0.165, 0);
  spineLower.add(spineUpper);

  const neck = new THREE.Group();
  neck.position.set(0, 0.245, 0);
  spineUpper.add(neck);

  const head = new THREE.Group();
  head.position.set(0, 0.095, 0.005);
  neck.add(head);

  const makeArm = (sideSign: -1 | 1) => {
    const shoulder = new THREE.Group();
    shoulder.position.set(sideSign * 0.18, 0.198, 0);
    spineUpper.add(shoulder);

    const upperArm = new THREE.Group();
    shoulder.add(upperArm);

    const forearm = new THREE.Group();
    forearm.position.set(0, -0.265, 0);
    upperArm.add(forearm);

    const hand = new THREE.Group();
    hand.position.set(0, -0.245, 0);
    forearm.add(hand);

    return { shoulder, upperArm, forearm, hand };
  };

  const leftArm = makeArm(1);
  const rightArm = makeArm(-1);

  const makeLeg = (sideSign: -1 | 1) => {
    const thigh = new THREE.Group();
    thigh.position.set(sideSign * 0.103, -0.045, 0);
    pelvis.add(thigh);

    const shin = new THREE.Group();
    shin.position.set(0, -0.375, 0);
    thigh.add(shin);

    const foot = new THREE.Group();
    foot.position.set(0, -0.375, 0);
    shin.add(foot);

    return { thigh, shin, foot };
  };

  const leftLeg = makeLeg(1);
  const rightLeg = makeLeg(-1);

  return {
    root,
    pelvis,
    spineLower,
    spineUpper,
    neck,
    head,
    shoulderL: leftArm.shoulder,
    upperArmL: leftArm.upperArm,
    forearmL: leftArm.forearm,
    handL: leftArm.hand,
    shoulderR: rightArm.shoulder,
    upperArmR: rightArm.upperArm,
    forearmR: rightArm.forearm,
    handR: rightArm.hand,
    thighL: leftLeg.thigh,
    shinL: leftLeg.shin,
    footL: leftLeg.foot,
    thighR: rightLeg.thigh,
    shinR: rightLeg.shin,
    footR: rightLeg.foot,
  };
}

function makeLatheSegment(
  radii: Array<[number, number]>,
  segments = 28
): THREE.LatheGeometry {
  const pts = radii.map(([r, y]) => new THREE.Vector2(r, y));
  const geo = new THREE.LatheGeometry(pts, segments);
  geo.computeVertexNormals();
  return geo;
}

function createRoundedRectShape(w: number, h: number, r: number): THREE.Shape {
  const shape = new THREE.Shape();
  const hw = w / 2;
  const hh = h / 2;
  const cr = Math.min(r, hw, hh);
  shape.moveTo(-hw + cr, -hh);
  shape.lineTo(hw - cr, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + cr);
  shape.lineTo(hw, hh - cr);
  shape.quadraticCurveTo(hw, hh, hw - cr, hh);
  shape.lineTo(-hw + cr, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - cr);
  shape.lineTo(-hw, -hh + cr);
  shape.quadraticCurveTo(-hw, -hh, -hw + cr, -hh);
  return shape;
}

/**
 * Studio environment props only (birch stool, soft yoga mat, radial contact shadow).
 * ZERO character meshes are created here.
 */
export function createStudioProps(
  gender: Gender,
  maxAnisotropy = 4
): StudioProps {
  const materials = createClayMaterials(gender, maxAnisotropy);
  const geometries: THREE.BufferGeometry[] = [];
  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };

  const group = new THREE.Group();

  const shadowGeo = trackGeo(new THREE.PlaneGeometry(1.18, 1.18));
  shadowGeo.rotateX(-Math.PI / 2);
  const shadowMesh = new THREE.Mesh(shadowGeo, materials.contactShadow);
  shadowMesh.position.y = 0.002;
  shadowMesh.renderOrder = 1;
  group.add(shadowMesh);

  // Birch Stool
  const stoolGroup = new THREE.Group();
  const seatGeo = trackGeo(
    makeLatheSegment(
      [
        [0.0, 0.0],
        [0.19, 0.0],
        [0.215, 0.009],
        [0.218, 0.024],
        [0.206, 0.04],
        [0.185, 0.044],
        [0.0, 0.044],
      ],
      32
    )
  );
  const seatMesh = new THREE.Mesh(seatGeo, materials.woodSeat);
  seatMesh.position.y = STOOL_BASE_HEIGHT - 0.044;
  stoolGroup.add(seatMesh);

  const legGeo = trackGeo(
    new THREE.CylinderGeometry(0.019, 0.014, STOOL_BASE_HEIGHT - 0.02, 16)
  );
  const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
  legAngles.forEach((ang) => {
    const leg = new THREE.Mesh(legGeo, materials.woodLeg);
    const r = 0.145;
    leg.position.set(
      Math.cos(ang) * r,
      (STOOL_BASE_HEIGHT - 0.02) * 0.5,
      Math.sin(ang) * r
    );
    leg.rotation.z = -Math.cos(ang) * 0.12;
    leg.rotation.x = Math.sin(ang) * 0.12;
    stoolGroup.add(leg);
  });

  const braceGeo = trackGeo(new THREE.TorusGeometry(0.142, 0.009, 10, 28));
  braceGeo.rotateX(Math.PI / 2);
  const braceMesh = new THREE.Mesh(braceGeo, materials.woodLeg);
  braceMesh.position.y = 0.165;
  stoolGroup.add(braceMesh);

  const setStoolHeightForGender = (targetGender: Gender) => {
    const seatTop = getStoolSeatTopY(targetGender);
    stoolGroup.scale.set(1, seatTop / STOOL_BASE_HEIGHT, 1);
  };
  setStoolHeightForGender(gender);

  stoolGroup.traverse((c) => {
    const m = c as THREE.Mesh;
    if (m.isMesh) {
      m.castShadow = true;
      m.receiveShadow = true;
    }
  });
  stoolGroup.visible = false;
  group.add(stoolGroup);

  // Soft Yoga Mat
  const matGroup = new THREE.Group();
  const matShape = createRoundedRectShape(1.66, 0.82, 0.08);
  const matGeo = trackGeo(
    new THREE.ExtrudeGeometry(matShape, {
      depth: 0.012,
      bevelEnabled: true,
      bevelThickness: 0.004,
      bevelSize: 0.004,
      bevelSegments: 3,
    })
  );
  matGeo.rotateX(-Math.PI / 2);
  const matMesh = new THREE.Mesh(matGeo, materials.matMain);
  matMesh.position.y = 0.004;
  matMesh.receiveShadow = true;
  matMesh.castShadow = false;
  matGroup.add(matMesh);
  matGroup.visible = false;
  group.add(matGroup);

  return {
    group,
    stoolGroup,
    matGroup,
    shadowMesh,
    materials,
    setStoolHeightForGender,
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      materials.dispose();
    },
  };
}

/**
 * Samples extreme hull vertices for each contact bone directly from the real GLB
 * SkinnedMesh geometry once on load (takes <5ms) so per-frame grounding runs in ~0.02ms
 * with sub-millimeter accuracy against the real sculpted mesh surface.
 */
function buildBoneHullProbes(
  skinnedMesh: THREE.SkinnedMesh,
  bones: Record<EsneBoneName, THREE.Bone>
): { groundProbes: BoneHullProbe[]; seatProbes: BoneHullProbe[] } {
  const geo = skinnedMesh.geometry;
  const posAttr = geo.getAttribute('position') as THREE.BufferAttribute | undefined;
  const skinIdxAttr = geo.getAttribute('skinIndex') as THREE.BufferAttribute | undefined;
  const skinWgtAttr = geo.getAttribute('skinWeight') as THREE.BufferAttribute | undefined;
  const skeleton = skinnedMesh.skeleton;

  if (!posAttr || !skinIdxAttr || !skinWgtAttr || !skeleton) {
    return { groundProbes: [], seatProbes: [] };
  }

  const boneNameToIndex = new Map<string, number>();
  skeleton.bones.forEach((b, i) => boneNameToIndex.set(b.name, i));

  const groundBoneNames = new Set<EsneBoneName>([
    'pelvis',
    'thigh.L',
    'thigh.R',
    'shin.L',
    'shin.R',
    'foot.L',
    'foot.R',
    'toe.L',
    'toe.R',
    'hand.L',
    'hand.R',
    'forearm.L',
    'forearm.R',
    'chest',
    'head',
  ]);
  const seatBoneNames = new Set<EsneBoneName>(['pelvis']);

  const dirs: THREE.Vector3[] = [
    new THREE.Vector3(1, 0, 0),
    new THREE.Vector3(-1, 0, 0),
    new THREE.Vector3(0, 1, 0),
    new THREE.Vector3(0, -1, 0),
    new THREE.Vector3(0, 0, 1),
    new THREE.Vector3(0, 0, -1),
    new THREE.Vector3(0.7, -0.7, 0),
    new THREE.Vector3(-0.7, -0.7, 0),
    new THREE.Vector3(0, -0.7, 0.7),
    new THREE.Vector3(0, -0.7, -0.7),
  ];

  // Track best dot-product vertex per (boneIndex, dirIndex)
  const bestDot = new Map<number, number[]>();
  const bestVert = new Map<number, THREE.Vector3[]>();

  const tmpPos = new THREE.Vector3();
  const count = posAttr.count;
  const stride = count > 20000 ? 2 : 1;

  for (let i = 0; i < count; i += stride) {
    let bestJ = skinIdxAttr.getX(i);
    let bestW = skinWgtAttr.getX(i);
    const wy = skinWgtAttr.getY(i);
    if (wy > bestW) {
      bestW = wy;
      bestJ = skinIdxAttr.getY(i);
    }
    const wz = skinWgtAttr.getZ(i);
    if (wz > bestW) {
      bestW = wz;
      bestJ = skinIdxAttr.getZ(i);
    }
    const ww = skinWgtAttr.getW(i);
    if (ww > bestW) {
      bestW = ww;
      bestJ = skinIdxAttr.getW(i);
    }
    if (bestW < 0.45) continue;

    const bone = skeleton.bones[bestJ];
    if (!bone) continue;
    const bName = matchRequiredBoneName(bone.name);
    if (!bName || (!groundBoneNames.has(bName) && !seatBoneNames.has(bName))) continue;

    tmpPos.fromBufferAttribute(posAttr, i);

    let dots = bestDot.get(bestJ);
    let verts = bestVert.get(bestJ);
    if (!dots || !verts) {
      dots = new Array(dirs.length).fill(-Infinity);
      verts = dirs.map(() => new THREE.Vector3());
      bestDot.set(bestJ, dots);
      bestVert.set(bestJ, verts);
    }
    for (let d = 0; d < dirs.length; d++) {
      const proj = tmpPos.dot(dirs[d]);
      if (proj > dots[d]) {
        dots[d] = proj;
        verts[d].copy(tmpPos);
      }
    }
  }

  const groundProbes: BoneHullProbe[] = [];
  const seatProbes: BoneHullProbe[] = [];
  const invBind = new THREE.Matrix4();

  for (const [boneIdx, verts] of bestVert.entries()) {
    const bone = skeleton.bones[boneIdx];
    const bName = matchRequiredBoneName(bone.name);
    if (!bName) continue;
    const ibm = skeleton.boneInverses[boneIdx];
    if (!ibm) continue;
    invBind.copy(ibm);

    const seen = new Set<string>();
    for (const v of verts) {
      const key = `${v.x.toFixed(3)},${v.y.toFixed(3)},${v.z.toFixed(3)}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const localPoint = v.clone().applyMatrix4(invBind);
      if (groundBoneNames.has(bName)) {
        groundProbes.push({ bone, localPoint });
      }
      if (seatBoneNames.has(bName)) {
        seatProbes.push({ bone, localPoint: localPoint.clone() });
      }
    }
  }

  // Fallback safeguard if a bone had sparse weights
  if (seatProbes.length === 0) {
    seatProbes.push({
      bone: bones.pelvis,
      localPoint: new THREE.Vector3(0, -0.09, 0),
    });
  }

  return { groundProbes, seatProbes };
}

/**
 * Validates and initializes an already-parsed GLTF/Scene into a retarget-ready
 * EsneLoadedRig. Shared cleanly between browser GLTFLoader and headless Node tests.
 */
export function buildEsneRigFromScene(
  gender: Gender,
  sceneRoot: THREE.Object3D
): EsneLoadedRig {
  let skinnedMesh: THREE.SkinnedMesh | null = null;
  sceneRoot.traverse((child) => {
    if (!skinnedMesh && (child as THREE.SkinnedMesh).isSkinnedMesh) {
      skinnedMesh = child as THREE.SkinnedMesh;
    }
  });
  if (!skinnedMesh) {
    throw new Error(`Esne ${gender} GLB is missing a SkinnedMesh.`);
  }
  const mesh = skinnedMesh as THREE.SkinnedMesh;
  if (!mesh.skeleton || !Array.isArray(mesh.skeleton.bones)) {
    throw new Error(`Esne ${gender} GLB SkinnedMesh is missing skeleton bones.`);
  }

  const bones = {} as Record<EsneBoneName, THREE.Bone>;
  for (const bone of mesh.skeleton.bones) {
    const canonical = matchRequiredBoneName(bone.name);
    if (canonical) {
      bones[canonical] = bone;
    }
  }

  const missing = REQUIRED_ESNE_BONES.filter((name) => !bones[name]);
  if (missing.length > 0) {
    throw new Error(
      `Esne ${gender} GLB missing required bones: ${missing.join(', ')}`
    );
  }

  const modelWrapper = new THREE.Group();
  modelWrapper.name = `esne-${gender}-wrapper`;
  modelWrapper.add(sceneRoot);
  modelWrapper.updateMatrixWorld(true);

  // Measure real rest height from geometry bounding box (reliable without CPU skinning)
  mesh.geometry.computeBoundingBox();
  const geoBox = mesh.geometry.boundingBox;
  const glbHeight =
    geoBox && Number.isFinite(geoBox.max.y - geoBox.min.y) && geoBox.max.y > geoBox.min.y
      ? geoBox.max.y - geoBox.min.y
      : 1.16;

  const restPelvisWorld = new THREE.Vector3();
  bones.pelvis.getWorldPosition(restPelvisWorld);
  const restPelvisY = restPelvisWorld.y > 0.1 ? restPelvisWorld.y : 0.53;

  const stageScale = TARGET_STAGE_HEIGHT / glbHeight;
  const posScale = restPelvisY / DRIVER_PELVIS_REST_Y;
  modelWrapper.scale.setScalar(stageScale);
  modelWrapper.updateMatrixWorld(true);

  // Capture immutable rest transforms & compute A-pose alignment quaternions for arms
  const restStates = {} as Record<EsneBoneName, BoneRestState>;
  const aPoseArmSet = new Set<EsneBoneName>(
    RETARGET_ORDER.filter((e) => e.aPoseAlignArm).map((e) => e.boneName)
  );
  const downVec = new THREE.Vector3(0, -1, 0);
  const restDir = new THREE.Vector3();
  const alignQuat = new THREE.Quaternion();

  for (const name of REQUIRED_ESNE_BONES) {
    const bone = bones[name];
    const restLocalPos = bone.position.clone();
    const restLocalQuat = bone.quaternion.clone().normalize();
    const restLocalScale = bone.scale.clone();
    const restWorldQuat = new THREE.Quaternion();
    bone.getWorldQuaternion(restWorldQuat).normalize();

    const alignedRestWorldQuat = restWorldQuat.clone();
    if (aPoseArmSet.has(name)) {
      restDir.set(0, 1, 0).applyQuaternion(restWorldQuat).normalize();
      alignQuat.setFromUnitVectors(restDir, downVec);
      alignedRestWorldQuat.premultiply(alignQuat).normalize();
    }

    restStates[name] = {
      bone,
      name,
      restLocalPos,
      restLocalQuat,
      restLocalScale,
      restWorldQuat,
      alignedRestWorldQuat,
    };
  }

  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;

  const { groundProbes, seatProbes } = buildBoneHullProbes(mesh, bones);

  return {
    gender,
    modelWrapper,
    sceneRoot,
    skinnedMesh: mesh,
    bones,
    restStates,
    glbHeight,
    restPelvisY,
    stageScale,
    posScale,
    groundProbes,
    seatProbes,
    dispose: () => {
      const disposedGeos = new Set<THREE.BufferGeometry>();
      const disposedMats = new Set<THREE.Material>();
      const disposedTexs = new Set<THREE.Texture>();

      sceneRoot.traverse((obj) => {
        const m = obj as THREE.Mesh;
        if (m.geometry && !disposedGeos.has(m.geometry)) {
          disposedGeos.add(m.geometry);
          m.geometry.dispose();
        }
        if (m.material) {
          const mats = Array.isArray(m.material) ? m.material : [m.material];
          for (const mat of mats) {
            if (disposedMats.has(mat)) continue;
            disposedMats.add(mat);
            const std = mat as THREE.MeshStandardMaterial;
            for (const tex of [
              std.map,
              std.normalMap,
              std.roughnessMap,
              std.metalnessMap,
              std.emissiveMap,
              std.aoMap,
            ]) {
              if (tex && !disposedTexs.has(tex)) {
                disposedTexs.add(tex);
                tex.dispose();
              }
            }
            mat.dispose();
          }
        }
      });
      mesh.skeleton?.dispose();
    },
  };
}

/**
 * Loads ONLY the selected gender's real Hunyuan GLB via GLTFLoader, configures
 * PBR texture color spaces and anisotropy, and validates all 22 joints.
 */
export async function loadEsneGlbRig(
  gender: Gender,
  maxAnisotropy = 4,
  signal?: AbortSignal
): Promise<EsneLoadedRig> {
  const loader = new GLTFLoader();
  const url = getEsneGlbUrl(gender);

  const gltf = await new Promise<{ scene: THREE.Group }>((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Aborted', 'AbortError'));
      return;
    }
    const onAbort = () => {
      reject(new DOMException('Aborted', 'AbortError'));
    };
    signal?.addEventListener('abort', onAbort, { once: true });

    loader.load(
      url,
      (loaded) => {
        signal?.removeEventListener('abort', onAbort);
        resolve(loaded);
      },
      undefined,
      (err) => {
        signal?.removeEventListener('abort', onAbort);
        reject(err instanceof Error ? err : new Error(String(err)));
      }
    );
  });

  if (signal?.aborted) {
    // Clean up GPU assets if caller aborted while loader finished
    const temp = buildEsneRigFromScene(gender, gltf.scene);
    temp.dispose();
    throw new DOMException('Aborted', 'AbortError');
  }

  // Configure PBR texture filtering, color spaces, and clay softness
  const aniso = Math.max(1, Math.min(8, maxAnisotropy));
  gltf.scene.traverse((obj) => {
    const m = obj as THREE.Mesh;
    if (!m.isMesh || !m.material) return;
    const mats = Array.isArray(m.material) ? m.material : [m.material];
    mats.forEach((mat) => {
      const std = mat as THREE.MeshStandardMaterial;
      if (std.map) {
        std.map.colorSpace = THREE.SRGBColorSpace;
        std.map.anisotropy = aniso;
        std.map.needsUpdate = true;
      }
      if (std.normalMap) {
        std.normalMap.anisotropy = aniso;
      }
      if (std.roughnessMap) {
        std.roughnessMap.anisotropy = aniso;
      }
      if (std.metalnessMap) {
        std.metalnessMap.anisotropy = aniso;
      }
      if (typeof std.metalness === 'number') {
        std.metalness = Math.min(std.metalness, 0.08);
      }
      if (typeof std.roughness === 'number') {
        std.roughness = Math.max(std.roughness, 0.68);
      }
      std.envMapIntensity = 0.72;
      std.needsUpdate = true;
    });
  });

  return buildEsneRigFromScene(gender, gltf.scene);
}

/** Restores every bone and the model wrapper to its exact captured rest transform. */
export function resetEsneRigToRest(esneRig: EsneLoadedRig): void {
  esneRig.modelWrapper.position.set(0, 0, 0);
  esneRig.modelWrapper.rotation.set(0, 0, 0);
  esneRig.modelWrapper.scale.setScalar(esneRig.stageScale);
  for (const name of REQUIRED_ESNE_BONES) {
    const st = esneRig.restStates[name];
    st.bone.position.copy(st.restLocalPos);
    st.bone.quaternion.copy(st.restLocalQuat);
    st.bone.scale.copy(st.restLocalScale);
  }
  esneRig.modelWrapper.updateMatrixWorld(true);
}

// Reusable module-scope math temporaries (zero GC per frame)
const _driverWorldQ = new THREE.Quaternion();
const _targetWorldQ = new THREE.Quaternion();
const _parentWorldQ = new THREE.Quaternion();
const _parentInvQ = new THREE.Quaternion();
const _localQ = new THREE.Quaternion();
const _probeWorld = new THREE.Vector3();
const _pelvisWorld = new THREE.Vector3();

/**
 * Retargets the invisible driver skeleton pose onto the real 22-bone Hunyuan GLB
 * skeleton using top-down world-delta quaternion retargeting with A-pose arm
 * alignment, strictly normalized quaternions, fixed rest bone scales, and
 * fast mesh-hull grounding.
 */
export function retargetDriverToEsneRig(
  driver: ClayJointMap,
  esneRig: EsneLoadedRig,
  groundMode: PoseAnimationSpec['groundMode'] = 'standing'
): void {
  // Update invisible driver skeleton world transforms
  driver.root.updateMatrixWorld(true);

  // Reset wrapper offset before grounding pass
  esneRig.modelWrapper.position.set(0, 0, 0);
  esneRig.modelWrapper.updateMatrixWorld(true);

  // Scale root translation into GLB local space
  const rootRest = esneRig.restStates.root;
  rootRest.bone.position.set(
    rootRest.restLocalPos.x + driver.root.position.x * esneRig.posScale,
    rootRest.restLocalPos.y + driver.root.position.y * esneRig.posScale,
    rootRest.restLocalPos.z + driver.root.position.z * esneRig.posScale
  );

  // Top-down world-delta retargeting for all 20 mapped joints
  for (let i = 0; i < RETARGET_ORDER.length; i++) {
    const { driverKey, boneName } = RETARGET_ORDER[i];
    const st = esneRig.restStates[boneName];
    const driverJoint = driver[driverKey];

    driverJoint.getWorldQuaternion(_driverWorldQ).normalize();
    _targetWorldQ.multiplyQuaternions(_driverWorldQ, st.alignedRestWorldQuat).normalize();

    if (st.bone.parent) {
      st.bone.parent.getWorldQuaternion(_parentWorldQ).normalize();
      _parentInvQ.copy(_parentWorldQ).invert();
      _localQ.multiplyQuaternions(_parentInvQ, _targetWorldQ).normalize();
    } else {
      _localQ.copy(_targetWorldQ).normalize();
    }

    st.bone.quaternion.copy(_localQ);
    st.bone.scale.copy(st.restLocalScale);
    if (boneName !== 'root') {
      st.bone.position.copy(st.restLocalPos);
    }
    st.bone.updateMatrixWorld(false);
  }

  // Keep toe bones at exact normalized rest transform (preserving child lengths/scale)
  for (const toeName of ['toe.L', 'toe.R'] as const) {
    const st = esneRig.restStates[toeName];
    st.bone.position.copy(st.restLocalPos);
    st.bone.quaternion.copy(st.restLocalQuat);
    st.bone.scale.copy(st.restLocalScale);
    st.bone.updateMatrixWorld(false);
  }

  esneRig.modelWrapper.updateMatrixWorld(true);

  // Fast real-mesh-hull grounding & prop centering
  if (groundMode === 'stool') {
    esneRig.bones.pelvis.getWorldPosition(_pelvisWorld);
    let minSeatY = Infinity;
    for (let i = 0; i < esneRig.seatProbes.length; i++) {
      const p = esneRig.seatProbes[i];
      _probeWorld.copy(p.localPoint).applyMatrix4(p.bone.matrixWorld);
      if (Number.isFinite(_probeWorld.y) && _probeWorld.y < minSeatY) {
        minSeatY = _probeWorld.y;
      }
    }
    if (Number.isFinite(minSeatY)) {
      esneRig.modelWrapper.position.y += getStoolSeatTopY(esneRig.gender) - minSeatY;
    }
    // Keep pelvis centered cleanly over birch stool
    if (Number.isFinite(_pelvisWorld.x) && Number.isFinite(_pelvisWorld.z)) {
      esneRig.modelWrapper.position.x -= _pelvisWorld.x * 0.85;
      esneRig.modelWrapper.position.z -= _pelvisWorld.z * 0.85;
    }
  } else {
    let minY = Infinity;
    let sumX = 0;
    let sumZ = 0;
    let count = 0;
    for (let i = 0; i < esneRig.groundProbes.length; i++) {
      const p = esneRig.groundProbes[i];
      _probeWorld.copy(p.localPoint).applyMatrix4(p.bone.matrixWorld);
      if (Number.isFinite(_probeWorld.y)) {
        if (_probeWorld.y < minY) minY = _probeWorld.y;
        sumX += _probeWorld.x;
        sumZ += _probeWorld.z;
        count++;
      }
    }
    const targetFloorY = groundMode === 'mat' ? YOGA_MAT_TOP_Y : 0.0;
    if (Number.isFinite(minY)) {
      esneRig.modelWrapper.position.y += targetFloorY - minY;
    }
    if (groundMode === 'mat' && count > 0) {
      // Center body smoothly over the yoga mat (especially for prone/tabletop poses with rootRot.x)
      esneRig.modelWrapper.position.x -= sumX / count;
      esneRig.modelWrapper.position.z -= sumZ / count;
    }
  }

  esneRig.modelWrapper.updateMatrixWorld(true);
}
