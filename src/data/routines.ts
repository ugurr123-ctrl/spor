import { BodyRegionId, RoutineDefinition, RoutineMovementItem } from '../types';
import {
  EXERCISE_MAP,
  PREP_SECONDS,
  SIDE_SWITCH_SECONDS,
  getMovementTotalSeconds,
} from './exercises';

export const ROUTINES: RoutineDefinition[] = [
  // 3 Fixed Quick Routines on Bugün
  {
    id: 'sabah-esnemesi',
    name: 'Sabah Esnemesi',
    regionId: 'full-body',
    descriptionFemale: 'Güne yumuşak bir omurga akışı ve tam beden uzamasıyla enerjik başla.',
    descriptionMale: 'Uyku sonrası sertleşen sırt, kalça ve omuzları hızla açarak güne zinde başla.',
    equipment: 'Mat önerilir',
    recommendedFor: 'both',
    heroPoseId: 'side_bend_seated',
    isQuickToday: true,
    movements: [
      { id: 'se-1', exerciseId: 'standing-reach', durationSec: 40 },
      { id: 'se-2', exerciseId: 'hip-lunge', durationSec: 30 },
      { id: 'se-3', exerciseId: 'side-bend-seated', durationSec: 25 },
      { id: 'se-4', exerciseId: 'cat-cow', durationSec: 55, reps: 4 },
      { id: 'se-5', exerciseId: 'cobra', durationSec: 35 },
      { id: 'se-6', exerciseId: 'child-pose', durationSec: 50 },
    ],
  },
  {
    id: 'masa-basi-rahatlama',
    name: 'Masa Başı Rahatlama',
    regionId: 'neck-shoulder',
    descriptionFemale: 'Bilgisayar başında biriken boyun, omuz ve üst sırt gerginliğini 5 dakikada dağıt.',
    descriptionMale: 'Ekran karşısında sıkışan omuz, göğüs ve boyun kaslarını hızlıca rahatlat.',
    equipment: 'Sandalye gerekir',
    recommendedFor: 'both',
    heroPoseId: 'neck_side',
    isQuickToday: true,
    movements: [
      { id: 'mb-1', exerciseId: 'neck-forward', durationSec: 35 },
      { id: 'mb-2', exerciseId: 'neck-side', durationSec: 25 },
      { id: 'mb-3', exerciseId: 'shoulder-roll', durationSec: 50, reps: 4 },
      { id: 'mb-4', exerciseId: 'shoulder-open', durationSec: 55 },
      { id: 'mb-5', exerciseId: 'arm-cross', durationSec: 25 },
    ],
  },
  {
    id: 'uyku-oncesi-esneme',
    name: 'Uyku Öncesi Esneme',
    regionId: 'back-waist',
    descriptionFemale: 'Nefesi yavaşlatan sakinleştirici pozlarla bedenini derin uykuya hazırla.',
    descriptionMale: 'Günün yükünü sırt ve bacaklardan atıp sinir sistemini uykuya hazırla.',
    equipment: 'Mat önerilir',
    recommendedFor: 'both',
    heroPoseId: 'child_pose',
    isQuickToday: true,
    movements: [
      { id: 'uo-1', exerciseId: 'neck-diagonal', durationSec: 25 },
      { id: 'uo-2', exerciseId: 'side-bend-floor', durationSec: 30 },
      { id: 'uo-3', exerciseId: 'seated-twist', durationSec: 30 },
      { id: 'uo-4', exerciseId: 'pigeon-seated', durationSec: 50 },
      { id: 'uo-5', exerciseId: 'hamstring-seated', durationSec: 35 },
      { id: 'uo-6', exerciseId: 'child-pose', durationSec: 60 },
    ],
  },

  // Boyun ve Omuz (matches reference board exactly!)
  {
    id: 'masa-basi-boyun-molasi',
    name: 'Masa Başı Boyun Molası',
    regionId: 'neck-shoulder',
    descriptionFemale: 'Uzun süreli oturmada biriken boyun ve omuz gerginliğini azaltır.',
    descriptionMale: 'Uzun süreli oturmada biriken boyun ve omuz gerginliğini azaltır.',
    equipment: 'Sandalye gerekir',
    recommendedFor: 'female',
    heroPoseId: 'neck_side',
    movements: [
      { id: 'mbbm-1', exerciseId: 'neck-forward', durationSec: 35 },
      { id: 'mbbm-2', exerciseId: 'neck-side', durationSec: 25 },
      { id: 'mbbm-3', exerciseId: 'neck-diagonal', durationSec: 25 },
      { id: 'mbbm-4', exerciseId: 'shoulder-roll', durationSec: 50, reps: 4 },
      { id: 'mbbm-5', exerciseId: 'shoulder-open', durationSec: 60 },
    ],
  },
  {
    id: 'omuz-rahatlatma-rutini',
    name: 'Omuz Rahatlatma Rutini',
    regionId: 'neck-shoulder',
    descriptionFemale: 'Kasılmış omuz başlarını ve üst sırtı yumuşakça gevşeten akış.',
    descriptionMale: 'Ağırlık veya masa başı sonrası sıkışan omuz eklemini tam açar.',
    equipment: 'Ekipman gerekmez',
    recommendedFor: 'male',
    heroPoseId: 'shoulder_open',
    movements: [
      { id: 'or-1', exerciseId: 'neck-side', durationSec: 25 },
      { id: 'or-2', exerciseId: 'shoulder-roll', durationSec: 50, reps: 4 },
      { id: 'or-3', exerciseId: 'shoulder-open', durationSec: 55 },
      { id: 'or-4', exerciseId: 'arm-cross', durationSec: 30 },
      { id: 'or-5', exerciseId: 'tricep-stretch', durationSec: 25 },
      { id: 'or-6', exerciseId: 'chest-clasp', durationSec: 45 },
    ],
  },
  {
    id: 'boyun-esnekligi-artirma',
    name: 'Boyun Esnekliği Artırma',
    regionId: 'neck-shoulder',
    descriptionFemale: 'Boyun hareket açıklığını güvenli ve kontrollü biçimde genişletir.',
    descriptionMale: 'Boyun ve trapez kaslarındaki derin düğümleri düzenli nefesle çözer.',
    equipment: 'Sandalye veya mat',
    recommendedFor: 'female',
    heroPoseId: 'neck_diagonal',
    movements: [
      { id: 'be-1', exerciseId: 'neck-forward', durationSec: 40 },
      { id: 'be-2', exerciseId: 'neck-side', durationSec: 30 },
      { id: 'be-3', exerciseId: 'neck-diagonal', durationSec: 30 },
      { id: 'be-4', exerciseId: 'shoulder-roll', durationSec: 55, reps: 4 },
      { id: 'be-5', exerciseId: 'shoulder-open', durationSec: 60 },
      { id: 'be-6', exerciseId: 'arm-cross', durationSec: 30 },
      { id: 'be-7', exerciseId: 'chest-clasp', durationSec: 45 },
    ],
  },
  {
    id: 'ust-beden-rahatlama',
    name: 'Üst Beden Rahatlama',
    regionId: 'neck-shoulder',
    descriptionFemale: 'Boyun, omuz, göğüs ve kolları tek akışta hafifleten kapsamlı rutin.',
    descriptionMale: 'Üst gövde postürünü açan ve omuz mobilitesini artıran 11 dakikalık seri.',
    equipment: 'Ekipman gerekmez',
    recommendedFor: 'male',
    heroPoseId: 'arm_cross',
    movements: [
      { id: 'ub-1', exerciseId: 'neck-forward', durationSec: 40 },
      { id: 'ub-2', exerciseId: 'neck-side', durationSec: 30 },
      { id: 'ub-3', exerciseId: 'neck-diagonal', durationSec: 30 },
      { id: 'ub-4', exerciseId: 'shoulder-roll', durationSec: 60, reps: 4 },
      { id: 'ub-5', exerciseId: 'standing-reach', durationSec: 45 },
      { id: 'ub-6', exerciseId: 'arm-cross', durationSec: 35 },
      { id: 'ub-7', exerciseId: 'tricep-stretch', durationSec: 30 },
      { id: 'ub-8', exerciseId: 'chest-clasp', durationSec: 60 },
    ],
  },

  // Sırt ve Bel
  {
    id: 'hizli-bel-rahatlatma',
    name: 'Hızlı Bel Rahatlatma',
    regionId: 'back-waist',
    descriptionFemale: 'Gün ortasında bel boşluğundaki baskıyı hızla hafifleten kısa akış.',
    descriptionMale: 'Alt bel sertliğini 4 dakikada azaltan pratik omurga hareketleri.',
    equipment: 'Mat önerilir',
    recommendedFor: 'both',
    heroPoseId: 'cat_cow',
    movements: [
      { id: 'hbr-1', exerciseId: 'seated-twist', durationSec: 25 },
      { id: 'hbr-2', exerciseId: 'cat-cow', durationSec: 55, reps: 4 },
      { id: 'hbr-3', exerciseId: 'cobra', durationSec: 40 },
      { id: 'hbr-4', exerciseId: 'child-pose', durationSec: 60 },
    ],
  },
  {
    id: 'omurga-akisi-ve-durus',
    name: 'Omurga Akışı ve Duruş',
    regionId: 'back-waist',
    descriptionFemale: 'Omurgayı her yöne nazikçe hareketlendirerek zarif duruşu destekler.',
    descriptionMale: 'Kambur duruşu düzelten ve sırt kaslarını dengeleyen tam seri.',
    equipment: 'Mat önerilir',
    recommendedFor: 'female',
    heroPoseId: 'cobra',
    movements: [
      { id: 'oa-1', exerciseId: 'standing-reach', durationSec: 40 },
      { id: 'oa-2', exerciseId: 'side-bend-floor', durationSec: 35 },
      { id: 'oa-3', exerciseId: 'seated-twist', durationSec: 35 },
      { id: 'oa-4', exerciseId: 'cat-cow', durationSec: 60, reps: 4 },
      { id: 'oa-5', exerciseId: 'cobra', durationSec: 45 },
      { id: 'oa-6', exerciseId: 'child-pose', durationSec: 60 },
    ],
  },
  {
    id: 'derin-sirt-acilisi',
    name: 'Derin Sırt Açılışı',
    regionId: 'back-waist',
    descriptionFemale: 'Sırt ve bel kaslarını derinlemesine uzatan 11 dakikalık rahatlama.',
    descriptionMale: 'Yoğun gün veya spor sonrası tüm sırt zincirini çözen derin esneme.',
    equipment: 'Mat önerilir',
    recommendedFor: 'male',
    heroPoseId: 'seated_twist',
    movements: [
      { id: 'dsa-1', exerciseId: 'standing-reach', durationSec: 45 },
      { id: 'dsa-2', exerciseId: 'hip-lunge', durationSec: 40 },
      { id: 'dsa-3', exerciseId: 'side-bend-seated', durationSec: 40 },
      { id: 'dsa-4', exerciseId: 'seated-twist', durationSec: 40 },
      { id: 'dsa-5', exerciseId: 'side-bend-floor', durationSec: 40 },
      { id: 'dsa-6', exerciseId: 'cat-cow', durationSec: 60, reps: 4 },
      { id: 'dsa-7', exerciseId: 'cobra', durationSec: 50 },
      { id: 'dsa-8', exerciseId: 'child-pose', durationSec: 70 },
    ],
  },

  // Göğüs ve Kollar
  {
    id: 'gogus-acma-molasi',
    name: 'Göğüs Açma Molası',
    regionId: 'chest-arms',
    descriptionFemale: 'Kapanan omuzları geriye alıp nefes kapasiteni açan 4 dakikalık mola.',
    descriptionMale: 'Göğüs ve ön omuz gerginliğini anında azaltan pratik açılış.',
    equipment: 'Ekipman gerekmez',
    recommendedFor: 'male',
    heroPoseId: 'chest_clasp',
    movements: [
      { id: 'gam-1', exerciseId: 'shoulder-open', durationSec: 50 },
      { id: 'gam-2', exerciseId: 'arm-cross', durationSec: 30 },
      { id: 'gam-3', exerciseId: 'tricep-stretch', durationSec: 25 },
      { id: 'gam-4', exerciseId: 'chest-clasp', durationSec: 45 },
    ],
  },
  {
    id: 'kol-ve-gogus-esnekligi',
    name: 'Kol ve Göğüs Esnekliği',
    regionId: 'chest-arms',
    descriptionFemale: 'Üst kol, dirsek çevresi ve göğüs kafesini hafifleten dengeli seri.',
    descriptionMale: 'Üst vücut antrenmanı sonrası kol ve göğüs kaslarını toparlar.',
    equipment: 'Ekipman gerekmez',
    recommendedFor: 'male',
    heroPoseId: 'tricep_stretch',
    movements: [
      { id: 'kge-1', exerciseId: 'shoulder-roll', durationSec: 50, reps: 4 },
      { id: 'kge-2', exerciseId: 'shoulder-open', durationSec: 60 },
      { id: 'kge-3', exerciseId: 'arm-cross', durationSec: 35 },
      { id: 'kge-4', exerciseId: 'tricep-stretch', durationSec: 35 },
      { id: 'kge-5', exerciseId: 'chest-clasp', durationSec: 50 },
      { id: 'kge-6', exerciseId: 'side-bend-seated', durationSec: 35 },
    ],
  },

  // Kalça
  {
    id: 'kalca-acilisi',
    name: 'Hızlı Kalça Açılışı',
    regionId: 'hip',
    descriptionFemale: 'Oturma kaynaklı kalça sıkışmasını hafifleten 5 dakikalık akış.',
    descriptionMale: 'Kalça fleksörlerini ve dış kalçayı hızla açan mobilite rutini.',
    equipment: 'Mat önerilir',
    recommendedFor: 'both',
    heroPoseId: 'hip_lunge',
    movements: [
      { id: 'ka-1', exerciseId: 'hip-figure4', durationSec: 30 },
      { id: 'ka-2', exerciseId: 'hip-lunge', durationSec: 35 },
      { id: 'ka-3', exerciseId: 'pigeon-seated', durationSec: 50 },
      { id: 'ka-4', exerciseId: 'child-pose', durationSec: 50 },
    ],
  },
  {
    id: 'kalca-ve-pelvis-dengesi',
    name: 'Kalça ve Pelvis Dengesi',
    regionId: 'hip',
    descriptionFemale: 'Pelvik dengeyi güçlendiren ve alt bedeni ferahlatan 8 dakikalık seri.',
    descriptionMale: 'Derin kalça hareketliliği ve alt sırt rahatlaması için hedefli seri.',
    equipment: 'Mat önerilir',
    recommendedFor: 'female',
    heroPoseId: 'butterfly',
    movements: [
      { id: 'kpd-1', exerciseId: 'warrior-flow', durationSec: 35 },
      { id: 'kpd-2', exerciseId: 'hip-lunge', durationSec: 40 },
      { id: 'kpd-3', exerciseId: 'hip-figure4', durationSec: 35 },
      { id: 'kpd-4', exerciseId: 'pigeon-seated', durationSec: 60 },
      { id: 'kpd-5', exerciseId: 'cat-cow', durationSec: 55, reps: 4 },
      { id: 'kpd-6', exerciseId: 'child-pose', durationSec: 60 },
    ],
  },

  // Bacak ve Ayak Bileği
  {
    id: 'bacak-ve-bilek-canlandirma',
    name: 'Bacak ve Bilek Canlandırma',
    regionId: 'leg-ankle',
    descriptionFemale: 'Uzun yürüyüş veya ayakta kalma sonrası bacakları hafifletir.',
    descriptionMale: 'Arka bacak ve baldır sertliğini 5 dakikada çözen temel rutin.',
    equipment: 'Ekipman gerekmez',
    recommendedFor: 'male',
    heroPoseId: 'hamstring_seated',
    movements: [
      { id: 'bbc-1', exerciseId: 'ankle-circle', durationSec: 45, reps: 4 },
      { id: 'bbc-2', exerciseId: 'calf-stretch', durationSec: 30 },
      { id: 'bbc-3', exerciseId: 'hamstring-seated', durationSec: 35 },
      { id: 'bbc-4', exerciseId: 'pigeon-seated', durationSec: 45 },
    ],
  },
  {
    id: 'derin-hamstring-ve-baldir',
    name: 'Derin Arka Bacak Akışı',
    regionId: 'leg-ankle',
    descriptionFemale: 'Arka bacak, baldır ve bilek esnekliğini kademeli olarak geliştirir.',
    descriptionMale: 'Koşu veya ağırlık sonrası hamstring ve baldırları tamamen rahatlatır.',
    equipment: 'Mat önerilir',
    recommendedFor: 'male',
    heroPoseId: 'calf_stretch',
    movements: [
      { id: 'dhb-1', exerciseId: 'ankle-circle', durationSec: 45, reps: 4 },
      { id: 'dhb-2', exerciseId: 'calf-stretch', durationSec: 35 },
      { id: 'dhb-3', exerciseId: 'hip-lunge', durationSec: 40 },
      { id: 'dhb-4', exerciseId: 'hamstring-seated', durationSec: 45 },
      { id: 'dhb-5', exerciseId: 'side-bend-floor', durationSec: 35 },
      { id: 'dhb-6', exerciseId: 'child-pose', durationSec: 55 },
    ],
  },

  // Tüm Vücut
  {
    id: 'tum-vucut-denge-akisi',
    name: 'Tüm Vücut Denge Akışı',
    regionId: 'full-body',
    descriptionFemale: 'Baştan ayağa akıcı geçişlerle esnekliği ve bedensel farkındalığı artırır.',
    descriptionMale: 'Tüm eklemleri çalıştıran 11 dakikalık tam vücut mobilite seansı.',
    equipment: 'Mat önerilir',
    recommendedFor: 'both',
    heroPoseId: 'warrior_flow',
    movements: [
      { id: 'tvd-1', exerciseId: 'neck-side', durationSec: 25 },
      { id: 'tvd-2', exerciseId: 'standing-reach', durationSec: 45 },
      { id: 'tvd-3', exerciseId: 'chest-clasp', durationSec: 45 },
      { id: 'tvd-4', exerciseId: 'warrior-flow', durationSec: 35 },
      { id: 'tvd-5', exerciseId: 'hip-lunge', durationSec: 35 },
      { id: 'tvd-6', exerciseId: 'hamstring-seated', durationSec: 35 },
      { id: 'tvd-7', exerciseId: 'cat-cow', durationSec: 60, reps: 4 },
      { id: 'tvd-8', exerciseId: 'cobra', durationSec: 40 },
      { id: 'tvd-9', exerciseId: 'child-pose', durationSec: 60 },
    ],
  },
];

export const ROUTINE_MAP: Record<string, RoutineDefinition> = Object.fromEntries(
  ROUTINES.map((r) => [r.id, r])
);

export function computeMovementsActiveSeconds(movements: RoutineMovementItem[]): number {
  return movements.reduce((sum, item) => {
    const ex = EXERCISE_MAP[item.exerciseId];
    if (!ex) return sum;
    return sum + getMovementTotalSeconds(ex, item.durationSec);
  }, 0);
}

export function computeMovementsEstimatedTotalSeconds(movements: RoutineMovementItem[]): number {
  const active = computeMovementsActiveSeconds(movements);
  if (movements.length === 0) return 0;
  let transitions = movements.length * PREP_SECONDS;
  movements.forEach((m) => {
    const ex = EXERCISE_MAP[m.exerciseId];
    if (ex?.bilateral) transitions += SIDE_SWITCH_SECONDS;
  });
  return active + transitions;
}

export function getRoutinesByRegion(regionId: BodyRegionId): RoutineDefinition[] {
  return ROUTINES.filter((r) => r.regionId === regionId);
}
