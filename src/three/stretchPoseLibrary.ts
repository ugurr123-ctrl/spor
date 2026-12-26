import * as THREE from 'three';
import { ClayJointMap } from './clayCharacterRig';

export type Vec3Tuple = [number, number, number];

export interface JointPose {
  rootPos?: Vec3Tuple;
  rootRot?: Vec3Tuple;
  pelvis?: Vec3Tuple;
  spineLower?: Vec3Tuple;
  spineUpper?: Vec3Tuple;
  neck?: Vec3Tuple;
  head?: Vec3Tuple;
  shoulderL?: Vec3Tuple;
  upperArmL?: Vec3Tuple;
  forearmL?: Vec3Tuple;
  handL?: Vec3Tuple;
  shoulderR?: Vec3Tuple;
  upperArmR?: Vec3Tuple;
  forearmR?: Vec3Tuple;
  handR?: Vec3Tuple;
  thighL?: Vec3Tuple;
  shinL?: Vec3Tuple;
  footL?: Vec3Tuple;
  thighR?: Vec3Tuple;
  shinR?: Vec3Tuple;
  footR?: Vec3Tuple;
}

export type PropKind = 'none' | 'stool' | 'mat';

export interface PoseAnimationSpec {
  prop: PropKind;
  cameraAzimuth: number;
  cameraElevation?: number;
  cameraDistance?: number;
  cameraTargetY?: number;
  groundMode?: 'auto' | 'stool' | 'mat' | 'standing';
  cyclic?: 'shoulder_roll' | 'cat_cow' | 'ankle_circle';
  start: JointPose;
  mid?: JointPose;
  peak: JointPose;
  cues?: {
    start: string;
    mid: string;
    peak: string;
  };
}

const ZERO: Vec3Tuple = [0, 0, 0];

const JOINT_KEYS: Array<Exclude<keyof JointPose, 'rootPos' | 'rootRot'>> = [
  'pelvis',
  'spineLower',
  'spineUpper',
  'neck',
  'head',
  'shoulderL',
  'upperArmL',
  'forearmL',
  'handL',
  'shoulderR',
  'upperArmR',
  'forearmR',
  'handR',
  'thighL',
  'shinL',
  'footL',
  'thighR',
  'shinR',
  'footR',
];

const MIRROR_PAIRS: Array<[keyof JointPose, keyof JointPose]> = [
  ['shoulderL', 'shoulderR'],
  ['upperArmL', 'upperArmR'],
  ['forearmL', 'forearmR'],
  ['handL', 'handR'],
  ['thighL', 'thighR'],
  ['shinL', 'shinR'],
  ['footL', 'footR'],
];

const MIRROR_MAP = new Map<keyof JointPose, keyof JointPose>();
MIRROR_PAIRS.forEach(([a, b]) => {
  MIRROR_MAP.set(a, b);
  MIRROR_MAP.set(b, a);
});

function mergePose(base: JointPose, overrides: JointPose): JointPose {
  return { ...base, ...overrides };
}

// Reusable base postures
const STANDING_BASE: JointPose = {
  rootPos: [0, 0, 0],
  rootRot: [0, 0, 0],
  pelvis: [0, 0, 0],
  spineLower: [0, 0, 0],
  spineUpper: [0, 0, 0],
  neck: [0, 0, 0],
  head: [0, 0, 0],
  upperArmL: [0.04, 0, 0.2],
  forearmL: [-0.14, 0, -0.06],
  upperArmR: [0.04, 0, -0.2],
  forearmR: [-0.14, 0, 0.06],
  thighL: [0, 0, 0.04],
  shinL: [0.02, 0, -0.02],
  thighR: [0, 0, -0.04],
  shinR: [0.02, 0, 0.02],
};

const SEATED_STOOL_BASE: JointPose = {
  rootPos: [0, -0.345, 0],
  rootRot: [0, 0, 0],
  pelvis: [-0.04, 0, 0],
  spineLower: [0.03, 0, 0],
  spineUpper: [0.02, 0, 0],
  neck: [0, 0, 0],
  head: [0, 0, 0],
  upperArmL: [-0.26, 0, 0.16],
  forearmL: [-0.72, -0.18, -0.12],
  handL: [0.2, 0, 0],
  upperArmR: [-0.26, 0, -0.16],
  forearmR: [-0.72, 0.18, 0.12],
  handR: [0.2, 0, 0],
  thighL: [-1.48, 0.12, 0.08],
  shinL: [1.5, 0, -0.04],
  footL: [0.02, 0, 0],
  thighR: [-1.48, -0.12, -0.08],
  shinR: [1.5, 0, 0.04],
  footR: [0.02, 0, 0],
};

const CROSS_LEG_MAT_BASE: JointPose = {
  rootPos: [0, -0.74, 0],
  rootRot: [0, 0, 0],
  pelvis: [-0.04, 0, 0],
  spineLower: [0.03, 0, 0],
  spineUpper: [0.02, 0, 0],
  neck: [0, 0, 0],
  head: [0, 0, 0],
  upperArmL: [-0.3, 0, 0.24],
  forearmL: [-0.62, -0.15, -0.15],
  upperArmR: [-0.3, 0, -0.24],
  forearmR: [-0.62, 0.15, 0.15],
  thighL: [-1.74, 0.49, 0.66],
  shinL: [1.43, 0.26, -1.14],
  footL: [0.1, 0, 0],
  thighR: [-1.74, -0.49, -0.66],
  shinR: [1.43, -0.26, 1.14],
  footR: [0.1, 0, 0],
};

const TABLETOP_MAT_BASE: JointPose = {
  rootPos: [0, -0.44, 0],
  rootRot: [1.394, 0, 0],
  pelvis: [0, 0, 0],
  spineLower: [0, 0, 0],
  spineUpper: [0, 0, 0],
  neck: [-0.65, 0, 0],
  head: [-0.45, 0, 0],
  upperArmL: [-1.152, 0, 0.06],
  forearmL: [-0.52, 0, -0.04],
  handL: [-1.35, 0, 0],
  upperArmR: [-1.152, 0, -0.06],
  forearmR: [-0.52, 0, 0.04],
  handR: [-1.35, 0, 0],
  thighL: [-1.416, 0, 0.05],
  shinL: [1.19, 0, 0],
  footL: [1.36, 0, 0],
  thighR: [-1.416, 0, -0.05],
  shinR: [1.19, 0, 0],
  footR: [1.36, 0, 0],
};

const PRONE_MAT_BASE: JointPose = {
  rootPos: [0, -0.73, 0],
  rootRot: [1.48, 0, 0],
  pelvis: [0, 0, 0],
  spineLower: [-0.08, 0, 0],
  spineUpper: [-0.14, 0, 0],
  neck: [-0.45, 0, 0],
  head: [-0.32, 0, 0],
  upperArmL: [-0.84, 0, 0.22],
  forearmL: [-0.94, 0, -0.1],
  handL: [-0.4, 0, 0],
  upperArmR: [-0.84, 0, -0.22],
  forearmR: [-0.94, 0, 0.1],
  handR: [-0.4, 0, 0],
  thighL: [-0.06, 0, 0.05],
  shinL: [0.04, 0, 0],
  footL: [1.1, 0, 0],
  thighR: [-0.06, 0, -0.05],
  shinR: [0.04, 0, 0],
  footR: [1.1, 0, 0],
};

export const POSE_ANIMATION_LIBRARY: Record<string, PoseAnimationSpec> = {
  neutral: {
    prop: 'none',
    cameraAzimuth: 0.14,
    cameraDistance: 3.15,
    cameraTargetY: 0.82,
    groundMode: 'standing',
    start: STANDING_BASE,
    peak: STANDING_BASE,
  },
  seated_neutral: {
    prop: 'stool',
    cameraAzimuth: 0.2,
    cameraDistance: 2.75,
    cameraTargetY: 0.62,
    groundMode: 'stool',
    start: SEATED_STOOL_BASE,
    peak: SEATED_STOOL_BASE,
  },
  celebrate: {
    prop: 'none',
    cameraAzimuth: 0.12,
    cameraDistance: 3.55,
    cameraTargetY: 0.96,
    groundMode: 'standing',
    start: STANDING_BASE,
    peak: mergePose(STANDING_BASE, {
      spineUpper: [-0.1, 0, 0],
      head: [-0.12, 0, 0],
      upperArmL: [-0.25, 0, 2.55],
      forearmL: [-0.35, 0, -0.25],
      upperArmR: [-0.25, 0, -2.55],
      forearmR: [-0.35, 0, 0.25],
    }),
  },

  // 1. Neck Forward
  neck_forward: {
    prop: 'stool',
    cameraAzimuth: 0.62,
    cameraDistance: 2.75,
    cameraTargetY: 0.64,
    groundMode: 'stool',
    start: SEATED_STOOL_BASE,
    mid: mergePose(SEATED_STOOL_BASE, {
      spineUpper: [0.05, 0, 0],
      neck: [0.3, 0, 0],
      head: [0.22, 0, 0],
    }),
    peak: mergePose(SEATED_STOOL_BASE, {
      spineUpper: [0.09, 0, 0],
      neck: [0.62, 0, 0],
      head: [0.46, 0, 0],
    }),
    cues: {
      start: 'Sırtın dik, omuzlar rahat',
      mid: 'Çeneni yavaşça göğsüne eğ',
      peak: 'Ense arkasında sakin uzama',
    },
  },

  // 2. Neck Side
  neck_side: {
    prop: 'stool',
    cameraAzimuth: 0.14,
    cameraDistance: 2.75,
    cameraTargetY: 0.64,
    groundMode: 'stool',
    start: SEATED_STOOL_BASE,
    mid: mergePose(SEATED_STOOL_BASE, {
      neck: [0.02, 0, 0.25],
      head: [0, 0, 0.18],
      shoulderL: [0, 0, -0.05],
    }),
    peak: mergePose(SEATED_STOOL_BASE, {
      spineUpper: [0, 0, 0.04],
      neck: [0.03, 0, 0.52],
      head: [0, 0, 0.34],
      shoulderL: [0, 0, -0.09],
      upperArmL: [-0.22, 0, 0.12],
    }),
    cues: {
      start: 'Dik otur, karşıya bak',
      mid: 'Kulağını omzuna yaklaştır',
      peak: 'Karşı omzunu aşağı serbest bırak',
    },
  },

  // 3. Neck Diagonal
  neck_diagonal: {
    prop: 'stool',
    cameraAzimuth: 0.24,
    cameraDistance: 2.75,
    cameraTargetY: 0.64,
    groundMode: 'stool',
    start: SEATED_STOOL_BASE,
    mid: mergePose(SEATED_STOOL_BASE, {
      neck: [0.22, -0.28, 0.12],
      head: [0.16, -0.14, 0.07],
      upperArmR: [-1.35, -0.12, -0.32],
      forearmR: [-1.45, 0.15, 0.52],
    }),
    peak: mergePose(SEATED_STOOL_BASE, {
      spineUpper: [0.06, -0.06, 0.04],
      neck: [0.42, -0.48, 0.22],
      head: [0.28, -0.22, 0.12],
      shoulderL: [0, 0, -0.08],
      upperArmL: [-0.24, 0, 0.14],
      upperArmR: [-2.29, -0.2, -0.15],
      forearmR: [-2.27, 0.2, 0.93],
    }),
    cues: {
      start: 'Dik otur, nefes al',
      mid: '45° çapraz aşağıya bak',
      peak: 'Elinle nazikçe destekle',
    },
  },

  // 4. Shoulder Roll (Continuous 360° circular kinematics)
  shoulder_roll: {
    prop: 'stool',
    cameraAzimuth: 0.34,
    cameraDistance: 2.75,
    cameraTargetY: 0.64,
    groundMode: 'stool',
    cyclic: 'shoulder_roll',
    start: SEATED_STOOL_BASE,
    peak: mergePose(SEATED_STOOL_BASE, {
      upperArmL: [-0.45, 0, 1.15],
      forearmL: [-1.95, -0.45, -0.45],
      upperArmR: [-0.45, 0, -1.15],
      forearmR: [-1.95, 0.45, 0.45],
    }),
    cues: {
      start: 'Eller omuz başlarına',
      mid: 'Dirseklerle geniş daire çiz',
      peak: 'Omuzları geriye açıp indir',
    },
  },

  // 5. Shoulder Open
  shoulder_open: {
    prop: 'stool',
    cameraAzimuth: 0.22,
    cameraDistance: 2.85,
    cameraTargetY: 0.64,
    groundMode: 'stool',
    start: SEATED_STOOL_BASE,
    mid: mergePose(SEATED_STOOL_BASE, {
      spineUpper: [-0.08, 0, 0],
      upperArmL: [0.08, 0, 0.85],
      forearmL: [-0.35, -0.2, 0],
      upperArmR: [0.08, 0, -0.85],
      forearmR: [-0.35, 0.2, 0],
    }),
    peak: mergePose(SEATED_STOOL_BASE, {
      spineLower: [-0.06, 0, 0],
      spineUpper: [-0.18, 0, 0],
      neck: [-0.06, 0, 0],
      shoulderL: [0, -0.24, 0.05],
      upperArmL: [0.26, -0.28, 1.38],
      forearmL: [-0.24, -0.32, 0.05],
      shoulderR: [0, 0.24, -0.05],
      upperArmR: [0.26, 0.28, -1.38],
      forearmR: [-0.24, 0.32, -0.05],
    }),
    cues: {
      start: 'Dik otur, kolları serbest bırak',
      mid: 'Kolları iki yana aç',
      peak: 'Göğsü ferahça ileri uzat',
    },
  },

  // 6. Arm Cross
  arm_cross: {
    prop: 'none',
    cameraAzimuth: 0.16,
    cameraDistance: 3.1,
    cameraTargetY: 0.84,
    groundMode: 'standing',
    start: STANDING_BASE,
    mid: mergePose(STANDING_BASE, {
      upperArmR: [-0.95, 0.12, 0.3],
      forearmR: [-0.16, 0, 0.02],
      upperArmL: [-0.45, -0.05, -0.18],
      forearmL: [-1.05, -0.12, -0.18],
    }),
    peak: mergePose(STANDING_BASE, {
      shoulderR: [0, 0.14, 0],
      upperArmR: [-1.72, 0.25, 0.72],
      forearmR: [-0.15, 0, 0.05],
      upperArmL: [-0.65, -0.1, -0.38],
      forearmL: [-2.0, -0.2, -0.35],
    }),
    cues: {
      start: 'Ayakta dik ve dengeli dur',
      mid: 'Kolunu göğsünden karşıya uzat',
      peak: 'Diğer elinle nazikçe destekle',
    },
  },

  // 7. Tricep Stretch
  tricep_stretch: {
    prop: 'none',
    cameraAzimuth: 0.2,
    cameraDistance: 3.35,
    cameraTargetY: 0.92,
    groundMode: 'standing',
    start: STANDING_BASE,
    mid: mergePose(STANDING_BASE, {
      upperArmR: [-1.95, -0.08, -0.08],
      forearmR: [-1.15, 0.1, 0.12],
      upperArmL: [-1.55, -0.15, -0.25],
      forearmL: [-0.65, -0.1, -0.1],
    }),
    peak: mergePose(STANDING_BASE, {
      spineUpper: [-0.04, 0, 0.03],
      upperArmR: [-3.1, -0.15, 0.06],
      forearmR: [-2.18, 0.2, 0.25],
      upperArmL: [-2.72, -0.34, -0.75],
      forearmL: [-0.94, -0.2, -0.12],
    }),
    cues: {
      start: 'Dik dur, başın karşıda',
      mid: 'Dirseğini gökyüzüne bük',
      peak: 'Üst kol arkasını dengeli uzat',
    },
  },

  // 8. Chest Clasp
  chest_clasp: {
    prop: 'none',
    cameraAzimuth: 0.92,
    cameraDistance: 3.1,
    cameraTargetY: 0.84,
    groundMode: 'standing',
    start: STANDING_BASE,
    mid: mergePose(STANDING_BASE, {
      spineUpper: [-0.08, 0, 0],
      upperArmL: [0.42, -0.15, 0.05],
      forearmL: [-0.25, 0, -0.22],
      upperArmR: [0.42, 0.15, -0.05],
      forearmR: [-0.25, 0, 0.22],
    }),
    peak: mergePose(STANDING_BASE, {
      spineLower: [-0.06, 0, 0],
      spineUpper: [-0.18, 0, 0],
      neck: [-0.06, 0, 0],
      shoulderL: [0, -0.24, 0],
      upperArmL: [0.74, -0.28, -0.32],
      forearmL: [-0.42, -0.26, -0.44],
      shoulderR: [0, 0.24, 0],
      upperArmR: [0.74, 0.28, 0.32],
      forearmR: [-0.42, 0.26, 0.44],
    }),
    cues: {
      start: 'Ayakta dik ve dengeli dur',
      mid: 'Kollarını sırtının arkasına al',
      peak: 'Omuzları geriye yuvarla, göğsü aç',
    },
  },

  // 9. Side Bend Seated
  side_bend_seated: {
    prop: 'mat',
    cameraAzimuth: 0.12,
    cameraDistance: 2.65,
    cameraTargetY: 0.44,
    groundMode: 'mat',
    start: CROSS_LEG_MAT_BASE,
    mid: mergePose(CROSS_LEG_MAT_BASE, {
      spineLower: [0.02, 0, 0.14],
      spineUpper: [0, 0, 0.18],
      upperArmL: [-0.08, 0, 1.85],
      forearmL: [-0.14, 0, -0.15],
      upperArmR: [-0.35, 0, -0.78],
      forearmR: [-0.42, 0, 0.1],
    }),
    peak: mergePose(CROSS_LEG_MAT_BASE, {
      spineLower: [0.02, 0, 0.24],
      spineUpper: [0, 0, 0.3],
      neck: [0, 0, 0.14],
      head: [0, 0, 0.1],
      upperArmL: [-0.08, 0, 2.75],
      forearmL: [-0.14, 0, -0.26],
      upperArmR: [-0.5, 0, -0.96],
      forearmR: [-0.58, 0, 0.12],
    }),
    cues: {
      start: 'Matta rahatça bağdaş kur',
      mid: 'Üst kolunu başının üzerine uzat',
      peak: 'Yan gövdeni yay gibi aç',
    },
  },

  // 10. Side Bend Floor (Deeper arc)
  side_bend_floor: {
    prop: 'mat',
    cameraAzimuth: 0.14,
    cameraDistance: 2.65,
    cameraTargetY: 0.44,
    groundMode: 'mat',
    start: CROSS_LEG_MAT_BASE,
    mid: mergePose(CROSS_LEG_MAT_BASE, {
      spineLower: [0.02, 0, 0.18],
      spineUpper: [0, 0, 0.22],
      upperArmL: [-0.08, 0, 2.05],
      forearmL: [-0.16, 0, -0.2],
      upperArmR: [-0.36, 0, -0.84],
      forearmR: [-0.58, 0, 0.12],
    }),
    peak: mergePose(CROSS_LEG_MAT_BASE, {
      spineLower: [0.02, 0, 0.31],
      spineUpper: [0, 0, 0.38],
      neck: [0, 0, 0.18],
      head: [0, 0, 0.12],
      upperArmL: [-0.12, 0, 2.86],
      forearmL: [-0.18, 0, -0.34],
      upperArmR: [-0.42, 0, -1.02],
      forearmR: [-0.82, 0, 0.14],
    }),
    cues: {
      start: 'Matta dik otur, omuzlar rahat',
      mid: 'Destek elini yana yerleştir',
      peak: 'Derin yan gövde kavisini hisset',
    },
  },

  // 11. Cat-Cow (Continuous spinal wave)
  cat_cow: {
    prop: 'mat',
    cameraAzimuth: 0.96,
    cameraElevation: 0.22,
    cameraDistance: 2.75,
    cameraTargetY: 0.38,
    groundMode: 'mat',
    cyclic: 'cat_cow',
    start: TABLETOP_MAT_BASE,
    peak: TABLETOP_MAT_BASE,
    cues: {
      start: 'Dört ayak duruşuna yerleş',
      mid: 'Nefes al · Göğsünü aç (İnek)',
      peak: 'Nefes ver · Sırtını kubbele (Kedi)',
    },
  },

  // 12. Child Pose
  child_pose: {
    prop: 'mat',
    cameraAzimuth: 0.88,
    cameraElevation: 0.22,
    cameraDistance: 2.7,
    cameraTargetY: 0.3,
    groundMode: 'mat',
    start: {
      rootPos: [0, -0.36, 0],
      rootRot: [0, 0, 0],
      pelvis: [0.22, 0, 0],
      spineLower: [0.06, 0, 0],
      spineUpper: [0.06, 0, 0],
      neck: [-0.08, 0, 0],
      head: [-0.04, 0, 0],
      upperArmL: [-0.45, 0, 0.14],
      forearmL: [-0.2, 0, 0],
      handL: [0, 0, 0],
      upperArmR: [-0.45, 0, -0.14],
      forearmR: [-0.2, 0, 0],
      handR: [0, 0, 0],
      thighL: [-1.35, 0, 0.12],
      shinL: [2.55, 0, 0],
      footL: [1.28, 0, 0],
      thighR: [-1.35, 0, -0.12],
      shinR: [2.55, 0, 0],
      footR: [1.28, 0, 0],
    },
    mid: {
      rootPos: [0, -0.52, 0],
      rootRot: [0, 0, 0],
      pelvis: [0.74, 0, 0],
      spineLower: [0.16, 0, 0],
      spineUpper: [0.14, 0, 0],
      neck: [-0.1, 0, 0],
      head: [-0.06, 0, 0],
      upperArmL: [-1.85, 0, 0.14],
      forearmL: [-0.12, 0, 0],
      handL: [0, 0, 0],
      upperArmR: [-1.85, 0, -0.14],
      forearmR: [-0.12, 0, 0],
      handR: [0, 0, 0],
      thighL: [-1.98, 0, 0.18],
      shinL: [2.54, 0, 0],
      footL: [1.34, 0, 0],
      thighR: [-1.98, 0, -0.18],
      shinR: [2.54, 0, 0],
      footR: [1.34, 0, 0],
    },
    peak: {
      rootPos: [0, -0.62, 0],
      rootRot: [0, 0, 0],
      pelvis: [1.18, 0, 0],
      spineLower: [0.22, 0, 0],
      spineUpper: [0.18, 0, 0],
      neck: [-0.1, 0, 0],
      head: [-0.06, 0, 0],
      upperArmL: [-2.72, 0, 0.14],
      forearmL: [-0.08, 0, 0],
      handL: [0, 0, 0],
      upperArmR: [-2.72, 0, -0.14],
      forearmR: [-0.08, 0, 0],
      handR: [0, 0, 0],
      thighL: [-2.42, 0, 0.22],
      shinL: [2.55, 0, 0],
      footL: [1.38, 0, 0],
      thighR: [-2.42, 0, -0.22],
      shinR: [2.55, 0, 0],
      footR: [1.38, 0, 0],
    },
    cues: {
      start: 'Dizlerinin üzerinde rahatça yerleş',
      mid: 'Kalçanı topuklarına doğru indir',
      peak: 'Kollarını ileri uzat, tamamen gevşe',
    },
  },

  // 13. Cobra
  cobra: {
    prop: 'mat',
    cameraAzimuth: 0.94,
    cameraElevation: 0.2,
    cameraDistance: 2.8,
    cameraTargetY: 0.3,
    groundMode: 'mat',
    start: PRONE_MAT_BASE,
    mid: mergePose(PRONE_MAT_BASE, {
      rootRot: [1.46, 0, 0],
      spineLower: [-0.28, 0, 0],
      spineUpper: [-0.24, 0, 0],
      neck: [-0.36, 0, 0],
      head: [-0.26, 0, 0],
      upperArmL: [-0.88, 0, 0.22],
      forearmL: [-0.96, 0, -0.1],
      handL: [-0.4, 0, 0],
      upperArmR: [-0.88, 0, -0.22],
      forearmR: [-0.96, 0, 0.1],
      handR: [-0.4, 0, 0],
      thighL: [-0.07, 0, 0.05],
      thighR: [-0.07, 0, -0.05],
    }),
    peak: mergePose(PRONE_MAT_BASE, {
      rootRot: [1.45, 0, 0],
      spineLower: [-0.48, 0, 0],
      spineUpper: [-0.37, 0, 0],
      neck: [-0.32, 0, 0],
      head: [-0.22, 0, 0],
      upperArmL: [-0.94, 0, 0.22],
      forearmL: [-1.0, 0, -0.1],
      handL: [-0.4, 0, 0],
      upperArmR: [-0.94, 0, -0.22],
      forearmR: [-1.0, 0, 0.1],
      handR: [-0.4, 0, 0],
      thighL: [-0.07, 0, 0.05],
      thighR: [-0.07, 0, -0.05],
    }),
    cues: {
      start: 'Matta yüzüstü uzan',
      mid: 'Avuçlarınla zeminden nazikçe yüksel',
      peak: 'Omuzlar aşağıda, göğüs ileri açık',
    },
  },

  // 14. Seated Twist
  seated_twist: {
    prop: 'mat',
    cameraAzimuth: 0.34,
    cameraDistance: 2.65,
    cameraTargetY: 0.44,
    groundMode: 'mat',
    start: CROSS_LEG_MAT_BASE,
    mid: mergePose(CROSS_LEG_MAT_BASE, {
      spineLower: [0.02, -0.18, 0],
      spineUpper: [0, -0.24, 0],
      neck: [0, -0.16, 0],
      upperArmL: [-0.55, -0.2, -0.16],
      forearmL: [-0.28, -0.18, -0.12],
      upperArmR: [0.35, 0.16, -0.46],
      forearmR: [-0.22, 0, 0.1],
    }),
    peak: mergePose(CROSS_LEG_MAT_BASE, {
      spineLower: [0.02, -0.36, 0],
      spineUpper: [0, -0.46, 0],
      neck: [0, -0.32, 0],
      head: [0, -0.16, 0],
      upperArmL: [-0.75, -0.3, -0.26],
      forearmL: [-0.06, -0.25, -0.15],
      upperArmR: [0.6, 0.22, -0.7],
      forearmR: [-0.25, 0, 0.1],
    }),
    cues: {
      start: 'Omurganı yukarı dikleştir',
      mid: 'Elin karşı dizine, gövdeni çevir',
      peak: 'Nefes verirken dönüşü yumuşat',
    },
  },

  // 15. Hip Lunge
  hip_lunge: {
    prop: 'mat',
    cameraAzimuth: 0.92,
    cameraDistance: 2.95,
    cameraTargetY: 0.56,
    groundMode: 'mat',
    start: mergePose(STANDING_BASE, {
      rootPos: [0, -0.28, 0],
      pelvis: [0.06, 0, 0],
      spineLower: [0.04, 0, 0],
      upperArmL: [-0.32, 0, 0.18],
      forearmL: [-0.58, -0.2, -0.16],
      upperArmR: [-0.32, 0, -0.18],
      forearmR: [-0.58, 0.2, 0.16],
      thighR: [-1.25, 0, -0.06],
      shinR: [1.28, 0, 0],
      footR: [-0.02, 0, 0],
      thighL: [0.16, 0, 0.06],
      shinL: [1.26, 0, 0],
      footL: [1.05, 0, 0],
    }),
    mid: mergePose(STANDING_BASE, {
      rootPos: [0, -0.35, 0.05],
      pelvis: [0.04, 0, 0],
      spineLower: [-0.02, 0, 0],
      spineUpper: [-0.05, 0, 0],
      upperArmL: [-0.42, 0, 0.15],
      forearmL: [-0.6, -0.2, -0.17],
      upperArmR: [-0.42, 0, -0.15],
      forearmR: [-0.6, 0.2, 0.17],
      thighR: [-1.52, 0, -0.06],
      shinR: [1.46, 0, 0],
      footR: [0, 0, 0],
      thighL: [0.24, 0, 0.06],
      shinL: [1.18, 0, 0],
      footL: [1.06, 0, 0],
    }),
    peak: mergePose(STANDING_BASE, {
      rootPos: [0, -0.4, 0.1],
      pelvis: [0.02, 0, 0],
      spineLower: [-0.04, 0, 0],
      spineUpper: [-0.08, 0, 0],
      upperArmL: [-0.51, 0, 0.12],
      forearmL: [-0.64, -0.22, -0.18],
      upperArmR: [-0.51, 0, -0.12],
      forearmR: [-0.64, 0.22, 0.18],
      thighR: [-1.73, 0, -0.06],
      shinR: [1.62, 0, 0],
      footR: [0, 0, 0],
      thighL: [0.3, 0, 0.06],
      shinL: [0.96, 0, 0],
      footL: [1.24, 0, 0],
    }),
    cues: {
      start: 'Öne geniş bir hamle adımı al',
      mid: 'Kalçanı kontrollü öne ağırlaştır',
      peak: 'Göğsün dik, ön kalçayı derin aç',
    },
  },

  // 16. Pigeon Seated (Figure-4 on stool)
  pigeon_seated: {
    prop: 'stool',
    cameraAzimuth: 0.56,
    cameraDistance: 2.75,
    cameraTargetY: 0.6,
    groundMode: 'stool',
    start: SEATED_STOOL_BASE,
    mid: mergePose(SEATED_STOOL_BASE, {
      thighL: [-1.56, 0.11, 0.07],
      thighR: [-1.92, -0.68, -0.32],
      shinR: [1.72, -0.24, 0.28],
      footR: [-0.1, 0, 0],
      upperArmR: [-0.45, 0, -0.16],
      forearmR: [-0.62, 0.18, 0.12],
    }),
    peak: mergePose(SEATED_STOOL_BASE, {
      pelvis: [0.14, 0, 0],
      spineLower: [0.22, 0, 0],
      spineUpper: [0.16, 0, 0],
      neck: [-0.14, 0, 0],
      thighL: [-1.67, 0.1, 0.06],
      shinL: [1.5, 0, -0.04],
      footL: [0.02, 0, 0],
      thighR: [-2.2, -1.0, -0.43],
      shinR: [1.85, -0.42, 0.5],
      footR: [-0.15, 0, 0],
      upperArmL: [-0.62, 0, 0.16],
      forearmL: [-0.55, -0.18, -0.12],
      upperArmR: [-0.62, 0, -0.16],
      forearmR: [-0.55, 0.18, 0.12],
    }),
    cues: {
      start: 'Taburede dik otur',
      mid: 'Ayak bileğini dizinin üzerine koy',
      peak: 'Sırtın düzken göğsünü öne eğ',
    },
  },

  // 17. Butterfly
  butterfly: {
    prop: 'mat',
    cameraAzimuth: 0.2,
    cameraDistance: 2.65,
    cameraTargetY: 0.42,
    groundMode: 'mat',
    start: mergePose(CROSS_LEG_MAT_BASE, {
      thighL: [-1.84, 0.54, 0.68],
      shinL: [1.62, 0.28, -1.1],
      footL: [0.12, 0, -0.12],
      thighR: [-1.84, -0.54, -0.68],
      shinR: [1.62, -0.28, 1.1],
      footR: [0.12, 0, 0.12],
      upperArmL: [-0.56, 0, 0.06],
      forearmL: [-0.32, -0.1, -0.1],
      upperArmR: [-0.56, 0, -0.06],
      forearmR: [-0.32, 0.1, 0.1],
    }),
    mid: mergePose(CROSS_LEG_MAT_BASE, {
      pelvis: [0.0, 0, 0],
      spineLower: [0.06, 0, 0],
      thighL: [-1.94, 0.59, 0.72],
      shinL: [1.76, 0.29, -1.08],
      footL: [0.12, 0, -0.14],
      thighR: [-1.94, -0.59, -0.72],
      shinR: [1.76, -0.29, 1.08],
      footR: [0.12, 0, 0.14],
      upperArmL: [-0.74, 0, -0.12],
      forearmL: [-0.14, -0.06, -0.08],
      upperArmR: [-0.74, 0, 0.12],
      forearmR: [-0.14, 0.06, 0.08],
    }),
    peak: mergePose(CROSS_LEG_MAT_BASE, {
      pelvis: [0.04, 0, 0],
      spineLower: [0.1, 0, 0],
      spineUpper: [0.06, 0, 0],
      thighL: [-2.03, 0.64, 0.75],
      shinL: [1.9, 0.3, -1.06],
      footL: [0.12, 0, -0.15],
      thighR: [-2.03, -0.64, -0.75],
      shinR: [1.9, -0.3, 1.06],
      footR: [0.12, 0, 0.15],
      upperArmL: [-0.78, 0, -0.25],
      forearmL: [-0.02, 0, -0.08],
      upperArmR: [-0.78, 0, 0.25],
      forearmR: [-0.02, 0, 0.08],
    }),
    cues: {
      start: 'Ayak tabanlarını ortada birleştir',
      mid: 'Omurganı yukarı dikleştir',
      peak: 'Dizlerin yerçekimiyle serbestçe açılsın',
    },
  },

  // 18. Hamstring Seated
  hamstring_seated: {
    prop: 'mat',
    cameraAzimuth: 0.84,
    cameraDistance: 2.75,
    cameraTargetY: 0.4,
    groundMode: 'mat',
    start: mergePose(CROSS_LEG_MAT_BASE, {
      pelvis: [0.0, 0, 0],
      spineLower: [0.06, 0, 0],
      spineUpper: [0.04, 0, 0],
      thighR: [-1.56, -0.04, -0.05],
      shinR: [0.06, 0, 0],
      footR: [-0.34, 0, 0],
      thighL: [-1.74, 0.49, 0.66],
      shinL: [1.43, 0.26, -1.14],
      footL: [0.1, 0, 0],
      upperArmL: [-0.52, 0, 0.14],
      forearmL: [-0.34, -0.1, -0.08],
      upperArmR: [-0.52, 0, -0.14],
      forearmR: [-0.34, 0.1, 0.08],
    }),
    mid: mergePose(CROSS_LEG_MAT_BASE, {
      pelvis: [0.18, 0, 0],
      spineLower: [0.2, 0, 0],
      spineUpper: [0.14, 0, 0],
      neck: [-0.1, 0, 0],
      thighR: [-1.74, -0.04, -0.05],
      shinR: [0.06, 0, 0],
      footR: [-0.35, 0, 0],
      thighL: [-1.92, 0.49, 0.66],
      shinL: [1.43, 0.26, -1.14],
      footL: [0.1, 0, 0],
      upperArmL: [-1.14, 0, 0.05],
      forearmL: [-0.18, 0, -0.06],
      upperArmR: [-1.14, 0, -0.05],
      forearmR: [-0.18, 0, 0.06],
    }),
    peak: mergePose(CROSS_LEG_MAT_BASE, {
      pelvis: [0.36, 0, 0],
      spineLower: [0.34, 0, 0],
      spineUpper: [0.22, 0, 0],
      neck: [-0.16, 0, 0],
      thighR: [-1.9, -0.04, -0.05],
      shinR: [0.06, 0, 0],
      footR: [-0.36, 0, 0],
      thighL: [-2.12, 0.49, 0.66],
      shinL: [1.43, 0.26, -1.14],
      footL: [0.1, 0, 0],
      upperArmL: [-1.76, 0, -0.04],
      forearmL: [-0.06, 0, -0.06],
      upperArmR: [-1.76, 0, 0.04],
      forearmR: [-0.06, 0, 0.06],
    }),
    cues: {
      start: 'Bir bacağını öne düz uzat',
      mid: 'Sırtın uzun, ellerini ileri kaydır',
      peak: 'Arka bacak boyunca sakin uzama',
    },
  },

  // 19. Calf Stretch
  calf_stretch: {
    prop: 'none',
    cameraAzimuth: 0.96,
    cameraDistance: 3.15,
    cameraTargetY: 0.8,
    groundMode: 'standing',
    start: mergePose(STANDING_BASE, {
      upperArmL: [0.1, 0, 0.44],
      forearmL: [-0.88, -0.3, -0.56],
      upperArmR: [0.1, 0, -0.44],
      forearmR: [-0.88, 0.3, 0.56],
      thighR: [-0.32, 0, -0.04],
      shinR: [0.28, 0, 0],
      footR: [-0.18, 0, 0],
      thighL: [0.22, 0, 0.04],
      shinL: [0.04, 0, 0],
      footL: [-0.26, 0, 0],
    }),
    mid: mergePose(STANDING_BASE, {
      pelvis: [0.06, 0, 0],
      spineLower: [0.04, 0, 0],
      upperArmL: [0.1, 0, 0.44],
      forearmL: [-0.88, -0.3, -0.56],
      upperArmR: [0.1, 0, -0.44],
      forearmR: [-0.88, 0.3, 0.56],
      thighR: [-0.62, 0, -0.04],
      shinR: [0.54, 0, 0],
      footR: [-0.36, 0, 0],
      thighL: [0.32, 0, 0.04],
      shinL: [0.04, 0, 0],
      footL: [-0.46, 0, 0],
    }),
    peak: mergePose(STANDING_BASE, {
      pelvis: [0.12, 0, 0],
      spineLower: [0.08, 0, 0],
      spineUpper: [0.04, 0, 0],
      upperArmL: [0.1, 0, 0.44],
      forearmL: [-0.88, -0.3, -0.56],
      upperArmR: [0.1, 0, -0.44],
      forearmR: [-0.88, 0.3, 0.56],
      thighR: [-0.89, 0, -0.04],
      shinR: [0.76, 0, 0],
      footR: [-0.5, 0, 0],
      thighL: [0.28, 0, 0.04],
      shinL: [0.05, 0, 0],
      footL: [-0.5, 0, 0],
    }),
    cues: {
      start: 'Öne dengeli bir adım at',
      mid: 'Ön dizini yumuşakça öne bük',
      peak: 'Arka topuğun yerde sabit, baldırı aç',
    },
  },

  // 20. Ankle Circle (Continuous 360° circumduction)
  ankle_circle: {
    prop: 'stool',
    cameraAzimuth: 0.64,
    cameraDistance: 2.75,
    cameraTargetY: 0.58,
    groundMode: 'stool',
    cyclic: 'ankle_circle',
    start: SEATED_STOOL_BASE,
    peak: mergePose(SEATED_STOOL_BASE, {
      thighR: [-1.36, -0.05, -0.06],
      shinR: [0.36, 0, 0],
      footR: [0.15, 0, 0],
    }),
    cues: {
      start: 'Bacağını hafifçe öne uzat',
      mid: 'Ayak bileğinle geniş çember çiz',
      peak: 'Yavaş ve akıcı döndürmeye devam et',
    },
  },

  // 21. Standing Reach
  standing_reach: {
    prop: 'none',
    cameraAzimuth: 0.14,
    cameraDistance: 3.65,
    cameraTargetY: 0.99,
    groundMode: 'standing',
    start: STANDING_BASE,
    mid: mergePose(STANDING_BASE, {
      spineUpper: [-0.04, 0, 0],
      upperArmL: [-0.08, 0, 1.65],
      forearmL: [-0.1, 0, -0.06],
      upperArmR: [-0.08, 0, -1.65],
      forearmR: [-0.1, 0, 0.06],
    }),
    peak: mergePose(STANDING_BASE, {
      spineLower: [-0.05, 0, 0],
      spineUpper: [-0.11, 0, 0],
      neck: [-0.08, 0, 0],
      head: [-0.06, 0, 0],
      shoulderL: [0, 0, 0.12],
      upperArmL: [-0.08, 0, 2.94],
      forearmL: [-0.08, 0, -0.08],
      shoulderR: [0, 0, -0.12],
      upperArmR: [-0.08, 0, -2.94],
      forearmR: [-0.08, 0, 0.08],
    }),
    cues: {
      start: 'Ayak tabanlarını yere kökle',
      mid: 'İki kolunu yanlardan yukarı kaldır',
      peak: 'Parmak uçlarınla gökyüzüne uza',
    },
  },

  // 22. Warrior Flow
  warrior_flow: {
    prop: 'mat',
    cameraAzimuth: 0.18,
    cameraDistance: 3.4,
    cameraTargetY: 0.78,
    groundMode: 'standing',
    start: mergePose(STANDING_BASE, {
      thighL: [0, 0, 0.34],
      shinL: [0.02, 0, -0.12],
      thighR: [0, 0, -0.34],
      shinR: [0.02, 0, 0.12],
      upperArmL: [0, 0, 0.55],
      upperArmR: [0, 0, -0.55],
    }),
    mid: mergePose(STANDING_BASE, {
      rootPos: [0, -0.08, 0],
      neck: [0, -0.34, 0],
      head: [0, -0.16, 0],
      upperArmL: [0, 0, 1.15],
      forearmL: [-0.05, 0, 0],
      upperArmR: [0, 0, -1.15],
      forearmR: [-0.05, 0, 0],
      thighL: [0, 0.1, 0.52],
      shinL: [0.03, 0, -0.26],
      thighR: [-0.24, -0.34, -0.58],
      shinR: [0.24, 0.08, 0.24],
    }),
    peak: mergePose(STANDING_BASE, {
      rootPos: [0, -0.14, 0],
      spineUpper: [0, 0, 0.02],
      neck: [0, -0.62, 0],
      head: [0, -0.24, 0],
      upperArmL: [0, 0, 1.56],
      forearmL: [-0.04, 0, 0],
      upperArmR: [0, 0, -1.56],
      forearmR: [-0.04, 0, 0],
      thighL: [0, 0.16, 0.68],
      shinL: [0.04, 0, -0.39],
      footL: [0, 0, -0.22],
      thighR: [-0.48, -0.56, -0.82],
      shinR: [0.44, 0.15, 0.35],
      footR: [-0.15, 0, 0.12],
    }),
    cues: {
      start: 'Bacaklarını geniş ve dengeli aç',
      mid: 'Ön dizini bük, kollarını kaldır',
      peak: 'Güçlü ve ferah savaşçı duruşu',
    },
  },
};

export function getPoseSpec(poseId: string): PoseAnimationSpec {
  return POSE_ANIMATION_LIBRARY[poseId] ?? POSE_ANIMATION_LIBRARY.neutral;
}

function getTuple(pose: JointPose, key: keyof JointPose): Vec3Tuple {
  return pose[key] ?? ZERO;
}

function lerpVec3(a: Vec3Tuple, b: Vec3Tuple, t: number, out: Vec3Tuple): void {
  out[0] = a[0] + (b[0] - a[0]) * t;
  out[1] = a[1] + (b[1] - a[1]) * t;
  out[2] = a[2] + (b[2] - a[2]) * t;
}

const _tmpVec: Vec3Tuple = [0, 0, 0];

/**
 * Applies an interpolated 3D skeletal pose (with optional left/right anatomical mirroring
 * and gentle natural ribcage breathing) directly to the rig with zero per-frame allocations.
 */
export function applyPoseToRig(
  joints: ClayJointMap,
  fromPose: JointPose,
  toPose: JointPose,
  blendT: number,
  options: {
    mirror?: boolean;
    breathWave?: number; // -1..+1 smooth sinusoidal breath
    cyclic?: PoseAnimationSpec['cyclic'];
    cyclicPhase?: number; // 0..1 continuous cycle angle
    cyclicIntensity?: number; // 0..1 smooth intro ramp into cyclic motion
  } = {}
): void {
  const {
    mirror = false,
    breathWave = 0,
    cyclic,
    cyclicPhase = 0,
    cyclicIntensity = 1,
  } = options;
  const t = Math.max(0, Math.min(1, blendT));

  // Root position & rotation
  lerpVec3(getTuple(fromPose, 'rootPos'), getTuple(toPose, 'rootPos'), t, _tmpVec);
  joints.root.position.set(mirror ? -_tmpVec[0] : _tmpVec[0], _tmpVec[1], _tmpVec[2]);

  lerpVec3(getTuple(fromPose, 'rootRot'), getTuple(toPose, 'rootRot'), t, _tmpVec);
  joints.root.rotation.set(
    _tmpVec[0],
    mirror ? -_tmpVec[1] : _tmpVec[1],
    mirror ? -_tmpVec[2] : _tmpVec[2]
  );

  // All 19 articulated skeletal joints
  for (let i = 0; i < JOINT_KEYS.length; i++) {
    const targetKey = JOINT_KEYS[i];
    const sourceKey = mirror ? MIRROR_MAP.get(targetKey) ?? targetKey : targetKey;
    lerpVec3(getTuple(fromPose, sourceKey), getTuple(toPose, sourceKey), t, _tmpVec);

    let rx = _tmpVec[0];
    let ry = mirror ? -_tmpVec[1] : _tmpVec[1];
    let rz = mirror ? -_tmpVec[2] : _tmpVec[2];

    // Gentle living chest breath (pure anatomical ribcage lift, zero whole-body scaling)
    if (targetKey === 'spineUpper') {
      rx -= breathWave * 0.024;
    } else if (targetKey === 'shoulderL') {
      rz += breathWave * 0.018;
    } else if (targetKey === 'shoulderR') {
      rz -= breathWave * 0.018;
    }

    joints[targetKey].rotation.set(rx, ry, rz);
  }

  // Continuous parametric kinematics for cyclic exercises (infinitely smooth 60/120Hz!)
  if (cyclic && cyclicIntensity > 0.001) {
    const theta = cyclicPhase * Math.PI * 2;
    const s = Math.sin(theta) * cyclicIntensity;
    const c = Math.cos(theta) * cyclicIntensity;

    if (cyclic === 'shoulder_roll') {
      // Smooth 360° circular elbow/shoulder roll: forward -> up -> back -> down
      joints.shoulderL.rotation.x += -c * 0.16;
      joints.shoulderL.rotation.y += -s * 0.22;
      joints.shoulderL.rotation.z += Math.max(-0.08, s * 0.22);
      joints.shoulderR.rotation.x += -c * 0.16;
      joints.shoulderR.rotation.y += s * 0.22;
      joints.shoulderR.rotation.z += -Math.max(-0.08, s * 0.22);

      joints.upperArmL.rotation.x += -c * 0.56;
      joints.upperArmL.rotation.z += s * 0.34;
      joints.upperArmR.rotation.x += -c * 0.56;
      joints.upperArmR.rotation.z += -s * 0.34;

      joints.spineUpper.rotation.x += -s * 0.07;
    } else if (cyclic === 'cat_cow') {
      // Anatomical tabletop Cat-Cow: hands, knees, and feet stay planted while
      // the pelvis tilts and the lumbar/thoracic spine waves cleanly between them.
      // w > 0 = Cow (belly dips, head lifts); w < 0 = Cat (back arches up, head tucks)
      const w = Math.sin(theta) * cyclicIntensity;
      const pX = w * 0.34;
      const lX = -w * 0.58;
      const uX = w * 0.24;

      joints.pelvis.rotation.x += pX;
      joints.thighL.rotation.x -= pX;
      joints.thighR.rotation.x -= pX;

      joints.spineLower.rotation.x += lX;
      joints.spineUpper.rotation.x += uX;

      joints.upperArmL.rotation.x -= pX + lX + uX;
      joints.upperArmR.rotation.x -= pX + lX + uX;

      const wHead = Math.sin(theta - 0.18) * cyclicIntensity;
      joints.neck.rotation.x += -wHead * 0.42;
      joints.head.rotation.x += -wHead * 0.3;
    } else if (cyclic === 'ankle_circle') {
      const footJoint = mirror ? joints.footL : joints.footR;
      const dir = mirror ? -1 : 1;
      footJoint.rotation.x += Math.sin(theta) * 0.52 * cyclicIntensity;
      footJoint.rotation.z += Math.cos(theta) * 0.42 * dir * cyclicIntensity;
      footJoint.rotation.y += Math.cos(theta) * 0.18 * dir * cyclicIntensity;
    }
  }
}

const _groundBox = new THREE.Box3();

/**
 * Grounds the character cleanly on the floor/mat/stool without floating or clipping.
 */
export function groundRigCleanly(
  joints: ClayJointMap,
  groundMode: PoseAnimationSpec['groundMode'] = 'standing'
): void {
  if (groundMode === 'stool') {
    // Seated on birch stool: rootPos.y already aligns pelvis onto the seat cushion
    return;
  }
  joints.root.updateMatrixWorld(true);
  _groundBox.setFromObject(joints.root);
  const floorY = groundMode === 'mat' ? 0.018 : 0.0;
  if (Number.isFinite(_groundBox.min.y)) {
    joints.root.position.y += floorY - _groundBox.min.y;
  }
}
