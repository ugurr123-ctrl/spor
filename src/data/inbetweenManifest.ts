import { Gender } from '../types';

export interface InbetweenEntry {
  key: string;
  heightPct: number;
  isWide?: boolean;
  ext?: 'webp' | 'png';
  offsetX?: number;
}

/**
 * 100% character-identical, quality-gated multi-frame optical-flow & articulated-arc
 * sub-frames (mci_*) generated exclusively from canonical 3D base pose sprites with
 * strict anti-ghosting validation, exact floor-anchored height calibration, and horizontal lock.
 */
export const TRANSITION_CHAINS: Record<Gender, Record<string, InbetweenEntry[]>> = {
  "female": {
    "sr_3_4|sr_4_1": [
      {
        "key": "mci_sr_3_4__sr_4_1_f1",
        "heightPct": 89.55,
        "offsetX": -3.77
      },
      {
        "key": "mci_sr_3_4__sr_4_1_f2",
        "heightPct": 89.83,
        "offsetX": -3.16
      },
      {
        "key": "mci_sr_3_4__sr_4_1_f3",
        "heightPct": 89.55,
        "offsetX": -1.46
      }
    ],
    "sr_4_1|sr_3_4": [
      {
        "key": "mci_sr_3_4__sr_4_1_f3",
        "heightPct": 89.55,
        "offsetX": -1.46
      },
      {
        "key": "mci_sr_3_4__sr_4_1_f2",
        "heightPct": 89.83,
        "offsetX": -3.16
      },
      {
        "key": "mci_sr_3_4__sr_4_1_f1",
        "heightPct": 89.55,
        "offsetX": -3.77
      }
    ],
    "sr_2_3|sr_3": [
      {
        "key": "mci_sr_2_3__sr_3_f1",
        "heightPct": 89.52,
        "offsetX": -5.11
      },
      {
        "key": "mci_sr_2_3__sr_3_f2",
        "heightPct": 89.52,
        "offsetX": -5.39
      }
    ],
    "sr_3|sr_2_3": [
      {
        "key": "mci_sr_2_3__sr_3_f2",
        "heightPct": 89.52,
        "offsetX": -5.39
      },
      {
        "key": "mci_sr_2_3__sr_3_f1",
        "heightPct": 89.52,
        "offsetX": -5.11
      }
    ],
    "cat_mid|cat_round_q1": [
      {
        "key": "mci_cat_mid__cat_round_q1_f1",
        "heightPct": 63.78,
        "offsetX": 0.28
      },
      {
        "key": "mci_cat_mid__cat_round_q1_f2",
        "heightPct": 63.72,
        "offsetX": 1.14
      }
    ],
    "cat_round_q1|cat_mid": [
      {
        "key": "mci_cat_mid__cat_round_q1_f2",
        "heightPct": 63.72,
        "offsetX": 1.14
      },
      {
        "key": "mci_cat_mid__cat_round_q1_f1",
        "heightPct": 63.78,
        "offsetX": 0.28
      }
    ],
    "cat_round_q3|cat_round": [
      {
        "key": "mci_cat_round_q3__cat_round_f1",
        "heightPct": 49.32,
        "offsetX": -2.33
      },
      {
        "key": "mci_cat_round_q3__cat_round_f2",
        "heightPct": 48.69,
        "offsetX": -2.25
      }
    ],
    "cat_round|cat_round_q3": [
      {
        "key": "mci_cat_round_q3__cat_round_f2",
        "heightPct": 48.69,
        "offsetX": -2.25
      },
      {
        "key": "mci_cat_round_q3__cat_round_f1",
        "heightPct": 49.32,
        "offsetX": -2.33
      }
    ],
    "ankle_down_in|ankle_in_up": [
      {
        "key": "mci_ankle_down_in__ankle_in_up_f1",
        "heightPct": 89.83,
        "offsetX": 1.68
      },
      {
        "key": "mci_ankle_down_in__ankle_in_up_f2",
        "heightPct": 89.83,
        "offsetX": 2.63
      },
      {
        "key": "mci_ankle_down_in__ankle_in_up_f3",
        "heightPct": 89.83,
        "offsetX": 3.24
      }
    ],
    "ankle_in_up|ankle_down_in": [
      {
        "key": "mci_ankle_down_in__ankle_in_up_f3",
        "heightPct": 89.83,
        "offsetX": 3.24
      },
      {
        "key": "mci_ankle_down_in__ankle_in_up_f2",
        "heightPct": 89.83,
        "offsetX": 2.63
      },
      {
        "key": "mci_ankle_down_in__ankle_in_up_f1",
        "heightPct": 89.83,
        "offsetX": 1.68
      }
    ],
    "ankle_up|ankle_up_out": [
      {
        "key": "mci_ankle_up__ankle_up_out_f1",
        "heightPct": 89.52,
        "offsetX": 0.34
      },
      {
        "key": "mci_ankle_up__ankle_up_out_f2",
        "heightPct": 89.52,
        "offsetX": 0.24
      },
      {
        "key": "mci_ankle_up__ankle_up_out_f3",
        "heightPct": 89.52,
        "offsetX": -0.1
      }
    ],
    "ankle_up_out|ankle_up": [
      {
        "key": "mci_ankle_up__ankle_up_out_f3",
        "heightPct": 89.52,
        "offsetX": -0.1
      },
      {
        "key": "mci_ankle_up__ankle_up_out_f2",
        "heightPct": 89.52,
        "offsetX": 0.24
      },
      {
        "key": "mci_ankle_up__ankle_up_out_f1",
        "heightPct": 89.52,
        "offsetX": 0.34
      }
    ],
    "cat_cow_q1|cat_cow": [
      {
        "key": "mci_cat_cow_q1__cat_cow_f1",
        "heightPct": 65.89,
        "offsetX": 4.23
      },
      {
        "key": "mci_cat_cow_q1__cat_cow_f2",
        "heightPct": 65.68,
        "offsetX": 4.21
      },
      {
        "key": "mci_cat_cow_q1__cat_cow_f3",
        "heightPct": 65.54,
        "offsetX": 4.35
      }
    ],
    "cat_cow|cat_cow_q1": [
      {
        "key": "mci_cat_cow_q1__cat_cow_f3",
        "heightPct": 65.54,
        "offsetX": 4.35
      },
      {
        "key": "mci_cat_cow_q1__cat_cow_f2",
        "heightPct": 65.68,
        "offsetX": 4.21
      },
      {
        "key": "mci_cat_cow_q1__cat_cow_f1",
        "heightPct": 65.89,
        "offsetX": 4.23
      }
    ],
    "seated_neutral|neck_forward_p1": [
      {
        "key": "mci_seated_neutral__neck_forward_p1_f1",
        "heightPct": 89.52,
        "offsetX": 0.34
      },
      {
        "key": "mci_seated_neutral__neck_forward_p1_f2",
        "heightPct": 89.52,
        "offsetX": 1.06
      }
    ],
    "neck_forward_p1|seated_neutral": [
      {
        "key": "mci_seated_neutral__neck_forward_p1_f2",
        "heightPct": 89.52,
        "offsetX": 1.06
      },
      {
        "key": "mci_seated_neutral__neck_forward_p1_f1",
        "heightPct": 89.52,
        "offsetX": 0.34
      }
    ],
    "neck_forward_p1|neck_forward_q1": [
      {
        "key": "mci_neck_forward_p1__neck_forward_q1_f1",
        "heightPct": 89.39,
        "offsetX": 1.04
      },
      {
        "key": "mci_neck_forward_p1__neck_forward_q1_f2",
        "heightPct": 89.27,
        "offsetX": 0.71
      },
      {
        "key": "mci_neck_forward_p1__neck_forward_q1_f3",
        "heightPct": 89.14,
        "offsetX": 0.48
      }
    ],
    "neck_forward_q1|neck_forward_p1": [
      {
        "key": "mci_neck_forward_p1__neck_forward_q1_f3",
        "heightPct": 89.14,
        "offsetX": 0.48
      },
      {
        "key": "mci_neck_forward_p1__neck_forward_q1_f2",
        "heightPct": 89.27,
        "offsetX": 0.71
      },
      {
        "key": "mci_neck_forward_p1__neck_forward_q1_f1",
        "heightPct": 89.39,
        "offsetX": 1.04
      }
    ],
    "neck_forward_mid|neck_forward_q3": [
      {
        "key": "mci_neck_forward_mid__neck_forward_q3_f1",
        "heightPct": 88.39,
        "offsetX": -0.13
      },
      {
        "key": "mci_neck_forward_mid__neck_forward_q3_f2",
        "heightPct": 88.27,
        "offsetX": -0.11
      },
      {
        "key": "mci_neck_forward_mid__neck_forward_q3_f3",
        "heightPct": 88.15,
        "offsetX": 0.01
      }
    ],
    "neck_forward_q3|neck_forward_mid": [
      {
        "key": "mci_neck_forward_mid__neck_forward_q3_f3",
        "heightPct": 88.15,
        "offsetX": 0.01
      },
      {
        "key": "mci_neck_forward_mid__neck_forward_q3_f2",
        "heightPct": 88.27,
        "offsetX": -0.11
      },
      {
        "key": "mci_neck_forward_mid__neck_forward_q3_f1",
        "heightPct": 88.39,
        "offsetX": -0.13
      }
    ],
    "neck_forward_q1|neck_forward_mid": [
      {
        "key": "mci_neck_forward_q1__neck_forward_mid_f1",
        "heightPct": 88.89,
        "offsetX": 0.15
      },
      {
        "key": "mci_neck_forward_q1__neck_forward_mid_f2",
        "heightPct": 88.77,
        "offsetX": -0.08
      },
      {
        "key": "mci_neck_forward_q1__neck_forward_mid_f3",
        "heightPct": 88.64,
        "offsetX": -0.14
      }
    ],
    "neck_forward_mid|neck_forward_q1": [
      {
        "key": "mci_neck_forward_q1__neck_forward_mid_f3",
        "heightPct": 88.64,
        "offsetX": -0.14
      },
      {
        "key": "mci_neck_forward_q1__neck_forward_mid_f2",
        "heightPct": 88.77,
        "offsetX": -0.08
      },
      {
        "key": "mci_neck_forward_q1__neck_forward_mid_f1",
        "heightPct": 88.89,
        "offsetX": 0.15
      }
    ],
    "neck_forward_q3|neck_forward": [
      {
        "key": "mci_neck_forward_q3__neck_forward_f1",
        "heightPct": 87.9,
        "offsetX": 0.32
      },
      {
        "key": "mci_neck_forward_q3__neck_forward_f2",
        "heightPct": 87.77,
        "offsetX": 0.76
      },
      {
        "key": "mci_neck_forward_q3__neck_forward_f3",
        "heightPct": 87.65,
        "offsetX": 1.11
      }
    ],
    "neck_forward|neck_forward_q3": [
      {
        "key": "mci_neck_forward_q3__neck_forward_f3",
        "heightPct": 87.65,
        "offsetX": 1.11
      },
      {
        "key": "mci_neck_forward_q3__neck_forward_f2",
        "heightPct": 87.77,
        "offsetX": 0.76
      },
      {
        "key": "mci_neck_forward_q3__neck_forward_f1",
        "heightPct": 87.9,
        "offsetX": 0.32
      }
    ],
    "seated_neutral|neck_side_p1": [
      {
        "key": "mci_seated_neutral__neck_side_p1_f1",
        "heightPct": 89.39,
        "offsetX": -0.12
      },
      {
        "key": "mci_seated_neutral__neck_side_p1_f2",
        "heightPct": 89.53,
        "offsetX": -0.08
      },
      {
        "key": "mci_seated_neutral__neck_side_p1_f3",
        "heightPct": 89.4,
        "offsetX": -0.06
      }
    ],
    "neck_side_p1|seated_neutral": [
      {
        "key": "mci_seated_neutral__neck_side_p1_f3",
        "heightPct": 89.4,
        "offsetX": -0.06
      },
      {
        "key": "mci_seated_neutral__neck_side_p1_f2",
        "heightPct": 89.53,
        "offsetX": -0.08
      },
      {
        "key": "mci_seated_neutral__neck_side_p1_f1",
        "heightPct": 89.39,
        "offsetX": -0.12
      }
    ],
    "neck_side_p1|neck_side_q1": [
      {
        "key": "mci_neck_side_p1__neck_side_q1_f1",
        "heightPct": 89.16,
        "offsetX": -0.06
      },
      {
        "key": "mci_neck_side_p1__neck_side_q1_f2",
        "heightPct": 88.77,
        "offsetX": -0.05
      },
      {
        "key": "mci_neck_side_p1__neck_side_q1_f3",
        "heightPct": 88.91,
        "offsetX": -0.05
      }
    ],
    "neck_side_q1|neck_side_p1": [
      {
        "key": "mci_neck_side_p1__neck_side_q1_f3",
        "heightPct": 88.91,
        "offsetX": -0.05
      },
      {
        "key": "mci_neck_side_p1__neck_side_q1_f2",
        "heightPct": 88.77,
        "offsetX": -0.05
      },
      {
        "key": "mci_neck_side_p1__neck_side_q1_f1",
        "heightPct": 89.16,
        "offsetX": -0.06
      }
    ],
    "neck_diagonal_mid|neck_diagonal_q3": [
      {
        "key": "mci_neck_diagonal_mid__neck_diagonal_q3_f1",
        "heightPct": 89.83,
        "offsetX": -1.62
      },
      {
        "key": "mci_neck_diagonal_mid__neck_diagonal_q3_f2",
        "heightPct": 89.83,
        "offsetX": -1.62
      },
      {
        "key": "mci_neck_diagonal_mid__neck_diagonal_q3_f3",
        "heightPct": 89.83,
        "offsetX": -1.85
      }
    ],
    "neck_diagonal_q3|neck_diagonal_mid": [
      {
        "key": "mci_neck_diagonal_mid__neck_diagonal_q3_f3",
        "heightPct": 89.83,
        "offsetX": -1.85
      },
      {
        "key": "mci_neck_diagonal_mid__neck_diagonal_q3_f2",
        "heightPct": 89.83,
        "offsetX": -1.62
      },
      {
        "key": "mci_neck_diagonal_mid__neck_diagonal_q3_f1",
        "heightPct": 89.83,
        "offsetX": -1.62
      }
    ],
    "neck_side_mid|neck_side_q3": [
      {
        "key": "mci_neck_side_mid__neck_side_q3_f1",
        "heightPct": 88.38,
        "offsetX": -0.41
      },
      {
        "key": "mci_neck_side_mid__neck_side_q3_f2",
        "heightPct": 88.23,
        "offsetX": -0.66
      },
      {
        "key": "mci_neck_side_mid__neck_side_q3_f3",
        "heightPct": 88.09,
        "offsetX": -0.95
      }
    ],
    "neck_side_q3|neck_side_mid": [
      {
        "key": "mci_neck_side_mid__neck_side_q3_f3",
        "heightPct": 88.09,
        "offsetX": -0.95
      },
      {
        "key": "mci_neck_side_mid__neck_side_q3_f2",
        "heightPct": 88.23,
        "offsetX": -0.66
      },
      {
        "key": "mci_neck_side_mid__neck_side_q3_f1",
        "heightPct": 88.38,
        "offsetX": -0.41
      }
    ],
    "neck_side_q1|neck_side_mid": [
      {
        "key": "mci_neck_side_q1__neck_side_mid_f1",
        "heightPct": 88.52,
        "offsetX": -0.14
      },
      {
        "key": "mci_neck_side_q1__neck_side_mid_f2",
        "heightPct": 88.78,
        "offsetX": -0.12
      },
      {
        "key": "mci_neck_side_q1__neck_side_mid_f3",
        "heightPct": 88.52,
        "offsetX": 0.09
      }
    ],
    "neck_side_mid|neck_side_q1": [
      {
        "key": "mci_neck_side_q1__neck_side_mid_f3",
        "heightPct": 88.52,
        "offsetX": 0.09
      },
      {
        "key": "mci_neck_side_q1__neck_side_mid_f2",
        "heightPct": 88.78,
        "offsetX": -0.12
      },
      {
        "key": "mci_neck_side_q1__neck_side_mid_f1",
        "heightPct": 88.52,
        "offsetX": -0.14
      }
    ],
    "neck_side_q3|neck_side": [
      {
        "key": "mci_neck_side_q3__neck_side_f1",
        "heightPct": 87.71,
        "offsetX": -1.36
      },
      {
        "key": "mci_neck_side_q3__neck_side_f2",
        "heightPct": 87.48,
        "offsetX": -1.71
      },
      {
        "key": "mci_neck_side_q3__neck_side_f3",
        "heightPct": 87.25,
        "offsetX": -2.02
      }
    ],
    "neck_side|neck_side_q3": [
      {
        "key": "mci_neck_side_q3__neck_side_f3",
        "heightPct": 87.25,
        "offsetX": -2.02
      },
      {
        "key": "mci_neck_side_q3__neck_side_f2",
        "heightPct": 87.48,
        "offsetX": -1.71
      },
      {
        "key": "mci_neck_side_q3__neck_side_f1",
        "heightPct": 87.71,
        "offsetX": -1.36
      }
    ],
    "seated_neutral|neck_diagonal_p1": [
      {
        "key": "mci_seated_neutral__neck_diagonal_p1_f1",
        "heightPct": 88.64,
        "offsetX": -0.15
      },
      {
        "key": "mci_seated_neutral__neck_diagonal_p1_f2",
        "heightPct": 89.03,
        "offsetX": -0.09
      },
      {
        "key": "mci_seated_neutral__neck_diagonal_p1_f3",
        "heightPct": 88.89,
        "offsetX": 0.2
      }
    ],
    "neck_diagonal_p1|seated_neutral": [
      {
        "key": "mci_seated_neutral__neck_diagonal_p1_f3",
        "heightPct": 88.89,
        "offsetX": 0.2
      },
      {
        "key": "mci_seated_neutral__neck_diagonal_p1_f2",
        "heightPct": 89.03,
        "offsetX": -0.09
      },
      {
        "key": "mci_seated_neutral__neck_diagonal_p1_f1",
        "heightPct": 88.64,
        "offsetX": -0.15
      }
    ],
    "shoulder_open_q3|shoulder_open": [
      {
        "key": "mci_shoulder_open_q3__shoulder_open_f1",
        "heightPct": 89.52,
        "offsetX": -2.65
      },
      {
        "key": "mci_shoulder_open_q3__shoulder_open_f2",
        "heightPct": 89.52,
        "offsetX": -2.57
      }
    ],
    "shoulder_open|shoulder_open_q3": [
      {
        "key": "mci_shoulder_open_q3__shoulder_open_f2",
        "heightPct": 89.52,
        "offsetX": -2.57
      },
      {
        "key": "mci_shoulder_open_q3__shoulder_open_f1",
        "heightPct": 89.52,
        "offsetX": -2.65
      }
    ],
    "seated_neutral|shoulder_open_p1": [
      {
        "key": "mci_seated_neutral__shoulder_open_p1_f1",
        "heightPct": 89.52,
        "offsetX": 0
      },
      {
        "key": "mci_seated_neutral__shoulder_open_p1_f2",
        "heightPct": 89.52,
        "offsetX": 0.19
      },
      {
        "key": "mci_seated_neutral__shoulder_open_p1_f3",
        "heightPct": 89.52,
        "offsetX": 0.65
      }
    ],
    "shoulder_open_p1|seated_neutral": [
      {
        "key": "mci_seated_neutral__shoulder_open_p1_f3",
        "heightPct": 89.52,
        "offsetX": 0.65
      },
      {
        "key": "mci_seated_neutral__shoulder_open_p1_f2",
        "heightPct": 89.52,
        "offsetX": 0.19
      },
      {
        "key": "mci_seated_neutral__shoulder_open_p1_f1",
        "heightPct": 89.52,
        "offsetX": 0
      }
    ],
    "arm_cross_q3|arm_cross": [
      {
        "key": "mci_arm_cross_q3__arm_cross_f1",
        "heightPct": 85.55,
        "offsetX": -6.64
      },
      {
        "key": "mci_arm_cross_q3__arm_cross_f2",
        "heightPct": 85.83,
        "offsetX": -6.9
      },
      {
        "key": "mci_arm_cross_q3__arm_cross_f3",
        "heightPct": 85.55,
        "offsetX": -7.15
      }
    ],
    "arm_cross|arm_cross_q3": [
      {
        "key": "mci_arm_cross_q3__arm_cross_f3",
        "heightPct": 85.55,
        "offsetX": -7.15
      },
      {
        "key": "mci_arm_cross_q3__arm_cross_f2",
        "heightPct": 85.83,
        "offsetX": -6.9
      },
      {
        "key": "mci_arm_cross_q3__arm_cross_f1",
        "heightPct": 85.55,
        "offsetX": -6.64
      }
    ],
    "arm_cross_mid|arm_cross_p2": [
      {
        "key": "mci_arm_cross_mid__arm_cross_p2_f1",
        "heightPct": 85.52,
        "offsetX": -6.18
      },
      {
        "key": "mci_arm_cross_mid__arm_cross_p2_f2",
        "heightPct": 85.52,
        "offsetX": -6.43
      },
      {
        "key": "mci_arm_cross_mid__arm_cross_p2_f3",
        "heightPct": 85.52,
        "offsetX": -6.69
      }
    ],
    "arm_cross_p2|arm_cross_mid": [
      {
        "key": "mci_arm_cross_mid__arm_cross_p2_f3",
        "heightPct": 85.52,
        "offsetX": -6.69
      },
      {
        "key": "mci_arm_cross_mid__arm_cross_p2_f2",
        "heightPct": 85.52,
        "offsetX": -6.43
      },
      {
        "key": "mci_arm_cross_mid__arm_cross_p2_f1",
        "heightPct": 85.52,
        "offsetX": -6.18
      }
    ],
    "arm_cross_p2|arm_cross_q3": [
      {
        "key": "mci_arm_cross_p2__arm_cross_q3_f1",
        "heightPct": 85.52,
        "offsetX": -6.73
      },
      {
        "key": "mci_arm_cross_p2__arm_cross_q3_f2",
        "heightPct": 85.52,
        "offsetX": -6.62
      },
      {
        "key": "mci_arm_cross_p2__arm_cross_q3_f3",
        "heightPct": 85.52,
        "offsetX": -6.32
      }
    ],
    "arm_cross_q3|arm_cross_p2": [
      {
        "key": "mci_arm_cross_p2__arm_cross_q3_f3",
        "heightPct": 85.52,
        "offsetX": -6.32
      },
      {
        "key": "mci_arm_cross_p2__arm_cross_q3_f2",
        "heightPct": 85.52,
        "offsetX": -6.62
      },
      {
        "key": "mci_arm_cross_p2__arm_cross_q3_f1",
        "heightPct": 85.52,
        "offsetX": -6.73
      }
    ],
    "neutral|arms_p1": [
      {
        "key": "mci_neutral__arms_p1_f1",
        "heightPct": 86.17,
        "offsetX": 0.09
      },
      {
        "key": "mci_neutral__arms_p1_f2",
        "heightPct": 86.25,
        "offsetX": 0.16
      },
      {
        "key": "mci_neutral__arms_p1_f3",
        "heightPct": 86.23,
        "offsetX": 0.2
      }
    ],
    "arms_p1|neutral": [
      {
        "key": "mci_neutral__arms_p1_f3",
        "heightPct": 86.23,
        "offsetX": 0.2
      },
      {
        "key": "mci_neutral__arms_p1_f2",
        "heightPct": 86.25,
        "offsetX": 0.16
      },
      {
        "key": "mci_neutral__arms_p1_f1",
        "heightPct": 86.17,
        "offsetX": 0.09
      }
    ],
    "tricep_prep|tricep_stretch": [
      {
        "key": "mci_tricep_prep__tricep_stretch_f1",
        "heightPct": 86.1,
        "offsetX": 0.68
      },
      {
        "key": "mci_tricep_prep__tricep_stretch_f2",
        "heightPct": 85.98,
        "offsetX": 0.95
      }
    ],
    "tricep_stretch|tricep_prep": [
      {
        "key": "mci_tricep_prep__tricep_stretch_f2",
        "heightPct": 85.98,
        "offsetX": 0.95
      },
      {
        "key": "mci_tricep_prep__tricep_stretch_f1",
        "heightPct": 86.1,
        "offsetX": 0.68
      }
    ],
    "arms_p1|arms_q1": [
      {
        "key": "mci_arms_p1__arms_q1_f1",
        "heightPct": 86.18,
        "offsetX": 0.18
      },
      {
        "key": "mci_arms_p1__arms_q1_f2",
        "heightPct": 86.21,
        "offsetX": 0.14
      },
      {
        "key": "mci_arms_p1__arms_q1_f3",
        "heightPct": 86.1,
        "offsetX": 0.08
      }
    ],
    "arms_q1|arms_p1": [
      {
        "key": "mci_arms_p1__arms_q1_f3",
        "heightPct": 86.1,
        "offsetX": 0.08
      },
      {
        "key": "mci_arms_p1__arms_q1_f2",
        "heightPct": 86.21,
        "offsetX": 0.14
      },
      {
        "key": "mci_arms_p1__arms_q1_f1",
        "heightPct": 86.18,
        "offsetX": 0.18
      }
    ],
    "arms_p2|arms_q3": [
      {
        "key": "mci_arms_p2__arms_q3_f1",
        "heightPct": 89.53,
        "offsetX": 0.05
      },
      {
        "key": "mci_arms_p2__arms_q3_f2",
        "heightPct": 89.52,
        "offsetX": 0.06
      },
      {
        "key": "mci_arms_p2__arms_q3_f3",
        "heightPct": 89.36,
        "offsetX": 0.04
      }
    ],
    "arms_q3|arms_p2": [
      {
        "key": "mci_arms_p2__arms_q3_f3",
        "heightPct": 89.36,
        "offsetX": 0.04
      },
      {
        "key": "mci_arms_p2__arms_q3_f2",
        "heightPct": 89.52,
        "offsetX": 0.06
      },
      {
        "key": "mci_arms_p2__arms_q3_f1",
        "heightPct": 89.53,
        "offsetX": 0.05
      }
    ],
    "side_bend_p1|side_bend_q1": [
      {
        "key": "mci_side_bend_p1__side_bend_q1_f1",
        "heightPct": 73.43,
        "offsetX": 7.37
      },
      {
        "key": "mci_side_bend_p1__side_bend_q1_f2",
        "heightPct": 73.12,
        "offsetX": 6.8
      }
    ],
    "side_bend_q1|side_bend_p1": [
      {
        "key": "mci_side_bend_p1__side_bend_q1_f2",
        "heightPct": 73.12,
        "offsetX": 6.8
      },
      {
        "key": "mci_side_bend_p1__side_bend_q1_f1",
        "heightPct": 73.43,
        "offsetX": 7.37
      }
    ],
    "chest_clasp_p1|chest_clasp_mid": [
      {
        "key": "mci_chest_clasp_p1__chest_clasp_mid_f1",
        "heightPct": 85.52,
        "offsetX": 4.39
      },
      {
        "key": "mci_chest_clasp_p1__chest_clasp_mid_f2",
        "heightPct": 85.52,
        "offsetX": 4.04
      },
      {
        "key": "mci_chest_clasp_p1__chest_clasp_mid_f3",
        "heightPct": 85.52,
        "offsetX": 3.88
      }
    ],
    "chest_clasp_mid|chest_clasp_p1": [
      {
        "key": "mci_chest_clasp_p1__chest_clasp_mid_f3",
        "heightPct": 85.52,
        "offsetX": 3.88
      },
      {
        "key": "mci_chest_clasp_p1__chest_clasp_mid_f2",
        "heightPct": 85.52,
        "offsetX": 4.04
      },
      {
        "key": "mci_chest_clasp_p1__chest_clasp_mid_f1",
        "heightPct": 85.52,
        "offsetX": 4.39
      }
    ],
    "chest_clasp_q3|chest_clasp": [
      {
        "key": "mci_chest_clasp_q3__chest_clasp_f1",
        "heightPct": 85.52,
        "offsetX": 4.14
      },
      {
        "key": "mci_chest_clasp_q3__chest_clasp_f2",
        "heightPct": 85.52,
        "offsetX": 4.27
      }
    ],
    "chest_clasp|chest_clasp_q3": [
      {
        "key": "mci_chest_clasp_q3__chest_clasp_f2",
        "heightPct": 85.52,
        "offsetX": 4.27
      },
      {
        "key": "mci_chest_clasp_q3__chest_clasp_f1",
        "heightPct": 85.52,
        "offsetX": 4.14
      }
    ],
    "chest_clasp_mid|chest_clasp_q3": [
      {
        "key": "mci_chest_clasp_mid__chest_clasp_q3_f1",
        "heightPct": 85.52,
        "offsetX": 3.73
      },
      {
        "key": "mci_chest_clasp_mid__chest_clasp_q3_f2",
        "heightPct": 85.52,
        "offsetX": 3.74
      },
      {
        "key": "mci_chest_clasp_mid__chest_clasp_q3_f3",
        "heightPct": 85.52,
        "offsetX": 3.97
      }
    ],
    "chest_clasp_q3|chest_clasp_mid": [
      {
        "key": "mci_chest_clasp_mid__chest_clasp_q3_f3",
        "heightPct": 85.52,
        "offsetX": 3.97
      },
      {
        "key": "mci_chest_clasp_mid__chest_clasp_q3_f2",
        "heightPct": 85.52,
        "offsetX": 3.74
      },
      {
        "key": "mci_chest_clasp_mid__chest_clasp_q3_f1",
        "heightPct": 85.52,
        "offsetX": 3.73
      }
    ],
    "warrior_s3|warrior_flow": [
      {
        "key": "mci_warrior_s3__warrior_flow_f1",
        "heightPct": 77.54,
        "offsetX": -0.05
      },
      {
        "key": "mci_warrior_s3__warrior_flow_f2",
        "heightPct": 77.62,
        "offsetX": -0.12
      }
    ],
    "warrior_flow|warrior_s3": [
      {
        "key": "mci_warrior_s3__warrior_flow_f2",
        "heightPct": 77.62,
        "offsetX": -0.12
      },
      {
        "key": "mci_warrior_s3__warrior_flow_f1",
        "heightPct": 77.54,
        "offsetX": -0.05
      }
    ],
    "seated_twist_p1|seated_twist_mid": [
      {
        "key": "mci_seated_twist_p1__seated_twist_mid_f1",
        "heightPct": 78.54,
        "offsetX": -1.03
      },
      {
        "key": "mci_seated_twist_p1__seated_twist_mid_f2",
        "heightPct": 78.7,
        "offsetX": -1.03
      },
      {
        "key": "mci_seated_twist_p1__seated_twist_mid_f3",
        "heightPct": 78.86,
        "offsetX": -0.98
      }
    ],
    "seated_twist_mid|seated_twist_p1": [
      {
        "key": "mci_seated_twist_p1__seated_twist_mid_f3",
        "heightPct": 78.86,
        "offsetX": -0.98
      },
      {
        "key": "mci_seated_twist_p1__seated_twist_mid_f2",
        "heightPct": 78.7,
        "offsetX": -1.03
      },
      {
        "key": "mci_seated_twist_p1__seated_twist_mid_f1",
        "heightPct": 78.54,
        "offsetX": -1.03
      }
    ],
    "pigeon_mid|pigeon_q3": [
      {
        "key": "mci_pigeon_mid__pigeon_q3_f1",
        "heightPct": 89.52,
        "offsetX": 1.33
      },
      {
        "key": "mci_pigeon_mid__pigeon_q3_f2",
        "heightPct": 89.52,
        "offsetX": 1.58
      }
    ],
    "pigeon_q3|pigeon_mid": [
      {
        "key": "mci_pigeon_mid__pigeon_q3_f2",
        "heightPct": 89.52,
        "offsetX": 1.58
      },
      {
        "key": "mci_pigeon_mid__pigeon_q3_f1",
        "heightPct": 89.52,
        "offsetX": 1.33
      }
    ],
    "pigeon_q1|pigeon_mid": [
      {
        "key": "mci_pigeon_q1__pigeon_mid_f1",
        "heightPct": 89.52,
        "offsetX": 1.37
      },
      {
        "key": "mci_pigeon_q1__pigeon_mid_f2",
        "heightPct": 89.52,
        "offsetX": 1.51
      },
      {
        "key": "mci_pigeon_q1__pigeon_mid_f3",
        "heightPct": 89.52,
        "offsetX": 1.3
      }
    ],
    "pigeon_mid|pigeon_q1": [
      {
        "key": "mci_pigeon_q1__pigeon_mid_f3",
        "heightPct": 89.52,
        "offsetX": 1.3
      },
      {
        "key": "mci_pigeon_q1__pigeon_mid_f2",
        "heightPct": 89.52,
        "offsetX": 1.51
      },
      {
        "key": "mci_pigeon_q1__pigeon_mid_f1",
        "heightPct": 89.52,
        "offsetX": 1.37
      }
    ],
    "pigeon_q3|pigeon_seated": [
      {
        "key": "mci_pigeon_q3__pigeon_seated_f1",
        "heightPct": 89.52,
        "offsetX": 1.62
      },
      {
        "key": "mci_pigeon_q3__pigeon_seated_f2",
        "heightPct": 89.52,
        "offsetX": 1.58
      },
      {
        "key": "mci_pigeon_q3__pigeon_seated_f3",
        "heightPct": 89.52,
        "offsetX": 1.54
      }
    ],
    "pigeon_seated|pigeon_q3": [
      {
        "key": "mci_pigeon_q3__pigeon_seated_f3",
        "heightPct": 89.52,
        "offsetX": 1.54
      },
      {
        "key": "mci_pigeon_q3__pigeon_seated_f2",
        "heightPct": 89.52,
        "offsetX": 1.58
      },
      {
        "key": "mci_pigeon_q3__pigeon_seated_f1",
        "heightPct": 89.52,
        "offsetX": 1.62
      }
    ],
    "butterfly_up|butterfly_q1": [
      {
        "key": "mci_butterfly_up__butterfly_q1_f1",
        "heightPct": 78.52,
        "offsetX": 0.02
      },
      {
        "key": "mci_butterfly_up__butterfly_q1_f2",
        "heightPct": 78.52,
        "offsetX": 0.01
      },
      {
        "key": "mci_butterfly_up__butterfly_q1_f3",
        "heightPct": 78.52,
        "offsetX": -0.02
      }
    ],
    "butterfly_q1|butterfly_up": [
      {
        "key": "mci_butterfly_up__butterfly_q1_f3",
        "heightPct": 78.52,
        "offsetX": -0.02
      },
      {
        "key": "mci_butterfly_up__butterfly_q1_f2",
        "heightPct": 78.52,
        "offsetX": 0.01
      },
      {
        "key": "mci_butterfly_up__butterfly_q1_f1",
        "heightPct": 78.52,
        "offsetX": 0.02
      }
    ],
    "butterfly_q1|butterfly_p1": [
      {
        "key": "mci_butterfly_q1__butterfly_p1_f1",
        "heightPct": 78.52,
        "offsetX": -0.05
      },
      {
        "key": "mci_butterfly_q1__butterfly_p1_f2",
        "heightPct": 78.52,
        "offsetX": -0.52
      },
      {
        "key": "mci_butterfly_q1__butterfly_p1_f3",
        "heightPct": 78.52,
        "offsetX": -0.48
      }
    ],
    "butterfly_p1|butterfly_q1": [
      {
        "key": "mci_butterfly_q1__butterfly_p1_f3",
        "heightPct": 78.52,
        "offsetX": -0.48
      },
      {
        "key": "mci_butterfly_q1__butterfly_p1_f2",
        "heightPct": 78.52,
        "offsetX": -0.52
      },
      {
        "key": "mci_butterfly_q1__butterfly_p1_f1",
        "heightPct": 78.52,
        "offsetX": -0.05
      }
    ],
    "hamstring_prep|hamstring_q1": [
      {
        "key": "mci_hamstring_prep__hamstring_q1_f1",
        "heightPct": 75.76,
        "offsetX": -1.73
      },
      {
        "key": "mci_hamstring_prep__hamstring_q1_f2",
        "heightPct": 75.07,
        "offsetX": -3.54
      },
      {
        "key": "mci_hamstring_prep__hamstring_q1_f3",
        "heightPct": 73.8,
        "offsetX": -4.03
      }
    ],
    "hamstring_q1|hamstring_prep": [
      {
        "key": "mci_hamstring_prep__hamstring_q1_f3",
        "heightPct": 73.8,
        "offsetX": -4.03
      },
      {
        "key": "mci_hamstring_prep__hamstring_q1_f2",
        "heightPct": 75.07,
        "offsetX": -3.54
      },
      {
        "key": "mci_hamstring_prep__hamstring_q1_f1",
        "heightPct": 75.76,
        "offsetX": -1.73
      }
    ],
    "butterfly_p1|butterfly_mid": [
      {
        "key": "mci_butterfly_p1__butterfly_mid_f1",
        "heightPct": 78.52,
        "offsetX": 0.03
      },
      {
        "key": "mci_butterfly_p1__butterfly_mid_f2",
        "heightPct": 78.52,
        "offsetX": -0.59
      },
      {
        "key": "mci_butterfly_p1__butterfly_mid_f3",
        "heightPct": 78.52,
        "offsetX": 0.05
      }
    ],
    "butterfly_mid|butterfly_p1": [
      {
        "key": "mci_butterfly_p1__butterfly_mid_f3",
        "heightPct": 78.52,
        "offsetX": 0.05
      },
      {
        "key": "mci_butterfly_p1__butterfly_mid_f2",
        "heightPct": 78.52,
        "offsetX": -0.59
      },
      {
        "key": "mci_butterfly_p1__butterfly_mid_f1",
        "heightPct": 78.52,
        "offsetX": 0.03
      }
    ],
    "calf_q3|calf_mid": [
      {
        "key": "mci_calf_q3__calf_mid_f1",
        "heightPct": 80.23,
        "offsetX": -0.05
      },
      {
        "key": "mci_calf_q3__calf_mid_f2",
        "heightPct": 79.98,
        "offsetX": 0.04
      },
      {
        "key": "mci_calf_q3__calf_mid_f3",
        "heightPct": 79.64,
        "offsetX": 0.02
      }
    ],
    "calf_mid|calf_q3": [
      {
        "key": "mci_calf_q3__calf_mid_f3",
        "heightPct": 79.64,
        "offsetX": 0.02
      },
      {
        "key": "mci_calf_q3__calf_mid_f2",
        "heightPct": 79.98,
        "offsetX": 0.04
      },
      {
        "key": "mci_calf_q3__calf_mid_f1",
        "heightPct": 80.23,
        "offsetX": -0.05
      }
    ],
    "butterfly_q3|butterfly": [
      {
        "key": "mci_butterfly_q3__butterfly_f1",
        "heightPct": 78.52,
        "offsetX": -0.09
      },
      {
        "key": "mci_butterfly_q3__butterfly_f2",
        "heightPct": 78.52,
        "offsetX": 0.04
      }
    ],
    "butterfly|butterfly_q3": [
      {
        "key": "mci_butterfly_q3__butterfly_f2",
        "heightPct": 78.52,
        "offsetX": 0.04
      },
      {
        "key": "mci_butterfly_q3__butterfly_f1",
        "heightPct": 78.52,
        "offsetX": -0.09
      }
    ],
    "butterfly_mid|butterfly_q3": [
      {
        "key": "mci_butterfly_mid__butterfly_q3_f1",
        "heightPct": 78.52,
        "offsetX": 0.02
      },
      {
        "key": "mci_butterfly_mid__butterfly_q3_f2",
        "heightPct": 78.52,
        "offsetX": -0.16
      },
      {
        "key": "mci_butterfly_mid__butterfly_q3_f3",
        "heightPct": 78.52,
        "offsetX": -0.1
      }
    ],
    "butterfly_q3|butterfly_mid": [
      {
        "key": "mci_butterfly_mid__butterfly_q3_f3",
        "heightPct": 78.52,
        "offsetX": -0.1
      },
      {
        "key": "mci_butterfly_mid__butterfly_q3_f2",
        "heightPct": 78.52,
        "offsetX": -0.16
      },
      {
        "key": "mci_butterfly_mid__butterfly_q3_f1",
        "heightPct": 78.52,
        "offsetX": 0.02
      }
    ],
    "hamstring_q1|hamstring_p1": [
      {
        "key": "mci_hamstring_q1__hamstring_p1_f1",
        "heightPct": 72.91,
        "offsetX": -4.08
      },
      {
        "key": "mci_hamstring_q1__hamstring_p1_f2",
        "heightPct": 72.37,
        "offsetX": -4.66
      }
    ],
    "hamstring_p1|hamstring_q1": [
      {
        "key": "mci_hamstring_q1__hamstring_p1_f2",
        "heightPct": 72.37,
        "offsetX": -4.66
      },
      {
        "key": "mci_hamstring_q1__hamstring_p1_f1",
        "heightPct": 72.91,
        "offsetX": -4.08
      }
    ],
    "sr_4_1|sr_1": [
      {
        "key": "mci_sr_4_1__sr_1_f1",
        "heightPct": 89.83,
        "offsetX": -1
      },
      {
        "key": "mci_sr_4_1__sr_1_f2",
        "heightPct": 89.83,
        "offsetX": -2.24
      },
      {
        "key": "mci_sr_4_1__sr_1_f3",
        "heightPct": 89.83,
        "offsetX": -2.73
      }
    ],
    "sr_1|sr_4_1": [
      {
        "key": "mci_sr_4_1__sr_1_f3",
        "heightPct": 89.83,
        "offsetX": -2.73
      },
      {
        "key": "mci_sr_4_1__sr_1_f2",
        "heightPct": 89.83,
        "offsetX": -2.24
      },
      {
        "key": "mci_sr_4_1__sr_1_f1",
        "heightPct": 89.83,
        "offsetX": -1
      }
    ],
    "sr_1|sr_1_2": [
      {
        "key": "mci_sr_1__sr_1_2_f1",
        "heightPct": 89.55,
        "offsetX": -3.32
      },
      {
        "key": "mci_sr_1__sr_1_2_f2",
        "heightPct": 89.55,
        "offsetX": -3.49
      },
      {
        "key": "mci_sr_1__sr_1_2_f3",
        "heightPct": 89.55,
        "offsetX": -3.07
      }
    ],
    "sr_1_2|sr_1": [
      {
        "key": "mci_sr_1__sr_1_2_f3",
        "heightPct": 89.55,
        "offsetX": -3.07
      },
      {
        "key": "mci_sr_1__sr_1_2_f2",
        "heightPct": 89.55,
        "offsetX": -3.49
      },
      {
        "key": "mci_sr_1__sr_1_2_f1",
        "heightPct": 89.55,
        "offsetX": -3.32
      }
    ],
    "sr_1_2|sr_2": [
      {
        "key": "mci_sr_1_2__sr_2_f1",
        "heightPct": 89.83,
        "offsetX": -3.31
      },
      {
        "key": "mci_sr_1_2__sr_2_f2",
        "heightPct": 89.83,
        "offsetX": -4.07
      },
      {
        "key": "mci_sr_1_2__sr_2_f3",
        "heightPct": 89.83,
        "offsetX": -4.23
      }
    ],
    "sr_2|sr_1_2": [
      {
        "key": "mci_sr_1_2__sr_2_f3",
        "heightPct": 89.83,
        "offsetX": -4.23
      },
      {
        "key": "mci_sr_1_2__sr_2_f2",
        "heightPct": 89.83,
        "offsetX": -4.07
      },
      {
        "key": "mci_sr_1_2__sr_2_f1",
        "heightPct": 89.83,
        "offsetX": -3.31
      }
    ],
    "sr_2|sr_2_3": [
      {
        "key": "mci_sr_2__sr_2_3_f1",
        "heightPct": 89.83,
        "offsetX": -4.65
      },
      {
        "key": "mci_sr_2__sr_2_3_f2",
        "heightPct": 89.83,
        "offsetX": -4.73
      },
      {
        "key": "mci_sr_2__sr_2_3_f3",
        "heightPct": 89.55,
        "offsetX": -4.75
      }
    ],
    "sr_2_3|sr_2": [
      {
        "key": "mci_sr_2__sr_2_3_f3",
        "heightPct": 89.55,
        "offsetX": -4.75
      },
      {
        "key": "mci_sr_2__sr_2_3_f2",
        "heightPct": 89.83,
        "offsetX": -4.73
      },
      {
        "key": "mci_sr_2__sr_2_3_f1",
        "heightPct": 89.83,
        "offsetX": -4.65
      }
    ],
    "sr_3|sr_3_4": [
      {
        "key": "mci_sr_3__sr_3_4_f1",
        "heightPct": 89.83,
        "offsetX": -4.98
      },
      {
        "key": "mci_sr_3__sr_3_4_f2",
        "heightPct": 89.83,
        "offsetX": -4.9
      },
      {
        "key": "mci_sr_3__sr_3_4_f3",
        "heightPct": 89.83,
        "offsetX": -4.67
      }
    ],
    "sr_3_4|sr_3": [
      {
        "key": "mci_sr_3__sr_3_4_f3",
        "heightPct": 89.83,
        "offsetX": -4.67
      },
      {
        "key": "mci_sr_3__sr_3_4_f2",
        "heightPct": 89.83,
        "offsetX": -4.9
      },
      {
        "key": "mci_sr_3__sr_3_4_f1",
        "heightPct": 89.83,
        "offsetX": -4.98
      }
    ],
    "cat_mid|cat_cow_q1": [
      {
        "key": "mci_cat_mid__cat_cow_q1_f1",
        "heightPct": 64.47,
        "offsetX": 1.08
      },
      {
        "key": "mci_cat_mid__cat_cow_q1_f2",
        "heightPct": 65.11,
        "offsetX": 2.14
      },
      {
        "key": "mci_cat_mid__cat_cow_q1_f3",
        "heightPct": 65.62,
        "offsetX": 3.12
      }
    ],
    "cat_cow_q1|cat_mid": [
      {
        "key": "mci_cat_mid__cat_cow_q1_f3",
        "heightPct": 65.62,
        "offsetX": 3.12
      },
      {
        "key": "mci_cat_mid__cat_cow_q1_f2",
        "heightPct": 65.11,
        "offsetX": 2.14
      },
      {
        "key": "mci_cat_mid__cat_cow_q1_f1",
        "heightPct": 64.47,
        "offsetX": 1.08
      }
    ],
    "cat_round_q1|cat_round_q3": [
      {
        "key": "mci_cat_round_q1__cat_round_q3_f1",
        "heightPct": 58.8,
        "offsetX": 0.69
      },
      {
        "key": "mci_cat_round_q1__cat_round_q3_f2",
        "heightPct": 54.88,
        "offsetX": -0.45
      },
      {
        "key": "mci_cat_round_q1__cat_round_q3_f3",
        "heightPct": 51.95,
        "offsetX": -1.38
      }
    ],
    "cat_round_q3|cat_round_q1": [
      {
        "key": "mci_cat_round_q1__cat_round_q3_f3",
        "heightPct": 51.95,
        "offsetX": -1.38
      },
      {
        "key": "mci_cat_round_q1__cat_round_q3_f2",
        "heightPct": 54.88,
        "offsetX": -0.45
      },
      {
        "key": "mci_cat_round_q1__cat_round_q3_f1",
        "heightPct": 58.8,
        "offsetX": 0.69
      }
    ],
    "ankle_up_out|ankle_out": [
      {
        "key": "mci_ankle_up_out__ankle_out_f1",
        "heightPct": 89.28,
        "offsetX": -0.13
      },
      {
        "key": "mci_ankle_up_out__ankle_out_f2",
        "heightPct": 89.55,
        "offsetX": 1.04
      },
      {
        "key": "mci_ankle_up_out__ankle_out_f3",
        "heightPct": 89.28,
        "offsetX": -0.26
      }
    ],
    "ankle_out|ankle_up_out": [
      {
        "key": "mci_ankle_up_out__ankle_out_f3",
        "heightPct": 89.28,
        "offsetX": -0.26
      },
      {
        "key": "mci_ankle_up_out__ankle_out_f2",
        "heightPct": 89.55,
        "offsetX": 1.04
      },
      {
        "key": "mci_ankle_up_out__ankle_out_f1",
        "heightPct": 89.28,
        "offsetX": -0.13
      }
    ],
    "ankle_out|ankle_out_down": [
      {
        "key": "mci_ankle_out__ankle_out_down_f1",
        "heightPct": 89.83,
        "offsetX": 0.43
      },
      {
        "key": "mci_ankle_out__ankle_out_down_f2",
        "heightPct": 89.83,
        "offsetX": 1.98
      },
      {
        "key": "mci_ankle_out__ankle_out_down_f3",
        "heightPct": 89.83,
        "offsetX": 2.39
      }
    ],
    "ankle_out_down|ankle_out": [
      {
        "key": "mci_ankle_out__ankle_out_down_f3",
        "heightPct": 89.83,
        "offsetX": 2.39
      },
      {
        "key": "mci_ankle_out__ankle_out_down_f2",
        "heightPct": 89.83,
        "offsetX": 1.98
      },
      {
        "key": "mci_ankle_out__ankle_out_down_f1",
        "heightPct": 89.83,
        "offsetX": 0.43
      }
    ],
    "ankle_out_down|ankle_circle": [
      {
        "key": "mci_ankle_out_down__ankle_circle_f1",
        "heightPct": 89.83,
        "offsetX": 1.11
      },
      {
        "key": "mci_ankle_out_down__ankle_circle_f2",
        "heightPct": 90.39,
        "offsetX": -1.75
      },
      {
        "key": "mci_ankle_out_down__ankle_circle_f3",
        "heightPct": 90.11,
        "offsetX": -1.31
      }
    ],
    "ankle_circle|ankle_out_down": [
      {
        "key": "mci_ankle_out_down__ankle_circle_f3",
        "heightPct": 90.11,
        "offsetX": -1.31
      },
      {
        "key": "mci_ankle_out_down__ankle_circle_f2",
        "heightPct": 90.39,
        "offsetX": -1.75
      },
      {
        "key": "mci_ankle_out_down__ankle_circle_f1",
        "heightPct": 89.83,
        "offsetX": 1.11
      }
    ],
    "ankle_circle|ankle_down_in": [
      {
        "key": "mci_ankle_circle__ankle_down_in_f1",
        "heightPct": 89.55,
        "offsetX": -2.07
      },
      {
        "key": "mci_ankle_circle__ankle_down_in_f2",
        "heightPct": 89.83,
        "offsetX": -2.23
      },
      {
        "key": "mci_ankle_circle__ankle_down_in_f3",
        "heightPct": 89.55,
        "offsetX": -0.41
      }
    ],
    "ankle_down_in|ankle_circle": [
      {
        "key": "mci_ankle_circle__ankle_down_in_f3",
        "heightPct": 89.55,
        "offsetX": -0.41
      },
      {
        "key": "mci_ankle_circle__ankle_down_in_f2",
        "heightPct": 89.83,
        "offsetX": -2.23
      },
      {
        "key": "mci_ankle_circle__ankle_down_in_f1",
        "heightPct": 89.55,
        "offsetX": -2.07
      }
    ],
    "ankle_in_up|ankle_up": [
      {
        "key": "mci_ankle_in_up__ankle_up_f1",
        "heightPct": 89.83,
        "offsetX": 3.12
      },
      {
        "key": "mci_ankle_in_up__ankle_up_f2",
        "heightPct": 89.83,
        "offsetX": 3.19
      },
      {
        "key": "mci_ankle_in_up__ankle_up_f3",
        "heightPct": 89.83,
        "offsetX": 1.66
      }
    ],
    "ankle_up|ankle_in_up": [
      {
        "key": "mci_ankle_in_up__ankle_up_f3",
        "heightPct": 89.83,
        "offsetX": 1.66
      },
      {
        "key": "mci_ankle_in_up__ankle_up_f2",
        "heightPct": 89.83,
        "offsetX": 3.19
      },
      {
        "key": "mci_ankle_in_up__ankle_up_f1",
        "heightPct": 89.83,
        "offsetX": 3.12
      }
    ],
    "neck_diagonal_p1|neck_diagonal_mid": [
      {
        "key": "mci_neck_diagonal_p1__neck_diagonal_mid_f1",
        "heightPct": 89.18,
        "offsetX": 0.39
      },
      {
        "key": "mci_neck_diagonal_p1__neck_diagonal_mid_f2",
        "heightPct": 89.3,
        "offsetX": -0.14
      },
      {
        "key": "mci_neck_diagonal_p1__neck_diagonal_mid_f3",
        "heightPct": 89.43,
        "offsetX": -0.84
      }
    ],
    "neck_diagonal_mid|neck_diagonal_p1": [
      {
        "key": "mci_neck_diagonal_p1__neck_diagonal_mid_f3",
        "heightPct": 89.43,
        "offsetX": -0.84
      },
      {
        "key": "mci_neck_diagonal_p1__neck_diagonal_mid_f2",
        "heightPct": 89.3,
        "offsetX": -0.14
      },
      {
        "key": "mci_neck_diagonal_p1__neck_diagonal_mid_f1",
        "heightPct": 89.18,
        "offsetX": 0.39
      }
    ],
    "neck_diagonal_q3|neck_diagonal": [
      {
        "key": "mci_neck_diagonal_q3__neck_diagonal_f1",
        "heightPct": 89.68,
        "offsetX": -2.8
      },
      {
        "key": "mci_neck_diagonal_q3__neck_diagonal_f2",
        "heightPct": 89.8,
        "offsetX": -3.39
      },
      {
        "key": "mci_neck_diagonal_q3__neck_diagonal_f3",
        "heightPct": 89.93,
        "offsetX": -3.84
      }
    ],
    "neck_diagonal|neck_diagonal_q3": [
      {
        "key": "mci_neck_diagonal_q3__neck_diagonal_f3",
        "heightPct": 89.93,
        "offsetX": -3.84
      },
      {
        "key": "mci_neck_diagonal_q3__neck_diagonal_f2",
        "heightPct": 89.8,
        "offsetX": -3.39
      },
      {
        "key": "mci_neck_diagonal_q3__neck_diagonal_f1",
        "heightPct": 89.68,
        "offsetX": -2.8
      }
    ],
    "shoulder_open_p1|shoulder_open_q1": [
      {
        "key": "mci_shoulder_open_p1__shoulder_open_q1_f1",
        "heightPct": 89.55,
        "offsetX": 0.27
      },
      {
        "key": "mci_shoulder_open_p1__shoulder_open_q1_f2",
        "heightPct": 89.83,
        "offsetX": -0.92
      },
      {
        "key": "mci_shoulder_open_p1__shoulder_open_q1_f3",
        "heightPct": 89.55,
        "offsetX": -1.26
      }
    ],
    "shoulder_open_q1|shoulder_open_p1": [
      {
        "key": "mci_shoulder_open_p1__shoulder_open_q1_f3",
        "heightPct": 89.55,
        "offsetX": -1.26
      },
      {
        "key": "mci_shoulder_open_p1__shoulder_open_q1_f2",
        "heightPct": 89.83,
        "offsetX": -0.92
      },
      {
        "key": "mci_shoulder_open_p1__shoulder_open_q1_f1",
        "heightPct": 89.55,
        "offsetX": 0.27
      }
    ],
    "shoulder_open_q1|shoulder_open_q3": [
      {
        "key": "mci_shoulder_open_q1__shoulder_open_q3_f1",
        "heightPct": 89.55,
        "offsetX": -1.8
      },
      {
        "key": "mci_shoulder_open_q1__shoulder_open_q3_f2",
        "heightPct": 89.83,
        "offsetX": -1.96
      },
      {
        "key": "mci_shoulder_open_q1__shoulder_open_q3_f3",
        "heightPct": 89.55,
        "offsetX": -2.05
      }
    ],
    "shoulder_open_q3|shoulder_open_q1": [
      {
        "key": "mci_shoulder_open_q1__shoulder_open_q3_f3",
        "heightPct": 89.55,
        "offsetX": -2.05
      },
      {
        "key": "mci_shoulder_open_q1__shoulder_open_q3_f2",
        "heightPct": 89.83,
        "offsetX": -1.96
      },
      {
        "key": "mci_shoulder_open_q1__shoulder_open_q3_f1",
        "heightPct": 89.55,
        "offsetX": -1.8
      }
    ],
    "neutral|arm_cross_p1": [
      {
        "key": "mci_neutral__arm_cross_p1_f1",
        "heightPct": 85.55,
        "offsetX": -1.43
      },
      {
        "key": "mci_neutral__arm_cross_p1_f2",
        "heightPct": 85.55,
        "offsetX": -3.04
      },
      {
        "key": "mci_neutral__arm_cross_p1_f3",
        "heightPct": 85.55,
        "offsetX": -4.65
      }
    ],
    "arm_cross_p1|neutral": [
      {
        "key": "mci_neutral__arm_cross_p1_f3",
        "heightPct": 85.55,
        "offsetX": -4.65
      },
      {
        "key": "mci_neutral__arm_cross_p1_f2",
        "heightPct": 85.55,
        "offsetX": -3.04
      },
      {
        "key": "mci_neutral__arm_cross_p1_f1",
        "heightPct": 85.55,
        "offsetX": -1.43
      }
    ],
    "arm_cross_p1|arm_cross_q1": [
      {
        "key": "mci_arm_cross_p1__arm_cross_q1_f1",
        "heightPct": 85.28,
        "offsetX": -1.37
      },
      {
        "key": "mci_arm_cross_p1__arm_cross_q1_f2",
        "heightPct": 85.55,
        "offsetX": -0.45
      },
      {
        "key": "mci_arm_cross_p1__arm_cross_q1_f3",
        "heightPct": 85.28,
        "offsetX": 0.19
      }
    ],
    "arm_cross_q1|arm_cross_p1": [
      {
        "key": "mci_arm_cross_p1__arm_cross_q1_f3",
        "heightPct": 85.28,
        "offsetX": 0.19
      },
      {
        "key": "mci_arm_cross_p1__arm_cross_q1_f2",
        "heightPct": 85.55,
        "offsetX": -0.45
      },
      {
        "key": "mci_arm_cross_p1__arm_cross_q1_f1",
        "heightPct": 85.28,
        "offsetX": -1.37
      }
    ],
    "arm_cross_q1|arm_cross_mid": [
      {
        "key": "mci_arm_cross_q1__arm_cross_mid_f1",
        "heightPct": 85.28,
        "offsetX": -1.34
      },
      {
        "key": "mci_arm_cross_q1__arm_cross_mid_f2",
        "heightPct": 85.55,
        "offsetX": -3.14
      },
      {
        "key": "mci_arm_cross_q1__arm_cross_mid_f3",
        "heightPct": 85.28,
        "offsetX": -4.72
      }
    ],
    "arm_cross_mid|arm_cross_q1": [
      {
        "key": "mci_arm_cross_q1__arm_cross_mid_f3",
        "heightPct": 85.28,
        "offsetX": -4.72
      },
      {
        "key": "mci_arm_cross_q1__arm_cross_mid_f2",
        "heightPct": 85.55,
        "offsetX": -3.14
      },
      {
        "key": "mci_arm_cross_q1__arm_cross_mid_f1",
        "heightPct": 85.28,
        "offsetX": -1.34
      }
    ],
    "arms_q1|arms_mid": [
      {
        "key": "mci_arms_q1__arms_mid_f1",
        "heightPct": 86.18,
        "offsetX": -0.05
      },
      {
        "key": "mci_arms_q1__arms_mid_f2",
        "heightPct": 86.73,
        "offsetX": 0.13
      },
      {
        "key": "mci_arms_q1__arms_mid_f3",
        "heightPct": 85.88,
        "offsetX": 0.04
      }
    ],
    "arms_mid|arms_q1": [
      {
        "key": "mci_arms_q1__arms_mid_f3",
        "heightPct": 85.88,
        "offsetX": 0.04
      },
      {
        "key": "mci_arms_q1__arms_mid_f2",
        "heightPct": 86.73,
        "offsetX": 0.13
      },
      {
        "key": "mci_arms_q1__arms_mid_f1",
        "heightPct": 86.18,
        "offsetX": -0.05
      }
    ],
    "arms_mid|arms_p2": [
      {
        "key": "mci_arms_mid__arms_p2_f1",
        "heightPct": 86.24,
        "offsetX": 0.02
      },
      {
        "key": "mci_arms_mid__arms_p2_f2",
        "heightPct": 86.27,
        "offsetX": -0.03
      },
      {
        "key": "mci_arms_mid__arms_p2_f3",
        "heightPct": 87.04,
        "offsetX": -0.05
      }
    ],
    "arms_p2|arms_mid": [
      {
        "key": "mci_arms_mid__arms_p2_f3",
        "heightPct": 87.04,
        "offsetX": -0.05
      },
      {
        "key": "mci_arms_mid__arms_p2_f2",
        "heightPct": 86.27,
        "offsetX": -0.03
      },
      {
        "key": "mci_arms_mid__arms_p2_f1",
        "heightPct": 86.24,
        "offsetX": 0.02
      }
    ],
    "arms_q3|tricep_prep": [
      {
        "key": "mci_arms_q3__tricep_prep_f1",
        "heightPct": 88.06,
        "offsetX": -0.57
      },
      {
        "key": "mci_arms_q3__tricep_prep_f2",
        "heightPct": 91.52,
        "offsetX": -1.28
      },
      {
        "key": "mci_arms_q3__tricep_prep_f3",
        "heightPct": 87.31,
        "offsetX": -1.86
      }
    ],
    "tricep_prep|arms_q3": [
      {
        "key": "mci_arms_q3__tricep_prep_f3",
        "heightPct": 87.31,
        "offsetX": -1.86
      },
      {
        "key": "mci_arms_q3__tricep_prep_f2",
        "heightPct": 91.52,
        "offsetX": -1.28
      },
      {
        "key": "mci_arms_q3__tricep_prep_f1",
        "heightPct": 88.06,
        "offsetX": -0.57
      }
    ],
    "char315|chest_clasp_q1": [
      {
        "key": "mci_char315__chest_clasp_q1_f1",
        "heightPct": 85.55,
        "offsetX": 1.11
      },
      {
        "key": "mci_char315__chest_clasp_q1_f2",
        "heightPct": 85.55,
        "offsetX": 2.47
      },
      {
        "key": "mci_char315__chest_clasp_q1_f3",
        "heightPct": 85.55,
        "offsetX": 3.97
      }
    ],
    "chest_clasp_q1|char315": [
      {
        "key": "mci_char315__chest_clasp_q1_f3",
        "heightPct": 85.55,
        "offsetX": 3.97
      },
      {
        "key": "mci_char315__chest_clasp_q1_f2",
        "heightPct": 85.55,
        "offsetX": 2.47
      },
      {
        "key": "mci_char315__chest_clasp_q1_f1",
        "heightPct": 85.55,
        "offsetX": 1.11
      }
    ],
    "chest_clasp_q1|chest_clasp_p1": [
      {
        "key": "mci_chest_clasp_q1__chest_clasp_p1_f1",
        "heightPct": 85.83,
        "offsetX": 5.42
      },
      {
        "key": "mci_chest_clasp_q1__chest_clasp_p1_f2",
        "heightPct": 85.83,
        "offsetX": 5.38
      },
      {
        "key": "mci_chest_clasp_q1__chest_clasp_p1_f3",
        "heightPct": 85.83,
        "offsetX": 4.68
      }
    ],
    "chest_clasp_p1|chest_clasp_q1": [
      {
        "key": "mci_chest_clasp_q1__chest_clasp_p1_f3",
        "heightPct": 85.83,
        "offsetX": 4.68
      },
      {
        "key": "mci_chest_clasp_q1__chest_clasp_p1_f2",
        "heightPct": 85.83,
        "offsetX": 5.38
      },
      {
        "key": "mci_chest_clasp_q1__chest_clasp_p1_f1",
        "heightPct": 85.83,
        "offsetX": 5.42
      }
    ],
    "arms_q3|standing_reach": [
      {
        "key": "mci_arms_q3__standing_reach_f1",
        "heightPct": 91.79,
        "offsetX": -0.06
      },
      {
        "key": "mci_arms_q3__standing_reach_f2",
        "heightPct": 94.7,
        "offsetX": -0.04
      },
      {
        "key": "mci_arms_q3__standing_reach_f3",
        "heightPct": 94.46,
        "offsetX": -0.01
      }
    ],
    "standing_reach|arms_q3": [
      {
        "key": "mci_arms_q3__standing_reach_f3",
        "heightPct": 94.46,
        "offsetX": -0.01
      },
      {
        "key": "mci_arms_q3__standing_reach_f2",
        "heightPct": 94.7,
        "offsetX": -0.04
      },
      {
        "key": "mci_arms_q3__standing_reach_f1",
        "heightPct": 91.79,
        "offsetX": -0.06
      }
    ],
    "seated_mat_prep|side_bend_p1": [
      {
        "key": "mci_seated_mat_prep__side_bend_p1_f1",
        "heightPct": 74.22,
        "offsetX": -0.49
      },
      {
        "key": "mci_seated_mat_prep__side_bend_p1_f2",
        "heightPct": 78.09,
        "offsetX": 0.53
      },
      {
        "key": "mci_seated_mat_prep__side_bend_p1_f3",
        "heightPct": 73.56,
        "offsetX": 4.07
      }
    ],
    "side_bend_p1|seated_mat_prep": [
      {
        "key": "mci_seated_mat_prep__side_bend_p1_f3",
        "heightPct": 73.56,
        "offsetX": 4.07
      },
      {
        "key": "mci_seated_mat_prep__side_bend_p1_f2",
        "heightPct": 78.09,
        "offsetX": 0.53
      },
      {
        "key": "mci_seated_mat_prep__side_bend_p1_f1",
        "heightPct": 74.22,
        "offsetX": -0.49
      }
    ],
    "side_bend_q1|side_bend_mid": [
      {
        "key": "mci_side_bend_q1__side_bend_mid_f1",
        "heightPct": 78.68,
        "offsetX": 3.72
      },
      {
        "key": "mci_side_bend_q1__side_bend_mid_f2",
        "heightPct": 83.28,
        "offsetX": 0.71
      },
      {
        "key": "mci_side_bend_q1__side_bend_mid_f3",
        "heightPct": 85.9,
        "offsetX": -2.57
      }
    ],
    "side_bend_mid|side_bend_q1": [
      {
        "key": "mci_side_bend_q1__side_bend_mid_f3",
        "heightPct": 85.9,
        "offsetX": -2.57
      },
      {
        "key": "mci_side_bend_q1__side_bend_mid_f2",
        "heightPct": 83.28,
        "offsetX": 0.71
      },
      {
        "key": "mci_side_bend_q1__side_bend_mid_f1",
        "heightPct": 78.68,
        "offsetX": 3.72
      }
    ],
    "side_bend_mid|side_bend_q3": [
      {
        "key": "mci_side_bend_mid__side_bend_q3_f1",
        "heightPct": 84.94,
        "offsetX": -3.79
      },
      {
        "key": "mci_side_bend_mid__side_bend_q3_f2",
        "heightPct": 83.06,
        "offsetX": -4.03
      },
      {
        "key": "mci_side_bend_mid__side_bend_q3_f3",
        "heightPct": 80.68,
        "offsetX": -4.05
      }
    ],
    "side_bend_q3|side_bend_mid": [
      {
        "key": "mci_side_bend_mid__side_bend_q3_f3",
        "heightPct": 80.68,
        "offsetX": -4.05
      },
      {
        "key": "mci_side_bend_mid__side_bend_q3_f2",
        "heightPct": 83.06,
        "offsetX": -4.03
      },
      {
        "key": "mci_side_bend_mid__side_bend_q3_f1",
        "heightPct": 84.94,
        "offsetX": -3.79
      }
    ],
    "side_bend_q3|side_bend_seated": [
      {
        "key": "mci_side_bend_q3__side_bend_seated_f1",
        "heightPct": 78.48,
        "offsetX": -4.14
      },
      {
        "key": "mci_side_bend_q3__side_bend_seated_f2",
        "heightPct": 77.09,
        "offsetX": -4.49
      },
      {
        "key": "mci_side_bend_q3__side_bend_seated_f3",
        "heightPct": 75.32,
        "offsetX": -4.65
      }
    ],
    "side_bend_seated|side_bend_q3": [
      {
        "key": "mci_side_bend_q3__side_bend_seated_f3",
        "heightPct": 75.32,
        "offsetX": -4.65
      },
      {
        "key": "mci_side_bend_q3__side_bend_seated_f2",
        "heightPct": 77.09,
        "offsetX": -4.49
      },
      {
        "key": "mci_side_bend_q3__side_bend_seated_f1",
        "heightPct": 78.48,
        "offsetX": -4.14
      }
    ],
    "seated_mat_prep|seated_twist_p1": [
      {
        "key": "mci_seated_mat_prep__seated_twist_p1_f1",
        "heightPct": 78.79,
        "offsetX": 0.08
      },
      {
        "key": "mci_seated_mat_prep__seated_twist_p1_f2",
        "heightPct": 79.32,
        "offsetX": -0.5
      },
      {
        "key": "mci_seated_mat_prep__seated_twist_p1_f3",
        "heightPct": 79.85,
        "offsetX": -0.45
      }
    ],
    "seated_twist_p1|seated_mat_prep": [
      {
        "key": "mci_seated_mat_prep__seated_twist_p1_f3",
        "heightPct": 79.85,
        "offsetX": -0.45
      },
      {
        "key": "mci_seated_mat_prep__seated_twist_p1_f2",
        "heightPct": 79.32,
        "offsetX": -0.5
      },
      {
        "key": "mci_seated_mat_prep__seated_twist_p1_f1",
        "heightPct": 78.79,
        "offsetX": 0.08
      }
    ],
    "seated_twist_mid|seated_twist": [
      {
        "key": "mci_seated_twist_mid__seated_twist_f1",
        "heightPct": 78.9,
        "offsetX": -0.87
      },
      {
        "key": "mci_seated_twist_mid__seated_twist_f2",
        "heightPct": 79.03,
        "offsetX": -1.05
      },
      {
        "key": "mci_seated_twist_mid__seated_twist_f3",
        "heightPct": 79.43,
        "offsetX": -1.2
      }
    ],
    "seated_twist|seated_twist_mid": [
      {
        "key": "mci_seated_twist_mid__seated_twist_f3",
        "heightPct": 79.43,
        "offsetX": -1.2
      },
      {
        "key": "mci_seated_twist_mid__seated_twist_f2",
        "heightPct": 79.03,
        "offsetX": -1.05
      },
      {
        "key": "mci_seated_twist_mid__seated_twist_f1",
        "heightPct": 78.9,
        "offsetX": -0.87
      }
    ],
    "child_prep|child_pose_p1": [
      {
        "key": "mci_child_prep__child_pose_p1_f1",
        "heightPct": 75.34,
        "offsetX": 0.04
      },
      {
        "key": "mci_child_prep__child_pose_p1_f2",
        "heightPct": 73.56,
        "offsetX": 0.02
      },
      {
        "key": "mci_child_prep__child_pose_p1_f3",
        "heightPct": 71.75,
        "offsetX": 0.15
      }
    ],
    "child_pose_p1|child_prep": [
      {
        "key": "mci_child_prep__child_pose_p1_f3",
        "heightPct": 71.75,
        "offsetX": 0.15
      },
      {
        "key": "mci_child_prep__child_pose_p1_f2",
        "heightPct": 73.56,
        "offsetX": 0.02
      },
      {
        "key": "mci_child_prep__child_pose_p1_f1",
        "heightPct": 75.34,
        "offsetX": 0.04
      }
    ],
    "child_pose_p1|child_pose_p2": [
      {
        "key": "mci_child_pose_p1__child_pose_p2_f1",
        "heightPct": 67.87,
        "offsetX": -0.66
      },
      {
        "key": "mci_child_pose_p1__child_pose_p2_f2",
        "heightPct": 65.36,
        "offsetX": -1.49
      },
      {
        "key": "mci_child_pose_p1__child_pose_p2_f3",
        "heightPct": 62.12,
        "offsetX": -0.78
      }
    ],
    "child_pose_p2|child_pose_p1": [
      {
        "key": "mci_child_pose_p1__child_pose_p2_f3",
        "heightPct": 62.12,
        "offsetX": -0.78
      },
      {
        "key": "mci_child_pose_p1__child_pose_p2_f2",
        "heightPct": 65.36,
        "offsetX": -1.49
      },
      {
        "key": "mci_child_pose_p1__child_pose_p2_f1",
        "heightPct": 67.87,
        "offsetX": -0.66
      }
    ],
    "child_pose_p2|child_pose_mid": [
      {
        "key": "mci_child_pose_p2__child_pose_mid_f1",
        "heightPct": 56.59,
        "offsetX": -0.18
      },
      {
        "key": "mci_child_pose_p2__child_pose_mid_f2",
        "heightPct": 54.25,
        "offsetX": -0.32
      },
      {
        "key": "mci_child_pose_p2__child_pose_mid_f3",
        "heightPct": 51.61,
        "offsetX": -0.26
      }
    ],
    "child_pose_mid|child_pose_p2": [
      {
        "key": "mci_child_pose_p2__child_pose_mid_f3",
        "heightPct": 51.61,
        "offsetX": -0.26
      },
      {
        "key": "mci_child_pose_p2__child_pose_mid_f2",
        "heightPct": 54.25,
        "offsetX": -0.32
      },
      {
        "key": "mci_child_pose_p2__child_pose_mid_f1",
        "heightPct": 56.59,
        "offsetX": -0.18
      }
    ],
    "child_pose_mid|child_pose_q3": [
      {
        "key": "mci_child_pose_mid__child_pose_q3_f1",
        "heightPct": 46.95,
        "offsetX": -0.81
      },
      {
        "key": "mci_child_pose_mid__child_pose_q3_f2",
        "heightPct": 45.17,
        "offsetX": -0.88
      },
      {
        "key": "mci_child_pose_mid__child_pose_q3_f3",
        "heightPct": 42.75,
        "offsetX": -0.41
      }
    ],
    "child_pose_q3|child_pose_mid": [
      {
        "key": "mci_child_pose_mid__child_pose_q3_f3",
        "heightPct": 42.75,
        "offsetX": -0.41
      },
      {
        "key": "mci_child_pose_mid__child_pose_q3_f2",
        "heightPct": 45.17,
        "offsetX": -0.88
      },
      {
        "key": "mci_child_pose_mid__child_pose_q3_f1",
        "heightPct": 46.95,
        "offsetX": -0.81
      }
    ],
    "child_pose_q3|child_pose": [
      {
        "key": "mci_child_pose_q3__child_pose_f1",
        "heightPct": 35.79,
        "offsetX": -0.1
      },
      {
        "key": "mci_child_pose_q3__child_pose_f2",
        "heightPct": 33.3,
        "offsetX": -0.06
      },
      {
        "key": "mci_child_pose_q3__child_pose_f3",
        "heightPct": 32.56,
        "offsetX": 0
      }
    ],
    "child_pose|child_pose_q3": [
      {
        "key": "mci_child_pose_q3__child_pose_f3",
        "heightPct": 32.56,
        "offsetX": 0
      },
      {
        "key": "mci_child_pose_q3__child_pose_f2",
        "heightPct": 33.3,
        "offsetX": -0.06
      },
      {
        "key": "mci_child_pose_q3__child_pose_f1",
        "heightPct": 35.79,
        "offsetX": -0.1
      }
    ],
    "cobra_p1|cobra_q1": [
      {
        "key": "mci_cobra_p1__cobra_q1_f1",
        "heightPct": 48.92,
        "offsetX": 1.26
      },
      {
        "key": "mci_cobra_p1__cobra_q1_f2",
        "heightPct": 50.69,
        "offsetX": 0.6
      },
      {
        "key": "mci_cobra_p1__cobra_q1_f3",
        "heightPct": 51.98,
        "offsetX": 0.21
      }
    ],
    "cobra_q1|cobra_p1": [
      {
        "key": "mci_cobra_p1__cobra_q1_f3",
        "heightPct": 51.98,
        "offsetX": 0.21
      },
      {
        "key": "mci_cobra_p1__cobra_q1_f2",
        "heightPct": 50.69,
        "offsetX": 0.6
      },
      {
        "key": "mci_cobra_p1__cobra_q1_f1",
        "heightPct": 48.92,
        "offsetX": 1.26
      }
    ],
    "cobra_q1|cobra_mid": [
      {
        "key": "mci_cobra_q1__cobra_mid_f1",
        "heightPct": 54.02,
        "offsetX": -0.04
      },
      {
        "key": "mci_cobra_q1__cobra_mid_f2",
        "heightPct": 54.22,
        "offsetX": -0.15
      },
      {
        "key": "mci_cobra_q1__cobra_mid_f3",
        "heightPct": 54.39,
        "offsetX": 0.15
      }
    ],
    "cobra_mid|cobra_q1": [
      {
        "key": "mci_cobra_q1__cobra_mid_f3",
        "heightPct": 54.39,
        "offsetX": 0.15
      },
      {
        "key": "mci_cobra_q1__cobra_mid_f2",
        "heightPct": 54.22,
        "offsetX": -0.15
      },
      {
        "key": "mci_cobra_q1__cobra_mid_f1",
        "heightPct": 54.02,
        "offsetX": -0.04
      }
    ],
    "cobra_mid|cobra_q3": [
      {
        "key": "mci_cobra_mid__cobra_q3_f1",
        "heightPct": 56,
        "offsetX": 0.11
      },
      {
        "key": "mci_cobra_mid__cobra_q3_f2",
        "heightPct": 57.73,
        "offsetX": 0.37
      },
      {
        "key": "mci_cobra_mid__cobra_q3_f3",
        "heightPct": 59.04,
        "offsetX": 0.3
      }
    ],
    "cobra_q3|cobra_mid": [
      {
        "key": "mci_cobra_mid__cobra_q3_f3",
        "heightPct": 59.04,
        "offsetX": 0.3
      },
      {
        "key": "mci_cobra_mid__cobra_q3_f2",
        "heightPct": 57.73,
        "offsetX": 0.37
      },
      {
        "key": "mci_cobra_mid__cobra_q3_f1",
        "heightPct": 56,
        "offsetX": 0.11
      }
    ],
    "cobra_q3|cobra": [
      {
        "key": "mci_cobra_q3__cobra_f1",
        "heightPct": 61.04,
        "offsetX": 0.11
      },
      {
        "key": "mci_cobra_q3__cobra_f2",
        "heightPct": 62.03,
        "offsetX": -0.42
      },
      {
        "key": "mci_cobra_q3__cobra_f3",
        "heightPct": 62.08,
        "offsetX": -0.1
      }
    ],
    "cobra|cobra_q3": [
      {
        "key": "mci_cobra_q3__cobra_f3",
        "heightPct": 62.08,
        "offsetX": -0.1
      },
      {
        "key": "mci_cobra_q3__cobra_f2",
        "heightPct": 62.03,
        "offsetX": -0.42
      },
      {
        "key": "mci_cobra_q3__cobra_f1",
        "heightPct": 61.04,
        "offsetX": 0.11
      }
    ],
    "lunge_prep|hip_lunge_p1": [
      {
        "key": "mci_lunge_prep__hip_lunge_p1_f1",
        "heightPct": 86.4,
        "offsetX": -0.13
      },
      {
        "key": "mci_lunge_prep__hip_lunge_p1_f2",
        "heightPct": 83.77,
        "offsetX": -0.26
      },
      {
        "key": "mci_lunge_prep__hip_lunge_p1_f3",
        "heightPct": 80.83,
        "offsetX": -0.06
      }
    ],
    "hip_lunge_p1|lunge_prep": [
      {
        "key": "mci_lunge_prep__hip_lunge_p1_f3",
        "heightPct": 80.83,
        "offsetX": -0.06
      },
      {
        "key": "mci_lunge_prep__hip_lunge_p1_f2",
        "heightPct": 83.77,
        "offsetX": -0.26
      },
      {
        "key": "mci_lunge_prep__hip_lunge_p1_f1",
        "heightPct": 86.4,
        "offsetX": -0.13
      }
    ],
    "hip_lunge_p1|hip_lunge_q1": [
      {
        "key": "mci_hip_lunge_p1__hip_lunge_q1_f1",
        "heightPct": 78.26,
        "offsetX": 0.16
      },
      {
        "key": "mci_hip_lunge_p1__hip_lunge_q1_f2",
        "heightPct": 78.34,
        "offsetX": 0.18
      },
      {
        "key": "mci_hip_lunge_p1__hip_lunge_q1_f3",
        "heightPct": 78.36,
        "offsetX": 0.21
      }
    ],
    "hip_lunge_q1|hip_lunge_p1": [
      {
        "key": "mci_hip_lunge_p1__hip_lunge_q1_f3",
        "heightPct": 78.36,
        "offsetX": 0.21
      },
      {
        "key": "mci_hip_lunge_p1__hip_lunge_q1_f2",
        "heightPct": 78.34,
        "offsetX": 0.18
      },
      {
        "key": "mci_hip_lunge_p1__hip_lunge_q1_f1",
        "heightPct": 78.26,
        "offsetX": 0.16
      }
    ],
    "hip_lunge_q1|hip_lunge_mid": [
      {
        "key": "mci_hip_lunge_q1__hip_lunge_mid_f1",
        "heightPct": 76.63,
        "offsetX": 0.24
      },
      {
        "key": "mci_hip_lunge_q1__hip_lunge_mid_f2",
        "heightPct": 74.79,
        "offsetX": 0.18
      },
      {
        "key": "mci_hip_lunge_q1__hip_lunge_mid_f3",
        "heightPct": 72.42,
        "offsetX": 0.06
      }
    ],
    "hip_lunge_mid|hip_lunge_q1": [
      {
        "key": "mci_hip_lunge_q1__hip_lunge_mid_f3",
        "heightPct": 72.42,
        "offsetX": 0.06
      },
      {
        "key": "mci_hip_lunge_q1__hip_lunge_mid_f2",
        "heightPct": 74.79,
        "offsetX": 0.18
      },
      {
        "key": "mci_hip_lunge_q1__hip_lunge_mid_f1",
        "heightPct": 76.63,
        "offsetX": 0.24
      }
    ],
    "hip_lunge_mid|hip_lunge": [
      {
        "key": "mci_hip_lunge_mid__hip_lunge_f1",
        "heightPct": 70.76,
        "offsetX": 0.38
      },
      {
        "key": "mci_hip_lunge_mid__hip_lunge_f2",
        "heightPct": 70.94,
        "offsetX": 0.28
      },
      {
        "key": "mci_hip_lunge_mid__hip_lunge_f3",
        "heightPct": 70.69,
        "offsetX": 0.15
      }
    ],
    "hip_lunge|hip_lunge_mid": [
      {
        "key": "mci_hip_lunge_mid__hip_lunge_f3",
        "heightPct": 70.69,
        "offsetX": 0.15
      },
      {
        "key": "mci_hip_lunge_mid__hip_lunge_f2",
        "heightPct": 70.94,
        "offsetX": 0.28
      },
      {
        "key": "mci_hip_lunge_mid__hip_lunge_f1",
        "heightPct": 70.76,
        "offsetX": 0.38
      }
    ],
    "warrior_prep|warrior_s1": [
      {
        "key": "mci_warrior_prep__warrior_s1_f1",
        "heightPct": 82.93,
        "offsetX": 0.05
      },
      {
        "key": "mci_warrior_prep__warrior_s1_f2",
        "heightPct": 82.96,
        "offsetX": 0.08
      },
      {
        "key": "mci_warrior_prep__warrior_s1_f3",
        "heightPct": 82.63,
        "offsetX": 0.04
      }
    ],
    "warrior_s1|warrior_prep": [
      {
        "key": "mci_warrior_prep__warrior_s1_f3",
        "heightPct": 82.63,
        "offsetX": 0.04
      },
      {
        "key": "mci_warrior_prep__warrior_s1_f2",
        "heightPct": 82.96,
        "offsetX": 0.08
      },
      {
        "key": "mci_warrior_prep__warrior_s1_f1",
        "heightPct": 82.93,
        "offsetX": 0.05
      }
    ],
    "warrior_s1|warrior_q1": [
      {
        "key": "mci_warrior_s1__warrior_q1_f1",
        "heightPct": 82.51,
        "offsetX": 0.02
      },
      {
        "key": "mci_warrior_s1__warrior_q1_f2",
        "heightPct": 82.91,
        "offsetX": -0.12
      },
      {
        "key": "mci_warrior_s1__warrior_q1_f3",
        "heightPct": 82.6,
        "offsetX": 0.06
      }
    ],
    "warrior_q1|warrior_s1": [
      {
        "key": "mci_warrior_s1__warrior_q1_f3",
        "heightPct": 82.6,
        "offsetX": 0.06
      },
      {
        "key": "mci_warrior_s1__warrior_q1_f2",
        "heightPct": 82.91,
        "offsetX": -0.12
      },
      {
        "key": "mci_warrior_s1__warrior_q1_f1",
        "heightPct": 82.51,
        "offsetX": 0.02
      }
    ],
    "warrior_q1|warrior_p1": [
      {
        "key": "mci_warrior_q1__warrior_p1_f1",
        "heightPct": 82.43,
        "offsetX": -0.19
      },
      {
        "key": "mci_warrior_q1__warrior_p1_f2",
        "heightPct": 82.48,
        "offsetX": -0.36
      },
      {
        "key": "mci_warrior_q1__warrior_p1_f3",
        "heightPct": 82.17,
        "offsetX": -0.42
      }
    ],
    "warrior_p1|warrior_q1": [
      {
        "key": "mci_warrior_q1__warrior_p1_f3",
        "heightPct": 82.17,
        "offsetX": -0.42
      },
      {
        "key": "mci_warrior_q1__warrior_p1_f2",
        "heightPct": 82.48,
        "offsetX": -0.36
      },
      {
        "key": "mci_warrior_q1__warrior_p1_f1",
        "heightPct": 82.43,
        "offsetX": -0.19
      }
    ],
    "warrior_p1|warrior_mid": [
      {
        "key": "mci_warrior_p1__warrior_mid_f1",
        "heightPct": 82.91,
        "offsetX": 0.15
      },
      {
        "key": "mci_warrior_p1__warrior_mid_f2",
        "heightPct": 81.21,
        "offsetX": 0.08
      },
      {
        "key": "mci_warrior_p1__warrior_mid_f3",
        "heightPct": 80.8,
        "offsetX": -0.06
      }
    ],
    "warrior_mid|warrior_p1": [
      {
        "key": "mci_warrior_p1__warrior_mid_f3",
        "heightPct": 80.8,
        "offsetX": -0.06
      },
      {
        "key": "mci_warrior_p1__warrior_mid_f2",
        "heightPct": 81.21,
        "offsetX": 0.08
      },
      {
        "key": "mci_warrior_p1__warrior_mid_f1",
        "heightPct": 82.91,
        "offsetX": 0.15
      }
    ],
    "warrior_mid|warrior_s3": [
      {
        "key": "mci_warrior_mid__warrior_s3_f1",
        "heightPct": 79.9,
        "offsetX": 0.01
      },
      {
        "key": "mci_warrior_mid__warrior_s3_f2",
        "heightPct": 79.92,
        "offsetX": 0.1
      },
      {
        "key": "mci_warrior_mid__warrior_s3_f3",
        "heightPct": 78.42,
        "offsetX": 0.13
      }
    ],
    "warrior_s3|warrior_mid": [
      {
        "key": "mci_warrior_mid__warrior_s3_f3",
        "heightPct": 78.42,
        "offsetX": 0.13
      },
      {
        "key": "mci_warrior_mid__warrior_s3_f2",
        "heightPct": 79.92,
        "offsetX": 0.1
      },
      {
        "key": "mci_warrior_mid__warrior_s3_f1",
        "heightPct": 79.9,
        "offsetX": 0.01
      }
    ],
    "pigeon_p1|pigeon_upright": [
      {
        "key": "mci_pigeon_p1__pigeon_upright_f1",
        "heightPct": 89.55,
        "offsetX": 1.25
      },
      {
        "key": "mci_pigeon_p1__pigeon_upright_f2",
        "heightPct": 89.83,
        "offsetX": 1.09
      },
      {
        "key": "mci_pigeon_p1__pigeon_upright_f3",
        "heightPct": 89.55,
        "offsetX": 1.33
      }
    ],
    "pigeon_upright|pigeon_p1": [
      {
        "key": "mci_pigeon_p1__pigeon_upright_f3",
        "heightPct": 89.55,
        "offsetX": 1.33
      },
      {
        "key": "mci_pigeon_p1__pigeon_upright_f2",
        "heightPct": 89.83,
        "offsetX": 1.09
      },
      {
        "key": "mci_pigeon_p1__pigeon_upright_f1",
        "heightPct": 89.55,
        "offsetX": 1.25
      }
    ],
    "pigeon_upright|pigeon_q1": [
      {
        "key": "mci_pigeon_upright__pigeon_q1_f1",
        "heightPct": 89.83,
        "offsetX": 1.67
      },
      {
        "key": "mci_pigeon_upright__pigeon_q1_f2",
        "heightPct": 89.83,
        "offsetX": 1.88
      },
      {
        "key": "mci_pigeon_upright__pigeon_q1_f3",
        "heightPct": 89.83,
        "offsetX": 1.71
      }
    ],
    "pigeon_q1|pigeon_upright": [
      {
        "key": "mci_pigeon_upright__pigeon_q1_f3",
        "heightPct": 89.83,
        "offsetX": 1.71
      },
      {
        "key": "mci_pigeon_upright__pigeon_q1_f2",
        "heightPct": 89.83,
        "offsetX": 1.88
      },
      {
        "key": "mci_pigeon_upright__pigeon_q1_f1",
        "heightPct": 89.83,
        "offsetX": 1.67
      }
    ],
    "hamstring_p1|hamstring_mid": [
      {
        "key": "mci_hamstring_p1__hamstring_mid_f1",
        "heightPct": 71.1,
        "offsetX": -3.6
      },
      {
        "key": "mci_hamstring_p1__hamstring_mid_f2",
        "heightPct": 70.26,
        "offsetX": -3.2
      },
      {
        "key": "mci_hamstring_p1__hamstring_mid_f3",
        "heightPct": 68.51,
        "offsetX": -3.51
      }
    ],
    "hamstring_mid|hamstring_p1": [
      {
        "key": "mci_hamstring_p1__hamstring_mid_f3",
        "heightPct": 68.51,
        "offsetX": -3.51
      },
      {
        "key": "mci_hamstring_p1__hamstring_mid_f2",
        "heightPct": 70.26,
        "offsetX": -3.2
      },
      {
        "key": "mci_hamstring_p1__hamstring_mid_f1",
        "heightPct": 71.1,
        "offsetX": -3.6
      }
    ],
    "hamstring_mid|hamstring_q3": [
      {
        "key": "mci_hamstring_mid__hamstring_q3_f1",
        "heightPct": 67.43,
        "offsetX": -4.26
      },
      {
        "key": "mci_hamstring_mid__hamstring_q3_f2",
        "heightPct": 68.17,
        "offsetX": -4.63
      },
      {
        "key": "mci_hamstring_mid__hamstring_q3_f3",
        "heightPct": 68,
        "offsetX": -3.86
      }
    ],
    "hamstring_q3|hamstring_mid": [
      {
        "key": "mci_hamstring_mid__hamstring_q3_f3",
        "heightPct": 68,
        "offsetX": -3.86
      },
      {
        "key": "mci_hamstring_mid__hamstring_q3_f2",
        "heightPct": 68.17,
        "offsetX": -4.63
      },
      {
        "key": "mci_hamstring_mid__hamstring_q3_f1",
        "heightPct": 67.43,
        "offsetX": -4.26
      }
    ],
    "hamstring_q3|hamstring_seated": [
      {
        "key": "mci_hamstring_q3__hamstring_seated_f1",
        "heightPct": 67.9,
        "offsetX": -4.09
      },
      {
        "key": "mci_hamstring_q3__hamstring_seated_f2",
        "heightPct": 67.82,
        "offsetX": -4.53
      },
      {
        "key": "mci_hamstring_q3__hamstring_seated_f3",
        "heightPct": 67.36,
        "offsetX": -4.24
      }
    ],
    "hamstring_seated|hamstring_q3": [
      {
        "key": "mci_hamstring_q3__hamstring_seated_f3",
        "heightPct": 67.36,
        "offsetX": -4.24
      },
      {
        "key": "mci_hamstring_q3__hamstring_seated_f2",
        "heightPct": 67.82,
        "offsetX": -4.53
      },
      {
        "key": "mci_hamstring_q3__hamstring_seated_f1",
        "heightPct": 67.9,
        "offsetX": -4.09
      }
    ],
    "calf_prep|calf_q1": [
      {
        "key": "mci_calf_prep__calf_q1_f1",
        "heightPct": 81.67,
        "offsetX": -0.07
      },
      {
        "key": "mci_calf_prep__calf_q1_f2",
        "heightPct": 82.51,
        "offsetX": -0.06
      },
      {
        "key": "mci_calf_prep__calf_q1_f3",
        "heightPct": 83.3,
        "offsetX": -0.04
      }
    ],
    "calf_q1|calf_prep": [
      {
        "key": "mci_calf_prep__calf_q1_f3",
        "heightPct": 83.3,
        "offsetX": -0.04
      },
      {
        "key": "mci_calf_prep__calf_q1_f2",
        "heightPct": 82.51,
        "offsetX": -0.06
      },
      {
        "key": "mci_calf_prep__calf_q1_f1",
        "heightPct": 81.67,
        "offsetX": -0.07
      }
    ],
    "calf_q1|calf_q3": [
      {
        "key": "mci_calf_q1__calf_q3_f1",
        "heightPct": 82.72,
        "offsetX": 0.04
      },
      {
        "key": "mci_calf_q1__calf_q3_f2",
        "heightPct": 81.92,
        "offsetX": -0.08
      },
      {
        "key": "mci_calf_q1__calf_q3_f3",
        "heightPct": 81.07,
        "offsetX": -0.05
      }
    ],
    "calf_q3|calf_q1": [
      {
        "key": "mci_calf_q1__calf_q3_f3",
        "heightPct": 81.07,
        "offsetX": -0.05
      },
      {
        "key": "mci_calf_q1__calf_q3_f2",
        "heightPct": 81.92,
        "offsetX": -0.08
      },
      {
        "key": "mci_calf_q1__calf_q3_f1",
        "heightPct": 82.72,
        "offsetX": 0.04
      }
    ],
    "calf_mid|calf_stretch": [
      {
        "key": "mci_calf_mid__calf_stretch_f1",
        "heightPct": 76.85,
        "offsetX": -0.01
      },
      {
        "key": "mci_calf_mid__calf_stretch_f2",
        "heightPct": 74.74,
        "offsetX": 0.03
      },
      {
        "key": "mci_calf_mid__calf_stretch_f3",
        "heightPct": 72.5,
        "offsetX": -0.07
      }
    ],
    "calf_stretch|calf_mid": [
      {
        "key": "mci_calf_mid__calf_stretch_f3",
        "heightPct": 72.5,
        "offsetX": -0.07
      },
      {
        "key": "mci_calf_mid__calf_stretch_f2",
        "heightPct": 74.74,
        "offsetX": 0.03
      },
      {
        "key": "mci_calf_mid__calf_stretch_f1",
        "heightPct": 76.85,
        "offsetX": -0.01
      }
    ]
  },
  "male": {
    "cat_mid|cat_round_q1": [
      {
        "key": "mci_cat_mid__cat_round_q1_f1",
        "heightPct": 60.12,
        "offsetX": 0.32
      },
      {
        "key": "mci_cat_mid__cat_round_q1_f2",
        "heightPct": 60.24,
        "offsetX": 0.81
      },
      {
        "key": "mci_cat_mid__cat_round_q1_f3",
        "heightPct": 60.23,
        "offsetX": 1.04
      }
    ],
    "cat_round_q1|cat_mid": [
      {
        "key": "mci_cat_mid__cat_round_q1_f3",
        "heightPct": 60.23,
        "offsetX": 1.04
      },
      {
        "key": "mci_cat_mid__cat_round_q1_f2",
        "heightPct": 60.24,
        "offsetX": 0.81
      },
      {
        "key": "mci_cat_mid__cat_round_q1_f1",
        "heightPct": 60.12,
        "offsetX": 0.32
      }
    ],
    "cat_cow_q1|cat_cow": [
      {
        "key": "mci_cat_cow_q1__cat_cow_f1",
        "heightPct": 66.71,
        "offsetX": 4.93
      },
      {
        "key": "mci_cat_cow_q1__cat_cow_f2",
        "heightPct": 67.08,
        "offsetX": 5.63
      }
    ],
    "cat_cow|cat_cow_q1": [
      {
        "key": "mci_cat_cow_q1__cat_cow_f2",
        "heightPct": 67.08,
        "offsetX": 5.63
      },
      {
        "key": "mci_cat_cow_q1__cat_cow_f1",
        "heightPct": 66.71,
        "offsetX": 4.93
      }
    ],
    "neck_side_p1|neck_side_q1": [
      {
        "key": "mci_neck_side_p1__neck_side_q1_f1",
        "heightPct": 88.89,
        "offsetX": 0.03
      },
      {
        "key": "mci_neck_side_p1__neck_side_q1_f2",
        "heightPct": 88.53,
        "offsetX": -0.05
      },
      {
        "key": "mci_neck_side_p1__neck_side_q1_f3",
        "heightPct": 88.4,
        "offsetX": -0.07
      }
    ],
    "neck_side_q1|neck_side_p1": [
      {
        "key": "mci_neck_side_p1__neck_side_q1_f3",
        "heightPct": 88.4,
        "offsetX": -0.07
      },
      {
        "key": "mci_neck_side_p1__neck_side_q1_f2",
        "heightPct": 88.53,
        "offsetX": -0.05
      },
      {
        "key": "mci_neck_side_p1__neck_side_q1_f1",
        "heightPct": 88.89,
        "offsetX": 0.03
      }
    ],
    "neck_forward_p1|neck_forward_q1": [
      {
        "key": "mci_neck_forward_p1__neck_forward_q1_f1",
        "heightPct": 89.39,
        "offsetX": 0.06
      },
      {
        "key": "mci_neck_forward_p1__neck_forward_q1_f2",
        "heightPct": 89.27,
        "offsetX": 0.09
      },
      {
        "key": "mci_neck_forward_p1__neck_forward_q1_f3",
        "heightPct": 89.14,
        "offsetX": -0.03
      }
    ],
    "neck_forward_q1|neck_forward_p1": [
      {
        "key": "mci_neck_forward_p1__neck_forward_q1_f3",
        "heightPct": 89.14,
        "offsetX": -0.03
      },
      {
        "key": "mci_neck_forward_p1__neck_forward_q1_f2",
        "heightPct": 89.27,
        "offsetX": 0.09
      },
      {
        "key": "mci_neck_forward_p1__neck_forward_q1_f1",
        "heightPct": 89.39,
        "offsetX": 0.06
      }
    ],
    "neck_forward_q1|neck_forward_mid": [
      {
        "key": "mci_neck_forward_q1__neck_forward_mid_f1",
        "heightPct": 88.89,
        "offsetX": 0.03
      },
      {
        "key": "mci_neck_forward_q1__neck_forward_mid_f2",
        "heightPct": 88.77,
        "offsetX": -0.02
      },
      {
        "key": "mci_neck_forward_q1__neck_forward_mid_f3",
        "heightPct": 88.64,
        "offsetX": -0.08
      }
    ],
    "neck_forward_mid|neck_forward_q1": [
      {
        "key": "mci_neck_forward_q1__neck_forward_mid_f3",
        "heightPct": 88.64,
        "offsetX": -0.08
      },
      {
        "key": "mci_neck_forward_q1__neck_forward_mid_f2",
        "heightPct": 88.77,
        "offsetX": -0.02
      },
      {
        "key": "mci_neck_forward_q1__neck_forward_mid_f1",
        "heightPct": 88.89,
        "offsetX": 0.03
      }
    ],
    "neck_forward_mid|neck_forward_q3": [
      {
        "key": "mci_neck_forward_mid__neck_forward_q3_f1",
        "heightPct": 88.39,
        "offsetX": 0.05
      },
      {
        "key": "mci_neck_forward_mid__neck_forward_q3_f2",
        "heightPct": 88.27,
        "offsetX": 0.34
      },
      {
        "key": "mci_neck_forward_mid__neck_forward_q3_f3",
        "heightPct": 88.15,
        "offsetX": 0.2
      }
    ],
    "neck_forward_q3|neck_forward_mid": [
      {
        "key": "mci_neck_forward_mid__neck_forward_q3_f3",
        "heightPct": 88.15,
        "offsetX": 0.2
      },
      {
        "key": "mci_neck_forward_mid__neck_forward_q3_f2",
        "heightPct": 88.27,
        "offsetX": 0.34
      },
      {
        "key": "mci_neck_forward_mid__neck_forward_q3_f1",
        "heightPct": 88.39,
        "offsetX": 0.05
      }
    ],
    "ankle_circle|ankle_down_in": [
      {
        "key": "mci_ankle_circle__ankle_down_in_f1",
        "heightPct": 89.52,
        "offsetX": -1.16
      },
      {
        "key": "mci_ankle_circle__ankle_down_in_f2",
        "heightPct": 89.52,
        "offsetX": -1.08
      },
      {
        "key": "mci_ankle_circle__ankle_down_in_f3",
        "heightPct": 89.52,
        "offsetX": -1.16
      }
    ],
    "ankle_down_in|ankle_circle": [
      {
        "key": "mci_ankle_circle__ankle_down_in_f3",
        "heightPct": 89.52,
        "offsetX": -1.16
      },
      {
        "key": "mci_ankle_circle__ankle_down_in_f2",
        "heightPct": 89.52,
        "offsetX": -1.08
      },
      {
        "key": "mci_ankle_circle__ankle_down_in_f1",
        "heightPct": 89.52,
        "offsetX": -1.16
      }
    ],
    "neck_forward_q3|neck_forward": [
      {
        "key": "mci_neck_forward_q3__neck_forward_f1",
        "heightPct": 87.77,
        "offsetX": 0.09
      },
      {
        "key": "mci_neck_forward_q3__neck_forward_f2",
        "heightPct": 87.52,
        "offsetX": -0.06
      },
      {
        "key": "mci_neck_forward_q3__neck_forward_f3",
        "heightPct": 87.27,
        "offsetX": 0.04
      }
    ],
    "neck_forward|neck_forward_q3": [
      {
        "key": "mci_neck_forward_q3__neck_forward_f3",
        "heightPct": 87.27,
        "offsetX": 0.04
      },
      {
        "key": "mci_neck_forward_q3__neck_forward_f2",
        "heightPct": 87.52,
        "offsetX": -0.06
      },
      {
        "key": "mci_neck_forward_q3__neck_forward_f1",
        "heightPct": 87.77,
        "offsetX": 0.09
      }
    ],
    "neck_diagonal_q3|neck_diagonal": [
      {
        "key": "mci_neck_diagonal_q3__neck_diagonal_f1",
        "heightPct": 87.92,
        "offsetX": 2.72
      },
      {
        "key": "mci_neck_diagonal_q3__neck_diagonal_f2",
        "heightPct": 88.3,
        "offsetX": 1.98
      },
      {
        "key": "mci_neck_diagonal_q3__neck_diagonal_f3",
        "heightPct": 88.68,
        "offsetX": 1.16
      }
    ],
    "neck_diagonal|neck_diagonal_q3": [
      {
        "key": "mci_neck_diagonal_q3__neck_diagonal_f3",
        "heightPct": 88.68,
        "offsetX": 1.16
      },
      {
        "key": "mci_neck_diagonal_q3__neck_diagonal_f2",
        "heightPct": 88.3,
        "offsetX": 1.98
      },
      {
        "key": "mci_neck_diagonal_q3__neck_diagonal_f1",
        "heightPct": 87.92,
        "offsetX": 2.72
      }
    ],
    "arm_cross_mid|arm_cross_q3": [
      {
        "key": "mci_arm_cross_mid__arm_cross_q3_f1",
        "heightPct": 85.28,
        "offsetX": 6.35
      },
      {
        "key": "mci_arm_cross_mid__arm_cross_q3_f2",
        "heightPct": 85.83,
        "offsetX": 6.6
      },
      {
        "key": "mci_arm_cross_mid__arm_cross_q3_f3",
        "heightPct": 85.28,
        "offsetX": 7.13
      }
    ],
    "arm_cross_q3|arm_cross_mid": [
      {
        "key": "mci_arm_cross_mid__arm_cross_q3_f3",
        "heightPct": 85.28,
        "offsetX": 7.13
      },
      {
        "key": "mci_arm_cross_mid__arm_cross_q3_f2",
        "heightPct": 85.83,
        "offsetX": 6.6
      },
      {
        "key": "mci_arm_cross_mid__arm_cross_q3_f1",
        "heightPct": 85.28,
        "offsetX": 6.35
      }
    ],
    "neck_side_mid|neck_side_q3": [
      {
        "key": "mci_neck_side_mid__neck_side_q3_f1",
        "heightPct": 87.9,
        "offsetX": 0.09
      },
      {
        "key": "mci_neck_side_mid__neck_side_q3_f2",
        "heightPct": 87.77,
        "offsetX": 0.15
      },
      {
        "key": "mci_neck_side_mid__neck_side_q3_f3",
        "heightPct": 87.65,
        "offsetX": 0.17
      }
    ],
    "neck_side_q3|neck_side_mid": [
      {
        "key": "mci_neck_side_mid__neck_side_q3_f3",
        "heightPct": 87.65,
        "offsetX": 0.17
      },
      {
        "key": "mci_neck_side_mid__neck_side_q3_f2",
        "heightPct": 87.77,
        "offsetX": 0.15
      },
      {
        "key": "mci_neck_side_mid__neck_side_q3_f1",
        "heightPct": 87.9,
        "offsetX": 0.09
      }
    ],
    "neck_diagonal_p1|neck_diagonal_q1": [
      {
        "key": "mci_neck_diagonal_p1__neck_diagonal_q1_f1",
        "heightPct": 87.52,
        "offsetX": 2.61
      },
      {
        "key": "mci_neck_diagonal_p1__neck_diagonal_q1_f2",
        "heightPct": 87.78,
        "offsetX": 2.6
      },
      {
        "key": "mci_neck_diagonal_p1__neck_diagonal_q1_f3",
        "heightPct": 87.52,
        "offsetX": 2.71
      }
    ],
    "neck_diagonal_q1|neck_diagonal_p1": [
      {
        "key": "mci_neck_diagonal_p1__neck_diagonal_q1_f3",
        "heightPct": 87.52,
        "offsetX": 2.71
      },
      {
        "key": "mci_neck_diagonal_p1__neck_diagonal_q1_f2",
        "heightPct": 87.78,
        "offsetX": 2.6
      },
      {
        "key": "mci_neck_diagonal_p1__neck_diagonal_q1_f1",
        "heightPct": 87.52,
        "offsetX": 2.61
      }
    ],
    "neck_diagonal_mid|neck_diagonal_q3": [
      {
        "key": "mci_neck_diagonal_mid__neck_diagonal_q3_f1",
        "heightPct": 87.9,
        "offsetX": 3.04
      },
      {
        "key": "mci_neck_diagonal_mid__neck_diagonal_q3_f2",
        "heightPct": 87.77,
        "offsetX": 3.02
      },
      {
        "key": "mci_neck_diagonal_mid__neck_diagonal_q3_f3",
        "heightPct": 87.64,
        "offsetX": 2.87
      }
    ],
    "neck_diagonal_q3|neck_diagonal_mid": [
      {
        "key": "mci_neck_diagonal_mid__neck_diagonal_q3_f3",
        "heightPct": 87.64,
        "offsetX": 2.87
      },
      {
        "key": "mci_neck_diagonal_mid__neck_diagonal_q3_f2",
        "heightPct": 87.77,
        "offsetX": 3.02
      },
      {
        "key": "mci_neck_diagonal_mid__neck_diagonal_q3_f1",
        "heightPct": 87.9,
        "offsetX": 3.04
      }
    ],
    "arm_cross_q3|arm_cross": [
      {
        "key": "mci_arm_cross_q3__arm_cross_f1",
        "heightPct": 85.52,
        "offsetX": 7.48
      },
      {
        "key": "mci_arm_cross_q3__arm_cross_f2",
        "heightPct": 85.52,
        "offsetX": 7.33
      },
      {
        "key": "mci_arm_cross_q3__arm_cross_f3",
        "heightPct": 85.52,
        "offsetX": 7.3
      }
    ],
    "arm_cross|arm_cross_q3": [
      {
        "key": "mci_arm_cross_q3__arm_cross_f3",
        "heightPct": 85.52,
        "offsetX": 7.3
      },
      {
        "key": "mci_arm_cross_q3__arm_cross_f2",
        "heightPct": 85.52,
        "offsetX": 7.33
      },
      {
        "key": "mci_arm_cross_q3__arm_cross_f1",
        "heightPct": 85.52,
        "offsetX": 7.48
      }
    ],
    "arms_p1|arms_q1": [
      {
        "key": "mci_arms_p1__arms_q1_f1",
        "heightPct": 83.56,
        "offsetX": 0.1
      },
      {
        "key": "mci_arms_p1__arms_q1_f2",
        "heightPct": 83.55,
        "offsetX": 0.09
      },
      {
        "key": "mci_arms_p1__arms_q1_f3",
        "heightPct": 83.52,
        "offsetX": 0.06
      }
    ],
    "arms_q1|arms_p1": [
      {
        "key": "mci_arms_p1__arms_q1_f3",
        "heightPct": 83.52,
        "offsetX": 0.06
      },
      {
        "key": "mci_arms_p1__arms_q1_f2",
        "heightPct": 83.55,
        "offsetX": 0.09
      },
      {
        "key": "mci_arms_p1__arms_q1_f1",
        "heightPct": 83.56,
        "offsetX": 0.1
      }
    ],
    "arms_p2|arms_q3": [
      {
        "key": "mci_arms_p2__arms_q3_f1",
        "heightPct": 87.79,
        "offsetX": 0.16
      },
      {
        "key": "mci_arms_p2__arms_q3_f2",
        "heightPct": 87.61,
        "offsetX": 0.17
      },
      {
        "key": "mci_arms_p2__arms_q3_f3",
        "heightPct": 87.27,
        "offsetX": 0.19
      }
    ],
    "arms_q3|arms_p2": [
      {
        "key": "mci_arms_p2__arms_q3_f3",
        "heightPct": 87.27,
        "offsetX": 0.19
      },
      {
        "key": "mci_arms_p2__arms_q3_f2",
        "heightPct": 87.61,
        "offsetX": 0.17
      },
      {
        "key": "mci_arms_p2__arms_q3_f1",
        "heightPct": 87.79,
        "offsetX": 0.16
      }
    ],
    "chest_clasp_q3|chest_clasp": [
      {
        "key": "mci_chest_clasp_q3__chest_clasp_f1",
        "heightPct": 85.52,
        "offsetX": 3.52
      },
      {
        "key": "mci_chest_clasp_q3__chest_clasp_f2",
        "heightPct": 85.52,
        "offsetX": 3.12
      },
      {
        "key": "mci_chest_clasp_q3__chest_clasp_f3",
        "heightPct": 85.52,
        "offsetX": 2.64
      }
    ],
    "chest_clasp|chest_clasp_q3": [
      {
        "key": "mci_chest_clasp_q3__chest_clasp_f3",
        "heightPct": 85.52,
        "offsetX": 2.64
      },
      {
        "key": "mci_chest_clasp_q3__chest_clasp_f2",
        "heightPct": 85.52,
        "offsetX": 3.12
      },
      {
        "key": "mci_chest_clasp_q3__chest_clasp_f1",
        "heightPct": 85.52,
        "offsetX": 3.52
      }
    ],
    "child_pose_q3|child_pose": [
      {
        "key": "mci_child_pose_q3__child_pose_f1",
        "heightPct": 34.67,
        "offsetX": -0.16
      },
      {
        "key": "mci_child_pose_q3__child_pose_f2",
        "heightPct": 34.56,
        "offsetX": -0.04
      },
      {
        "key": "mci_child_pose_q3__child_pose_f3",
        "heightPct": 34.42,
        "offsetX": -0.03
      }
    ],
    "child_pose|child_pose_q3": [
      {
        "key": "mci_child_pose_q3__child_pose_f3",
        "heightPct": 34.42,
        "offsetX": -0.03
      },
      {
        "key": "mci_child_pose_q3__child_pose_f2",
        "heightPct": 34.56,
        "offsetX": -0.04
      },
      {
        "key": "mci_child_pose_q3__child_pose_f1",
        "heightPct": 34.67,
        "offsetX": -0.16
      }
    ],
    "hip_lunge_q1|hip_lunge_q2": [
      {
        "key": "mci_hip_lunge_q1__hip_lunge_q2_f1",
        "heightPct": 76.85,
        "offsetX": 1.02
      },
      {
        "key": "mci_hip_lunge_q1__hip_lunge_q2_f2",
        "heightPct": 76.42,
        "offsetX": 0.77
      }
    ],
    "hip_lunge_q2|hip_lunge_q1": [
      {
        "key": "mci_hip_lunge_q1__hip_lunge_q2_f2",
        "heightPct": 76.42,
        "offsetX": 0.77
      },
      {
        "key": "mci_hip_lunge_q1__hip_lunge_q2_f1",
        "heightPct": 76.85,
        "offsetX": 1.02
      }
    ],
    "hip_lunge_p1|hip_lunge_q1": [
      {
        "key": "mci_hip_lunge_p1__hip_lunge_q1_f1",
        "heightPct": 79.75,
        "offsetX": -0.19
      },
      {
        "key": "mci_hip_lunge_p1__hip_lunge_q1_f2",
        "heightPct": 78.51,
        "offsetX": -0.08
      }
    ],
    "hip_lunge_q1|hip_lunge_p1": [
      {
        "key": "mci_hip_lunge_p1__hip_lunge_q1_f2",
        "heightPct": 78.51,
        "offsetX": -0.08
      },
      {
        "key": "mci_hip_lunge_p1__hip_lunge_q1_f1",
        "heightPct": 79.75,
        "offsetX": -0.19
      }
    ],
    "butterfly_up|butterfly_q1": [
      {
        "key": "mci_butterfly_up__butterfly_q1_f1",
        "heightPct": 78.52,
        "offsetX": -0.05
      },
      {
        "key": "mci_butterfly_up__butterfly_q1_f2",
        "heightPct": 78.52,
        "offsetX": -0.05
      }
    ],
    "butterfly_q1|butterfly_up": [
      {
        "key": "mci_butterfly_up__butterfly_q1_f2",
        "heightPct": 78.52,
        "offsetX": -0.05
      },
      {
        "key": "mci_butterfly_up__butterfly_q1_f1",
        "heightPct": 78.52,
        "offsetX": -0.05
      }
    ],
    "butterfly_p1|butterfly_mid": [
      {
        "key": "mci_butterfly_p1__butterfly_mid_f1",
        "heightPct": 78.52,
        "offsetX": -1.6
      },
      {
        "key": "mci_butterfly_p1__butterfly_mid_f2",
        "heightPct": 78.52,
        "offsetX": -1.08
      }
    ],
    "butterfly_mid|butterfly_p1": [
      {
        "key": "mci_butterfly_p1__butterfly_mid_f2",
        "heightPct": 78.52,
        "offsetX": -1.08
      },
      {
        "key": "mci_butterfly_p1__butterfly_mid_f1",
        "heightPct": 78.52,
        "offsetX": -1.6
      }
    ],
    "hamstring_q1|hamstring_p1": [
      {
        "key": "mci_hamstring_q1__hamstring_p1_f1",
        "heightPct": 76,
        "offsetX": 0.94
      },
      {
        "key": "mci_hamstring_q1__hamstring_p1_f2",
        "heightPct": 75.74,
        "offsetX": 1.35
      },
      {
        "key": "mci_hamstring_q1__hamstring_p1_f3",
        "heightPct": 75.17,
        "offsetX": 1.91
      }
    ],
    "hamstring_p1|hamstring_q1": [
      {
        "key": "mci_hamstring_q1__hamstring_p1_f3",
        "heightPct": 75.17,
        "offsetX": 1.91
      },
      {
        "key": "mci_hamstring_q1__hamstring_p1_f2",
        "heightPct": 75.74,
        "offsetX": 1.35
      },
      {
        "key": "mci_hamstring_q1__hamstring_p1_f1",
        "heightPct": 76,
        "offsetX": 0.94
      }
    ],
    "butterfly_q1|butterfly_p1": [
      {
        "key": "mci_butterfly_q1__butterfly_p1_f1",
        "heightPct": 78.52,
        "offsetX": -0.44
      },
      {
        "key": "mci_butterfly_q1__butterfly_p1_f2",
        "heightPct": 78.52,
        "offsetX": -0.98
      },
      {
        "key": "mci_butterfly_q1__butterfly_p1_f3",
        "heightPct": 78.52,
        "offsetX": -1.34
      }
    ],
    "butterfly_p1|butterfly_q1": [
      {
        "key": "mci_butterfly_q1__butterfly_p1_f3",
        "heightPct": 78.52,
        "offsetX": -1.34
      },
      {
        "key": "mci_butterfly_q1__butterfly_p1_f2",
        "heightPct": 78.52,
        "offsetX": -0.98
      },
      {
        "key": "mci_butterfly_q1__butterfly_p1_f1",
        "heightPct": 78.52,
        "offsetX": -0.44
      }
    ],
    "butterfly_mid|butterfly_q3": [
      {
        "key": "mci_butterfly_mid__butterfly_q3_f1",
        "heightPct": 78.52,
        "offsetX": -0.29
      },
      {
        "key": "mci_butterfly_mid__butterfly_q3_f2",
        "heightPct": 78.52,
        "offsetX": -0.33
      },
      {
        "key": "mci_butterfly_mid__butterfly_q3_f3",
        "heightPct": 78.52,
        "offsetX": -0.5
      }
    ],
    "butterfly_q3|butterfly_mid": [
      {
        "key": "mci_butterfly_mid__butterfly_q3_f3",
        "heightPct": 78.52,
        "offsetX": -0.5
      },
      {
        "key": "mci_butterfly_mid__butterfly_q3_f2",
        "heightPct": 78.52,
        "offsetX": -0.33
      },
      {
        "key": "mci_butterfly_mid__butterfly_q3_f1",
        "heightPct": 78.52,
        "offsetX": -0.29
      }
    ],
    "hamstring_p1|hamstring_mid": [
      {
        "key": "mci_hamstring_p1__hamstring_mid_f1",
        "heightPct": 74.04,
        "offsetX": 2.11
      },
      {
        "key": "mci_hamstring_p1__hamstring_mid_f2",
        "heightPct": 73.23,
        "offsetX": 1.7
      },
      {
        "key": "mci_hamstring_p1__hamstring_mid_f3",
        "heightPct": 72.36,
        "offsetX": 1.31
      }
    ],
    "hamstring_mid|hamstring_p1": [
      {
        "key": "mci_hamstring_p1__hamstring_mid_f3",
        "heightPct": 72.36,
        "offsetX": 1.31
      },
      {
        "key": "mci_hamstring_p1__hamstring_mid_f2",
        "heightPct": 73.23,
        "offsetX": 1.7
      },
      {
        "key": "mci_hamstring_p1__hamstring_mid_f1",
        "heightPct": 74.04,
        "offsetX": 2.11
      }
    ],
    "butterfly_q3|butterfly": [
      {
        "key": "mci_butterfly_q3__butterfly_f1",
        "heightPct": 78.52,
        "offsetX": -0.63
      },
      {
        "key": "mci_butterfly_q3__butterfly_f2",
        "heightPct": 78.52,
        "offsetX": -0.5
      },
      {
        "key": "mci_butterfly_q3__butterfly_f3",
        "heightPct": 78.52,
        "offsetX": -0.13
      }
    ],
    "butterfly|butterfly_q3": [
      {
        "key": "mci_butterfly_q3__butterfly_f3",
        "heightPct": 78.52,
        "offsetX": -0.13
      },
      {
        "key": "mci_butterfly_q3__butterfly_f2",
        "heightPct": 78.52,
        "offsetX": -0.5
      },
      {
        "key": "mci_butterfly_q3__butterfly_f1",
        "heightPct": 78.52,
        "offsetX": -0.63
      }
    ],
    "hamstring_prep|hamstring_q1": [
      {
        "key": "mci_hamstring_prep__hamstring_q1_f1",
        "heightPct": 76.77,
        "offsetX": 0.05
      },
      {
        "key": "mci_hamstring_prep__hamstring_q1_f2",
        "heightPct": 76.57,
        "offsetX": 0.13
      },
      {
        "key": "mci_hamstring_prep__hamstring_q1_f3",
        "heightPct": 76.53,
        "offsetX": 0.07
      }
    ],
    "hamstring_q1|hamstring_prep": [
      {
        "key": "mci_hamstring_prep__hamstring_q1_f3",
        "heightPct": 76.53,
        "offsetX": 0.07
      },
      {
        "key": "mci_hamstring_prep__hamstring_q1_f2",
        "heightPct": 76.57,
        "offsetX": 0.13
      },
      {
        "key": "mci_hamstring_prep__hamstring_q1_f1",
        "heightPct": 76.77,
        "offsetX": 0.05
      }
    ],
    "calf_q1|calf_q3": [
      {
        "key": "mci_calf_q1__calf_q3_f1",
        "heightPct": 84.14,
        "offsetX": -0.06
      },
      {
        "key": "mci_calf_q1__calf_q3_f2",
        "heightPct": 83.61,
        "offsetX": -0.16
      },
      {
        "key": "mci_calf_q1__calf_q3_f3",
        "heightPct": 82.79,
        "offsetX": -0.07
      }
    ],
    "calf_q3|calf_q1": [
      {
        "key": "mci_calf_q1__calf_q3_f3",
        "heightPct": 82.79,
        "offsetX": -0.07
      },
      {
        "key": "mci_calf_q1__calf_q3_f2",
        "heightPct": 83.61,
        "offsetX": -0.16
      },
      {
        "key": "mci_calf_q1__calf_q3_f1",
        "heightPct": 84.14,
        "offsetX": -0.06
      }
    ],
    "calf_prep|calf_q1": [
      {
        "key": "mci_calf_prep__calf_q1_f1",
        "heightPct": 86.18,
        "offsetX": 0.17
      },
      {
        "key": "mci_calf_prep__calf_q1_f2",
        "heightPct": 85.57,
        "offsetX": -0.01
      }
    ],
    "calf_q1|calf_prep": [
      {
        "key": "mci_calf_prep__calf_q1_f2",
        "heightPct": 85.57,
        "offsetX": -0.01
      },
      {
        "key": "mci_calf_prep__calf_q1_f1",
        "heightPct": 86.18,
        "offsetX": 0.17
      }
    ],
    "calf_q3|calf_mid": [
      {
        "key": "mci_calf_q3__calf_mid_f1",
        "heightPct": 82.23,
        "offsetX": -0.09
      },
      {
        "key": "mci_calf_q3__calf_mid_f2",
        "heightPct": 82.23,
        "offsetX": -0.04
      },
      {
        "key": "mci_calf_q3__calf_mid_f3",
        "heightPct": 81.88,
        "offsetX": 0.03
      }
    ],
    "calf_mid|calf_q3": [
      {
        "key": "mci_calf_q3__calf_mid_f3",
        "heightPct": 81.88,
        "offsetX": 0.03
      },
      {
        "key": "mci_calf_q3__calf_mid_f2",
        "heightPct": 82.23,
        "offsetX": -0.04
      },
      {
        "key": "mci_calf_q3__calf_mid_f1",
        "heightPct": 82.23,
        "offsetX": -0.09
      }
    ],
    "calf_p1|calf_prep": [
      {
        "key": "mci_calf_p1__calf_prep_f1",
        "heightPct": 86.85,
        "offsetX": -0.12
      },
      {
        "key": "mci_calf_p1__calf_prep_f2",
        "heightPct": 86.61,
        "offsetX": -0.02
      },
      {
        "key": "mci_calf_p1__calf_prep_f3",
        "heightPct": 86.54,
        "offsetX": 0.02
      }
    ],
    "calf_prep|calf_p1": [
      {
        "key": "mci_calf_p1__calf_prep_f3",
        "heightPct": 86.54,
        "offsetX": 0.02
      },
      {
        "key": "mci_calf_p1__calf_prep_f2",
        "heightPct": 86.61,
        "offsetX": -0.02
      },
      {
        "key": "mci_calf_p1__calf_prep_f1",
        "heightPct": 86.85,
        "offsetX": -0.12
      }
    ],
    "seated_neutral|sr_1": [
      {
        "key": "mci_seated_neutral__sr_1_f1",
        "heightPct": 89.55,
        "offsetX": 0.05
      },
      {
        "key": "mci_seated_neutral__sr_1_f2",
        "heightPct": 89.83,
        "offsetX": -0.06
      },
      {
        "key": "mci_seated_neutral__sr_1_f3",
        "heightPct": 89.55,
        "offsetX": -0.01
      }
    ],
    "sr_1|seated_neutral": [
      {
        "key": "mci_seated_neutral__sr_1_f3",
        "heightPct": 89.55,
        "offsetX": -0.01
      },
      {
        "key": "mci_seated_neutral__sr_1_f2",
        "heightPct": 89.83,
        "offsetX": -0.06
      },
      {
        "key": "mci_seated_neutral__sr_1_f1",
        "heightPct": 89.55,
        "offsetX": 0.05
      }
    ],
    "sr_1_2|sr_2": [
      {
        "key": "mci_sr_1_2__sr_2_f1",
        "heightPct": 89.52,
        "offsetX": -1.18
      },
      {
        "key": "mci_sr_1_2__sr_2_f2",
        "heightPct": 89.52,
        "offsetX": -0.57
      }
    ],
    "sr_2|sr_1_2": [
      {
        "key": "mci_sr_1_2__sr_2_f2",
        "heightPct": 89.52,
        "offsetX": -0.57
      },
      {
        "key": "mci_sr_1_2__sr_2_f1",
        "heightPct": 89.52,
        "offsetX": -1.18
      }
    ],
    "sr_3|sr_3_4": [
      {
        "key": "mci_sr_3__sr_3_4_f1",
        "heightPct": 89.52,
        "offsetX": 0.08
      },
      {
        "key": "mci_sr_3__sr_3_4_f2",
        "heightPct": 89.52,
        "offsetX": 0.09
      },
      {
        "key": "mci_sr_3__sr_3_4_f3",
        "heightPct": 89.52,
        "offsetX": 0.11
      }
    ],
    "sr_3_4|sr_3": [
      {
        "key": "mci_sr_3__sr_3_4_f3",
        "heightPct": 89.52,
        "offsetX": 0.11
      },
      {
        "key": "mci_sr_3__sr_3_4_f2",
        "heightPct": 89.52,
        "offsetX": 0.09
      },
      {
        "key": "mci_sr_3__sr_3_4_f1",
        "heightPct": 89.52,
        "offsetX": 0.08
      }
    ],
    "sr_2_3|sr_3": [
      {
        "key": "mci_sr_2_3__sr_3_f1",
        "heightPct": 89.52,
        "offsetX": 0
      },
      {
        "key": "mci_sr_2_3__sr_3_f2",
        "heightPct": 89.52,
        "offsetX": 0.04
      },
      {
        "key": "mci_sr_2_3__sr_3_f3",
        "heightPct": 89.52,
        "offsetX": 0.05
      }
    ],
    "sr_3|sr_2_3": [
      {
        "key": "mci_sr_2_3__sr_3_f3",
        "heightPct": 89.52,
        "offsetX": 0.05
      },
      {
        "key": "mci_sr_2_3__sr_3_f2",
        "heightPct": 89.52,
        "offsetX": 0.04
      },
      {
        "key": "mci_sr_2_3__sr_3_f1",
        "heightPct": 89.52,
        "offsetX": 0
      }
    ],
    "sr_1|sr_1_2": [
      {
        "key": "mci_sr_1__sr_1_2_f1",
        "heightPct": 89.52,
        "offsetX": 0.02
      },
      {
        "key": "mci_sr_1__sr_1_2_f2",
        "heightPct": 89.52,
        "offsetX": 0.04
      },
      {
        "key": "mci_sr_1__sr_1_2_f3",
        "heightPct": 89.52,
        "offsetX": 0.04
      }
    ],
    "sr_1_2|sr_1": [
      {
        "key": "mci_sr_1__sr_1_2_f3",
        "heightPct": 89.52,
        "offsetX": 0.04
      },
      {
        "key": "mci_sr_1__sr_1_2_f2",
        "heightPct": 89.52,
        "offsetX": 0.04
      },
      {
        "key": "mci_sr_1__sr_1_2_f1",
        "heightPct": 89.52,
        "offsetX": 0.02
      }
    ],
    "sr_2|sr_2_3": [
      {
        "key": "mci_sr_2__sr_2_3_f1",
        "heightPct": 89.52,
        "offsetX": 0.07
      },
      {
        "key": "mci_sr_2__sr_2_3_f2",
        "heightPct": 89.52,
        "offsetX": 0.1
      },
      {
        "key": "mci_sr_2__sr_2_3_f3",
        "heightPct": 89.52,
        "offsetX": 0.09
      }
    ],
    "sr_2_3|sr_2": [
      {
        "key": "mci_sr_2__sr_2_3_f3",
        "heightPct": 89.52,
        "offsetX": 0.09
      },
      {
        "key": "mci_sr_2__sr_2_3_f2",
        "heightPct": 89.52,
        "offsetX": 0.1
      },
      {
        "key": "mci_sr_2__sr_2_3_f1",
        "heightPct": 89.52,
        "offsetX": 0.07
      }
    ],
    "sr_3_4|sr_4_1": [
      {
        "key": "mci_sr_3_4__sr_4_1_f1",
        "heightPct": 89.52,
        "offsetX": 0.05
      },
      {
        "key": "mci_sr_3_4__sr_4_1_f2",
        "heightPct": 89.52,
        "offsetX": 0.08
      }
    ],
    "sr_4_1|sr_3_4": [
      {
        "key": "mci_sr_3_4__sr_4_1_f2",
        "heightPct": 89.52,
        "offsetX": 0.08
      },
      {
        "key": "mci_sr_3_4__sr_4_1_f1",
        "heightPct": 89.52,
        "offsetX": 0.05
      }
    ],
    "sr_4_1|sr_1": [
      {
        "key": "mci_sr_4_1__sr_1_f1",
        "heightPct": 89.52,
        "offsetX": 0
      },
      {
        "key": "mci_sr_4_1__sr_1_f2",
        "heightPct": 89.52,
        "offsetX": 0.34
      },
      {
        "key": "mci_sr_4_1__sr_1_f3",
        "heightPct": 89.52,
        "offsetX": 0.1
      }
    ],
    "sr_1|sr_4_1": [
      {
        "key": "mci_sr_4_1__sr_1_f3",
        "heightPct": 89.52,
        "offsetX": 0.1
      },
      {
        "key": "mci_sr_4_1__sr_1_f2",
        "heightPct": 89.52,
        "offsetX": 0.34
      },
      {
        "key": "mci_sr_4_1__sr_1_f1",
        "heightPct": 89.52,
        "offsetX": 0
      }
    ],
    "seated_neutral|neck_diagonal_p1": [
      {
        "key": "mci_seated_neutral__neck_diagonal_p1_f1",
        "heightPct": 87.83,
        "offsetX": 0.33
      },
      {
        "key": "mci_seated_neutral__neck_diagonal_p1_f2",
        "heightPct": 87.83,
        "offsetX": 0.78
      },
      {
        "key": "mci_seated_neutral__neck_diagonal_p1_f3",
        "heightPct": 87.55,
        "offsetX": 1.78
      }
    ],
    "neck_diagonal_p1|seated_neutral": [
      {
        "key": "mci_seated_neutral__neck_diagonal_p1_f3",
        "heightPct": 87.55,
        "offsetX": 1.78
      },
      {
        "key": "mci_seated_neutral__neck_diagonal_p1_f2",
        "heightPct": 87.83,
        "offsetX": 0.78
      },
      {
        "key": "mci_seated_neutral__neck_diagonal_p1_f1",
        "heightPct": 87.83,
        "offsetX": 0.33
      }
    ],
    "seated_neutral|neck_forward_p1": [
      {
        "key": "mci_seated_neutral__neck_forward_p1_f1",
        "heightPct": 89.52,
        "offsetX": 0.02
      },
      {
        "key": "mci_seated_neutral__neck_forward_p1_f2",
        "heightPct": 89.52,
        "offsetX": 0.05
      },
      {
        "key": "mci_seated_neutral__neck_forward_p1_f3",
        "heightPct": 89.52,
        "offsetX": 0.04
      }
    ],
    "neck_forward_p1|seated_neutral": [
      {
        "key": "mci_seated_neutral__neck_forward_p1_f3",
        "heightPct": 89.52,
        "offsetX": 0.04
      },
      {
        "key": "mci_seated_neutral__neck_forward_p1_f2",
        "heightPct": 89.52,
        "offsetX": 0.05
      },
      {
        "key": "mci_seated_neutral__neck_forward_p1_f1",
        "heightPct": 89.52,
        "offsetX": 0.02
      }
    ],
    "seated_neutral|neck_side_p1": [
      {
        "key": "mci_seated_neutral__neck_side_p1_f1",
        "heightPct": 89.39,
        "offsetX": 0.04
      },
      {
        "key": "mci_seated_neutral__neck_side_p1_f2",
        "heightPct": 89.27,
        "offsetX": 0.03
      },
      {
        "key": "mci_seated_neutral__neck_side_p1_f3",
        "heightPct": 89.41,
        "offsetX": 0.01
      }
    ],
    "neck_side_p1|seated_neutral": [
      {
        "key": "mci_seated_neutral__neck_side_p1_f3",
        "heightPct": 89.41,
        "offsetX": 0.01
      },
      {
        "key": "mci_seated_neutral__neck_side_p1_f2",
        "heightPct": 89.27,
        "offsetX": 0.03
      },
      {
        "key": "mci_seated_neutral__neck_side_p1_f1",
        "heightPct": 89.39,
        "offsetX": 0.04
      }
    ],
    "neck_side_q1|neck_side_mid": [
      {
        "key": "mci_neck_side_q1__neck_side_mid_f1",
        "heightPct": 88.39,
        "offsetX": 0.14
      },
      {
        "key": "mci_neck_side_q1__neck_side_mid_f2",
        "heightPct": 88.27,
        "offsetX": 0.22
      },
      {
        "key": "mci_neck_side_q1__neck_side_mid_f3",
        "heightPct": 88.41,
        "offsetX": 0.07
      }
    ],
    "neck_side_mid|neck_side_q1": [
      {
        "key": "mci_neck_side_q1__neck_side_mid_f3",
        "heightPct": 88.41,
        "offsetX": 0.07
      },
      {
        "key": "mci_neck_side_q1__neck_side_mid_f2",
        "heightPct": 88.27,
        "offsetX": 0.22
      },
      {
        "key": "mci_neck_side_q1__neck_side_mid_f1",
        "heightPct": 88.39,
        "offsetX": 0.14
      }
    ],
    "neck_side_q3|neck_side": [
      {
        "key": "mci_neck_side_q3__neck_side_f1",
        "heightPct": 87.27,
        "offsetX": 0.18
      },
      {
        "key": "mci_neck_side_q3__neck_side_f2",
        "heightPct": 87.02,
        "offsetX": 0.15
      },
      {
        "key": "mci_neck_side_q3__neck_side_f3",
        "heightPct": 86.77,
        "offsetX": 0.09
      }
    ],
    "neck_side|neck_side_q3": [
      {
        "key": "mci_neck_side_q3__neck_side_f3",
        "heightPct": 86.77,
        "offsetX": 0.09
      },
      {
        "key": "mci_neck_side_q3__neck_side_f2",
        "heightPct": 87.02,
        "offsetX": 0.15
      },
      {
        "key": "mci_neck_side_q3__neck_side_f1",
        "heightPct": 87.27,
        "offsetX": 0.18
      }
    ],
    "seated_neutral|shoulder_open_p1": [
      {
        "key": "mci_seated_neutral__shoulder_open_p1_f1",
        "heightPct": 89.52,
        "offsetX": 0.18
      },
      {
        "key": "mci_seated_neutral__shoulder_open_p1_f2",
        "heightPct": 89.52,
        "offsetX": 0.01
      },
      {
        "key": "mci_seated_neutral__shoulder_open_p1_f3",
        "heightPct": 89.52,
        "offsetX": 0.03
      }
    ],
    "shoulder_open_p1|seated_neutral": [
      {
        "key": "mci_seated_neutral__shoulder_open_p1_f3",
        "heightPct": 89.52,
        "offsetX": 0.03
      },
      {
        "key": "mci_seated_neutral__shoulder_open_p1_f2",
        "heightPct": 89.52,
        "offsetX": 0.01
      },
      {
        "key": "mci_seated_neutral__shoulder_open_p1_f1",
        "heightPct": 89.52,
        "offsetX": 0.18
      }
    ],
    "shoulder_open_q3|shoulder_open": [
      {
        "key": "mci_shoulder_open_q3__shoulder_open_f1",
        "heightPct": 89.52,
        "offsetX": 0.02
      },
      {
        "key": "mci_shoulder_open_q3__shoulder_open_f2",
        "heightPct": 89.52,
        "offsetX": 0.03
      },
      {
        "key": "mci_shoulder_open_q3__shoulder_open_f3",
        "heightPct": 89.52,
        "offsetX": 0.03
      }
    ],
    "shoulder_open|shoulder_open_q3": [
      {
        "key": "mci_shoulder_open_q3__shoulder_open_f3",
        "heightPct": 89.52,
        "offsetX": 0.03
      },
      {
        "key": "mci_shoulder_open_q3__shoulder_open_f2",
        "heightPct": 89.52,
        "offsetX": 0.03
      },
      {
        "key": "mci_shoulder_open_q3__shoulder_open_f1",
        "heightPct": 89.52,
        "offsetX": 0.02
      }
    ],
    "neutral|arms_p1": [
      {
        "key": "mci_neutral__arms_p1_f1",
        "heightPct": 83.55,
        "offsetX": 0.1
      },
      {
        "key": "mci_neutral__arms_p1_f2",
        "heightPct": 83.66,
        "offsetX": 0.19
      },
      {
        "key": "mci_neutral__arms_p1_f3",
        "heightPct": 83.62,
        "offsetX": 0.24
      }
    ],
    "arms_p1|neutral": [
      {
        "key": "mci_neutral__arms_p1_f3",
        "heightPct": 83.62,
        "offsetX": 0.24
      },
      {
        "key": "mci_neutral__arms_p1_f2",
        "heightPct": 83.66,
        "offsetX": 0.19
      },
      {
        "key": "mci_neutral__arms_p1_f1",
        "heightPct": 83.55,
        "offsetX": 0.1
      }
    ],
    "tricep_prep|tricep_stretch": [
      {
        "key": "mci_tricep_prep__tricep_stretch_f1",
        "heightPct": 83.28,
        "offsetX": 0.02
      },
      {
        "key": "mci_tricep_prep__tricep_stretch_f2",
        "heightPct": 83.4,
        "offsetX": 0
      },
      {
        "key": "mci_tricep_prep__tricep_stretch_f3",
        "heightPct": 83.23,
        "offsetX": -0.08
      }
    ],
    "tricep_stretch|tricep_prep": [
      {
        "key": "mci_tricep_prep__tricep_stretch_f3",
        "heightPct": 83.23,
        "offsetX": -0.08
      },
      {
        "key": "mci_tricep_prep__tricep_stretch_f2",
        "heightPct": 83.4,
        "offsetX": 0
      },
      {
        "key": "mci_tricep_prep__tricep_stretch_f1",
        "heightPct": 83.28,
        "offsetX": 0.02
      }
    ],
    "side_bend_p1|side_bend_q1": [
      {
        "key": "mci_side_bend_p1__side_bend_q1_f1",
        "heightPct": 73.34,
        "offsetX": 7.18
      },
      {
        "key": "mci_side_bend_p1__side_bend_q1_f2",
        "heightPct": 73.69,
        "offsetX": 8.06
      }
    ],
    "side_bend_q1|side_bend_p1": [
      {
        "key": "mci_side_bend_p1__side_bend_q1_f2",
        "heightPct": 73.69,
        "offsetX": 8.06
      },
      {
        "key": "mci_side_bend_p1__side_bend_q1_f1",
        "heightPct": 73.34,
        "offsetX": 7.18
      }
    ],
    "seated_twist_mid|seated_twist": [
      {
        "key": "mci_seated_twist_mid__seated_twist_f1",
        "heightPct": 79.19,
        "offsetX": 1.71
      },
      {
        "key": "mci_seated_twist_mid__seated_twist_f2",
        "heightPct": 79.35,
        "offsetX": 1.24
      }
    ],
    "seated_twist|seated_twist_mid": [
      {
        "key": "mci_seated_twist_mid__seated_twist_f2",
        "heightPct": 79.35,
        "offsetX": 1.24
      },
      {
        "key": "mci_seated_twist_mid__seated_twist_f1",
        "heightPct": 79.19,
        "offsetX": 1.71
      }
    ],
    "warrior_mid|warrior_s2": [
      {
        "key": "mci_warrior_mid__warrior_s2_f1",
        "heightPct": 82.03,
        "offsetX": 0.01
      },
      {
        "key": "mci_warrior_mid__warrior_s2_f2",
        "heightPct": 82.95,
        "offsetX": -0.12
      },
      {
        "key": "mci_warrior_mid__warrior_s2_f3",
        "heightPct": 83.82,
        "offsetX": -0.11
      }
    ],
    "warrior_s2|warrior_mid": [
      {
        "key": "mci_warrior_mid__warrior_s2_f3",
        "heightPct": 83.82,
        "offsetX": -0.11
      },
      {
        "key": "mci_warrior_mid__warrior_s2_f2",
        "heightPct": 82.95,
        "offsetX": -0.12
      },
      {
        "key": "mci_warrior_mid__warrior_s2_f1",
        "heightPct": 82.03,
        "offsetX": 0.01
      }
    ],
    "warrior_prep|warrior_s1": [
      {
        "key": "mci_warrior_prep__warrior_s1_f1",
        "heightPct": 82.88,
        "offsetX": -0.02
      },
      {
        "key": "mci_warrior_prep__warrior_s1_f2",
        "heightPct": 82.37,
        "offsetX": -0.09
      }
    ],
    "warrior_s1|warrior_prep": [
      {
        "key": "mci_warrior_prep__warrior_s1_f2",
        "heightPct": 82.37,
        "offsetX": -0.09
      },
      {
        "key": "mci_warrior_prep__warrior_s1_f1",
        "heightPct": 82.88,
        "offsetX": -0.02
      }
    ],
    "warrior_s3|warrior_flow": [
      {
        "key": "mci_warrior_s3__warrior_flow_f1",
        "heightPct": 78.79,
        "offsetX": 0.03
      },
      {
        "key": "mci_warrior_s3__warrior_flow_f2",
        "heightPct": 78.74,
        "offsetX": 0.16
      },
      {
        "key": "mci_warrior_s3__warrior_flow_f3",
        "heightPct": 78.52,
        "offsetX": 0.19
      }
    ],
    "warrior_flow|warrior_s3": [
      {
        "key": "mci_warrior_s3__warrior_flow_f3",
        "heightPct": 78.52,
        "offsetX": 0.19
      },
      {
        "key": "mci_warrior_s3__warrior_flow_f2",
        "heightPct": 78.74,
        "offsetX": 0.16
      },
      {
        "key": "mci_warrior_s3__warrior_flow_f1",
        "heightPct": 78.79,
        "offsetX": 0.03
      }
    ],
    "pigeon_q1|pigeon_mid": [
      {
        "key": "mci_pigeon_q1__pigeon_mid_f1",
        "heightPct": 89.52,
        "offsetX": -5.15
      },
      {
        "key": "mci_pigeon_q1__pigeon_mid_f2",
        "heightPct": 89.52,
        "offsetX": -4.46
      },
      {
        "key": "mci_pigeon_q1__pigeon_mid_f3",
        "heightPct": 89.52,
        "offsetX": -4.39
      }
    ],
    "pigeon_mid|pigeon_q1": [
      {
        "key": "mci_pigeon_q1__pigeon_mid_f3",
        "heightPct": 89.52,
        "offsetX": -4.39
      },
      {
        "key": "mci_pigeon_q1__pigeon_mid_f2",
        "heightPct": 89.52,
        "offsetX": -4.46
      },
      {
        "key": "mci_pigeon_q1__pigeon_mid_f1",
        "heightPct": 89.52,
        "offsetX": -5.15
      }
    ],
    "pigeon_mid|pigeon_q3": [
      {
        "key": "mci_pigeon_mid__pigeon_q3_f1",
        "heightPct": 89.52,
        "offsetX": -4.39
      },
      {
        "key": "mci_pigeon_mid__pigeon_q3_f2",
        "heightPct": 89.52,
        "offsetX": -4.47
      },
      {
        "key": "mci_pigeon_mid__pigeon_q3_f3",
        "heightPct": 89.52,
        "offsetX": -5.19
      }
    ],
    "pigeon_q3|pigeon_mid": [
      {
        "key": "mci_pigeon_mid__pigeon_q3_f3",
        "heightPct": 89.52,
        "offsetX": -5.19
      },
      {
        "key": "mci_pigeon_mid__pigeon_q3_f2",
        "heightPct": 89.52,
        "offsetX": -4.47
      },
      {
        "key": "mci_pigeon_mid__pigeon_q3_f1",
        "heightPct": 89.52,
        "offsetX": -4.39
      }
    ],
    "cat_mid|cat_cow_q1": [
      {
        "key": "mci_cat_mid__cat_cow_q1_f1",
        "heightPct": 61.5,
        "offsetX": 1.25
      },
      {
        "key": "mci_cat_mid__cat_cow_q1_f2",
        "heightPct": 63.12,
        "offsetX": 2.83
      },
      {
        "key": "mci_cat_mid__cat_cow_q1_f3",
        "heightPct": 64.8,
        "offsetX": 3.43
      }
    ],
    "cat_cow_q1|cat_mid": [
      {
        "key": "mci_cat_mid__cat_cow_q1_f3",
        "heightPct": 64.8,
        "offsetX": 3.43
      },
      {
        "key": "mci_cat_mid__cat_cow_q1_f2",
        "heightPct": 63.12,
        "offsetX": 2.83
      },
      {
        "key": "mci_cat_mid__cat_cow_q1_f1",
        "heightPct": 61.5,
        "offsetX": 1.25
      }
    ],
    "cat_round_q1|cat_round_q3": [
      {
        "key": "mci_cat_round_q1__cat_round_q3_f1",
        "heightPct": 61.53,
        "offsetX": 1.14
      },
      {
        "key": "mci_cat_round_q1__cat_round_q3_f2",
        "heightPct": 62.85,
        "offsetX": 0.73
      },
      {
        "key": "mci_cat_round_q1__cat_round_q3_f3",
        "heightPct": 63.49,
        "offsetX": 1.03
      }
    ],
    "cat_round_q3|cat_round_q1": [
      {
        "key": "mci_cat_round_q1__cat_round_q3_f3",
        "heightPct": 63.49,
        "offsetX": 1.03
      },
      {
        "key": "mci_cat_round_q1__cat_round_q3_f2",
        "heightPct": 62.85,
        "offsetX": 0.73
      },
      {
        "key": "mci_cat_round_q1__cat_round_q3_f1",
        "heightPct": 61.53,
        "offsetX": 1.14
      }
    ],
    "cat_round_q3|cat_round": [
      {
        "key": "mci_cat_round_q3__cat_round_f1",
        "heightPct": 59.03,
        "offsetX": 2.57
      },
      {
        "key": "mci_cat_round_q3__cat_round_f2",
        "heightPct": 54.82,
        "offsetX": 3.39
      },
      {
        "key": "mci_cat_round_q3__cat_round_f3",
        "heightPct": 51.53,
        "offsetX": 0.57
      }
    ],
    "cat_round|cat_round_q3": [
      {
        "key": "mci_cat_round_q3__cat_round_f3",
        "heightPct": 51.53,
        "offsetX": 0.57
      },
      {
        "key": "mci_cat_round_q3__cat_round_f2",
        "heightPct": 54.82,
        "offsetX": 3.39
      },
      {
        "key": "mci_cat_round_q3__cat_round_f1",
        "heightPct": 59.03,
        "offsetX": 2.57
      }
    ],
    "ankle_up|ankle_up_out": [
      {
        "key": "mci_ankle_up__ankle_up_out_f1",
        "heightPct": 89.25,
        "offsetX": 0.66
      },
      {
        "key": "mci_ankle_up__ankle_up_out_f2",
        "heightPct": 89.22,
        "offsetX": 1.31
      },
      {
        "key": "mci_ankle_up__ankle_up_out_f3",
        "heightPct": 89.19,
        "offsetX": -0.37
      }
    ],
    "ankle_up_out|ankle_up": [
      {
        "key": "mci_ankle_up__ankle_up_out_f3",
        "heightPct": 89.19,
        "offsetX": -0.37
      },
      {
        "key": "mci_ankle_up__ankle_up_out_f2",
        "heightPct": 89.22,
        "offsetX": 1.31
      },
      {
        "key": "mci_ankle_up__ankle_up_out_f1",
        "heightPct": 89.25,
        "offsetX": 0.66
      }
    ],
    "ankle_up_out|ankle_out": [
      {
        "key": "mci_ankle_up_out__ankle_out_f1",
        "heightPct": 89.74,
        "offsetX": -1.9
      },
      {
        "key": "mci_ankle_up_out__ankle_out_f2",
        "heightPct": 89.77,
        "offsetX": -1.44
      },
      {
        "key": "mci_ankle_up_out__ankle_out_f3",
        "heightPct": 89.8,
        "offsetX": -3.38
      }
    ],
    "ankle_out|ankle_up_out": [
      {
        "key": "mci_ankle_up_out__ankle_out_f3",
        "heightPct": 89.8,
        "offsetX": -3.38
      },
      {
        "key": "mci_ankle_up_out__ankle_out_f2",
        "heightPct": 89.77,
        "offsetX": -1.44
      },
      {
        "key": "mci_ankle_up_out__ankle_out_f1",
        "heightPct": 89.74,
        "offsetX": -1.9
      }
    ],
    "ankle_out|ankle_out_down": [
      {
        "key": "mci_ankle_out__ankle_out_down_f1",
        "heightPct": 89.83,
        "offsetX": -4.09
      },
      {
        "key": "mci_ankle_out__ankle_out_down_f2",
        "heightPct": 89.83,
        "offsetX": -3.33
      },
      {
        "key": "mci_ankle_out__ankle_out_down_f3",
        "heightPct": 89.83,
        "offsetX": -2.87
      }
    ],
    "ankle_out_down|ankle_out": [
      {
        "key": "mci_ankle_out__ankle_out_down_f3",
        "heightPct": 89.83,
        "offsetX": -2.87
      },
      {
        "key": "mci_ankle_out__ankle_out_down_f2",
        "heightPct": 89.83,
        "offsetX": -3.33
      },
      {
        "key": "mci_ankle_out__ankle_out_down_f1",
        "heightPct": 89.83,
        "offsetX": -4.09
      }
    ],
    "ankle_out_down|ankle_circle": [
      {
        "key": "mci_ankle_out_down__ankle_circle_f1",
        "heightPct": 89.55,
        "offsetX": -1.68
      },
      {
        "key": "mci_ankle_out_down__ankle_circle_f2",
        "heightPct": 89.83,
        "offsetX": -1.21
      },
      {
        "key": "mci_ankle_out_down__ankle_circle_f3",
        "heightPct": 89.55,
        "offsetX": -1.18
      }
    ],
    "ankle_circle|ankle_out_down": [
      {
        "key": "mci_ankle_out_down__ankle_circle_f3",
        "heightPct": 89.55,
        "offsetX": -1.18
      },
      {
        "key": "mci_ankle_out_down__ankle_circle_f2",
        "heightPct": 89.83,
        "offsetX": -1.21
      },
      {
        "key": "mci_ankle_out_down__ankle_circle_f1",
        "heightPct": 89.55,
        "offsetX": -1.68
      }
    ],
    "ankle_down_in|ankle_in": [
      {
        "key": "mci_ankle_down_in__ankle_in_f1",
        "heightPct": 89.83,
        "offsetX": -1.66
      },
      {
        "key": "mci_ankle_down_in__ankle_in_f2",
        "heightPct": 89.83,
        "offsetX": -2.17
      },
      {
        "key": "mci_ankle_down_in__ankle_in_f3",
        "heightPct": 89.83,
        "offsetX": -4
      }
    ],
    "ankle_in|ankle_down_in": [
      {
        "key": "mci_ankle_down_in__ankle_in_f3",
        "heightPct": 89.83,
        "offsetX": -4
      },
      {
        "key": "mci_ankle_down_in__ankle_in_f2",
        "heightPct": 89.83,
        "offsetX": -2.17
      },
      {
        "key": "mci_ankle_down_in__ankle_in_f1",
        "heightPct": 89.83,
        "offsetX": -1.66
      }
    ],
    "ankle_in|ankle_in_up": [
      {
        "key": "mci_ankle_in__ankle_in_up_f1",
        "heightPct": 89.55,
        "offsetX": -4.72
      },
      {
        "key": "mci_ankle_in__ankle_in_up_f2",
        "heightPct": 89.83,
        "offsetX": -2.94
      },
      {
        "key": "mci_ankle_in__ankle_in_up_f3",
        "heightPct": 89.83,
        "offsetX": -2.14
      }
    ],
    "ankle_in_up|ankle_in": [
      {
        "key": "mci_ankle_in__ankle_in_up_f3",
        "heightPct": 89.83,
        "offsetX": -2.14
      },
      {
        "key": "mci_ankle_in__ankle_in_up_f2",
        "heightPct": 89.83,
        "offsetX": -2.94
      },
      {
        "key": "mci_ankle_in__ankle_in_up_f1",
        "heightPct": 89.55,
        "offsetX": -4.72
      }
    ],
    "ankle_in_up|ankle_up": [
      {
        "key": "mci_ankle_in_up__ankle_up_f1",
        "heightPct": 89.83,
        "offsetX": -0.68
      },
      {
        "key": "mci_ankle_in_up__ankle_up_f2",
        "heightPct": 89.83,
        "offsetX": -0.13
      },
      {
        "key": "mci_ankle_in_up__ankle_up_f3",
        "heightPct": 89.83,
        "offsetX": -0.04
      }
    ],
    "ankle_up|ankle_in_up": [
      {
        "key": "mci_ankle_in_up__ankle_up_f3",
        "heightPct": 89.83,
        "offsetX": -0.04
      },
      {
        "key": "mci_ankle_in_up__ankle_up_f2",
        "heightPct": 89.83,
        "offsetX": -0.13
      },
      {
        "key": "mci_ankle_in_up__ankle_up_f1",
        "heightPct": 89.83,
        "offsetX": -0.68
      }
    ],
    "neck_diagonal_q1|neck_diagonal_mid": [
      {
        "key": "mci_neck_diagonal_q1__neck_diagonal_mid_f1",
        "heightPct": 87.67,
        "offsetX": 2.69
      },
      {
        "key": "mci_neck_diagonal_q1__neck_diagonal_mid_f2",
        "heightPct": 88.08,
        "offsetX": 2.8
      },
      {
        "key": "mci_neck_diagonal_q1__neck_diagonal_mid_f3",
        "heightPct": 87.92,
        "offsetX": 2.86
      }
    ],
    "neck_diagonal_mid|neck_diagonal_q1": [
      {
        "key": "mci_neck_diagonal_q1__neck_diagonal_mid_f3",
        "heightPct": 87.92,
        "offsetX": 2.86
      },
      {
        "key": "mci_neck_diagonal_q1__neck_diagonal_mid_f2",
        "heightPct": 88.08,
        "offsetX": 2.8
      },
      {
        "key": "mci_neck_diagonal_q1__neck_diagonal_mid_f1",
        "heightPct": 87.67,
        "offsetX": 2.69
      }
    ],
    "shoulder_open_p1|shoulder_open_q1": [
      {
        "key": "mci_shoulder_open_p1__shoulder_open_q1_f1",
        "heightPct": 89.55,
        "offsetX": 0.2
      },
      {
        "key": "mci_shoulder_open_p1__shoulder_open_q1_f2",
        "heightPct": 89.83,
        "offsetX": 0.18
      },
      {
        "key": "mci_shoulder_open_p1__shoulder_open_q1_f3",
        "heightPct": 89.55,
        "offsetX": 0.05
      }
    ],
    "shoulder_open_q1|shoulder_open_p1": [
      {
        "key": "mci_shoulder_open_p1__shoulder_open_q1_f3",
        "heightPct": 89.55,
        "offsetX": 0.05
      },
      {
        "key": "mci_shoulder_open_p1__shoulder_open_q1_f2",
        "heightPct": 89.83,
        "offsetX": 0.18
      },
      {
        "key": "mci_shoulder_open_p1__shoulder_open_q1_f1",
        "heightPct": 89.55,
        "offsetX": 0.2
      }
    ],
    "shoulder_open_q1|shoulder_open_q3": [
      {
        "key": "mci_shoulder_open_q1__shoulder_open_q3_f1",
        "heightPct": 89.28,
        "offsetX": 0.05
      },
      {
        "key": "mci_shoulder_open_q1__shoulder_open_q3_f2",
        "heightPct": 89.55,
        "offsetX": 0.08
      },
      {
        "key": "mci_shoulder_open_q1__shoulder_open_q3_f3",
        "heightPct": 89.28,
        "offsetX": -0.01
      }
    ],
    "shoulder_open_q3|shoulder_open_q1": [
      {
        "key": "mci_shoulder_open_q1__shoulder_open_q3_f3",
        "heightPct": 89.28,
        "offsetX": -0.01
      },
      {
        "key": "mci_shoulder_open_q1__shoulder_open_q3_f2",
        "heightPct": 89.55,
        "offsetX": 0.08
      },
      {
        "key": "mci_shoulder_open_q1__shoulder_open_q3_f1",
        "heightPct": 89.28,
        "offsetX": 0.05
      }
    ],
    "neutral|arm_cross_p1": [
      {
        "key": "mci_neutral__arm_cross_p1_f1",
        "heightPct": 85.83,
        "offsetX": -1.05
      },
      {
        "key": "mci_neutral__arm_cross_p1_f2",
        "heightPct": 85.83,
        "offsetX": -2.1
      },
      {
        "key": "mci_neutral__arm_cross_p1_f3",
        "heightPct": 85.83,
        "offsetX": -2.05
      }
    ],
    "arm_cross_p1|neutral": [
      {
        "key": "mci_neutral__arm_cross_p1_f3",
        "heightPct": 85.83,
        "offsetX": -2.05
      },
      {
        "key": "mci_neutral__arm_cross_p1_f2",
        "heightPct": 85.83,
        "offsetX": -2.1
      },
      {
        "key": "mci_neutral__arm_cross_p1_f1",
        "heightPct": 85.83,
        "offsetX": -1.05
      }
    ],
    "arm_cross_p1|arm_cross_q1": [
      {
        "key": "mci_arm_cross_p1__arm_cross_q1_f1",
        "heightPct": 85.55,
        "offsetX": -1.15
      },
      {
        "key": "mci_arm_cross_p1__arm_cross_q1_f2",
        "heightPct": 85.83,
        "offsetX": -0.64
      },
      {
        "key": "mci_arm_cross_p1__arm_cross_q1_f3",
        "heightPct": 85.55,
        "offsetX": -0.81
      }
    ],
    "arm_cross_q1|arm_cross_p1": [
      {
        "key": "mci_arm_cross_p1__arm_cross_q1_f3",
        "heightPct": 85.55,
        "offsetX": -0.81
      },
      {
        "key": "mci_arm_cross_p1__arm_cross_q1_f2",
        "heightPct": 85.83,
        "offsetX": -0.64
      },
      {
        "key": "mci_arm_cross_p1__arm_cross_q1_f1",
        "heightPct": 85.55,
        "offsetX": -1.15
      }
    ],
    "arm_cross_q1|arm_cross_mid": [
      {
        "key": "mci_arm_cross_q1__arm_cross_mid_f1",
        "heightPct": 85.55,
        "offsetX": 1.27
      },
      {
        "key": "mci_arm_cross_q1__arm_cross_mid_f2",
        "heightPct": 85.83,
        "offsetX": 2.95
      },
      {
        "key": "mci_arm_cross_q1__arm_cross_mid_f3",
        "heightPct": 85.55,
        "offsetX": 4.38
      }
    ],
    "arm_cross_mid|arm_cross_q1": [
      {
        "key": "mci_arm_cross_q1__arm_cross_mid_f3",
        "heightPct": 85.55,
        "offsetX": 4.38
      },
      {
        "key": "mci_arm_cross_q1__arm_cross_mid_f2",
        "heightPct": 85.83,
        "offsetX": 2.95
      },
      {
        "key": "mci_arm_cross_q1__arm_cross_mid_f1",
        "heightPct": 85.55,
        "offsetX": 1.27
      }
    ],
    "arms_q1|arms_mid": [
      {
        "key": "mci_arms_q1__arms_mid_f1",
        "heightPct": 83.9,
        "offsetX": 0.1
      },
      {
        "key": "mci_arms_q1__arms_mid_f2",
        "heightPct": 84.56,
        "offsetX": 0.05
      },
      {
        "key": "mci_arms_q1__arms_mid_f3",
        "heightPct": 83.58,
        "offsetX": 0.06
      }
    ],
    "arms_mid|arms_q1": [
      {
        "key": "mci_arms_q1__arms_mid_f3",
        "heightPct": 83.58,
        "offsetX": 0.06
      },
      {
        "key": "mci_arms_q1__arms_mid_f2",
        "heightPct": 84.56,
        "offsetX": 0.05
      },
      {
        "key": "mci_arms_q1__arms_mid_f1",
        "heightPct": 83.9,
        "offsetX": 0.1
      }
    ],
    "arms_mid|arms_p2": [
      {
        "key": "mci_arms_mid__arms_p2_f1",
        "heightPct": 83.55,
        "offsetX": 0.06
      },
      {
        "key": "mci_arms_mid__arms_p2_f2",
        "heightPct": 84.75,
        "offsetX": -0.09
      },
      {
        "key": "mci_arms_mid__arms_p2_f3",
        "heightPct": 85.89,
        "offsetX": -0.07
      }
    ],
    "arms_p2|arms_mid": [
      {
        "key": "mci_arms_mid__arms_p2_f3",
        "heightPct": 85.89,
        "offsetX": -0.07
      },
      {
        "key": "mci_arms_mid__arms_p2_f2",
        "heightPct": 84.75,
        "offsetX": -0.09
      },
      {
        "key": "mci_arms_mid__arms_p2_f1",
        "heightPct": 83.55,
        "offsetX": 0.06
      }
    ],
    "arms_q3|tricep_prep": [
      {
        "key": "mci_arms_q3__tricep_prep_f1",
        "heightPct": 86.68,
        "offsetX": 0.07
      },
      {
        "key": "mci_arms_q3__tricep_prep_f2",
        "heightPct": 90.49,
        "offsetX": -0.06
      },
      {
        "key": "mci_arms_q3__tricep_prep_f3",
        "heightPct": 84.78,
        "offsetX": -0.05
      }
    ],
    "tricep_prep|arms_q3": [
      {
        "key": "mci_arms_q3__tricep_prep_f3",
        "heightPct": 84.78,
        "offsetX": -0.05
      },
      {
        "key": "mci_arms_q3__tricep_prep_f2",
        "heightPct": 90.49,
        "offsetX": -0.06
      },
      {
        "key": "mci_arms_q3__tricep_prep_f1",
        "heightPct": 86.68,
        "offsetX": 0.07
      }
    ],
    "char315|chest_clasp_p1": [
      {
        "key": "mci_char315__chest_clasp_p1_f1",
        "heightPct": 85.55,
        "offsetX": -0.33
      },
      {
        "key": "mci_char315__chest_clasp_p1_f2",
        "heightPct": 85.83,
        "offsetX": -0.86
      },
      {
        "key": "mci_char315__chest_clasp_p1_f3",
        "heightPct": 85.55,
        "offsetX": -1.01
      }
    ],
    "chest_clasp_p1|char315": [
      {
        "key": "mci_char315__chest_clasp_p1_f3",
        "heightPct": 85.55,
        "offsetX": -1.01
      },
      {
        "key": "mci_char315__chest_clasp_p1_f2",
        "heightPct": 85.83,
        "offsetX": -0.86
      },
      {
        "key": "mci_char315__chest_clasp_p1_f1",
        "heightPct": 85.55,
        "offsetX": -0.33
      }
    ],
    "chest_clasp_p1|chest_clasp_q1": [
      {
        "key": "mci_chest_clasp_p1__chest_clasp_q1_f1",
        "heightPct": 85.28,
        "offsetX": -0.98
      },
      {
        "key": "mci_chest_clasp_p1__chest_clasp_q1_f2",
        "heightPct": 85.28,
        "offsetX": -0.5
      },
      {
        "key": "mci_chest_clasp_p1__chest_clasp_q1_f3",
        "heightPct": 85.55,
        "offsetX": -0.09
      }
    ],
    "chest_clasp_q1|chest_clasp_p1": [
      {
        "key": "mci_chest_clasp_p1__chest_clasp_q1_f3",
        "heightPct": 85.55,
        "offsetX": -0.09
      },
      {
        "key": "mci_chest_clasp_p1__chest_clasp_q1_f2",
        "heightPct": 85.28,
        "offsetX": -0.5
      },
      {
        "key": "mci_chest_clasp_p1__chest_clasp_q1_f1",
        "heightPct": 85.28,
        "offsetX": -0.98
      }
    ],
    "chest_clasp_q1|chest_clasp_q3": [
      {
        "key": "mci_chest_clasp_q1__chest_clasp_q3_f1",
        "heightPct": 85.28,
        "offsetX": 1.05
      },
      {
        "key": "mci_chest_clasp_q1__chest_clasp_q3_f2",
        "heightPct": 85.83,
        "offsetX": 2.16
      },
      {
        "key": "mci_chest_clasp_q1__chest_clasp_q3_f3",
        "heightPct": 85.55,
        "offsetX": 3.65
      }
    ],
    "chest_clasp_q3|chest_clasp_q1": [
      {
        "key": "mci_chest_clasp_q1__chest_clasp_q3_f3",
        "heightPct": 85.55,
        "offsetX": 3.65
      },
      {
        "key": "mci_chest_clasp_q1__chest_clasp_q3_f2",
        "heightPct": 85.83,
        "offsetX": 2.16
      },
      {
        "key": "mci_chest_clasp_q1__chest_clasp_q3_f1",
        "heightPct": 85.28,
        "offsetX": 1.05
      }
    ],
    "arms_q3|standing_reach": [
      {
        "key": "mci_arms_q3__standing_reach_f1",
        "heightPct": 89.11,
        "offsetX": 0.04
      },
      {
        "key": "mci_arms_q3__standing_reach_f2",
        "heightPct": 91.21,
        "offsetX": 0.13
      },
      {
        "key": "mci_arms_q3__standing_reach_f3",
        "heightPct": 92.73,
        "offsetX": -0.06
      }
    ],
    "standing_reach|arms_q3": [
      {
        "key": "mci_arms_q3__standing_reach_f3",
        "heightPct": 92.73,
        "offsetX": -0.06
      },
      {
        "key": "mci_arms_q3__standing_reach_f2",
        "heightPct": 91.21,
        "offsetX": 0.13
      },
      {
        "key": "mci_arms_q3__standing_reach_f1",
        "heightPct": 89.11,
        "offsetX": 0.04
      }
    ],
    "seated_mat_prep|side_bend_p1": [
      {
        "key": "mci_seated_mat_prep__side_bend_p1_f1",
        "heightPct": 73.2,
        "offsetX": -1.18
      },
      {
        "key": "mci_seated_mat_prep__side_bend_p1_f2",
        "heightPct": 74.36,
        "offsetX": 0.06
      },
      {
        "key": "mci_seated_mat_prep__side_bend_p1_f3",
        "heightPct": 73.42,
        "offsetX": 3.58
      }
    ],
    "side_bend_p1|seated_mat_prep": [
      {
        "key": "mci_seated_mat_prep__side_bend_p1_f3",
        "heightPct": 73.42,
        "offsetX": 3.58
      },
      {
        "key": "mci_seated_mat_prep__side_bend_p1_f2",
        "heightPct": 74.36,
        "offsetX": 0.06
      },
      {
        "key": "mci_seated_mat_prep__side_bend_p1_f1",
        "heightPct": 73.2,
        "offsetX": -1.18
      }
    ],
    "side_bend_q1|side_bend_mid": [
      {
        "key": "mci_side_bend_q1__side_bend_mid_f1",
        "heightPct": 80.77,
        "offsetX": 6.81
      },
      {
        "key": "mci_side_bend_q1__side_bend_mid_f2",
        "heightPct": 87.83,
        "offsetX": 3.48
      },
      {
        "key": "mci_side_bend_q1__side_bend_mid_f3",
        "heightPct": 90.54,
        "offsetX": 0.64
      }
    ],
    "side_bend_mid|side_bend_q1": [
      {
        "key": "mci_side_bend_q1__side_bend_mid_f3",
        "heightPct": 90.54,
        "offsetX": 0.64
      },
      {
        "key": "mci_side_bend_q1__side_bend_mid_f2",
        "heightPct": 87.83,
        "offsetX": 3.48
      },
      {
        "key": "mci_side_bend_q1__side_bend_mid_f1",
        "heightPct": 80.77,
        "offsetX": 6.81
      }
    ],
    "side_bend_mid|side_bend_q3": [
      {
        "key": "mci_side_bend_mid__side_bend_q3_f1",
        "heightPct": 89.87,
        "offsetX": -1.45
      },
      {
        "key": "mci_side_bend_mid__side_bend_q3_f2",
        "heightPct": 87.19,
        "offsetX": -2.99
      },
      {
        "key": "mci_side_bend_mid__side_bend_q3_f3",
        "heightPct": 83.9,
        "offsetX": -3.23
      }
    ],
    "side_bend_q3|side_bend_mid": [
      {
        "key": "mci_side_bend_mid__side_bend_q3_f3",
        "heightPct": 83.9,
        "offsetX": -3.23
      },
      {
        "key": "mci_side_bend_mid__side_bend_q3_f2",
        "heightPct": 87.19,
        "offsetX": -2.99
      },
      {
        "key": "mci_side_bend_mid__side_bend_q3_f1",
        "heightPct": 89.87,
        "offsetX": -1.45
      }
    ],
    "side_bend_q3|side_bend_seated": [
      {
        "key": "mci_side_bend_q3__side_bend_seated_f1",
        "heightPct": 79.45,
        "offsetX": -4.23
      },
      {
        "key": "mci_side_bend_q3__side_bend_seated_f2",
        "heightPct": 77.57,
        "offsetX": -4.59
      },
      {
        "key": "mci_side_bend_q3__side_bend_seated_f3",
        "heightPct": 75.2,
        "offsetX": -4.88
      }
    ],
    "side_bend_seated|side_bend_q3": [
      {
        "key": "mci_side_bend_q3__side_bend_seated_f3",
        "heightPct": 75.2,
        "offsetX": -4.88
      },
      {
        "key": "mci_side_bend_q3__side_bend_seated_f2",
        "heightPct": 77.57,
        "offsetX": -4.59
      },
      {
        "key": "mci_side_bend_q3__side_bend_seated_f1",
        "heightPct": 79.45,
        "offsetX": -4.23
      }
    ],
    "seated_mat_prep|seated_twist_p1": [
      {
        "key": "mci_seated_mat_prep__seated_twist_p1_f1",
        "heightPct": 78.55,
        "offsetX": 0.21
      },
      {
        "key": "mci_seated_mat_prep__seated_twist_p1_f2",
        "heightPct": 78.55,
        "offsetX": 0.1
      },
      {
        "key": "mci_seated_mat_prep__seated_twist_p1_f3",
        "heightPct": 78.28,
        "offsetX": 0.27
      }
    ],
    "seated_twist_p1|seated_mat_prep": [
      {
        "key": "mci_seated_mat_prep__seated_twist_p1_f3",
        "heightPct": 78.28,
        "offsetX": 0.27
      },
      {
        "key": "mci_seated_mat_prep__seated_twist_p1_f2",
        "heightPct": 78.55,
        "offsetX": 0.1
      },
      {
        "key": "mci_seated_mat_prep__seated_twist_p1_f1",
        "heightPct": 78.55,
        "offsetX": 0.21
      }
    ],
    "seated_twist_p1|seated_twist_mid": [
      {
        "key": "mci_seated_twist_p1__seated_twist_mid_f1",
        "heightPct": 78.96,
        "offsetX": 0.41
      },
      {
        "key": "mci_seated_twist_p1__seated_twist_mid_f2",
        "heightPct": 79.36,
        "offsetX": 0.14
      },
      {
        "key": "mci_seated_twist_p1__seated_twist_mid_f3",
        "heightPct": 79.49,
        "offsetX": -0.16
      }
    ],
    "seated_twist_mid|seated_twist_p1": [
      {
        "key": "mci_seated_twist_p1__seated_twist_mid_f3",
        "heightPct": 79.49,
        "offsetX": -0.16
      },
      {
        "key": "mci_seated_twist_p1__seated_twist_mid_f2",
        "heightPct": 79.36,
        "offsetX": 0.14
      },
      {
        "key": "mci_seated_twist_p1__seated_twist_mid_f1",
        "heightPct": 78.96,
        "offsetX": 0.41
      }
    ],
    "child_prep|child_pose_p1": [
      {
        "key": "mci_child_prep__child_pose_p1_f1",
        "heightPct": 74.73,
        "offsetX": 0.19
      },
      {
        "key": "mci_child_prep__child_pose_p1_f2",
        "heightPct": 72.56,
        "offsetX": 0.27
      },
      {
        "key": "mci_child_prep__child_pose_p1_f3",
        "heightPct": 69.7,
        "offsetX": 0.47
      }
    ],
    "child_pose_p1|child_prep": [
      {
        "key": "mci_child_prep__child_pose_p1_f3",
        "heightPct": 69.7,
        "offsetX": 0.47
      },
      {
        "key": "mci_child_prep__child_pose_p1_f2",
        "heightPct": 72.56,
        "offsetX": 0.27
      },
      {
        "key": "mci_child_prep__child_pose_p1_f1",
        "heightPct": 74.73,
        "offsetX": 0.19
      }
    ],
    "child_pose_p1|child_pose_q1": [
      {
        "key": "mci_child_pose_p1__child_pose_q1_f1",
        "heightPct": 66.62,
        "offsetX": -1.57
      },
      {
        "key": "mci_child_pose_p1__child_pose_q1_f2",
        "heightPct": 68.93,
        "offsetX": -2.88
      },
      {
        "key": "mci_child_pose_p1__child_pose_q1_f3",
        "heightPct": 64.44,
        "offsetX": -1.06
      }
    ],
    "child_pose_q1|child_pose_p1": [
      {
        "key": "mci_child_pose_p1__child_pose_q1_f3",
        "heightPct": 64.44,
        "offsetX": -1.06
      },
      {
        "key": "mci_child_pose_p1__child_pose_q1_f2",
        "heightPct": 68.93,
        "offsetX": -2.88
      },
      {
        "key": "mci_child_pose_p1__child_pose_q1_f1",
        "heightPct": 66.62,
        "offsetX": -1.57
      }
    ],
    "child_pose_q1|child_pose_p2": [
      {
        "key": "mci_child_pose_q1__child_pose_p2_f1",
        "heightPct": 61.51,
        "offsetX": -1.3
      },
      {
        "key": "mci_child_pose_q1__child_pose_p2_f2",
        "heightPct": 63.52,
        "offsetX": -3.12
      },
      {
        "key": "mci_child_pose_q1__child_pose_p2_f3",
        "heightPct": 56.22,
        "offsetX": -1.06
      }
    ],
    "child_pose_p2|child_pose_q1": [
      {
        "key": "mci_child_pose_q1__child_pose_p2_f3",
        "heightPct": 56.22,
        "offsetX": -1.06
      },
      {
        "key": "mci_child_pose_q1__child_pose_p2_f2",
        "heightPct": 63.52,
        "offsetX": -3.12
      },
      {
        "key": "mci_child_pose_q1__child_pose_p2_f1",
        "heightPct": 61.51,
        "offsetX": -1.3
      }
    ],
    "child_pose_p2|child_pose_mid": [
      {
        "key": "mci_child_pose_p2__child_pose_mid_f1",
        "heightPct": 51.99,
        "offsetX": -0.98
      },
      {
        "key": "mci_child_pose_p2__child_pose_mid_f2",
        "heightPct": 52.71,
        "offsetX": -1.14
      },
      {
        "key": "mci_child_pose_p2__child_pose_mid_f3",
        "heightPct": 48.36,
        "offsetX": -0.57
      }
    ],
    "child_pose_mid|child_pose_p2": [
      {
        "key": "mci_child_pose_p2__child_pose_mid_f3",
        "heightPct": 48.36,
        "offsetX": -0.57
      },
      {
        "key": "mci_child_pose_p2__child_pose_mid_f2",
        "heightPct": 52.71,
        "offsetX": -1.14
      },
      {
        "key": "mci_child_pose_p2__child_pose_mid_f1",
        "heightPct": 51.99,
        "offsetX": -0.98
      }
    ],
    "child_pose_mid|child_pose_q3": [
      {
        "key": "mci_child_pose_mid__child_pose_q3_f1",
        "heightPct": 40.4,
        "offsetX": -0.42
      },
      {
        "key": "mci_child_pose_mid__child_pose_q3_f2",
        "heightPct": 36.26,
        "offsetX": -0.94
      },
      {
        "key": "mci_child_pose_mid__child_pose_q3_f3",
        "heightPct": 35.29,
        "offsetX": -0.2
      }
    ],
    "child_pose_q3|child_pose_mid": [
      {
        "key": "mci_child_pose_mid__child_pose_q3_f3",
        "heightPct": 35.29,
        "offsetX": -0.2
      },
      {
        "key": "mci_child_pose_mid__child_pose_q3_f2",
        "heightPct": 36.26,
        "offsetX": -0.94
      },
      {
        "key": "mci_child_pose_mid__child_pose_q3_f1",
        "heightPct": 40.4,
        "offsetX": -0.42
      }
    ],
    "cobra_p1|cobra_q1": [
      {
        "key": "mci_cobra_p1__cobra_q1_f1",
        "heightPct": 40.16,
        "offsetX": 0.15
      },
      {
        "key": "mci_cobra_p1__cobra_q1_f2",
        "heightPct": 40.94,
        "offsetX": 0.2
      },
      {
        "key": "mci_cobra_p1__cobra_q1_f3",
        "heightPct": 41.64,
        "offsetX": 0.07
      }
    ],
    "cobra_q1|cobra_p1": [
      {
        "key": "mci_cobra_p1__cobra_q1_f3",
        "heightPct": 41.64,
        "offsetX": 0.07
      },
      {
        "key": "mci_cobra_p1__cobra_q1_f2",
        "heightPct": 40.94,
        "offsetX": 0.2
      },
      {
        "key": "mci_cobra_p1__cobra_q1_f1",
        "heightPct": 40.16,
        "offsetX": 0.15
      }
    ],
    "cobra_q1|cobra_mid": [
      {
        "key": "mci_cobra_q1__cobra_mid_f1",
        "heightPct": 46.1,
        "offsetX": 1.04
      },
      {
        "key": "mci_cobra_q1__cobra_mid_f2",
        "heightPct": 49.78,
        "offsetX": 2.15
      },
      {
        "key": "mci_cobra_q1__cobra_mid_f3",
        "heightPct": 53.56,
        "offsetX": 1.83
      }
    ],
    "cobra_mid|cobra_q1": [
      {
        "key": "mci_cobra_q1__cobra_mid_f3",
        "heightPct": 53.56,
        "offsetX": 1.83
      },
      {
        "key": "mci_cobra_q1__cobra_mid_f2",
        "heightPct": 49.78,
        "offsetX": 2.15
      },
      {
        "key": "mci_cobra_q1__cobra_mid_f1",
        "heightPct": 46.1,
        "offsetX": 1.04
      }
    ],
    "cobra_mid|cobra_q3": [
      {
        "key": "mci_cobra_mid__cobra_q3_f1",
        "heightPct": 59.49,
        "offsetX": 0.16
      },
      {
        "key": "mci_cobra_mid__cobra_q3_f2",
        "heightPct": 62.42,
        "offsetX": 0.03
      },
      {
        "key": "mci_cobra_mid__cobra_q3_f3",
        "heightPct": 64.57,
        "offsetX": 0.26
      }
    ],
    "cobra_q3|cobra_mid": [
      {
        "key": "mci_cobra_mid__cobra_q3_f3",
        "heightPct": 64.57,
        "offsetX": 0.26
      },
      {
        "key": "mci_cobra_mid__cobra_q3_f2",
        "heightPct": 62.42,
        "offsetX": 0.03
      },
      {
        "key": "mci_cobra_mid__cobra_q3_f1",
        "heightPct": 59.49,
        "offsetX": 0.16
      }
    ],
    "cobra_q3|cobra": [
      {
        "key": "mci_cobra_q3__cobra_f1",
        "heightPct": 66.2,
        "offsetX": -0.12
      },
      {
        "key": "mci_cobra_q3__cobra_f2",
        "heightPct": 65.4,
        "offsetX": -0.19
      },
      {
        "key": "mci_cobra_q3__cobra_f3",
        "heightPct": 64.17,
        "offsetX": 0.11
      }
    ],
    "cobra|cobra_q3": [
      {
        "key": "mci_cobra_q3__cobra_f3",
        "heightPct": 64.17,
        "offsetX": 0.11
      },
      {
        "key": "mci_cobra_q3__cobra_f2",
        "heightPct": 65.4,
        "offsetX": -0.19
      },
      {
        "key": "mci_cobra_q3__cobra_f1",
        "heightPct": 66.2,
        "offsetX": -0.12
      }
    ],
    "lunge_prep|hip_lunge_p1": [
      {
        "key": "mci_lunge_prep__hip_lunge_p1_f1",
        "heightPct": 86.61,
        "offsetX": 0.04
      },
      {
        "key": "mci_lunge_prep__hip_lunge_p1_f2",
        "heightPct": 84.35,
        "offsetX": 0.12
      },
      {
        "key": "mci_lunge_prep__hip_lunge_p1_f3",
        "heightPct": 82.28,
        "offsetX": 0.1
      }
    ],
    "hip_lunge_p1|lunge_prep": [
      {
        "key": "mci_lunge_prep__hip_lunge_p1_f3",
        "heightPct": 82.28,
        "offsetX": 0.1
      },
      {
        "key": "mci_lunge_prep__hip_lunge_p1_f2",
        "heightPct": 84.35,
        "offsetX": 0.12
      },
      {
        "key": "mci_lunge_prep__hip_lunge_p1_f1",
        "heightPct": 86.61,
        "offsetX": 0.04
      }
    ],
    "hip_lunge_q2|hip_lunge_q3": [
      {
        "key": "mci_hip_lunge_q2__hip_lunge_q3_f1",
        "heightPct": 74.6,
        "offsetX": 0.33
      },
      {
        "key": "mci_hip_lunge_q2__hip_lunge_q3_f2",
        "heightPct": 74.12,
        "offsetX": 0.38
      },
      {
        "key": "mci_hip_lunge_q2__hip_lunge_q3_f3",
        "heightPct": 72.76,
        "offsetX": 0.09
      }
    ],
    "hip_lunge_q3|hip_lunge_q2": [
      {
        "key": "mci_hip_lunge_q2__hip_lunge_q3_f3",
        "heightPct": 72.76,
        "offsetX": 0.09
      },
      {
        "key": "mci_hip_lunge_q2__hip_lunge_q3_f2",
        "heightPct": 74.12,
        "offsetX": 0.38
      },
      {
        "key": "mci_hip_lunge_q2__hip_lunge_q3_f1",
        "heightPct": 74.6,
        "offsetX": 0.33
      }
    ],
    "hip_lunge_q3|hip_lunge_mid": [
      {
        "key": "mci_hip_lunge_q3__hip_lunge_mid_f1",
        "heightPct": 72,
        "offsetX": 0.28
      },
      {
        "key": "mci_hip_lunge_q3__hip_lunge_mid_f2",
        "heightPct": 72.24,
        "offsetX": 0.69
      },
      {
        "key": "mci_hip_lunge_q3__hip_lunge_mid_f3",
        "heightPct": 71.11,
        "offsetX": 0.53
      }
    ],
    "hip_lunge_mid|hip_lunge_q3": [
      {
        "key": "mci_hip_lunge_q3__hip_lunge_mid_f3",
        "heightPct": 71.11,
        "offsetX": 0.53
      },
      {
        "key": "mci_hip_lunge_q3__hip_lunge_mid_f2",
        "heightPct": 72.24,
        "offsetX": 0.69
      },
      {
        "key": "mci_hip_lunge_q3__hip_lunge_mid_f1",
        "heightPct": 72,
        "offsetX": 0.28
      }
    ],
    "hip_lunge_mid|hip_lunge": [
      {
        "key": "mci_hip_lunge_mid__hip_lunge_f1",
        "heightPct": 70.71,
        "offsetX": 0.81
      },
      {
        "key": "mci_hip_lunge_mid__hip_lunge_f2",
        "heightPct": 71.12,
        "offsetX": 1.09
      },
      {
        "key": "mci_hip_lunge_mid__hip_lunge_f3",
        "heightPct": 69.79,
        "offsetX": 0.46
      }
    ],
    "hip_lunge|hip_lunge_mid": [
      {
        "key": "mci_hip_lunge_mid__hip_lunge_f3",
        "heightPct": 69.79,
        "offsetX": 0.46
      },
      {
        "key": "mci_hip_lunge_mid__hip_lunge_f2",
        "heightPct": 71.12,
        "offsetX": 1.09
      },
      {
        "key": "mci_hip_lunge_mid__hip_lunge_f1",
        "heightPct": 70.71,
        "offsetX": 0.81
      }
    ],
    "warrior_s1|warrior_q1": [
      {
        "key": "mci_warrior_s1__warrior_q1_f1",
        "heightPct": 82.31,
        "offsetX": 0.18
      },
      {
        "key": "mci_warrior_s1__warrior_q1_f2",
        "heightPct": 82.74,
        "offsetX": 0.06
      },
      {
        "key": "mci_warrior_s1__warrior_q1_f3",
        "heightPct": 82.84,
        "offsetX": 0.07
      }
    ],
    "warrior_q1|warrior_s1": [
      {
        "key": "mci_warrior_s1__warrior_q1_f3",
        "heightPct": 82.84,
        "offsetX": 0.07
      },
      {
        "key": "mci_warrior_s1__warrior_q1_f2",
        "heightPct": 82.74,
        "offsetX": 0.06
      },
      {
        "key": "mci_warrior_s1__warrior_q1_f1",
        "heightPct": 82.31,
        "offsetX": 0.18
      }
    ],
    "warrior_q1|warrior_mid": [
      {
        "key": "mci_warrior_q1__warrior_mid_f1",
        "heightPct": 82.76,
        "offsetX": -0.14
      },
      {
        "key": "mci_warrior_q1__warrior_mid_f2",
        "heightPct": 82.92,
        "offsetX": -0.04
      },
      {
        "key": "mci_warrior_q1__warrior_mid_f3",
        "heightPct": 81.82,
        "offsetX": 0.06
      }
    ],
    "warrior_mid|warrior_q1": [
      {
        "key": "mci_warrior_q1__warrior_mid_f3",
        "heightPct": 81.82,
        "offsetX": 0.06
      },
      {
        "key": "mci_warrior_q1__warrior_mid_f2",
        "heightPct": 82.92,
        "offsetX": -0.04
      },
      {
        "key": "mci_warrior_q1__warrior_mid_f1",
        "heightPct": 82.76,
        "offsetX": -0.14
      }
    ],
    "warrior_s2|warrior_s3": [
      {
        "key": "mci_warrior_s2__warrior_s3_f1",
        "heightPct": 78.6,
        "offsetX": -0.38
      },
      {
        "key": "mci_warrior_s2__warrior_s3_f2",
        "heightPct": 79.48,
        "offsetX": -0.19
      },
      {
        "key": "mci_warrior_s2__warrior_s3_f3",
        "heightPct": 78.67,
        "offsetX": -0.06
      }
    ],
    "warrior_s3|warrior_s2": [
      {
        "key": "mci_warrior_s2__warrior_s3_f3",
        "heightPct": 78.67,
        "offsetX": -0.06
      },
      {
        "key": "mci_warrior_s2__warrior_s3_f2",
        "heightPct": 79.48,
        "offsetX": -0.19
      },
      {
        "key": "mci_warrior_s2__warrior_s3_f1",
        "heightPct": 78.6,
        "offsetX": -0.38
      }
    ],
    "seated_neutral|pigeon_p1": [
      {
        "key": "mci_seated_neutral__pigeon_p1_f1",
        "heightPct": 89.83,
        "offsetX": -0.77
      },
      {
        "key": "mci_seated_neutral__pigeon_p1_f2",
        "heightPct": 89.83,
        "offsetX": -0.83
      },
      {
        "key": "mci_seated_neutral__pigeon_p1_f3",
        "heightPct": 89.83,
        "offsetX": -1.48
      }
    ],
    "pigeon_p1|seated_neutral": [
      {
        "key": "mci_seated_neutral__pigeon_p1_f3",
        "heightPct": 89.83,
        "offsetX": -1.48
      },
      {
        "key": "mci_seated_neutral__pigeon_p1_f2",
        "heightPct": 89.83,
        "offsetX": -0.83
      },
      {
        "key": "mci_seated_neutral__pigeon_p1_f1",
        "heightPct": 89.83,
        "offsetX": -0.77
      }
    ],
    "pigeon_p1|pigeon_upright": [
      {
        "key": "mci_pigeon_p1__pigeon_upright_f1",
        "heightPct": 89.83,
        "offsetX": -1.81
      },
      {
        "key": "mci_pigeon_p1__pigeon_upright_f2",
        "heightPct": 89.83,
        "offsetX": -2.68
      },
      {
        "key": "mci_pigeon_p1__pigeon_upright_f3",
        "heightPct": 89.83,
        "offsetX": -3.55
      }
    ],
    "pigeon_upright|pigeon_p1": [
      {
        "key": "mci_pigeon_p1__pigeon_upright_f3",
        "heightPct": 89.83,
        "offsetX": -3.55
      },
      {
        "key": "mci_pigeon_p1__pigeon_upright_f2",
        "heightPct": 89.83,
        "offsetX": -2.68
      },
      {
        "key": "mci_pigeon_p1__pigeon_upright_f1",
        "heightPct": 89.83,
        "offsetX": -1.81
      }
    ],
    "pigeon_upright|pigeon_q1": [
      {
        "key": "mci_pigeon_upright__pigeon_q1_f1",
        "heightPct": 89.83,
        "offsetX": -4.03
      },
      {
        "key": "mci_pigeon_upright__pigeon_q1_f2",
        "heightPct": 89.83,
        "offsetX": -3.68
      },
      {
        "key": "mci_pigeon_upright__pigeon_q1_f3",
        "heightPct": 89.83,
        "offsetX": -4.62
      }
    ],
    "pigeon_q1|pigeon_upright": [
      {
        "key": "mci_pigeon_upright__pigeon_q1_f3",
        "heightPct": 89.83,
        "offsetX": -4.62
      },
      {
        "key": "mci_pigeon_upright__pigeon_q1_f2",
        "heightPct": 89.83,
        "offsetX": -3.68
      },
      {
        "key": "mci_pigeon_upright__pigeon_q1_f1",
        "heightPct": 89.83,
        "offsetX": -4.03
      }
    ],
    "pigeon_q3|pigeon_seated": [
      {
        "key": "mci_pigeon_q3__pigeon_seated_f1",
        "heightPct": 89.83,
        "offsetX": -5.21
      },
      {
        "key": "mci_pigeon_q3__pigeon_seated_f2",
        "heightPct": 89.83,
        "offsetX": -4.88
      },
      {
        "key": "mci_pigeon_q3__pigeon_seated_f3",
        "heightPct": 89.83,
        "offsetX": -5.06
      }
    ],
    "pigeon_seated|pigeon_q3": [
      {
        "key": "mci_pigeon_q3__pigeon_seated_f3",
        "heightPct": 89.83,
        "offsetX": -5.06
      },
      {
        "key": "mci_pigeon_q3__pigeon_seated_f2",
        "heightPct": 89.83,
        "offsetX": -4.88
      },
      {
        "key": "mci_pigeon_q3__pigeon_seated_f1",
        "heightPct": 89.83,
        "offsetX": -5.21
      }
    ],
    "hamstring_mid|hamstring_q3": [
      {
        "key": "mci_hamstring_mid__hamstring_q3_f1",
        "heightPct": 72.7,
        "offsetX": 0.91
      },
      {
        "key": "mci_hamstring_mid__hamstring_q3_f2",
        "heightPct": 73.6,
        "offsetX": 1.15
      },
      {
        "key": "mci_hamstring_mid__hamstring_q3_f3",
        "heightPct": 73.07,
        "offsetX": 1.15
      }
    ],
    "hamstring_q3|hamstring_mid": [
      {
        "key": "mci_hamstring_mid__hamstring_q3_f3",
        "heightPct": 73.07,
        "offsetX": 1.15
      },
      {
        "key": "mci_hamstring_mid__hamstring_q3_f2",
        "heightPct": 73.6,
        "offsetX": 1.15
      },
      {
        "key": "mci_hamstring_mid__hamstring_q3_f1",
        "heightPct": 72.7,
        "offsetX": 0.91
      }
    ],
    "hamstring_q3|hamstring_seated": [
      {
        "key": "mci_hamstring_q3__hamstring_seated_f1",
        "heightPct": 70.46,
        "offsetX": 0.61
      },
      {
        "key": "mci_hamstring_q3__hamstring_seated_f2",
        "heightPct": 69.15,
        "offsetX": 0.41
      },
      {
        "key": "mci_hamstring_q3__hamstring_seated_f3",
        "heightPct": 67.15,
        "offsetX": 0.46
      }
    ],
    "hamstring_seated|hamstring_q3": [
      {
        "key": "mci_hamstring_q3__hamstring_seated_f3",
        "heightPct": 67.15,
        "offsetX": 0.46
      },
      {
        "key": "mci_hamstring_q3__hamstring_seated_f2",
        "heightPct": 69.15,
        "offsetX": 0.41
      },
      {
        "key": "mci_hamstring_q3__hamstring_seated_f1",
        "heightPct": 70.46,
        "offsetX": 0.61
      }
    ],
    "calf_mid|calf_stretch": [
      {
        "key": "mci_calf_mid__calf_stretch_f1",
        "heightPct": 79.67,
        "offsetX": -0.01
      },
      {
        "key": "mci_calf_mid__calf_stretch_f2",
        "heightPct": 78.3,
        "offsetX": -0.04
      },
      {
        "key": "mci_calf_mid__calf_stretch_f3",
        "heightPct": 76.07,
        "offsetX": -0.01
      }
    ],
    "calf_stretch|calf_mid": [
      {
        "key": "mci_calf_mid__calf_stretch_f3",
        "heightPct": 76.07,
        "offsetX": -0.01
      },
      {
        "key": "mci_calf_mid__calf_stretch_f2",
        "heightPct": 78.3,
        "offsetX": -0.04
      },
      {
        "key": "mci_calf_mid__calf_stretch_f1",
        "heightPct": 79.67,
        "offsetX": -0.01
      }
    ]
  }
};

export const FRAME_OFFSET_X: Record<Gender, Record<string, number>> = {
  "female": {
    "sr_1": -2.93,
    "sr_1_2": -2.38,
    "sr_2": -4.32,
    "sr_2_3": -4.3,
    "sr_3": -4.6,
    "sr_3_4": -4.05,
    "cat_cow_q3": 4.73,
    "cat_cow_q1": 4.89,
    "cat_cow": 3.91,
    "cat_round_q1": 2.13,
    "cat_round_q3": -5.49,
    "cat_round": -3.63,
    "ankle_up_out": -0.43,
    "ankle_out": -1.49,
    "ankle_out_down": 0.16,
    "ankle_circle": -0.44,
    "ankle_down_in": -0.42,
    "ankle_in_up": 0.43,
    "neck_forward_p1": 0.75,
    "neck_forward_q1": 0.53,
    "neck_forward_mid": 0.22,
    "neck_forward": 0.78,
    "neck_side_mid": 0.31,
    "neck_side_q3": -0.51,
    "neck_side": -1.47,
    "neck_diagonal_p2": 0.25,
    "neck_diagonal": -1.61,
    "shoulder_open_p1": 0.46,
    "shoulder_open_q1": -5.46,
    "shoulder_open_mid": -5.07,
    "arm_cross_p1": -2.08,
    "arm_cross_mid": -6.17,
    "arm_cross_q3": -6.31,
    "arm_cross": -7.57,
    "arms_p1": -0.09,
    "arms_q1": -0.09,
    "tricep_p1": 1.03,
    "tricep_prep": 0.37,
    "tricep_stretch": 1.04,
    "chest_clasp_q1": 5.09,
    "chest_clasp_q3": 3.67,
    "chest_clasp": 3.47,
    "side_bend_p1": 9.4,
    "side_bend_q1": 7.55,
    "side_bend_mid": -2.77,
    "side_bend_q3": -3.36,
    "side_bend_seated": -5.35,
    "seated_twist_p1": -0.27,
    "seated_twist_mid": -0.31,
    "seated_twist": -2.97,
    "pigeon_upright": -0.94,
    "pigeon_q1": -1.33,
    "pigeon_mid": -0.93,
    "pigeon_q3": -0.46,
    "pigeon_seated": -0.44,
    "butterfly_mid": 0.15,
    "hamstring_q1": -4.86,
    "hamstring_p1": -4.41,
    "hamstring_mid": -1.81,
    "hamstring_q3": -0.68,
    "hamstring_seated": -0.64
  },
  "male": {
    "sr_1": 0.08,
    "cat_cow_q1": 8.3,
    "cat_cow": 9.95,
    "cat_round_q1": 4.58,
    "cat_round_q3": 4.34,
    "cat_round": 2.13,
    "ankle_up_out": -2.89,
    "ankle_out": -5.56,
    "ankle_out_down": -0.91,
    "ankle_circle": -2.57,
    "ankle_down_in": -2.21,
    "ankle_in": -5.23,
    "ankle_in_up": 2.11,
    "neck_side_p1": -0.11,
    "neck_side_q1": -0.1,
    "neck_side_q3": -0.09,
    "neck_side": -0.08,
    "neck_diagonal_q1": 2.58,
    "neck_diagonal_mid": 2.98,
    "neck_diagonal_q3": 2.94,
    "neck_diagonal": 1.3,
    "shoulder_open_p1": -0.14,
    "arm_cross_p1": -1.78,
    "arm_cross_mid": 5.89,
    "arm_cross_q3": 7.62,
    "arm_cross": 7.22,
    "arms_p1": 0.16,
    "arms_q1": 0.14,
    "arms_mid": 0.22,
    "arms_p2": 0.18,
    "arms_q3": 0.13,
    "tricep_p1": 1.07,
    "tricep_prep": -0.29,
    "tricep_stretch": 0.63,
    "chest_clasp_q3": 3.43,
    "chest_clasp": 2.55,
    "standing_reach": 0.24,
    "side_bend_p1": 8.28,
    "side_bend_q1": 10.53,
    "side_bend_mid": 1.51,
    "side_bend_q3": -3.79,
    "side_bend_seated": -6.22,
    "seated_twist_p1": -0.13,
    "seated_twist_mid": 1.03,
    "seated_twist": 2.7,
    "pigeon_p1": -1.97,
    "pigeon_upright": -4.49,
    "pigeon_q1": -5.26,
    "pigeon_mid": -4.79,
    "pigeon_q3": -5.25,
    "pigeon_seated": -5.13,
    "butterfly_q1": -0.19,
    "butterfly_p1": -0.16,
    "butterfly_mid": -0.18,
    "butterfly_q3": -0.15,
    "hamstring_q1": -0.44,
    "hamstring_p1": 1.12,
    "hamstring_mid": 1.45,
    "hamstring_q3": 2.25,
    "hamstring_seated": 3.37
  }
};

const heightLookup: Record<Gender, Record<string, number>> = { female: {}, male: {} };
const extLookup: Record<Gender, Record<string, 'webp' | 'png'>> = { female: {}, male: {} };
const offsetLookup: Record<Gender, Record<string, number>> = { female: {}, male: {} };
const wideKeySet = new Set<string>();

(['female', 'male'] as Gender[]).forEach((g) => {
  Object.values(TRANSITION_CHAINS[g]).forEach((chain) => {
    chain.forEach((entry) => {
      heightLookup[g][entry.key] = entry.heightPct;
      if (entry.ext) extLookup[g][entry.key] = entry.ext;
      if (entry.offsetX !== undefined) offsetLookup[g][entry.key] = entry.offsetX;
      if (entry.isWide) wideKeySet.add(entry.key);
    });
  });
  Object.entries(FRAME_OFFSET_X[g]).forEach(([k, v]) => {
    if (offsetLookup[g][k] === undefined) offsetLookup[g][k] = v;
  });
});

export function getTransitionChain(gender: Gender, fromKey: string, toKey: string): InbetweenEntry[] {
  return TRANSITION_CHAINS[gender][`${fromKey}|${toKey}`] ?? [];
}

export function getInbetweenEntry(gender: Gender, fromKey: string, toKey: string): InbetweenEntry | undefined {
  const chain = getTransitionChain(gender, fromKey, toKey);
  if (chain.length === 0) return undefined;
  return chain[Math.floor(chain.length / 2)];
}

export function getInbetweenHeightPct(gender: Gender, key: string): number | undefined {
  return heightLookup[gender][key];
}

export function getInbetweenExt(gender: Gender, key: string): 'webp' | 'png' {
  return extLookup[gender][key] ?? 'png';
}

export function getFrameOffsetX(gender: Gender, key: string): number {
  return offsetLookup[gender][key] ?? 0;
}

export function isInbetweenWide(key: string): boolean {
  return wideKeySet.has(key);
}

/**
 * Per-sequence silhouette-calibrated height % and horizontal center offset %
 * so every keyframe & generated intermediate frame locks to the exact same floor baseline
 * and body scale without vertical bobbing or horizontal jumps.
 */
export const POSE_FRAME_HEIGHTS: Record<Gender, Record<string, Record<string, number>>> = {
  "female": {
    "shoulder_roll": {
      "sr_4_1": 89,
      "sr_1": 89,
      "sr_1_2": 89,
      "sr_2": 89,
      "sr_2_3": 89,
      "sr_3": 89,
      "sr_3_4": 89,
      "mci_sr_2_3__sr_3_f1": 89.52,
      "mci_sr_2_3__sr_3_f2": 89.52,
      "mci_sr_4_1__sr_1_f1": 89.83,
      "mci_sr_4_1__sr_1_f2": 89.83,
      "mci_sr_4_1__sr_1_f3": 89.83,
      "mci_sr_1__sr_1_2_f1": 89.55,
      "mci_sr_1__sr_1_2_f2": 89.55,
      "mci_sr_1__sr_1_2_f3": 89.55,
      "mci_sr_1_2__sr_2_f1": 89.83,
      "mci_sr_1_2__sr_2_f2": 89.83,
      "mci_sr_1_2__sr_2_f3": 89.83,
      "mci_sr_2__sr_2_3_f1": 89.83,
      "mci_sr_2__sr_2_3_f2": 89.83,
      "mci_sr_2__sr_2_3_f3": 89.55,
      "mci_sr_3__sr_3_4_f1": 89.83,
      "mci_sr_3__sr_3_4_f2": 89.83,
      "mci_sr_3__sr_3_4_f3": 89.83,
      "mci_sr_3_4__sr_4_1_f1": 89.55,
      "mci_sr_3_4__sr_4_1_f2": 89.83,
      "mci_sr_3_4__sr_4_1_f3": 89.55
    },
    "cat_cow": {
      "cat_mid": 63,
      "cat_cow_q3": 62,
      "cat_cow_q1": 65,
      "cat_cow": 64,
      "cat_round_q1": 62.5,
      "cat_round_q3": 49,
      "cat_round": 47.5,
      "mci_cat_mid__cat_round_q1_f1": 63.78,
      "mci_cat_mid__cat_round_q1_f2": 63.72,
      "mci_cat_round_q3__cat_round_f1": 49.32,
      "mci_cat_round_q3__cat_round_f2": 48.69,
      "mci_cat_cow_q1__cat_cow_f1": 65.89,
      "mci_cat_cow_q1__cat_cow_f2": 65.68,
      "mci_cat_cow_q1__cat_cow_f3": 65.54,
      "mci_cat_mid__cat_cow_q1_f1": 64.47,
      "mci_cat_mid__cat_cow_q1_f2": 65.11,
      "mci_cat_mid__cat_cow_q1_f3": 65.62,
      "mci_cat_round_q1__cat_round_q3_f1": 58.8,
      "mci_cat_round_q1__cat_round_q3_f2": 54.88,
      "mci_cat_round_q1__cat_round_q3_f3": 51.95
    },
    "ankle_circle": {
      "ankle_up": 89,
      "ankle_up_out": 89,
      "ankle_out": 89,
      "ankle_out_down": 89,
      "ankle_circle": 89,
      "ankle_down_in": 89,
      "ankle_in_up": 89,
      "mci_ankle_up__ankle_up_out_f1": 89.52,
      "mci_ankle_up__ankle_up_out_f2": 89.52,
      "mci_ankle_up__ankle_up_out_f3": 89.52,
      "mci_ankle_up_out__ankle_out_f1": 89.28,
      "mci_ankle_up_out__ankle_out_f2": 89.55,
      "mci_ankle_up_out__ankle_out_f3": 89.28,
      "mci_ankle_out__ankle_out_down_f1": 89.83,
      "mci_ankle_out__ankle_out_down_f2": 89.83,
      "mci_ankle_out__ankle_out_down_f3": 89.83,
      "mci_ankle_out_down__ankle_circle_f1": 89.83,
      "mci_ankle_out_down__ankle_circle_f2": 90.39,
      "mci_ankle_out_down__ankle_circle_f3": 90.11,
      "mci_ankle_circle__ankle_down_in_f1": 89.55,
      "mci_ankle_circle__ankle_down_in_f2": 89.83,
      "mci_ankle_circle__ankle_down_in_f3": 89.55,
      "mci_ankle_down_in__ankle_in_up_f1": 89.83,
      "mci_ankle_down_in__ankle_in_up_f2": 89.83,
      "mci_ankle_down_in__ankle_in_up_f3": 89.83,
      "mci_ankle_in_up__ankle_up_f1": 89.83,
      "mci_ankle_in_up__ankle_up_f2": 89.83,
      "mci_ankle_in_up__ankle_up_f3": 89.83
    },
    "neck_forward": {
      "seated_neutral": 89,
      "neck_forward_p1": 89,
      "neck_forward_q1": 88.5,
      "neck_forward_mid": 88,
      "neck_forward": 87,
      "neck_forward_q3": 87.5,
      "mci_seated_neutral__neck_forward_p1_f1": 89.52,
      "mci_seated_neutral__neck_forward_p1_f2": 89.52,
      "mci_neck_forward_p1__neck_forward_q1_f1": 89.39,
      "mci_neck_forward_p1__neck_forward_q1_f2": 89.27,
      "mci_neck_forward_p1__neck_forward_q1_f3": 89.14,
      "mci_neck_forward_mid__neck_forward_q3_f1": 88.39,
      "mci_neck_forward_mid__neck_forward_q3_f2": 88.27,
      "mci_neck_forward_mid__neck_forward_q3_f3": 88.15,
      "mci_neck_forward_q1__neck_forward_mid_f1": 88.89,
      "mci_neck_forward_q1__neck_forward_mid_f2": 88.77,
      "mci_neck_forward_q1__neck_forward_mid_f3": 88.64,
      "mci_neck_forward_q3__neck_forward_f1": 87.9,
      "mci_neck_forward_q3__neck_forward_f2": 87.77,
      "mci_neck_forward_q3__neck_forward_f3": 87.65
    },
    "neck_side": {
      "seated_neutral": 89,
      "neck_side_p1": 88.5,
      "neck_side_q1": 88,
      "neck_side_mid": 88,
      "neck_side_q3": 87.5,
      "neck_side": 86.5,
      "mci_seated_neutral__neck_side_p1_f1": 89.39,
      "mci_seated_neutral__neck_side_p1_f2": 89.53,
      "mci_seated_neutral__neck_side_p1_f3": 89.4,
      "mci_neck_side_p1__neck_side_q1_f1": 89.16,
      "mci_neck_side_p1__neck_side_q1_f2": 88.77,
      "mci_neck_side_p1__neck_side_q1_f3": 88.91,
      "mci_neck_side_mid__neck_side_q3_f1": 88.38,
      "mci_neck_side_mid__neck_side_q3_f2": 88.23,
      "mci_neck_side_mid__neck_side_q3_f3": 88.09,
      "mci_neck_side_q1__neck_side_mid_f1": 88.52,
      "mci_neck_side_q1__neck_side_mid_f2": 88.78,
      "mci_neck_side_q1__neck_side_mid_f3": 88.52,
      "mci_neck_side_q3__neck_side_f1": 87.71,
      "mci_neck_side_q3__neck_side_f2": 87.48,
      "mci_neck_side_q3__neck_side_f3": 87.25
    },
    "neck_diagonal": {
      "seated_neutral": 88,
      "neck_diagonal_q1": 88,
      "neck_diagonal_p2": 89.5,
      "neck_diagonal": 89.5,
      "neck_diagonal_p1": 88.5,
      "neck_diagonal_mid": 89,
      "neck_diagonal_q3": 89,
      "mci_seated_neutral__neck_diagonal_p1_f1": 88.64,
      "mci_seated_neutral__neck_diagonal_p1_f2": 89.03,
      "mci_seated_neutral__neck_diagonal_p1_f3": 88.89,
      "mci_neck_diagonal_p1__neck_diagonal_mid_f1": 89.18,
      "mci_neck_diagonal_p1__neck_diagonal_mid_f2": 89.3,
      "mci_neck_diagonal_p1__neck_diagonal_mid_f3": 89.43,
      "mci_neck_diagonal_mid__neck_diagonal_q3_f1": 89.83,
      "mci_neck_diagonal_mid__neck_diagonal_q3_f2": 89.83,
      "mci_neck_diagonal_mid__neck_diagonal_q3_f3": 89.83,
      "mci_neck_diagonal_q3__neck_diagonal_f1": 89.68,
      "mci_neck_diagonal_q3__neck_diagonal_f2": 89.8,
      "mci_neck_diagonal_q3__neck_diagonal_f3": 89.93
    },
    "shoulder_open": {
      "seated_neutral": 89,
      "shoulder_open_p1": 89,
      "shoulder_open_q1": 89,
      "shoulder_open_mid": 92,
      "shoulder_open_q3": 89,
      "shoulder_open": 89,
      "mci_shoulder_open_q3__shoulder_open_f1": 89.52,
      "mci_shoulder_open_q3__shoulder_open_f2": 89.52,
      "mci_seated_neutral__shoulder_open_p1_f1": 89.52,
      "mci_seated_neutral__shoulder_open_p1_f2": 89.52,
      "mci_seated_neutral__shoulder_open_p1_f3": 89.52,
      "mci_shoulder_open_p1__shoulder_open_q1_f1": 89.55,
      "mci_shoulder_open_p1__shoulder_open_q1_f2": 89.83,
      "mci_shoulder_open_p1__shoulder_open_q1_f3": 89.55,
      "mci_shoulder_open_q1__shoulder_open_q3_f1": 89.55,
      "mci_shoulder_open_q1__shoulder_open_q3_f2": 89.83,
      "mci_shoulder_open_q1__shoulder_open_q3_f3": 89.55
    },
    "arm_cross": {
      "neutral": 85,
      "arm_cross_p1": 85,
      "arm_cross_mid": 85,
      "arm_cross_q3": 85,
      "arm_cross": 85,
      "arm_cross_q1": 85,
      "arm_cross_p2": 85,
      "mci_arm_cross_mid__arm_cross_p2_f1": 85.52,
      "mci_arm_cross_mid__arm_cross_p2_f2": 85.52,
      "mci_arm_cross_mid__arm_cross_p2_f3": 85.52,
      "mci_arm_cross_p2__arm_cross_q3_f1": 85.52,
      "mci_arm_cross_p2__arm_cross_q3_f2": 85.52,
      "mci_arm_cross_p2__arm_cross_q3_f3": 85.52,
      "mci_neutral__arm_cross_p1_f1": 85.55,
      "mci_neutral__arm_cross_p1_f2": 85.55,
      "mci_neutral__arm_cross_p1_f3": 85.55,
      "mci_arm_cross_p1__arm_cross_q1_f1": 85.28,
      "mci_arm_cross_p1__arm_cross_q1_f2": 85.55,
      "mci_arm_cross_p1__arm_cross_q1_f3": 85.28,
      "mci_arm_cross_q1__arm_cross_mid_f1": 85.28,
      "mci_arm_cross_q1__arm_cross_mid_f2": 85.55,
      "mci_arm_cross_q1__arm_cross_mid_f3": 85.28,
      "mci_arm_cross_q3__arm_cross_f1": 85.55,
      "mci_arm_cross_q3__arm_cross_f2": 85.83,
      "mci_arm_cross_q3__arm_cross_f3": 85.55
    },
    "tricep_stretch": {
      "neutral": 85.2,
      "arms_q1": 85,
      "arms_mid": 85,
      "arms_q3": 88.6,
      "tricep_stretch": 84.8,
      "arms_p1": 85.1,
      "arms_p2": 87.8,
      "tricep_prep": 85,
      "mci_neutral__arms_p1_f1": 86.17,
      "mci_neutral__arms_p1_f2": 86.25,
      "mci_neutral__arms_p1_f3": 86.23,
      "mci_tricep_prep__tricep_stretch_f1": 86.1,
      "mci_tricep_prep__tricep_stretch_f2": 85.98,
      "mci_arms_p1__arms_q1_f1": 86.18,
      "mci_arms_p1__arms_q1_f2": 86.21,
      "mci_arms_p1__arms_q1_f3": 86.1,
      "mci_arms_p2__arms_q3_f1": 89.53,
      "mci_arms_p2__arms_q3_f2": 89.52,
      "mci_arms_p2__arms_q3_f3": 89.36,
      "mci_arms_q1__arms_mid_f1": 86.18,
      "mci_arms_q1__arms_mid_f2": 86.73,
      "mci_arms_q1__arms_mid_f3": 85.88,
      "mci_arms_mid__arms_p2_f1": 86.24,
      "mci_arms_mid__arms_p2_f2": 86.27,
      "mci_arms_mid__arms_p2_f3": 87.04,
      "mci_arms_q3__tricep_prep_f1": 88.06,
      "mci_arms_q3__tricep_prep_f2": 91.52,
      "mci_arms_q3__tricep_prep_f3": 87.31
    },
    "chest_clasp": {
      "char315": 85,
      "chest_clasp_q1": 85,
      "chest_clasp_q3": 85,
      "chest_clasp": 85,
      "chest_clasp_p1": 85,
      "chest_clasp_mid": 85,
      "mci_chest_clasp_p1__chest_clasp_mid_f1": 85.52,
      "mci_chest_clasp_p1__chest_clasp_mid_f2": 85.52,
      "mci_chest_clasp_p1__chest_clasp_mid_f3": 85.52,
      "mci_chest_clasp_q3__chest_clasp_f1": 85.52,
      "mci_chest_clasp_q3__chest_clasp_f2": 85.52,
      "mci_chest_clasp_mid__chest_clasp_q3_f1": 85.52,
      "mci_chest_clasp_mid__chest_clasp_q3_f2": 85.52,
      "mci_chest_clasp_mid__chest_clasp_q3_f3": 85.52,
      "mci_char315__chest_clasp_q1_f1": 85.55,
      "mci_char315__chest_clasp_q1_f2": 85.55,
      "mci_char315__chest_clasp_q1_f3": 85.55,
      "mci_chest_clasp_q1__chest_clasp_p1_f1": 85.83,
      "mci_chest_clasp_q1__chest_clasp_p1_f2": 85.83,
      "mci_chest_clasp_q1__chest_clasp_p1_f3": 85.83
    },
    "standing_reach": {
      "neutral": 85.2,
      "arms_p1": 85.1,
      "arms_q1": 85,
      "arms_mid": 85,
      "arms_p2": 87.8,
      "arms_q3": 88.6,
      "standing_reach": 93.5,
      "mci_neutral__arms_p1_f1": 86.17,
      "mci_neutral__arms_p1_f2": 86.25,
      "mci_neutral__arms_p1_f3": 86.23,
      "mci_arms_p1__arms_q1_f1": 86.18,
      "mci_arms_p1__arms_q1_f2": 86.21,
      "mci_arms_p1__arms_q1_f3": 86.1,
      "mci_arms_p2__arms_q3_f1": 89.53,
      "mci_arms_p2__arms_q3_f2": 89.52,
      "mci_arms_p2__arms_q3_f3": 89.36,
      "mci_arms_q1__arms_mid_f1": 86.18,
      "mci_arms_q1__arms_mid_f2": 86.73,
      "mci_arms_q1__arms_mid_f3": 85.88,
      "mci_arms_mid__arms_p2_f1": 86.24,
      "mci_arms_mid__arms_p2_f2": 86.27,
      "mci_arms_mid__arms_p2_f3": 87.04,
      "mci_arms_q3__standing_reach_f1": 91.79,
      "mci_arms_q3__standing_reach_f2": 94.7,
      "mci_arms_q3__standing_reach_f3": 94.46
    },
    "side_bend_seated": {
      "seated_mat_prep": 72.5,
      "side_bend_p1": 72.5,
      "side_bend_q1": 72.5,
      "side_bend_mid": 86.5,
      "side_bend_q3": 79,
      "side_bend_seated": 72.5,
      "mci_side_bend_p1__side_bend_q1_f1": 73.43,
      "mci_side_bend_p1__side_bend_q1_f2": 73.12,
      "mci_seated_mat_prep__side_bend_p1_f1": 74.22,
      "mci_seated_mat_prep__side_bend_p1_f2": 78.09,
      "mci_seated_mat_prep__side_bend_p1_f3": 73.56,
      "mci_side_bend_q1__side_bend_mid_f1": 78.68,
      "mci_side_bend_q1__side_bend_mid_f2": 83.28,
      "mci_side_bend_q1__side_bend_mid_f3": 85.9,
      "mci_side_bend_mid__side_bend_q3_f1": 84.94,
      "mci_side_bend_mid__side_bend_q3_f2": 83.06,
      "mci_side_bend_mid__side_bend_q3_f3": 80.68,
      "mci_side_bend_q3__side_bend_seated_f1": 78.48,
      "mci_side_bend_q3__side_bend_seated_f2": 77.09,
      "mci_side_bend_q3__side_bend_seated_f3": 75.32
    },
    "side_bend_floor": {
      "seated_mat_prep": 72.5,
      "side_bend_p1": 72.5,
      "side_bend_q1": 72.5,
      "side_bend_mid": 86.5,
      "side_bend_q3": 79,
      "side_bend_seated": 72.5,
      "mci_side_bend_p1__side_bend_q1_f1": 73.43,
      "mci_side_bend_p1__side_bend_q1_f2": 73.12,
      "mci_seated_mat_prep__side_bend_p1_f1": 74.22,
      "mci_seated_mat_prep__side_bend_p1_f2": 78.09,
      "mci_seated_mat_prep__side_bend_p1_f3": 73.56,
      "mci_side_bend_q1__side_bend_mid_f1": 78.68,
      "mci_side_bend_q1__side_bend_mid_f2": 83.28,
      "mci_side_bend_q1__side_bend_mid_f3": 85.9,
      "mci_side_bend_mid__side_bend_q3_f1": 84.94,
      "mci_side_bend_mid__side_bend_q3_f2": 83.06,
      "mci_side_bend_mid__side_bend_q3_f3": 80.68,
      "mci_side_bend_q3__side_bend_seated_f1": 78.48,
      "mci_side_bend_q3__side_bend_seated_f2": 77.09,
      "mci_side_bend_q3__side_bend_seated_f3": 75.32
    },
    "seated_twist": {
      "seated_mat_prep": 78,
      "seated_twist_p1": 78,
      "seated_twist_mid": 78.5,
      "seated_twist": 79,
      "mci_seated_twist_p1__seated_twist_mid_f1": 78.54,
      "mci_seated_twist_p1__seated_twist_mid_f2": 78.7,
      "mci_seated_twist_p1__seated_twist_mid_f3": 78.86,
      "mci_seated_mat_prep__seated_twist_p1_f1": 78.79,
      "mci_seated_mat_prep__seated_twist_p1_f2": 79.32,
      "mci_seated_mat_prep__seated_twist_p1_f3": 79.85,
      "mci_seated_twist_mid__seated_twist_f1": 78.9,
      "mci_seated_twist_mid__seated_twist_f2": 79.03,
      "mci_seated_twist_mid__seated_twist_f3": 79.43
    },
    "child_pose": {
      "child_prep": 76,
      "child_pose_p1": 69,
      "child_pose_p2": 58,
      "child_pose_mid": 48,
      "child_pose_q3": 37.5,
      "child_pose": 32.5,
      "mci_child_prep__child_pose_p1_f1": 75.34,
      "mci_child_prep__child_pose_p1_f2": 73.56,
      "mci_child_prep__child_pose_p1_f3": 71.75,
      "mci_child_pose_p1__child_pose_p2_f1": 67.87,
      "mci_child_pose_p1__child_pose_p2_f2": 65.36,
      "mci_child_pose_p1__child_pose_p2_f3": 62.12,
      "mci_child_pose_p2__child_pose_mid_f1": 56.59,
      "mci_child_pose_p2__child_pose_mid_f2": 54.25,
      "mci_child_pose_p2__child_pose_mid_f3": 51.61,
      "mci_child_pose_mid__child_pose_q3_f1": 46.95,
      "mci_child_pose_mid__child_pose_q3_f2": 45.17,
      "mci_child_pose_mid__child_pose_q3_f3": 42.75,
      "mci_child_pose_q3__child_pose_f1": 35.79,
      "mci_child_pose_q3__child_pose_f2": 33.3,
      "mci_child_pose_q3__child_pose_f3": 32.56
    },
    "cobra": {
      "child_pose": 32.5,
      "cobra_p1": 46,
      "cobra_q1": 53,
      "cobra_mid": 53.5,
      "cobra_q3": 59.5,
      "cobra": 61.5,
      "mci_cobra_p1__cobra_q1_f1": 48.92,
      "mci_cobra_p1__cobra_q1_f2": 50.69,
      "mci_cobra_p1__cobra_q1_f3": 51.98,
      "mci_cobra_q1__cobra_mid_f1": 54.02,
      "mci_cobra_q1__cobra_mid_f2": 54.22,
      "mci_cobra_q1__cobra_mid_f3": 54.39,
      "mci_cobra_mid__cobra_q3_f1": 56,
      "mci_cobra_mid__cobra_q3_f2": 57.73,
      "mci_cobra_mid__cobra_q3_f3": 59.04,
      "mci_cobra_q3__cobra_f1": 61.04,
      "mci_cobra_q3__cobra_f2": 62.03,
      "mci_cobra_q3__cobra_f3": 62.08
    },
    "hip_lunge": {
      "lunge_prep": 88,
      "hip_lunge_p1": 77,
      "hip_lunge_q1": 77.5,
      "hip_lunge_q2": 71,
      "hip_lunge_mid": 69.5,
      "hip_lunge": 69.5,
      "mci_lunge_prep__hip_lunge_p1_f1": 86.4,
      "mci_lunge_prep__hip_lunge_p1_f2": 83.77,
      "mci_lunge_prep__hip_lunge_p1_f3": 80.83,
      "mci_hip_lunge_p1__hip_lunge_q1_f1": 78.26,
      "mci_hip_lunge_p1__hip_lunge_q1_f2": 78.34,
      "mci_hip_lunge_p1__hip_lunge_q1_f3": 78.36,
      "mci_hip_lunge_q1__hip_lunge_mid_f1": 76.63,
      "mci_hip_lunge_q1__hip_lunge_mid_f2": 74.79,
      "mci_hip_lunge_q1__hip_lunge_mid_f3": 72.42,
      "mci_hip_lunge_mid__hip_lunge_f1": 70.76,
      "mci_hip_lunge_mid__hip_lunge_f2": 70.94,
      "mci_hip_lunge_mid__hip_lunge_f3": 70.69
    },
    "warrior_flow": {
      "warrior_prep": 82,
      "warrior_q1": 81.5,
      "warrior_p1": 83.5,
      "warrior_mid": 79.5,
      "warrior_q3": 85.5,
      "warrior_s3": 76.5,
      "warrior_flow": 76.5,
      "warrior_s1": 81.5,
      "mci_warrior_s3__warrior_flow_f1": 77.54,
      "mci_warrior_s3__warrior_flow_f2": 77.62,
      "mci_warrior_prep__warrior_s1_f1": 82.93,
      "mci_warrior_prep__warrior_s1_f2": 82.96,
      "mci_warrior_prep__warrior_s1_f3": 82.63,
      "mci_warrior_s1__warrior_q1_f1": 82.51,
      "mci_warrior_s1__warrior_q1_f2": 82.91,
      "mci_warrior_s1__warrior_q1_f3": 82.6,
      "mci_warrior_q1__warrior_p1_f1": 82.43,
      "mci_warrior_q1__warrior_p1_f2": 82.48,
      "mci_warrior_q1__warrior_p1_f3": 82.17,
      "mci_warrior_p1__warrior_mid_f1": 82.91,
      "mci_warrior_p1__warrior_mid_f2": 81.21,
      "mci_warrior_p1__warrior_mid_f3": 80.8,
      "mci_warrior_mid__warrior_s3_f1": 79.9,
      "mci_warrior_mid__warrior_s3_f2": 79.92,
      "mci_warrior_mid__warrior_s3_f3": 78.42
    },
    "pigeon_seated": {
      "pigeon_p1": 89,
      "pigeon_upright": 89,
      "pigeon_q1": 89,
      "pigeon_mid": 89,
      "pigeon_q3": 89,
      "pigeon_seated": 89,
      "mci_pigeon_mid__pigeon_q3_f1": 89.52,
      "mci_pigeon_mid__pigeon_q3_f2": 89.52,
      "mci_pigeon_q1__pigeon_mid_f1": 89.52,
      "mci_pigeon_q1__pigeon_mid_f2": 89.52,
      "mci_pigeon_q1__pigeon_mid_f3": 89.52,
      "mci_pigeon_q3__pigeon_seated_f1": 89.52,
      "mci_pigeon_q3__pigeon_seated_f2": 89.52,
      "mci_pigeon_q3__pigeon_seated_f3": 89.52,
      "mci_pigeon_p1__pigeon_upright_f1": 89.55,
      "mci_pigeon_p1__pigeon_upright_f2": 89.83,
      "mci_pigeon_p1__pigeon_upright_f3": 89.55,
      "mci_pigeon_upright__pigeon_q1_f1": 89.83,
      "mci_pigeon_upright__pigeon_q1_f2": 89.83,
      "mci_pigeon_upright__pigeon_q1_f3": 89.83
    },
    "butterfly": {
      "butterfly_up": 78,
      "butterfly_q1": 78,
      "butterfly_p1": 78,
      "butterfly_mid": 78,
      "butterfly_q3": 78,
      "butterfly": 78,
      "mci_butterfly_up__butterfly_q1_f1": 78.52,
      "mci_butterfly_up__butterfly_q1_f2": 78.52,
      "mci_butterfly_up__butterfly_q1_f3": 78.52,
      "mci_butterfly_q1__butterfly_p1_f1": 78.52,
      "mci_butterfly_q1__butterfly_p1_f2": 78.52,
      "mci_butterfly_q1__butterfly_p1_f3": 78.52,
      "mci_butterfly_p1__butterfly_mid_f1": 78.52,
      "mci_butterfly_p1__butterfly_mid_f2": 78.52,
      "mci_butterfly_p1__butterfly_mid_f3": 78.52,
      "mci_butterfly_q3__butterfly_f1": 78.52,
      "mci_butterfly_q3__butterfly_f2": 78.52,
      "mci_butterfly_mid__butterfly_q3_f1": 78.52,
      "mci_butterfly_mid__butterfly_q3_f2": 78.52,
      "mci_butterfly_mid__butterfly_q3_f3": 78.52
    },
    "hamstring_seated": {
      "hamstring_prep": 76,
      "hamstring_q1": 72.2,
      "hamstring_p1": 71,
      "hamstring_mid": 66.1,
      "hamstring_q3": 67,
      "hamstring_seated": 66,
      "mci_hamstring_q1__hamstring_p1_f1": 72.91,
      "mci_hamstring_q1__hamstring_p1_f2": 72.37,
      "mci_hamstring_prep__hamstring_q1_f1": 75.76,
      "mci_hamstring_prep__hamstring_q1_f2": 75.07,
      "mci_hamstring_prep__hamstring_q1_f3": 73.8,
      "mci_hamstring_p1__hamstring_mid_f1": 71.1,
      "mci_hamstring_p1__hamstring_mid_f2": 70.26,
      "mci_hamstring_p1__hamstring_mid_f3": 68.51,
      "mci_hamstring_mid__hamstring_q3_f1": 67.43,
      "mci_hamstring_mid__hamstring_q3_f2": 68.17,
      "mci_hamstring_mid__hamstring_q3_f3": 68,
      "mci_hamstring_q3__hamstring_seated_f1": 67.9,
      "mci_hamstring_q3__hamstring_seated_f2": 67.82,
      "mci_hamstring_q3__hamstring_seated_f3": 67.36
    },
    "calf_stretch": {
      "calf_p1": 86,
      "calf_q1": 83,
      "calf_q3": 79.3,
      "calf_prep": 80,
      "calf_mid": 78.3,
      "calf_stretch": 69.2,
      "mci_calf_prep__calf_q1_f1": 81.67,
      "mci_calf_prep__calf_q1_f2": 82.51,
      "mci_calf_prep__calf_q1_f3": 83.3,
      "mci_calf_q1__calf_q3_f1": 82.72,
      "mci_calf_q1__calf_q3_f2": 81.92,
      "mci_calf_q1__calf_q3_f3": 81.07,
      "mci_calf_q3__calf_mid_f1": 80.23,
      "mci_calf_q3__calf_mid_f2": 79.98,
      "mci_calf_q3__calf_mid_f3": 79.64,
      "mci_calf_mid__calf_stretch_f1": 76.85,
      "mci_calf_mid__calf_stretch_f2": 74.74,
      "mci_calf_mid__calf_stretch_f3": 72.5
    }
  },
  "male": {
    "shoulder_roll": {
      "seated_neutral": 89,
      "sr_1": 89,
      "sr_1_2": 89,
      "sr_2": 89,
      "sr_2_3": 89,
      "sr_3": 89,
      "sr_3_4": 89,
      "sr_4_1": 89,
      "mci_sr_1_2__sr_2_f1": 89.52,
      "mci_sr_1_2__sr_2_f2": 89.52,
      "mci_sr_3__sr_3_4_f1": 89.52,
      "mci_sr_3__sr_3_4_f2": 89.52,
      "mci_sr_3__sr_3_4_f3": 89.52,
      "mci_sr_2_3__sr_3_f1": 89.52,
      "mci_sr_2_3__sr_3_f2": 89.52,
      "mci_sr_2_3__sr_3_f3": 89.52,
      "mci_sr_1__sr_1_2_f1": 89.52,
      "mci_sr_1__sr_1_2_f2": 89.52,
      "mci_sr_1__sr_1_2_f3": 89.52,
      "mci_sr_2__sr_2_3_f1": 89.52,
      "mci_sr_2__sr_2_3_f2": 89.52,
      "mci_sr_2__sr_2_3_f3": 89.52,
      "mci_sr_3_4__sr_4_1_f1": 89.52,
      "mci_sr_3_4__sr_4_1_f2": 89.52,
      "mci_sr_4_1__sr_1_f1": 89.52,
      "mci_sr_4_1__sr_1_f2": 89.52,
      "mci_sr_4_1__sr_1_f3": 89.52,
      "mci_seated_neutral__sr_1_f1": 89.55,
      "mci_seated_neutral__sr_1_f2": 89.83,
      "mci_seated_neutral__sr_1_f3": 89.55
    },
    "cat_cow": {
      "cat_mid": 59,
      "cat_cow_q1": 65.5,
      "cat_cow": 66.5,
      "cat_round_q1": 59.5,
      "cat_round_q3": 63.5,
      "cat_round": 49.5,
      "mci_cat_cow_q1__cat_cow_f1": 66.71,
      "mci_cat_cow_q1__cat_cow_f2": 67.08,
      "mci_cat_mid__cat_cow_q1_f1": 61.5,
      "mci_cat_mid__cat_cow_q1_f2": 63.12,
      "mci_cat_mid__cat_cow_q1_f3": 64.8,
      "mci_cat_mid__cat_round_q1_f1": 60.12,
      "mci_cat_mid__cat_round_q1_f2": 60.24,
      "mci_cat_mid__cat_round_q1_f3": 60.23,
      "mci_cat_round_q1__cat_round_q3_f1": 61.53,
      "mci_cat_round_q1__cat_round_q3_f2": 62.85,
      "mci_cat_round_q1__cat_round_q3_f3": 63.49,
      "mci_cat_round_q3__cat_round_f1": 59.03,
      "mci_cat_round_q3__cat_round_f2": 54.82,
      "mci_cat_round_q3__cat_round_f3": 51.53
    },
    "ankle_circle": {
      "ankle_up": 89,
      "ankle_up_out": 89,
      "ankle_out": 89,
      "ankle_out_down": 89,
      "ankle_circle": 89,
      "ankle_down_in": 89,
      "ankle_in": 89,
      "ankle_in_up": 89,
      "mci_ankle_circle__ankle_down_in_f1": 89.52,
      "mci_ankle_circle__ankle_down_in_f2": 89.52,
      "mci_ankle_circle__ankle_down_in_f3": 89.52,
      "mci_ankle_up__ankle_up_out_f1": 89.25,
      "mci_ankle_up__ankle_up_out_f2": 89.22,
      "mci_ankle_up__ankle_up_out_f3": 89.19,
      "mci_ankle_up_out__ankle_out_f1": 89.74,
      "mci_ankle_up_out__ankle_out_f2": 89.77,
      "mci_ankle_up_out__ankle_out_f3": 89.8,
      "mci_ankle_out__ankle_out_down_f1": 89.83,
      "mci_ankle_out__ankle_out_down_f2": 89.83,
      "mci_ankle_out__ankle_out_down_f3": 89.83,
      "mci_ankle_out_down__ankle_circle_f1": 89.55,
      "mci_ankle_out_down__ankle_circle_f2": 89.83,
      "mci_ankle_out_down__ankle_circle_f3": 89.55,
      "mci_ankle_down_in__ankle_in_f1": 89.83,
      "mci_ankle_down_in__ankle_in_f2": 89.83,
      "mci_ankle_down_in__ankle_in_f3": 89.83,
      "mci_ankle_in__ankle_in_up_f1": 89.55,
      "mci_ankle_in__ankle_in_up_f2": 89.83,
      "mci_ankle_in__ankle_in_up_f3": 89.83,
      "mci_ankle_in_up__ankle_up_f1": 89.83,
      "mci_ankle_in_up__ankle_up_f2": 89.83,
      "mci_ankle_in_up__ankle_up_f3": 89.83
    },
    "neck_forward": {
      "seated_neutral": 89,
      "neck_forward_p1": 89,
      "neck_forward_q1": 88.5,
      "neck_forward_mid": 88,
      "neck_forward_q3": 87.5,
      "neck_forward": 86.5,
      "mci_neck_forward_p1__neck_forward_q1_f1": 89.39,
      "mci_neck_forward_p1__neck_forward_q1_f2": 89.27,
      "mci_neck_forward_p1__neck_forward_q1_f3": 89.14,
      "mci_neck_forward_q1__neck_forward_mid_f1": 88.89,
      "mci_neck_forward_q1__neck_forward_mid_f2": 88.77,
      "mci_neck_forward_q1__neck_forward_mid_f3": 88.64,
      "mci_neck_forward_mid__neck_forward_q3_f1": 88.39,
      "mci_neck_forward_mid__neck_forward_q3_f2": 88.27,
      "mci_neck_forward_mid__neck_forward_q3_f3": 88.15,
      "mci_neck_forward_q3__neck_forward_f1": 87.77,
      "mci_neck_forward_q3__neck_forward_f2": 87.52,
      "mci_neck_forward_q3__neck_forward_f3": 87.27,
      "mci_seated_neutral__neck_forward_p1_f1": 89.52,
      "mci_seated_neutral__neck_forward_p1_f2": 89.52,
      "mci_seated_neutral__neck_forward_p1_f3": 89.52
    },
    "neck_side": {
      "seated_neutral": 89,
      "neck_side_p1": 88.5,
      "neck_side_q1": 88,
      "neck_side_mid": 87.5,
      "neck_side_q3": 87,
      "neck_side": 86,
      "mci_neck_side_mid__neck_side_q3_f1": 87.9,
      "mci_neck_side_mid__neck_side_q3_f2": 87.77,
      "mci_neck_side_mid__neck_side_q3_f3": 87.65,
      "mci_seated_neutral__neck_side_p1_f1": 89.39,
      "mci_seated_neutral__neck_side_p1_f2": 89.27,
      "mci_seated_neutral__neck_side_p1_f3": 89.41,
      "mci_neck_side_q1__neck_side_mid_f1": 88.39,
      "mci_neck_side_q1__neck_side_mid_f2": 88.27,
      "mci_neck_side_q1__neck_side_mid_f3": 88.41,
      "mci_neck_side_q3__neck_side_f1": 87.27,
      "mci_neck_side_q3__neck_side_f2": 87.02,
      "mci_neck_side_q3__neck_side_f3": 86.77,
      "mci_neck_side_p1__neck_side_q1_f1": 88.89,
      "mci_neck_side_p1__neck_side_q1_f2": 88.53,
      "mci_neck_side_p1__neck_side_q1_f3": 88.4
    },
    "neck_diagonal": {
      "seated_neutral": 87,
      "neck_diagonal_q1": 87,
      "neck_diagonal_mid": 87.5,
      "neck_diagonal_q3": 87,
      "neck_diagonal": 88.5,
      "neck_diagonal_p1": 87,
      "mci_neck_diagonal_p1__neck_diagonal_q1_f1": 87.52,
      "mci_neck_diagonal_p1__neck_diagonal_q1_f2": 87.78,
      "mci_neck_diagonal_p1__neck_diagonal_q1_f3": 87.52,
      "mci_neck_diagonal_mid__neck_diagonal_q3_f1": 87.9,
      "mci_neck_diagonal_mid__neck_diagonal_q3_f2": 87.77,
      "mci_neck_diagonal_mid__neck_diagonal_q3_f3": 87.64,
      "mci_seated_neutral__neck_diagonal_p1_f1": 87.83,
      "mci_seated_neutral__neck_diagonal_p1_f2": 87.83,
      "mci_seated_neutral__neck_diagonal_p1_f3": 87.55,
      "mci_neck_diagonal_q1__neck_diagonal_mid_f1": 87.67,
      "mci_neck_diagonal_q1__neck_diagonal_mid_f2": 88.08,
      "mci_neck_diagonal_q1__neck_diagonal_mid_f3": 87.92,
      "mci_neck_diagonal_q3__neck_diagonal_f1": 87.92,
      "mci_neck_diagonal_q3__neck_diagonal_f2": 88.3,
      "mci_neck_diagonal_q3__neck_diagonal_f3": 88.68
    },
    "shoulder_open": {
      "seated_neutral": 89,
      "shoulder_open_p1": 89,
      "shoulder_open_q1": 89,
      "shoulder_open_q3": 89,
      "shoulder_open": 89,
      "mci_seated_neutral__shoulder_open_p1_f1": 89.52,
      "mci_seated_neutral__shoulder_open_p1_f2": 89.52,
      "mci_seated_neutral__shoulder_open_p1_f3": 89.52,
      "mci_shoulder_open_q3__shoulder_open_f1": 89.52,
      "mci_shoulder_open_q3__shoulder_open_f2": 89.52,
      "mci_shoulder_open_q3__shoulder_open_f3": 89.52,
      "mci_shoulder_open_p1__shoulder_open_q1_f1": 89.55,
      "mci_shoulder_open_p1__shoulder_open_q1_f2": 89.83,
      "mci_shoulder_open_p1__shoulder_open_q1_f3": 89.55,
      "mci_shoulder_open_q1__shoulder_open_q3_f1": 89.28,
      "mci_shoulder_open_q1__shoulder_open_q3_f2": 89.55,
      "mci_shoulder_open_q1__shoulder_open_q3_f3": 89.28
    },
    "arm_cross": {
      "neutral": 85,
      "arm_cross_p1": 85,
      "arm_cross_mid": 85,
      "arm_cross_q3": 85,
      "arm_cross": 85,
      "arm_cross_q1": 85,
      "mci_arm_cross_q3__arm_cross_f1": 85.52,
      "mci_arm_cross_q3__arm_cross_f2": 85.52,
      "mci_arm_cross_q3__arm_cross_f3": 85.52,
      "mci_neutral__arm_cross_p1_f1": 85.83,
      "mci_neutral__arm_cross_p1_f2": 85.83,
      "mci_neutral__arm_cross_p1_f3": 85.83,
      "mci_arm_cross_p1__arm_cross_q1_f1": 85.55,
      "mci_arm_cross_p1__arm_cross_q1_f2": 85.83,
      "mci_arm_cross_p1__arm_cross_q1_f3": 85.55,
      "mci_arm_cross_q1__arm_cross_mid_f1": 85.55,
      "mci_arm_cross_q1__arm_cross_mid_f2": 85.83,
      "mci_arm_cross_q1__arm_cross_mid_f3": 85.55,
      "mci_arm_cross_mid__arm_cross_q3_f1": 85.28,
      "mci_arm_cross_mid__arm_cross_q3_f2": 85.83,
      "mci_arm_cross_mid__arm_cross_q3_f3": 85.28
    },
    "tricep_stretch": {
      "neutral": 82.6,
      "arms_q1": 82.6,
      "arms_mid": 82.5,
      "arms_q3": 86.1,
      "tricep_prep": 82.3,
      "tricep_stretch": 82.3,
      "arms_p1": 82.5,
      "arms_p2": 86.2,
      "mci_arms_p1__arms_q1_f1": 83.56,
      "mci_arms_p1__arms_q1_f2": 83.55,
      "mci_arms_p1__arms_q1_f3": 83.52,
      "mci_arms_p2__arms_q3_f1": 87.79,
      "mci_arms_p2__arms_q3_f2": 87.61,
      "mci_arms_p2__arms_q3_f3": 87.27,
      "mci_neutral__arms_p1_f1": 83.55,
      "mci_neutral__arms_p1_f2": 83.66,
      "mci_neutral__arms_p1_f3": 83.62,
      "mci_tricep_prep__tricep_stretch_f1": 83.28,
      "mci_tricep_prep__tricep_stretch_f2": 83.4,
      "mci_tricep_prep__tricep_stretch_f3": 83.23,
      "mci_arms_q1__arms_mid_f1": 83.9,
      "mci_arms_q1__arms_mid_f2": 84.56,
      "mci_arms_q1__arms_mid_f3": 83.58,
      "mci_arms_mid__arms_p2_f1": 83.55,
      "mci_arms_mid__arms_p2_f2": 84.75,
      "mci_arms_mid__arms_p2_f3": 85.89,
      "mci_arms_q3__tricep_prep_f1": 86.68,
      "mci_arms_q3__tricep_prep_f2": 90.49,
      "mci_arms_q3__tricep_prep_f3": 84.78
    },
    "chest_clasp": {
      "char315": 85,
      "chest_clasp_q1": 85,
      "chest_clasp_q3": 85,
      "chest_clasp": 85,
      "chest_clasp_p1": 85,
      "mci_chest_clasp_q3__chest_clasp_f1": 85.52,
      "mci_chest_clasp_q3__chest_clasp_f2": 85.52,
      "mci_chest_clasp_q3__chest_clasp_f3": 85.52,
      "mci_char315__chest_clasp_p1_f1": 85.55,
      "mci_char315__chest_clasp_p1_f2": 85.83,
      "mci_char315__chest_clasp_p1_f3": 85.55,
      "mci_chest_clasp_p1__chest_clasp_q1_f1": 85.28,
      "mci_chest_clasp_p1__chest_clasp_q1_f2": 85.28,
      "mci_chest_clasp_p1__chest_clasp_q1_f3": 85.55,
      "mci_chest_clasp_q1__chest_clasp_q3_f1": 85.28,
      "mci_chest_clasp_q1__chest_clasp_q3_f2": 85.83,
      "mci_chest_clasp_q1__chest_clasp_q3_f3": 85.55
    },
    "standing_reach": {
      "neutral": 82.6,
      "arms_p1": 82.5,
      "arms_q1": 82.6,
      "arms_mid": 82.5,
      "arms_p2": 86.2,
      "arms_q3": 86.1,
      "standing_reach": 93.8,
      "mci_arms_p1__arms_q1_f1": 83.56,
      "mci_arms_p1__arms_q1_f2": 83.55,
      "mci_arms_p1__arms_q1_f3": 83.52,
      "mci_arms_p2__arms_q3_f1": 87.79,
      "mci_arms_p2__arms_q3_f2": 87.61,
      "mci_arms_p2__arms_q3_f3": 87.27,
      "mci_neutral__arms_p1_f1": 83.55,
      "mci_neutral__arms_p1_f2": 83.66,
      "mci_neutral__arms_p1_f3": 83.62,
      "mci_arms_q1__arms_mid_f1": 83.9,
      "mci_arms_q1__arms_mid_f2": 84.56,
      "mci_arms_q1__arms_mid_f3": 83.58,
      "mci_arms_mid__arms_p2_f1": 83.55,
      "mci_arms_mid__arms_p2_f2": 84.75,
      "mci_arms_mid__arms_p2_f3": 85.89,
      "mci_arms_q3__standing_reach_f1": 89.11,
      "mci_arms_q3__standing_reach_f2": 91.21,
      "mci_arms_q3__standing_reach_f3": 92.73
    },
    "side_bend_seated": {
      "seated_mat_prep": 72,
      "side_bend_p1": 72.5,
      "side_bend_q1": 72.5,
      "side_bend_mid": 91.5,
      "side_bend_q3": 80.5,
      "side_bend_seated": 72,
      "mci_side_bend_p1__side_bend_q1_f1": 73.34,
      "mci_side_bend_p1__side_bend_q1_f2": 73.69,
      "mci_seated_mat_prep__side_bend_p1_f1": 73.2,
      "mci_seated_mat_prep__side_bend_p1_f2": 74.36,
      "mci_seated_mat_prep__side_bend_p1_f3": 73.42,
      "mci_side_bend_q1__side_bend_mid_f1": 80.77,
      "mci_side_bend_q1__side_bend_mid_f2": 87.83,
      "mci_side_bend_q1__side_bend_mid_f3": 90.54,
      "mci_side_bend_mid__side_bend_q3_f1": 89.87,
      "mci_side_bend_mid__side_bend_q3_f2": 87.19,
      "mci_side_bend_mid__side_bend_q3_f3": 83.9,
      "mci_side_bend_q3__side_bend_seated_f1": 79.45,
      "mci_side_bend_q3__side_bend_seated_f2": 77.57,
      "mci_side_bend_q3__side_bend_seated_f3": 75.2
    },
    "side_bend_floor": {
      "seated_mat_prep": 72,
      "side_bend_p1": 72.5,
      "side_bend_q1": 72.5,
      "side_bend_mid": 91.5,
      "side_bend_q3": 80.5,
      "side_bend_seated": 72,
      "mci_side_bend_p1__side_bend_q1_f1": 73.34,
      "mci_side_bend_p1__side_bend_q1_f2": 73.69,
      "mci_seated_mat_prep__side_bend_p1_f1": 73.2,
      "mci_seated_mat_prep__side_bend_p1_f2": 74.36,
      "mci_seated_mat_prep__side_bend_p1_f3": 73.42,
      "mci_side_bend_q1__side_bend_mid_f1": 80.77,
      "mci_side_bend_q1__side_bend_mid_f2": 87.83,
      "mci_side_bend_q1__side_bend_mid_f3": 90.54,
      "mci_side_bend_mid__side_bend_q3_f1": 89.87,
      "mci_side_bend_mid__side_bend_q3_f2": 87.19,
      "mci_side_bend_mid__side_bend_q3_f3": 83.9,
      "mci_side_bend_q3__side_bend_seated_f1": 79.45,
      "mci_side_bend_q3__side_bend_seated_f2": 77.57,
      "mci_side_bend_q3__side_bend_seated_f3": 75.2
    },
    "seated_twist": {
      "seated_mat_prep": 78,
      "seated_twist_p1": 78,
      "seated_twist_mid": 78.5,
      "seated_twist": 79,
      "mci_seated_twist_mid__seated_twist_f1": 79.19,
      "mci_seated_twist_mid__seated_twist_f2": 79.35,
      "mci_seated_mat_prep__seated_twist_p1_f1": 78.55,
      "mci_seated_mat_prep__seated_twist_p1_f2": 78.55,
      "mci_seated_mat_prep__seated_twist_p1_f3": 78.28,
      "mci_seated_twist_p1__seated_twist_mid_f1": 78.96,
      "mci_seated_twist_p1__seated_twist_mid_f2": 79.36,
      "mci_seated_twist_p1__seated_twist_mid_f3": 79.49
    },
    "child_pose": {
      "child_prep": 76,
      "child_pose_p1": 66,
      "child_pose_q1": 62,
      "child_pose_p2": 52,
      "child_pose_mid": 45,
      "child_pose_q3": 34,
      "child_pose": 33.5,
      "mci_child_pose_q3__child_pose_f1": 34.67,
      "mci_child_pose_q3__child_pose_f2": 34.56,
      "mci_child_pose_q3__child_pose_f3": 34.42,
      "mci_child_prep__child_pose_p1_f1": 74.73,
      "mci_child_prep__child_pose_p1_f2": 72.56,
      "mci_child_prep__child_pose_p1_f3": 69.7,
      "mci_child_pose_p1__child_pose_q1_f1": 66.62,
      "mci_child_pose_p1__child_pose_q1_f2": 68.93,
      "mci_child_pose_p1__child_pose_q1_f3": 64.44,
      "mci_child_pose_q1__child_pose_p2_f1": 61.51,
      "mci_child_pose_q1__child_pose_p2_f2": 63.52,
      "mci_child_pose_q1__child_pose_p2_f3": 56.22,
      "mci_child_pose_p2__child_pose_mid_f1": 51.99,
      "mci_child_pose_p2__child_pose_mid_f2": 52.71,
      "mci_child_pose_p2__child_pose_mid_f3": 48.36,
      "mci_child_pose_mid__child_pose_q3_f1": 40.4,
      "mci_child_pose_mid__child_pose_q3_f2": 36.26,
      "mci_child_pose_mid__child_pose_q3_f3": 35.29
    },
    "cobra": {
      "child_pose": 33.5,
      "cobra_p1": 38.5,
      "cobra_q1": 42,
      "cobra_mid": 56.5,
      "cobra_q3": 60,
      "cobra": 62,
      "mci_cobra_p1__cobra_q1_f1": 40.16,
      "mci_cobra_p1__cobra_q1_f2": 40.94,
      "mci_cobra_p1__cobra_q1_f3": 41.64,
      "mci_cobra_q1__cobra_mid_f1": 46.1,
      "mci_cobra_q1__cobra_mid_f2": 49.78,
      "mci_cobra_q1__cobra_mid_f3": 53.56,
      "mci_cobra_mid__cobra_q3_f1": 57.5,
      "mci_cobra_mid__cobra_q3_f2": 58.6,
      "mci_cobra_mid__cobra_q3_f3": 59.4,
      "mci_cobra_q3__cobra_f1": 60.5,
      "mci_cobra_q3__cobra_f2": 61.0,
      "mci_cobra_q3__cobra_f3": 61.5
    },
    "hip_lunge": {
      "lunge_prep": 88,
      "hip_lunge_p1": 79.5,
      "hip_lunge_q1": 76.3,
      "hip_lunge_q2": 74.6,
      "hip_lunge_q3": 70.9,
      "hip_lunge_mid": 70.1,
      "hip_lunge": 68.1,
      "mci_hip_lunge_q1__hip_lunge_q2_f1": 76.85,
      "mci_hip_lunge_q1__hip_lunge_q2_f2": 76.42,
      "mci_hip_lunge_p1__hip_lunge_q1_f1": 79.75,
      "mci_hip_lunge_p1__hip_lunge_q1_f2": 78.51,
      "mci_lunge_prep__hip_lunge_p1_f1": 86.61,
      "mci_lunge_prep__hip_lunge_p1_f2": 84.35,
      "mci_lunge_prep__hip_lunge_p1_f3": 82.28,
      "mci_hip_lunge_q2__hip_lunge_q3_f1": 74.6,
      "mci_hip_lunge_q2__hip_lunge_q3_f2": 74.12,
      "mci_hip_lunge_q2__hip_lunge_q3_f3": 72.76,
      "mci_hip_lunge_q3__hip_lunge_mid_f1": 72,
      "mci_hip_lunge_q3__hip_lunge_mid_f2": 72.24,
      "mci_hip_lunge_q3__hip_lunge_mid_f3": 71.11,
      "mci_hip_lunge_mid__hip_lunge_f1": 70.71,
      "mci_hip_lunge_mid__hip_lunge_f2": 71.12,
      "mci_hip_lunge_mid__hip_lunge_f3": 69.79
    },
    "warrior_flow": {
      "warrior_prep": 82,
      "warrior_q1": 82,
      "warrior_p1": 89,
      "warrior_mid": 80.5,
      "warrior_s2": 83.5,
      "warrior_q3": 86,
      "warrior_s3": 78,
      "warrior_flow": 77.5,
      "warrior_s1": 81,
      "mci_warrior_prep__warrior_s1_f1": 82.88,
      "mci_warrior_prep__warrior_s1_f2": 82.37,
      "mci_warrior_s3__warrior_flow_f1": 78.79,
      "mci_warrior_s3__warrior_flow_f2": 78.74,
      "mci_warrior_s3__warrior_flow_f3": 78.52,
      "mci_warrior_s1__warrior_q1_f1": 82.31,
      "mci_warrior_s1__warrior_q1_f2": 82.74,
      "mci_warrior_s1__warrior_q1_f3": 82.84,
      "mci_warrior_q1__warrior_mid_f1": 82.76,
      "mci_warrior_q1__warrior_mid_f2": 82.92,
      "mci_warrior_q1__warrior_mid_f3": 81.82,
      "mci_warrior_mid__warrior_s2_f1": 82.03,
      "mci_warrior_mid__warrior_s2_f2": 82.95,
      "mci_warrior_mid__warrior_s2_f3": 83.82,
      "mci_warrior_s2__warrior_s3_f1": 78.6,
      "mci_warrior_s2__warrior_s3_f2": 79.48,
      "mci_warrior_s2__warrior_s3_f3": 78.67
    },
    "pigeon_seated": {
      "seated_neutral": 89,
      "pigeon_p1": 89,
      "pigeon_upright": 89,
      "pigeon_q1": 89,
      "pigeon_mid": 89,
      "pigeon_q3": 89,
      "pigeon_seated": 89,
      "mci_pigeon_q1__pigeon_mid_f1": 89.52,
      "mci_pigeon_q1__pigeon_mid_f2": 89.52,
      "mci_pigeon_q1__pigeon_mid_f3": 89.52,
      "mci_pigeon_mid__pigeon_q3_f1": 89.52,
      "mci_pigeon_mid__pigeon_q3_f2": 89.52,
      "mci_pigeon_mid__pigeon_q3_f3": 89.52,
      "mci_seated_neutral__pigeon_p1_f1": 89.83,
      "mci_seated_neutral__pigeon_p1_f2": 89.83,
      "mci_seated_neutral__pigeon_p1_f3": 89.83,
      "mci_pigeon_p1__pigeon_upright_f1": 89.83,
      "mci_pigeon_p1__pigeon_upright_f2": 89.83,
      "mci_pigeon_p1__pigeon_upright_f3": 89.83,
      "mci_pigeon_upright__pigeon_q1_f1": 89.83,
      "mci_pigeon_upright__pigeon_q1_f2": 89.83,
      "mci_pigeon_upright__pigeon_q1_f3": 89.83,
      "mci_pigeon_q3__pigeon_seated_f1": 89.83,
      "mci_pigeon_q3__pigeon_seated_f2": 89.83,
      "mci_pigeon_q3__pigeon_seated_f3": 89.83
    },
    "butterfly": {
      "butterfly_up": 78,
      "butterfly_q1": 78,
      "butterfly_p1": 78,
      "butterfly_mid": 78,
      "butterfly_q3": 78,
      "butterfly": 78,
      "mci_butterfly_up__butterfly_q1_f1": 78.52,
      "mci_butterfly_up__butterfly_q1_f2": 78.52,
      "mci_butterfly_p1__butterfly_mid_f1": 78.52,
      "mci_butterfly_p1__butterfly_mid_f2": 78.52,
      "mci_butterfly_q1__butterfly_p1_f1": 78.52,
      "mci_butterfly_q1__butterfly_p1_f2": 78.52,
      "mci_butterfly_q1__butterfly_p1_f3": 78.52,
      "mci_butterfly_mid__butterfly_q3_f1": 78.52,
      "mci_butterfly_mid__butterfly_q3_f2": 78.52,
      "mci_butterfly_mid__butterfly_q3_f3": 78.52,
      "mci_butterfly_q3__butterfly_f1": 78.52,
      "mci_butterfly_q3__butterfly_f2": 78.52,
      "mci_butterfly_q3__butterfly_f3": 78.52
    },
    "hamstring_seated": {
      "hamstring_prep": 76,
      "hamstring_q1": 75.6,
      "hamstring_p1": 73.9,
      "hamstring_mid": 70.6,
      "hamstring_q3": 71.6,
      "hamstring_seated": 64.7,
      "mci_hamstring_prep__hamstring_q1_f1": 76.77,
      "mci_hamstring_prep__hamstring_q1_f2": 76.57,
      "mci_hamstring_prep__hamstring_q1_f3": 76.53,
      "mci_hamstring_q1__hamstring_p1_f1": 76,
      "mci_hamstring_q1__hamstring_p1_f2": 75.74,
      "mci_hamstring_q1__hamstring_p1_f3": 75.17,
      "mci_hamstring_p1__hamstring_mid_f1": 74.04,
      "mci_hamstring_p1__hamstring_mid_f2": 73.23,
      "mci_hamstring_p1__hamstring_mid_f3": 72.36,
      "mci_hamstring_mid__hamstring_q3_f1": 72.7,
      "mci_hamstring_mid__hamstring_q3_f2": 73.6,
      "mci_hamstring_mid__hamstring_q3_f3": 73.07,
      "mci_hamstring_q3__hamstring_seated_f1": 70.46,
      "mci_hamstring_q3__hamstring_seated_f2": 69.15,
      "mci_hamstring_q3__hamstring_seated_f3": 67.15
    },
    "calf_stretch": {
      "calf_p1": 86,
      "calf_prep": 85.5,
      "calf_q1": 84.1,
      "calf_q3": 81.4,
      "calf_mid": 80.7,
      "calf_stretch": 73.5,
      "mci_calf_prep__calf_q1_f1": 86.18,
      "mci_calf_prep__calf_q1_f2": 85.57,
      "mci_calf_p1__calf_prep_f1": 86.85,
      "mci_calf_p1__calf_prep_f2": 86.61,
      "mci_calf_p1__calf_prep_f3": 86.54,
      "mci_calf_q1__calf_q3_f1": 84.14,
      "mci_calf_q1__calf_q3_f2": 83.61,
      "mci_calf_q1__calf_q3_f3": 82.79,
      "mci_calf_q3__calf_mid_f1": 82.23,
      "mci_calf_q3__calf_mid_f2": 82.23,
      "mci_calf_q3__calf_mid_f3": 81.88,
      "mci_calf_mid__calf_stretch_f1": 79.67,
      "mci_calf_mid__calf_stretch_f2": 78.3,
      "mci_calf_mid__calf_stretch_f3": 76.07
    }
  }
};

export const POSE_FRAME_OFFSET_X: Record<Gender, Record<string, Record<string, number>>> = {
  "female": {
    "shoulder_roll": {
      "sr_1": -3.09,
      "sr_1_2": -2.72,
      "sr_2": -4.43,
      "sr_2_3": -4.54,
      "sr_3": -4.86,
      "sr_3_4": -4.48,
      "mci_sr_2_3__sr_3_f1": -5.11,
      "mci_sr_2_3__sr_3_f2": -5.39,
      "mci_sr_4_1__sr_1_f1": -1,
      "mci_sr_4_1__sr_1_f2": -2.24,
      "mci_sr_4_1__sr_1_f3": -2.73,
      "mci_sr_1__sr_1_2_f1": -3.32,
      "mci_sr_1__sr_1_2_f2": -3.49,
      "mci_sr_1__sr_1_2_f3": -3.07,
      "mci_sr_1_2__sr_2_f1": -3.31,
      "mci_sr_1_2__sr_2_f2": -4.07,
      "mci_sr_1_2__sr_2_f3": -4.23,
      "mci_sr_2__sr_2_3_f1": -4.65,
      "mci_sr_2__sr_2_3_f2": -4.73,
      "mci_sr_2__sr_2_3_f3": -4.75,
      "mci_sr_3__sr_3_4_f1": -4.98,
      "mci_sr_3__sr_3_4_f2": -4.9,
      "mci_sr_3__sr_3_4_f3": -4.67,
      "mci_sr_3_4__sr_4_1_f1": -3.77,
      "mci_sr_3_4__sr_4_1_f2": -3.16,
      "mci_sr_3_4__sr_4_1_f3": -1.46
    },
    "cat_cow": {
      "cat_cow_q1": 4.1,
      "cat_cow": 4.69,
      "cat_round_q1": 1.86,
      "cat_round_q3": -2.05,
      "cat_round": -2.15,
      "mci_cat_mid__cat_round_q1_f1": 0.28,
      "mci_cat_mid__cat_round_q1_f2": 1.14,
      "mci_cat_round_q3__cat_round_f1": -2.33,
      "mci_cat_round_q3__cat_round_f2": -2.25,
      "mci_cat_cow_q1__cat_cow_f1": 4.23,
      "mci_cat_cow_q1__cat_cow_f2": 4.21,
      "mci_cat_cow_q1__cat_cow_f3": 4.35,
      "mci_cat_mid__cat_cow_q1_f1": 1.08,
      "mci_cat_mid__cat_cow_q1_f2": 2.14,
      "mci_cat_mid__cat_cow_q1_f3": 3.12,
      "mci_cat_round_q1__cat_round_q3_f1": 0.69,
      "mci_cat_round_q1__cat_round_q3_f2": -0.45,
      "mci_cat_round_q1__cat_round_q3_f3": -1.38
    },
    "ankle_circle": {
      "ankle_out": -1.69,
      "ankle_out_down": 3.31,
      "ankle_circle": -3.11,
      "ankle_down_in": 0.5,
      "ankle_in_up": 3.4,
      "mci_ankle_up__ankle_up_out_f2": 0.24,
      "mci_ankle_up__ankle_up_out_f1": 0.34,
      "mci_ankle_up__ankle_up_out_f3": -0.1,
      "mci_ankle_up_out__ankle_out_f1": -0.13,
      "mci_ankle_up_out__ankle_out_f2": 1.04,
      "mci_ankle_up_out__ankle_out_f3": -0.26,
      "mci_ankle_out__ankle_out_down_f1": 0.43,
      "mci_ankle_out__ankle_out_down_f2": 1.98,
      "mci_ankle_out__ankle_out_down_f3": 2.39,
      "mci_ankle_out_down__ankle_circle_f1": 1.11,
      "mci_ankle_out_down__ankle_circle_f2": -1.75,
      "mci_ankle_out_down__ankle_circle_f3": -1.31,
      "mci_ankle_circle__ankle_down_in_f1": -2.07,
      "mci_ankle_circle__ankle_down_in_f2": -2.23,
      "mci_ankle_circle__ankle_down_in_f3": -0.41,
      "mci_ankle_down_in__ankle_in_up_f1": 1.68,
      "mci_ankle_down_in__ankle_in_up_f2": 2.63,
      "mci_ankle_down_in__ankle_in_up_f3": 3.24,
      "mci_ankle_in_up__ankle_up_f1": 3.12,
      "mci_ankle_in_up__ankle_up_f2": 3.19,
      "mci_ankle_in_up__ankle_up_f3": 1.66
    },
    "neck_forward": {
      "neck_forward_p1": 1.63,
      "neck_forward": 1.35,
      "mci_seated_neutral__neck_forward_p1_f1": 0.34,
      "mci_seated_neutral__neck_forward_p1_f2": 1.06,
      "mci_neck_forward_p1__neck_forward_q1_f1": 1.04,
      "mci_neck_forward_p1__neck_forward_q1_f2": 0.71,
      "mci_neck_forward_p1__neck_forward_q1_f3": 0.48,
      "mci_neck_forward_mid__neck_forward_q3_f1": -0.13,
      "mci_neck_forward_mid__neck_forward_q3_f2": -0.11,
      "mci_neck_forward_mid__neck_forward_q3_f3": 0.01,
      "mci_neck_forward_q1__neck_forward_mid_f1": 0.15,
      "mci_neck_forward_q1__neck_forward_mid_f2": -0.08,
      "mci_neck_forward_q1__neck_forward_mid_f3": -0.14,
      "mci_neck_forward_q3__neck_forward_f1": 0.32,
      "mci_neck_forward_q3__neck_forward_f2": 0.76,
      "mci_neck_forward_q3__neck_forward_f3": 1.11
    },
    "neck_side": {
      "neck_side_mid": -0.27,
      "neck_side_q3": -1.17,
      "neck_side": -2.26,
      "mci_seated_neutral__neck_side_p1_f1": -0.12,
      "mci_seated_neutral__neck_side_p1_f2": -0.08,
      "mci_seated_neutral__neck_side_p1_f3": -0.06,
      "mci_neck_side_p1__neck_side_q1_f1": -0.06,
      "mci_neck_side_mid__neck_side_q3_f1": -0.41,
      "mci_neck_side_mid__neck_side_q3_f2": -0.66,
      "mci_neck_side_mid__neck_side_q3_f3": -0.95,
      "mci_neck_side_q1__neck_side_mid_f1": -0.14,
      "mci_neck_side_q1__neck_side_mid_f2": -0.12,
      "mci_neck_side_q1__neck_side_mid_f3": 0.09,
      "mci_neck_side_q3__neck_side_f1": -1.36,
      "mci_neck_side_q3__neck_side_f2": -1.71,
      "mci_neck_side_q3__neck_side_f3": -2.02,
      "mci_neck_side_p1__neck_side_q1_f2": -0.05,
      "mci_neck_side_p1__neck_side_q1_f3": -0.05
    },
    "neck_diagonal": {
      "neck_diagonal_p2": 0.45,
      "neck_diagonal": -4.22,
      "neck_diagonal_mid": -1.5,
      "neck_diagonal_q3": -2,
      "mci_seated_neutral__neck_diagonal_p1_f2": -0.09,
      "mci_seated_neutral__neck_diagonal_p1_f1": -0.15,
      "mci_seated_neutral__neck_diagonal_p1_f3": 0.2,
      "mci_neck_diagonal_p1__neck_diagonal_mid_f1": 0.39,
      "mci_neck_diagonal_p1__neck_diagonal_mid_f2": -0.14,
      "mci_neck_diagonal_p1__neck_diagonal_mid_f3": -0.84,
      "mci_neck_diagonal_mid__neck_diagonal_q3_f1": -1.62,
      "mci_neck_diagonal_mid__neck_diagonal_q3_f2": -1.62,
      "mci_neck_diagonal_mid__neck_diagonal_q3_f3": -1.85,
      "mci_neck_diagonal_q3__neck_diagonal_f1": -2.8,
      "mci_neck_diagonal_q3__neck_diagonal_f2": -3.39,
      "mci_neck_diagonal_q3__neck_diagonal_f3": -3.84
    },
    "shoulder_open": {
      "shoulder_open_p1": 0.59,
      "shoulder_open_mid": -4.97,
      "shoulder_open_q1": -1.5,
      "shoulder_open_q3": -2.2,
      "shoulder_open": -2.2,
      "mci_shoulder_open_q3__shoulder_open_f1": -2.65,
      "mci_shoulder_open_q3__shoulder_open_f2": -2.57,
      "mci_seated_neutral__shoulder_open_p1_f1": 0,
      "mci_seated_neutral__shoulder_open_p1_f2": 0.19,
      "mci_seated_neutral__shoulder_open_p1_f3": 0.65,
      "mci_shoulder_open_p1__shoulder_open_q1_f1": 0.27,
      "mci_shoulder_open_p1__shoulder_open_q1_f2": -0.92,
      "mci_shoulder_open_p1__shoulder_open_q1_f3": -1.26,
      "mci_shoulder_open_q1__shoulder_open_q3_f1": -1.8,
      "mci_shoulder_open_q1__shoulder_open_q3_f2": -1.96,
      "mci_shoulder_open_q1__shoulder_open_q3_f3": -2.05
    },
    "arm_cross": {
      "arm_cross_p1": -2.09,
      "arm_cross_mid": -6.14,
      "arm_cross_q3": -6.31,
      "arm_cross": -7.6,
      "arm_cross_q1": 0.39,
      "arm_cross_p2": -6.84,
      "mci_arm_cross_mid__arm_cross_p2_f1": -6.18,
      "mci_arm_cross_mid__arm_cross_p2_f2": -6.43,
      "mci_arm_cross_mid__arm_cross_p2_f3": -6.69,
      "mci_arm_cross_p2__arm_cross_q3_f1": -6.73,
      "mci_arm_cross_p2__arm_cross_q3_f2": -6.62,
      "mci_arm_cross_p2__arm_cross_q3_f3": -6.32,
      "mci_neutral__arm_cross_p1_f1": -1.43,
      "mci_neutral__arm_cross_p1_f2": -3.04,
      "mci_neutral__arm_cross_p1_f3": -4.65,
      "mci_arm_cross_p1__arm_cross_q1_f1": -1.37,
      "mci_arm_cross_p1__arm_cross_q1_f2": -0.45,
      "mci_arm_cross_p1__arm_cross_q1_f3": 0.19,
      "mci_arm_cross_q1__arm_cross_mid_f1": -1.34,
      "mci_arm_cross_q1__arm_cross_mid_f2": -3.14,
      "mci_arm_cross_q1__arm_cross_mid_f3": -4.72,
      "mci_arm_cross_q3__arm_cross_f1": -6.64,
      "mci_arm_cross_q3__arm_cross_f2": -6.9,
      "mci_arm_cross_q3__arm_cross_f3": -7.15
    },
    "tricep_stretch": {
      "tricep_stretch": 1.07,
      "tricep_prep": 0.49,
      "mci_tricep_prep__tricep_stretch_f1": 0.68,
      "mci_tricep_prep__tricep_stretch_f2": 0.95,
      "mci_neutral__arms_p1_f1": 0.09,
      "mci_neutral__arms_p1_f2": 0.16,
      "mci_neutral__arms_p1_f3": 0.2,
      "mci_arms_p1__arms_q1_f1": 0.18,
      "mci_arms_p1__arms_q1_f2": 0.14,
      "mci_arms_p1__arms_q1_f3": 0.08,
      "mci_arms_q1__arms_mid_f1": -0.05,
      "mci_arms_q1__arms_mid_f2": 0.13,
      "mci_arms_q1__arms_mid_f3": 0.04,
      "mci_arms_mid__arms_p2_f1": 0.02,
      "mci_arms_mid__arms_p2_f2": -0.03,
      "mci_arms_mid__arms_p2_f3": -0.05,
      "mci_arms_p2__arms_q3_f1": 0.05,
      "mci_arms_p2__arms_q3_f2": 0.06,
      "mci_arms_p2__arms_q3_f3": 0.04,
      "mci_arms_q3__tricep_prep_f1": -0.57,
      "mci_arms_q3__tricep_prep_f2": -1.28,
      "mci_arms_q3__tricep_prep_f3": -1.86
    },
    "chest_clasp": {
      "chest_clasp_q1": 5.59,
      "chest_clasp_q3": 3.99,
      "chest_clasp": 4.23,
      "chest_clasp_p1": 4.39,
      "chest_clasp_mid": 3.91,
      "mci_chest_clasp_p1__chest_clasp_mid_f1": 4.39,
      "mci_chest_clasp_p1__chest_clasp_mid_f2": 4.04,
      "mci_chest_clasp_p1__chest_clasp_mid_f3": 3.88,
      "mci_chest_clasp_q3__chest_clasp_f1": 4.14,
      "mci_chest_clasp_q3__chest_clasp_f2": 4.27,
      "mci_chest_clasp_mid__chest_clasp_q3_f1": 3.73,
      "mci_chest_clasp_mid__chest_clasp_q3_f2": 3.74,
      "mci_chest_clasp_mid__chest_clasp_q3_f3": 3.97,
      "mci_char315__chest_clasp_q1_f1": 1.11,
      "mci_char315__chest_clasp_q1_f2": 2.47,
      "mci_char315__chest_clasp_q1_f3": 3.97,
      "mci_chest_clasp_q1__chest_clasp_p1_f1": 5.42,
      "mci_chest_clasp_q1__chest_clasp_p1_f2": 5.38,
      "mci_chest_clasp_q1__chest_clasp_p1_f3": 4.68
    },
    "side_bend_seated": {
      "side_bend_p1": 7.42,
      "side_bend_q1": 6.32,
      "side_bend_mid": -3.74,
      "side_bend_q3": -3.94,
      "side_bend_seated": -4.83,
      "mci_side_bend_p1__side_bend_q1_f1": 7.37,
      "mci_side_bend_p1__side_bend_q1_f2": 6.8,
      "mci_seated_mat_prep__side_bend_p1_f1": -0.49,
      "mci_seated_mat_prep__side_bend_p1_f2": 0.53,
      "mci_seated_mat_prep__side_bend_p1_f3": 4.07,
      "mci_side_bend_q1__side_bend_mid_f1": 3.72,
      "mci_side_bend_q1__side_bend_mid_f2": 0.71,
      "mci_side_bend_q1__side_bend_mid_f3": -2.57,
      "mci_side_bend_mid__side_bend_q3_f1": -3.79,
      "mci_side_bend_mid__side_bend_q3_f2": -4.03,
      "mci_side_bend_mid__side_bend_q3_f3": -4.05,
      "mci_side_bend_q3__side_bend_seated_f1": -4.14,
      "mci_side_bend_q3__side_bend_seated_f2": -4.49,
      "mci_side_bend_q3__side_bend_seated_f3": -4.65
    },
    "side_bend_floor": {
      "side_bend_p1": 7.42,
      "side_bend_q1": 6.32,
      "side_bend_mid": -3.74,
      "side_bend_q3": -3.94,
      "side_bend_seated": -4.83,
      "mci_side_bend_p1__side_bend_q1_f1": 7.37,
      "mci_side_bend_p1__side_bend_q1_f2": 6.8,
      "mci_seated_mat_prep__side_bend_p1_f1": -0.49,
      "mci_seated_mat_prep__side_bend_p1_f2": 0.53,
      "mci_seated_mat_prep__side_bend_p1_f3": 4.07,
      "mci_side_bend_q1__side_bend_mid_f1": 3.72,
      "mci_side_bend_q1__side_bend_mid_f2": 0.71,
      "mci_side_bend_q1__side_bend_mid_f3": -2.57,
      "mci_side_bend_mid__side_bend_q3_f1": -3.79,
      "mci_side_bend_mid__side_bend_q3_f2": -4.03,
      "mci_side_bend_mid__side_bend_q3_f3": -4.05,
      "mci_side_bend_q3__side_bend_seated_f1": -4.14,
      "mci_side_bend_q3__side_bend_seated_f2": -4.49,
      "mci_side_bend_q3__side_bend_seated_f3": -4.65
    },
    "seated_twist": {
      "seated_twist_p1": -1.14,
      "seated_twist_mid": -1.02,
      "seated_twist": -1.27,
      "mci_seated_twist_p1__seated_twist_mid_f1": -1.03,
      "mci_seated_twist_p1__seated_twist_mid_f2": -1.03,
      "mci_seated_twist_p1__seated_twist_mid_f3": -0.98,
      "mci_seated_mat_prep__seated_twist_p1_f1": 0.08,
      "mci_seated_mat_prep__seated_twist_p1_f2": -0.5,
      "mci_seated_mat_prep__seated_twist_p1_f3": -0.45,
      "mci_seated_twist_mid__seated_twist_f1": -0.87,
      "mci_seated_twist_mid__seated_twist_f2": -1.05,
      "mci_seated_twist_mid__seated_twist_f3": -1.2
    },
    "pigeon_seated": {
      "pigeon_upright": 1.43,
      "pigeon_q1": 1.38,
      "pigeon_mid": 0.9,
      "pigeon_q3": 1.54,
      "pigeon_seated": 1.5,
      "mci_pigeon_mid__pigeon_q3_f1": 1.33,
      "mci_pigeon_mid__pigeon_q3_f2": 1.58,
      "mci_pigeon_q1__pigeon_mid_f1": 1.37,
      "mci_pigeon_q1__pigeon_mid_f2": 1.51,
      "mci_pigeon_q1__pigeon_mid_f3": 1.3,
      "mci_pigeon_q3__pigeon_seated_f1": 1.62,
      "mci_pigeon_q3__pigeon_seated_f2": 1.58,
      "mci_pigeon_q3__pigeon_seated_f3": 1.54,
      "mci_pigeon_p1__pigeon_upright_f1": 1.25,
      "mci_pigeon_p1__pigeon_upright_f2": 1.09,
      "mci_pigeon_p1__pigeon_upright_f3": 1.33,
      "mci_pigeon_upright__pigeon_q1_f1": 1.67,
      "mci_pigeon_upright__pigeon_q1_f2": 1.88,
      "mci_pigeon_upright__pigeon_q1_f3": 1.71
    },
    "hamstring_seated": {
      "hamstring_q1": -3.91,
      "hamstring_p1": -3.71,
      "hamstring_mid": -3.71,
      "hamstring_q3": -3.61,
      "hamstring_seated": -3.71,
      "mci_hamstring_q1__hamstring_p1_f1": -4.08,
      "mci_hamstring_q1__hamstring_p1_f2": -4.66,
      "mci_hamstring_prep__hamstring_q1_f1": -1.73,
      "mci_hamstring_prep__hamstring_q1_f2": -3.54,
      "mci_hamstring_prep__hamstring_q1_f3": -4.03,
      "mci_hamstring_p1__hamstring_mid_f1": -3.6,
      "mci_hamstring_p1__hamstring_mid_f2": -3.2,
      "mci_hamstring_p1__hamstring_mid_f3": -3.51,
      "mci_hamstring_mid__hamstring_q3_f1": -4.26,
      "mci_hamstring_mid__hamstring_q3_f2": -4.63,
      "mci_hamstring_mid__hamstring_q3_f3": -3.86,
      "mci_hamstring_q3__hamstring_seated_f1": -4.09,
      "mci_hamstring_q3__hamstring_seated_f2": -4.53,
      "mci_hamstring_q3__hamstring_seated_f3": -4.24
    },
    "butterfly": {
      "mci_butterfly_up__butterfly_q1_f1": 0.02,
      "mci_butterfly_up__butterfly_q1_f2": 0.01,
      "mci_butterfly_up__butterfly_q1_f3": -0.02,
      "mci_butterfly_q1__butterfly_p1_f1": -0.05,
      "mci_butterfly_q1__butterfly_p1_f2": -0.52,
      "mci_butterfly_q1__butterfly_p1_f3": -0.48,
      "mci_butterfly_p1__butterfly_mid_f1": 0.03,
      "mci_butterfly_p1__butterfly_mid_f2": -0.59,
      "mci_butterfly_p1__butterfly_mid_f3": 0.05,
      "mci_butterfly_mid__butterfly_q3_f1": 0.02,
      "mci_butterfly_mid__butterfly_q3_f2": -0.16,
      "mci_butterfly_mid__butterfly_q3_f3": -0.1,
      "mci_butterfly_q3__butterfly_f1": -0.09,
      "mci_butterfly_q3__butterfly_f2": 0.04
    },
    "standing_reach": {
      "mci_neutral__arms_p1_f1": 0.09,
      "mci_neutral__arms_p1_f2": 0.16,
      "mci_neutral__arms_p1_f3": 0.2,
      "mci_arms_p1__arms_q1_f1": 0.18,
      "mci_arms_p1__arms_q1_f2": 0.14,
      "mci_arms_p1__arms_q1_f3": 0.08,
      "mci_arms_q1__arms_mid_f1": -0.05,
      "mci_arms_q1__arms_mid_f2": 0.13,
      "mci_arms_q1__arms_mid_f3": 0.04,
      "mci_arms_mid__arms_p2_f1": 0.02,
      "mci_arms_mid__arms_p2_f2": -0.03,
      "mci_arms_mid__arms_p2_f3": -0.05,
      "mci_arms_p2__arms_q3_f1": 0.05,
      "mci_arms_p2__arms_q3_f2": 0.06,
      "mci_arms_p2__arms_q3_f3": 0.04,
      "mci_arms_q3__standing_reach_f1": -0.06,
      "mci_arms_q3__standing_reach_f2": -0.04,
      "mci_arms_q3__standing_reach_f3": -0.01
    },
    "warrior_flow": {
      "mci_warrior_prep__warrior_s1_f1": 0.05,
      "mci_warrior_prep__warrior_s1_f2": 0.08,
      "mci_warrior_prep__warrior_s1_f3": 0.04,
      "mci_warrior_s1__warrior_q1_f1": 0.02,
      "mci_warrior_s1__warrior_q1_f2": -0.12,
      "mci_warrior_s1__warrior_q1_f3": 0.06,
      "mci_warrior_q1__warrior_p1_f1": -0.19,
      "mci_warrior_q1__warrior_p1_f2": -0.36,
      "mci_warrior_q1__warrior_p1_f3": -0.42,
      "mci_warrior_p1__warrior_mid_f1": 0.15,
      "mci_warrior_p1__warrior_mid_f2": 0.08,
      "mci_warrior_p1__warrior_mid_f3": -0.06,
      "mci_warrior_mid__warrior_s3_f1": 0.01,
      "mci_warrior_mid__warrior_s3_f2": 0.1,
      "mci_warrior_mid__warrior_s3_f3": 0.13,
      "mci_warrior_s3__warrior_flow_f1": -0.05,
      "mci_warrior_s3__warrior_flow_f2": -0.12
    },
    "calf_stretch": {
      "mci_calf_prep__calf_q1_f1": -0.07,
      "mci_calf_prep__calf_q1_f2": -0.06,
      "mci_calf_prep__calf_q1_f3": -0.04,
      "mci_calf_q1__calf_q3_f1": 0.04,
      "mci_calf_q1__calf_q3_f2": -0.08,
      "mci_calf_q1__calf_q3_f3": -0.05,
      "mci_calf_q3__calf_mid_f1": -0.05,
      "mci_calf_q3__calf_mid_f2": 0.04,
      "mci_calf_q3__calf_mid_f3": 0.02,
      "mci_calf_mid__calf_stretch_f1": -0.01,
      "mci_calf_mid__calf_stretch_f2": 0.03,
      "mci_calf_mid__calf_stretch_f3": -0.07
    },
    "child_pose": {
      "mci_child_prep__child_pose_p1_f1": 0.04,
      "mci_child_prep__child_pose_p1_f2": 0.02,
      "mci_child_prep__child_pose_p1_f3": 0.15,
      "mci_child_pose_p1__child_pose_p2_f1": -0.66,
      "mci_child_pose_p1__child_pose_p2_f2": -1.49,
      "mci_child_pose_p1__child_pose_p2_f3": -0.78,
      "mci_child_pose_p2__child_pose_mid_f1": -0.18,
      "mci_child_pose_p2__child_pose_mid_f2": -0.32,
      "mci_child_pose_p2__child_pose_mid_f3": -0.26,
      "mci_child_pose_mid__child_pose_q3_f1": -0.81,
      "mci_child_pose_mid__child_pose_q3_f2": -0.88,
      "mci_child_pose_mid__child_pose_q3_f3": -0.41,
      "mci_child_pose_q3__child_pose_f1": -0.1,
      "mci_child_pose_q3__child_pose_f2": -0.06,
      "mci_child_pose_q3__child_pose_f3": 0
    },
    "cobra": {
      "mci_cobra_p1__cobra_q1_f1": 1.26,
      "mci_cobra_p1__cobra_q1_f2": 0.6,
      "mci_cobra_p1__cobra_q1_f3": 0.21,
      "mci_cobra_q1__cobra_mid_f1": -0.04,
      "mci_cobra_q1__cobra_mid_f2": -0.15,
      "mci_cobra_q1__cobra_mid_f3": 0.15,
      "mci_cobra_mid__cobra_q3_f1": 0.11,
      "mci_cobra_mid__cobra_q3_f2": 0.37,
      "mci_cobra_mid__cobra_q3_f3": 0.3,
      "mci_cobra_q3__cobra_f1": 0.11,
      "mci_cobra_q3__cobra_f2": -0.42,
      "mci_cobra_q3__cobra_f3": -0.1
    },
    "hip_lunge": {
      "mci_lunge_prep__hip_lunge_p1_f1": -0.13,
      "mci_lunge_prep__hip_lunge_p1_f2": -0.26,
      "mci_lunge_prep__hip_lunge_p1_f3": -0.06,
      "mci_hip_lunge_p1__hip_lunge_q1_f1": 0.16,
      "mci_hip_lunge_p1__hip_lunge_q1_f2": 0.18,
      "mci_hip_lunge_p1__hip_lunge_q1_f3": 0.21,
      "mci_hip_lunge_q1__hip_lunge_mid_f1": 0.24,
      "mci_hip_lunge_q1__hip_lunge_mid_f2": 0.18,
      "mci_hip_lunge_q1__hip_lunge_mid_f3": 0.06,
      "mci_hip_lunge_mid__hip_lunge_f1": 0.38,
      "mci_hip_lunge_mid__hip_lunge_f2": 0.28,
      "mci_hip_lunge_mid__hip_lunge_f3": 0.15
    }
  },
  "male": {
    "cat_cow": {
      "cat_cow_q1": 4.3,
      "cat_cow": 6.25,
      "cat_round_q1": 1.37,
      "cat_round_q3": 1.17,
      "cat_round": 0.8,
      "mci_cat_cow_q1__cat_cow_f1": 4.93,
      "mci_cat_cow_q1__cat_cow_f2": 5.63,
      "mci_cat_mid__cat_cow_q1_f1": 1.25,
      "mci_cat_mid__cat_cow_q1_f2": 2.83,
      "mci_cat_mid__cat_cow_q1_f3": 3.43,
      "mci_cat_mid__cat_round_q1_f1": 0.32,
      "mci_cat_mid__cat_round_q1_f2": 0.81,
      "mci_cat_mid__cat_round_q1_f3": 1.04,
      "mci_cat_round_q1__cat_round_q3_f1": 1.14,
      "mci_cat_round_q1__cat_round_q3_f2": 0.73,
      "mci_cat_round_q1__cat_round_q3_f3": 1.03,
      "mci_cat_round_q3__cat_round_f1": 2.57,
      "mci_cat_round_q3__cat_round_f2": 3.39,
      "mci_cat_round_q3__cat_round_f3": 0.57
    },
    "ankle_circle": {
      "ankle_up_out": -2.2,
      "ankle_out": -5.18,
      "ankle_out_down": -2.23,
      "ankle_circle": -1.29,
      "ankle_down_in": -0.64,
      "ankle_in": -6.72,
      "ankle_in_up": -1.4,
      "mci_ankle_circle__ankle_down_in_f1": -1.16,
      "mci_ankle_circle__ankle_down_in_f2": -1.08,
      "mci_ankle_circle__ankle_down_in_f3": -1.16,
      "mci_ankle_up__ankle_up_out_f1": 0.66,
      "mci_ankle_up__ankle_up_out_f2": 1.31,
      "mci_ankle_up__ankle_up_out_f3": -0.37,
      "mci_ankle_up_out__ankle_out_f1": -1.9,
      "mci_ankle_up_out__ankle_out_f2": -1.44,
      "mci_ankle_up_out__ankle_out_f3": -3.38,
      "mci_ankle_out__ankle_out_down_f1": -4.09,
      "mci_ankle_out__ankle_out_down_f2": -3.33,
      "mci_ankle_out__ankle_out_down_f3": -2.87,
      "mci_ankle_out_down__ankle_circle_f1": -1.68,
      "mci_ankle_out_down__ankle_circle_f2": -1.21,
      "mci_ankle_out_down__ankle_circle_f3": -1.18,
      "mci_ankle_down_in__ankle_in_f1": -1.66,
      "mci_ankle_down_in__ankle_in_f2": -2.17,
      "mci_ankle_down_in__ankle_in_f3": -4,
      "mci_ankle_in__ankle_in_up_f1": -4.72,
      "mci_ankle_in__ankle_in_up_f2": -2.94,
      "mci_ankle_in__ankle_in_up_f3": -2.14,
      "mci_ankle_in_up__ankle_up_f1": -0.68,
      "mci_ankle_in_up__ankle_up_f2": -0.13,
      "mci_ankle_in_up__ankle_up_f3": -0.04
    },
    "neck_diagonal": {
      "neck_diagonal_q1": 2.55,
      "neck_diagonal_mid": 2.95,
      "neck_diagonal_q3": 2.88,
      "neck_diagonal": 0.28,
      "neck_diagonal_p1": 2.54,
      "mci_neck_diagonal_p1__neck_diagonal_q1_f1": 2.61,
      "mci_neck_diagonal_p1__neck_diagonal_q1_f2": 2.6,
      "mci_neck_diagonal_p1__neck_diagonal_q1_f3": 2.71,
      "mci_neck_diagonal_mid__neck_diagonal_q3_f1": 3.04,
      "mci_neck_diagonal_mid__neck_diagonal_q3_f2": 3.02,
      "mci_neck_diagonal_mid__neck_diagonal_q3_f3": 2.87,
      "mci_seated_neutral__neck_diagonal_p1_f1": 0.33,
      "mci_seated_neutral__neck_diagonal_p1_f2": 0.78,
      "mci_seated_neutral__neck_diagonal_p1_f3": 1.78,
      "mci_neck_diagonal_q1__neck_diagonal_mid_f1": 2.69,
      "mci_neck_diagonal_q1__neck_diagonal_mid_f2": 2.8,
      "mci_neck_diagonal_q1__neck_diagonal_mid_f3": 2.86,
      "mci_neck_diagonal_q3__neck_diagonal_f1": 2.72,
      "mci_neck_diagonal_q3__neck_diagonal_f2": 1.98,
      "mci_neck_diagonal_q3__neck_diagonal_f3": 1.16
    },
    "arm_cross": {
      "arm_cross_p1": -1.97,
      "arm_cross_mid": 5.74,
      "arm_cross_q3": 7.4,
      "arm_cross": 7.09,
      "arm_cross_q1": -0.78,
      "mci_arm_cross_q3__arm_cross_f1": 7.48,
      "mci_arm_cross_q3__arm_cross_f2": 7.33,
      "mci_arm_cross_q3__arm_cross_f3": 7.3,
      "mci_neutral__arm_cross_p1_f1": -1.05,
      "mci_neutral__arm_cross_p1_f2": -2.1,
      "mci_neutral__arm_cross_p1_f3": -2.05,
      "mci_arm_cross_p1__arm_cross_q1_f1": -1.15,
      "mci_arm_cross_p1__arm_cross_q1_f2": -0.64,
      "mci_arm_cross_p1__arm_cross_q1_f3": -0.81,
      "mci_arm_cross_q1__arm_cross_mid_f1": 1.27,
      "mci_arm_cross_q1__arm_cross_mid_f2": 2.95,
      "mci_arm_cross_q1__arm_cross_mid_f3": 4.38,
      "mci_arm_cross_mid__arm_cross_q3_f1": 6.35,
      "mci_arm_cross_mid__arm_cross_q3_f2": 6.6,
      "mci_arm_cross_mid__arm_cross_q3_f3": 7.13
    },
    "chest_clasp": {
      "chest_clasp_q1": 0.46,
      "chest_clasp_q3": 3.89,
      "chest_clasp": 2.81,
      "mci_chest_clasp_q3__chest_clasp_f1": 3.52,
      "mci_chest_clasp_q3__chest_clasp_f2": 3.12,
      "mci_chest_clasp_q3__chest_clasp_f3": 2.64,
      "mci_char315__chest_clasp_p1_f1": -0.33,
      "mci_char315__chest_clasp_p1_f2": -0.86,
      "mci_char315__chest_clasp_p1_f3": -1.01,
      "mci_chest_clasp_p1__chest_clasp_q1_f1": -0.98,
      "mci_chest_clasp_p1__chest_clasp_q1_f2": -0.5,
      "mci_chest_clasp_p1__chest_clasp_q1_f3": -0.09,
      "mci_chest_clasp_q1__chest_clasp_q3_f1": 1.05,
      "mci_chest_clasp_q1__chest_clasp_q3_f2": 2.16,
      "mci_chest_clasp_q1__chest_clasp_q3_f3": 3.65
    },
    "side_bend_seated": {
      "side_bend_p1": 7,
      "side_bend_q1": 8.4,
      "side_bend_q3": -3.92,
      "side_bend_seated": -5.25,
      "mci_seated_mat_prep__side_bend_p1_f1": -1.18,
      "mci_seated_mat_prep__side_bend_p1_f2": 0.06,
      "mci_seated_mat_prep__side_bend_p1_f3": 3.58,
      "mci_side_bend_p1__side_bend_q1_f1": 7.18,
      "mci_side_bend_p1__side_bend_q1_f2": 8.06,
      "mci_side_bend_q1__side_bend_mid_f1": 6.81,
      "mci_side_bend_q1__side_bend_mid_f2": 3.48,
      "mci_side_bend_q1__side_bend_mid_f3": 0.64,
      "mci_side_bend_mid__side_bend_q3_f1": -1.45,
      "mci_side_bend_mid__side_bend_q3_f2": -2.99,
      "mci_side_bend_mid__side_bend_q3_f3": -3.23,
      "mci_side_bend_q3__side_bend_seated_f1": -4.23,
      "mci_side_bend_q3__side_bend_seated_f2": -4.59,
      "mci_side_bend_q3__side_bend_seated_f3": -4.88
    },
    "side_bend_floor": {
      "side_bend_p1": 7,
      "side_bend_q1": 8.4,
      "side_bend_q3": -3.92,
      "side_bend_seated": -5.25,
      "mci_seated_mat_prep__side_bend_p1_f1": -1.18,
      "mci_seated_mat_prep__side_bend_p1_f2": 0.06,
      "mci_seated_mat_prep__side_bend_p1_f3": 3.58,
      "mci_side_bend_p1__side_bend_q1_f1": 7.18,
      "mci_side_bend_p1__side_bend_q1_f2": 8.06,
      "mci_side_bend_q1__side_bend_mid_f1": 6.81,
      "mci_side_bend_q1__side_bend_mid_f2": 3.48,
      "mci_side_bend_q1__side_bend_mid_f3": 0.64,
      "mci_side_bend_mid__side_bend_q3_f1": -1.45,
      "mci_side_bend_mid__side_bend_q3_f2": -2.99,
      "mci_side_bend_mid__side_bend_q3_f3": -3.23,
      "mci_side_bend_q3__side_bend_seated_f1": -4.23,
      "mci_side_bend_q3__side_bend_seated_f2": -4.59,
      "mci_side_bend_q3__side_bend_seated_f3": -4.88
    },
    "seated_twist": {
      "seated_twist_p1": 0.85,
      "seated_twist_mid": -0.63,
      "seated_twist": 0.84,
      "mci_seated_twist_mid__seated_twist_f1": 1.71,
      "mci_seated_twist_mid__seated_twist_f2": 1.24,
      "mci_seated_mat_prep__seated_twist_p1_f1": 0.21,
      "mci_seated_mat_prep__seated_twist_p1_f2": 0.1,
      "mci_seated_mat_prep__seated_twist_p1_f3": 0.27,
      "mci_seated_twist_p1__seated_twist_mid_f1": 0.41,
      "mci_seated_twist_p1__seated_twist_mid_f2": 0.14,
      "mci_seated_twist_p1__seated_twist_mid_f3": -0.16
    },
    "pigeon_seated": {
      "pigeon_p1": -2.41,
      "pigeon_upright": -4.44,
      "pigeon_q1": -5.39,
      "pigeon_mid": -4.56,
      "pigeon_q3": -5.42,
      "pigeon_seated": -5.4,
      "mci_pigeon_q1__pigeon_mid_f1": -5.15,
      "mci_pigeon_q1__pigeon_mid_f2": -4.46,
      "mci_pigeon_q1__pigeon_mid_f3": -4.39,
      "mci_pigeon_mid__pigeon_q3_f1": -4.39,
      "mci_pigeon_mid__pigeon_q3_f2": -4.47,
      "mci_pigeon_mid__pigeon_q3_f3": -5.19,
      "mci_seated_neutral__pigeon_p1_f1": -0.77,
      "mci_seated_neutral__pigeon_p1_f2": -0.83,
      "mci_seated_neutral__pigeon_p1_f3": -1.48,
      "mci_pigeon_p1__pigeon_upright_f1": -1.81,
      "mci_pigeon_p1__pigeon_upright_f2": -2.68,
      "mci_pigeon_p1__pigeon_upright_f3": -3.55,
      "mci_pigeon_upright__pigeon_q1_f1": -4.03,
      "mci_pigeon_upright__pigeon_q1_f2": -3.68,
      "mci_pigeon_upright__pigeon_q1_f3": -4.62,
      "mci_pigeon_q3__pigeon_seated_f1": -5.21,
      "mci_pigeon_q3__pigeon_seated_f2": -4.88,
      "mci_pigeon_q3__pigeon_seated_f3": -5.06
    },
    "butterfly": {
      "butterfly_q1": -0.29,
      "butterfly_p1": -0.32,
      "butterfly_mid": -0.31,
      "butterfly_q3": -0.36,
      "mci_butterfly_up__butterfly_q1_f1": -0.05,
      "mci_butterfly_up__butterfly_q1_f2": -0.05,
      "mci_butterfly_p1__butterfly_mid_f1": -1.6,
      "mci_butterfly_p1__butterfly_mid_f2": -1.08,
      "mci_butterfly_q1__butterfly_p1_f1": -0.44,
      "mci_butterfly_q1__butterfly_p1_f2": -0.98,
      "mci_butterfly_q1__butterfly_p1_f3": -1.34,
      "mci_butterfly_mid__butterfly_q3_f1": -0.29,
      "mci_butterfly_mid__butterfly_q3_f2": -0.33,
      "mci_butterfly_mid__butterfly_q3_f3": -0.5,
      "mci_butterfly_q3__butterfly_f1": -0.63,
      "mci_butterfly_q3__butterfly_f2": -0.5,
      "mci_butterfly_q3__butterfly_f3": -0.13
    },
    "hamstring_seated": {
      "hamstring_q1": 0.43,
      "hamstring_p1": 2.64,
      "hamstring_mid": 0.94,
      "hamstring_q3": 0.76,
      "hamstring_seated": 0.76,
      "mci_hamstring_prep__hamstring_q1_f1": 0.05,
      "mci_hamstring_prep__hamstring_q1_f2": 0.13,
      "mci_hamstring_prep__hamstring_q1_f3": 0.07,
      "mci_hamstring_q1__hamstring_p1_f1": 0.94,
      "mci_hamstring_q1__hamstring_p1_f2": 1.35,
      "mci_hamstring_q1__hamstring_p1_f3": 1.91,
      "mci_hamstring_p1__hamstring_mid_f1": 2.11,
      "mci_hamstring_p1__hamstring_mid_f2": 1.7,
      "mci_hamstring_p1__hamstring_mid_f3": 1.31,
      "mci_hamstring_mid__hamstring_q3_f1": 0.91,
      "mci_hamstring_mid__hamstring_q3_f2": 1.15,
      "mci_hamstring_mid__hamstring_q3_f3": 1.15,
      "mci_hamstring_q3__hamstring_seated_f1": 0.61,
      "mci_hamstring_q3__hamstring_seated_f2": 0.41,
      "mci_hamstring_q3__hamstring_seated_f3": 0.46
    },
    "shoulder_roll": {
      "mci_sr_1_2__sr_2_f1": -1.18,
      "mci_sr_1_2__sr_2_f2": -0.57,
      "mci_sr_3__sr_3_4_f1": 0.08,
      "mci_sr_3__sr_3_4_f2": 0.09,
      "mci_sr_3__sr_3_4_f3": 0.11,
      "mci_sr_2_3__sr_3_f1": 0,
      "mci_sr_2_3__sr_3_f2": 0.04,
      "mci_sr_2_3__sr_3_f3": 0.05,
      "mci_sr_1__sr_1_2_f1": 0.02,
      "mci_sr_1__sr_1_2_f2": 0.04,
      "mci_sr_1__sr_1_2_f3": 0.04,
      "mci_sr_2__sr_2_3_f1": 0.07,
      "mci_sr_2__sr_2_3_f2": 0.1,
      "mci_sr_2__sr_2_3_f3": 0.09,
      "mci_sr_4_1__sr_1_f2": 0.34,
      "mci_sr_4_1__sr_1_f3": 0.1,
      "mci_seated_neutral__sr_1_f1": 0.05,
      "mci_seated_neutral__sr_1_f2": -0.06,
      "mci_seated_neutral__sr_1_f3": -0.01,
      "mci_sr_3_4__sr_4_1_f1": 0.05,
      "mci_sr_3_4__sr_4_1_f2": 0.08,
      "mci_sr_4_1__sr_1_f1": 0
    },
    "neck_side": {
      "mci_seated_neutral__neck_side_p1_f1": 0.04,
      "mci_seated_neutral__neck_side_p1_f2": 0.03,
      "mci_seated_neutral__neck_side_p1_f3": 0.01,
      "mci_neck_side_q1__neck_side_mid_f1": 0.14,
      "mci_neck_side_q1__neck_side_mid_f2": 0.22,
      "mci_neck_side_q1__neck_side_mid_f3": 0.07,
      "mci_neck_side_q3__neck_side_f1": 0.18,
      "mci_neck_side_q3__neck_side_f2": 0.15,
      "mci_neck_side_q3__neck_side_f3": 0.09,
      "mci_neck_side_p1__neck_side_q1_f1": 0.03,
      "mci_neck_side_p1__neck_side_q1_f2": -0.05,
      "mci_neck_side_p1__neck_side_q1_f3": -0.07,
      "mci_neck_side_mid__neck_side_q3_f1": 0.09,
      "mci_neck_side_mid__neck_side_q3_f2": 0.15,
      "mci_neck_side_mid__neck_side_q3_f3": 0.17
    },
    "shoulder_open": {
      "mci_seated_neutral__shoulder_open_p1_f1": 0.18,
      "mci_seated_neutral__shoulder_open_p1_f2": 0.01,
      "mci_seated_neutral__shoulder_open_p1_f3": 0.03,
      "mci_shoulder_open_p1__shoulder_open_q1_f1": 0.2,
      "mci_shoulder_open_p1__shoulder_open_q1_f2": 0.18,
      "mci_shoulder_open_p1__shoulder_open_q1_f3": 0.05,
      "mci_shoulder_open_q1__shoulder_open_q3_f1": 0.05,
      "mci_shoulder_open_q1__shoulder_open_q3_f2": 0.08,
      "mci_shoulder_open_q1__shoulder_open_q3_f3": -0.01,
      "mci_shoulder_open_q3__shoulder_open_f1": 0.02,
      "mci_shoulder_open_q3__shoulder_open_f2": 0.03,
      "mci_shoulder_open_q3__shoulder_open_f3": 0.03
    },
    "standing_reach": {
      "mci_arms_p2__arms_q3_f1": 0.16,
      "mci_arms_p2__arms_q3_f2": 0.17,
      "mci_arms_p2__arms_q3_f3": 0.19,
      "mci_neutral__arms_p1_f1": 0.1,
      "mci_neutral__arms_p1_f2": 0.19,
      "mci_neutral__arms_p1_f3": 0.24,
      "mci_arms_p1__arms_q1_f1": 0.1,
      "mci_arms_p1__arms_q1_f2": 0.09,
      "mci_arms_p1__arms_q1_f3": 0.06,
      "mci_arms_q1__arms_mid_f1": 0.1,
      "mci_arms_q1__arms_mid_f2": 0.05,
      "mci_arms_q1__arms_mid_f3": 0.06,
      "mci_arms_mid__arms_p2_f1": 0.06,
      "mci_arms_mid__arms_p2_f2": -0.09,
      "mci_arms_mid__arms_p2_f3": -0.07,
      "mci_arms_q3__standing_reach_f1": 0.04,
      "mci_arms_q3__standing_reach_f2": 0.13,
      "mci_arms_q3__standing_reach_f3": -0.06
    },
    "child_pose": {
      "mci_child_prep__child_pose_p1_f1": 0.19,
      "mci_child_prep__child_pose_p1_f2": 0.27,
      "mci_child_prep__child_pose_p1_f3": 0.47,
      "mci_child_pose_p1__child_pose_q1_f1": -1.57,
      "mci_child_pose_p1__child_pose_q1_f2": -2.88,
      "mci_child_pose_p1__child_pose_q1_f3": -1.06,
      "mci_child_pose_q1__child_pose_p2_f1": -1.3,
      "mci_child_pose_q1__child_pose_p2_f2": -3.12,
      "mci_child_pose_q1__child_pose_p2_f3": -1.06,
      "mci_child_pose_p2__child_pose_mid_f1": -0.98,
      "mci_child_pose_p2__child_pose_mid_f2": -1.14,
      "mci_child_pose_p2__child_pose_mid_f3": -0.57,
      "mci_child_pose_mid__child_pose_q3_f1": -0.42,
      "mci_child_pose_mid__child_pose_q3_f2": -0.94,
      "mci_child_pose_mid__child_pose_q3_f3": -0.2,
      "mci_child_pose_q3__child_pose_f1": -0.16,
      "mci_child_pose_q3__child_pose_f2": -0.04,
      "mci_child_pose_q3__child_pose_f3": -0.03
    },
    "warrior_flow": {
      "mci_warrior_s3__warrior_flow_f2": 0.16,
      "mci_warrior_s3__warrior_flow_f3": 0.19,
      "mci_warrior_prep__warrior_s1_f1": -0.02,
      "mci_warrior_prep__warrior_s1_f2": -0.09,
      "mci_warrior_s1__warrior_q1_f1": 0.18,
      "mci_warrior_s1__warrior_q1_f2": 0.06,
      "mci_warrior_s1__warrior_q1_f3": 0.07,
      "mci_warrior_q1__warrior_mid_f1": -0.14,
      "mci_warrior_q1__warrior_mid_f2": -0.04,
      "mci_warrior_q1__warrior_mid_f3": 0.06,
      "mci_warrior_mid__warrior_s2_f1": 0.01,
      "mci_warrior_mid__warrior_s2_f2": -0.12,
      "mci_warrior_mid__warrior_s2_f3": -0.11,
      "mci_warrior_s2__warrior_s3_f1": -0.38,
      "mci_warrior_s2__warrior_s3_f2": -0.19,
      "mci_warrior_s2__warrior_s3_f3": -0.06,
      "mci_warrior_s3__warrior_flow_f1": 0.03
    },
    "calf_stretch": {
      "mci_calf_prep__calf_q1_f1": 0.17,
      "mci_calf_p1__calf_prep_f2": -0.02,
      "mci_calf_p1__calf_prep_f1": -0.12,
      "mci_calf_p1__calf_prep_f3": 0.02,
      "mci_calf_prep__calf_q1_f2": -0.01,
      "mci_calf_q1__calf_q3_f1": -0.06,
      "mci_calf_q1__calf_q3_f2": -0.16,
      "mci_calf_q1__calf_q3_f3": -0.07,
      "mci_calf_q3__calf_mid_f1": -0.09,
      "mci_calf_q3__calf_mid_f2": -0.04,
      "mci_calf_q3__calf_mid_f3": 0.03,
      "mci_calf_mid__calf_stretch_f1": -0.01,
      "mci_calf_mid__calf_stretch_f2": -0.04,
      "mci_calf_mid__calf_stretch_f3": -0.01
    },
    "neck_forward": {
      "mci_neck_forward_q3__neck_forward_f2": -0.06,
      "mci_neck_forward_q3__neck_forward_f3": 0.04,
      "mci_seated_neutral__neck_forward_p1_f1": 0.02,
      "mci_seated_neutral__neck_forward_p1_f2": 0.05,
      "mci_seated_neutral__neck_forward_p1_f3": 0.04,
      "mci_neck_forward_p1__neck_forward_q1_f1": 0.06,
      "mci_neck_forward_p1__neck_forward_q1_f2": 0.09,
      "mci_neck_forward_p1__neck_forward_q1_f3": -0.03,
      "mci_neck_forward_q1__neck_forward_mid_f1": 0.03,
      "mci_neck_forward_q1__neck_forward_mid_f2": -0.02,
      "mci_neck_forward_q1__neck_forward_mid_f3": -0.08,
      "mci_neck_forward_mid__neck_forward_q3_f1": 0.05,
      "mci_neck_forward_mid__neck_forward_q3_f2": 0.34,
      "mci_neck_forward_mid__neck_forward_q3_f3": 0.2,
      "mci_neck_forward_q3__neck_forward_f1": 0.09
    },
    "tricep_stretch": {
      "mci_arms_p2__arms_q3_f1": 0.16,
      "mci_arms_p2__arms_q3_f2": 0.17,
      "mci_arms_p2__arms_q3_f3": 0.19,
      "mci_neutral__arms_p1_f1": 0.1,
      "mci_neutral__arms_p1_f2": 0.19,
      "mci_neutral__arms_p1_f3": 0.24,
      "mci_tricep_prep__tricep_stretch_f1": 0.02,
      "mci_tricep_prep__tricep_stretch_f2": 0,
      "mci_arms_p1__arms_q1_f1": 0.1,
      "mci_arms_p1__arms_q1_f2": 0.09,
      "mci_arms_p1__arms_q1_f3": 0.06,
      "mci_arms_q1__arms_mid_f1": 0.1,
      "mci_arms_q1__arms_mid_f2": 0.05,
      "mci_arms_q1__arms_mid_f3": 0.06,
      "mci_arms_mid__arms_p2_f1": 0.06,
      "mci_arms_mid__arms_p2_f2": -0.09,
      "mci_arms_mid__arms_p2_f3": -0.07,
      "mci_arms_q3__tricep_prep_f1": 0.07,
      "mci_arms_q3__tricep_prep_f2": -0.06,
      "mci_arms_q3__tricep_prep_f3": -0.05,
      "mci_tricep_prep__tricep_stretch_f3": -0.08
    },
    "cobra": {
      "mci_cobra_p1__cobra_q1_f1": 0.15,
      "mci_cobra_p1__cobra_q1_f2": 0.2,
      "mci_cobra_p1__cobra_q1_f3": 0.07,
      "mci_cobra_q1__cobra_mid_f1": 1.04,
      "mci_cobra_q1__cobra_mid_f2": 2.15,
      "mci_cobra_q1__cobra_mid_f3": 1.83,
      "mci_cobra_mid__cobra_q3_f1": 0.16,
      "mci_cobra_mid__cobra_q3_f2": 0.03,
      "mci_cobra_mid__cobra_q3_f3": 0.26,
      "mci_cobra_q3__cobra_f1": -0.12,
      "mci_cobra_q3__cobra_f2": -0.19,
      "mci_cobra_q3__cobra_f3": 0.11
    },
    "hip_lunge": {
      "mci_lunge_prep__hip_lunge_p1_f1": 0.04,
      "mci_lunge_prep__hip_lunge_p1_f2": 0.12,
      "mci_lunge_prep__hip_lunge_p1_f3": 0.1,
      "mci_hip_lunge_p1__hip_lunge_q1_f1": -0.19,
      "mci_hip_lunge_p1__hip_lunge_q1_f2": -0.08,
      "mci_hip_lunge_q1__hip_lunge_q2_f1": 1.02,
      "mci_hip_lunge_q1__hip_lunge_q2_f2": 0.77,
      "mci_hip_lunge_q2__hip_lunge_q3_f1": 0.33,
      "mci_hip_lunge_q2__hip_lunge_q3_f2": 0.38,
      "mci_hip_lunge_q2__hip_lunge_q3_f3": 0.09,
      "mci_hip_lunge_q3__hip_lunge_mid_f1": 0.28,
      "mci_hip_lunge_q3__hip_lunge_mid_f2": 0.69,
      "mci_hip_lunge_q3__hip_lunge_mid_f3": 0.53,
      "mci_hip_lunge_mid__hip_lunge_f1": 0.81,
      "mci_hip_lunge_mid__hip_lunge_f2": 1.09,
      "mci_hip_lunge_mid__hip_lunge_f3": 0.46
    }
  }
};

export function getCalibratedFrameHeight(
  gender: Gender,
  poseId: string,
  key: string
): number | undefined {
  const perPose = POSE_FRAME_HEIGHTS[gender][poseId]?.[key];
  if (perPose !== undefined) return perPose;
  return heightLookup[gender][key];
}

export function getCalibratedFrameOffsetX(
  gender: Gender,
  poseId: string,
  key: string
): number {
  const perPose = POSE_FRAME_OFFSET_X[gender][poseId]?.[key];
  if (perPose !== undefined) return perPose;
  if (POSE_FRAME_HEIGHTS[gender][poseId]?.[key] !== undefined) {
    return 0;
  }
  return offsetLookup[gender][key] ?? 0;
}
