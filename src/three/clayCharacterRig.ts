import * as THREE from 'three';
import { Gender } from '../types';
import { ClayMaterialSet, createClayMaterials } from './clayMaterials';

export interface ClayJointMap {
  root: THREE.Group;
  pelvis: THREE.Group;
  spineLower: THREE.Group;
  spineUpper: THREE.Group;
  neck: THREE.Group;
  head: THREE.Group;
  shoulderL: THREE.Group;
  upperArmL: THREE.Group;
  forearmL: THREE.Group;
  handL: THREE.Group;
  shoulderR: THREE.Group;
  upperArmR: THREE.Group;
  forearmR: THREE.Group;
  handR: THREE.Group;
  thighL: THREE.Group;
  shinL: THREE.Group;
  footL: THREE.Group;
  thighR: THREE.Group;
  shinR: THREE.Group;
  footR: THREE.Group;
}

export interface ClayCharacterRig {
  stageGroup: THREE.Group;
  joints: ClayJointMap;
  stoolGroup: THREE.Group;
  matGroup: THREE.Group;
  shadowMesh: THREE.Mesh;
  materials: ClayMaterialSet;
  gender: Gender;
  dispose: () => void;
}

function makeLatheSegment(
  radii: Array<[number, number]>,
  segments = 24
): THREE.LatheGeometry {
  const pts = radii.map(([r, y]) => new THREE.Vector2(r, y));
  const geo = new THREE.LatheGeometry(pts, segments);
  geo.computeVertexNormals();
  return geo;
}

function makeTubeArc(
  points: Array<[number, number, number]>,
  radius: number,
  tubularSegments = 18
): THREE.TubeGeometry {
  const curve = new THREE.CatmullRomCurve3(
    points.map(([x, y, z]) => new THREE.Vector3(x, y, z))
  );
  return new THREE.TubeGeometry(curve, tubularSegments, radius, 10, false);
}

function configureShadows(obj: THREE.Object3D, cast = true, receive = true): void {
  obj.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (mesh.isMesh) {
      mesh.castShadow = cast;
      mesh.receiveShadow = receive;
    }
  });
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

export function createClayCharacterRig(
  gender: Gender,
  maxAnisotropy = 4
): ClayCharacterRig {
  const isMale = gender === 'male';
  const materials = createClayMaterials(gender, maxAnisotropy);
  const geometries: THREE.BufferGeometry[] = [];
  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };

  const stageGroup = new THREE.Group();
  const root = new THREE.Group();
  stageGroup.add(root);

  // Soft floor contact shadow
  const shadowGeo = trackGeo(new THREE.PlaneGeometry(1.15, 1.15));
  shadowGeo.rotateX(-Math.PI / 2);
  const shadowMesh = new THREE.Mesh(shadowGeo, materials.contactShadow);
  shadowMesh.position.y = 0.002;
  shadowMesh.renderOrder = 1;
  stageGroup.add(shadowMesh);

  // --- Context Props: Birch Stool & Soft Yoga Mat ---
  const stoolGroup = new THREE.Group();
  const seatY = 0.455;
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
  seatMesh.position.y = seatY - 0.044;
  stoolGroup.add(seatMesh);

  const legGeo = trackGeo(new THREE.CylinderGeometry(0.019, 0.014, seatY - 0.02, 16));
  const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
  legAngles.forEach((ang) => {
    const leg = new THREE.Mesh(legGeo, materials.woodLeg);
    const r = 0.145;
    leg.position.set(Math.cos(ang) * r, (seatY - 0.02) * 0.5, Math.sin(ang) * r);
    leg.rotation.z = -Math.cos(ang) * 0.12;
    leg.rotation.x = Math.sin(ang) * 0.12;
    stoolGroup.add(leg);
  });
  const braceGeo = trackGeo(new THREE.TorusGeometry(0.142, 0.009, 10, 28));
  braceGeo.rotateX(Math.PI / 2);
  const braceMesh = new THREE.Mesh(braceGeo, materials.woodLeg);
  braceMesh.position.y = 0.15;
  stoolGroup.add(braceMesh);
  configureShadows(stoolGroup, true, true);
  stoolGroup.visible = false;
  stageGroup.add(stoolGroup);

  const matGroup = new THREE.Group();
  const matShape = createRoundedRectShape(1.62, 0.78, 0.08);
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
  stageGroup.add(matGroup);

  // --- Pelvis / Hips ---
  const pelvis = new THREE.Group();
  pelvis.position.set(0, 0.855, 0);
  root.add(pelvis);

  const hipWidthScale = isMale ? 1.06 : 1.15;
  const hipDepthScale = isMale ? 0.84 : 0.86;
  const pelvisGeo = trackGeo(
    makeLatheSegment(
      [
        [0.0, -0.095],
        [0.105, -0.082],
        [0.156, -0.03],
        [0.158, 0.035],
        [0.136, 0.085],
        [0.122, 0.112],
        [0.0, 0.112],
      ],
      28
    )
  );
  const pelvisMesh = new THREE.Mesh(pelvisGeo, materials.bottomMain);
  pelvisMesh.scale.set(hipWidthScale, 1, hipDepthScale);
  pelvis.add(pelvisMesh);

  // High-waistband / jogger waistband ring
  const waistBandGeo = trackGeo(new THREE.CylinderGeometry(0.124, 0.135, 0.044, 28));
  const waistBand = new THREE.Mesh(waistBandGeo, materials.bottomTrim);
  waistBand.position.y = 0.092;
  waistBand.scale.set(hipWidthScale * 0.99, 1, hipDepthScale * 0.99);
  pelvis.add(waistBand);

  // --- Lower Spine (Waist / Midriff) ---
  const spineLower = new THREE.Group();
  spineLower.position.set(0, 0.095, 0);
  pelvis.add(spineLower);

  const waistGeo = trackGeo(
    makeLatheSegment(
      [
        [0.0, -0.02],
        [isMale ? 0.128 : 0.114, 0.0],
        [isMale ? 0.132 : 0.112, 0.085],
        [isMale ? 0.145 : 0.126, 0.175],
        [0.0, 0.175],
      ],
      28
    )
  );
  const waistMesh = new THREE.Mesh(
    waistGeo,
    isMale ? materials.topMain : materials.skin
  );
  waistMesh.scale.set(isMale ? 1.08 : 1.06, 1, 0.78);
  spineLower.add(waistMesh);

  if (!isMale) {
    // Cream crop-top lower hem starts cleanly above natural waist
    const cropLowerGeo = trackGeo(
      makeLatheSegment(
        [
          [0.0, 0.042],
          [0.116, 0.042],
          [0.122, 0.115],
          [0.134, 0.18],
          [0.0, 0.18],
        ],
        28
      )
    );
    const cropLower = new THREE.Mesh(cropLowerGeo, materials.topMain);
    cropLower.scale.set(1.06, 1, 0.8);
    spineLower.add(cropLower);
  } else {
    // Subtle t-shirt hem rim for male raglan tee
    const hemGeo = trackGeo(new THREE.TorusGeometry(0.132, 0.008, 10, 28));
    hemGeo.rotateX(Math.PI / 2);
    const hem = new THREE.Mesh(hemGeo, materials.topMain);
    hem.position.y = 0.006;
    hem.scale.set(1.08, 0.8, 1);
    spineLower.add(hem);
  }

  // --- Upper Spine (Chest / Ribcage) ---
  const spineUpper = new THREE.Group();
  spineUpper.position.set(0, 0.165, 0);
  spineLower.add(spineUpper);

  const chestGeo = trackGeo(
    makeLatheSegment(
      [
        [0.0, -0.025],
        [isMale ? 0.146 : 0.132, 0.0],
        [isMale ? 0.172 : 0.146, 0.105],
        [isMale ? 0.182 : 0.148, 0.185],
        [isMale ? 0.145 : 0.118, 0.235],
        [0.068, 0.255],
        [0.0, 0.255],
      ],
      30
    )
  );
  const chestMesh = new THREE.Mesh(chestGeo, materials.topMain);
  chestMesh.scale.set(isMale ? 1.12 : 1.05, 1, isMale ? 0.78 : 0.77);
  spineUpper.add(chestMesh);

  if (isMale) {
    // Raglan collar trim in petrol slate
    const collarGeo = trackGeo(new THREE.TorusGeometry(0.066, 0.011, 12, 28));
    collarGeo.rotateX(Math.PI / 2);
    const collar = new THREE.Mesh(collarGeo, materials.topAccent);
    collar.position.set(0, 0.246, 0.005);
    collar.scale.set(1.08, 0.92, 1);
    spineUpper.add(collar);
  } else {
    // Sculpted upper-chest volume + cream halter straps
    const bustGeo = trackGeo(new THREE.SphereGeometry(0.118, 24, 18));
    const bust = new THREE.Mesh(bustGeo, materials.topMain);
    bust.scale.set(1.16, 0.74, 0.68);
    bust.position.set(0, 0.105, 0.042);
    spineUpper.add(bust);

    [-1, 1].forEach((sideSign) => {
      const strapGeo = trackGeo(
        makeTubeArc(
          [
            [sideSign * 0.088, 0.16, 0.065],
            [sideSign * 0.072, 0.235, 0.032],
            [sideSign * 0.062, 0.242, -0.025],
            [sideSign * 0.055, 0.175, -0.078],
          ],
          0.015,
          16
        )
      );
      const strap = new THREE.Mesh(strapGeo, materials.topMain);
      spineUpper.add(strap);
    });

    const collarSkinGeo = trackGeo(new THREE.SphereGeometry(0.105, 22, 16));
    const collarSkin = new THREE.Mesh(collarSkinGeo, materials.skin);
    collarSkin.scale.set(1.16, 0.56, 0.76);
    collarSkin.position.set(0, 0.215, 0.005);
    spineUpper.add(collarSkin);
  }

  // --- Neck & Head ---
  const neck = new THREE.Group();
  neck.position.set(0, 0.245, 0);
  spineUpper.add(neck);

  const neckGeo = trackGeo(
    new THREE.CylinderGeometry(
      isMale ? 0.05 : 0.043,
      isMale ? 0.058 : 0.049,
      0.1,
      20
    )
  );
  const neckMesh = new THREE.Mesh(neckGeo, materials.skin);
  neckMesh.position.y = 0.045;
  neck.add(neckMesh);

  const head = new THREE.Group();
  head.position.set(0, 0.095, 0.005);
  neck.add(head);

  // Sculpted warm clay head
  const headGeo = trackGeo(new THREE.SphereGeometry(0.126, 32, 26));
  const headMesh = new THREE.Mesh(headGeo, materials.skin);
  headMesh.position.set(0, 0.108, 0);
  headMesh.scale.set(isMale ? 0.98 : 0.96, 1.07, 0.98);
  head.add(headMesh);

  // Cute ears
  const earGeo = trackGeo(new THREE.SphereGeometry(0.027, 16, 14));
  [-1, 1].forEach((s) => {
    const ear = new THREE.Mesh(earGeo, materials.skin);
    ear.position.set(s * 0.118, 0.098, -0.004);
    ear.scale.set(0.55, 1.0, 0.78);
    head.add(ear);
  });

  // Soft rounded clay nose
  const noseGeo = trackGeo(new THREE.SphereGeometry(0.017, 16, 12));
  const nose = new THREE.Mesh(noseGeo, materials.skin);
  nose.position.set(0, 0.092, 0.122);
  nose.scale.set(1.08, 0.88, 0.92);
  head.add(nose);

  // Soft rosy cheek blush ovals
  const blushGeo = trackGeo(new THREE.CircleGeometry(0.025, 20));
  [-1, 1].forEach((s) => {
    const cheek = new THREE.Mesh(blushGeo, materials.blush);
    cheek.position.set(s * 0.062, 0.075, 0.106);
    cheek.rotation.y = s * 0.44;
    cheek.rotation.x = 0.08;
    head.add(cheek);
  });

  // Peaceful closed eyes (graceful curved lashes) & arched brows
  [-1, 1].forEach((s) => {
    const eyeGeo = trackGeo(
      makeTubeArc(
        [
          [s * 0.024, 0.109, 0.117],
          [s * 0.044, 0.104, 0.114],
          [s * 0.064, 0.109, 0.102],
        ],
        0.0046,
        14
      )
    );
    head.add(new THREE.Mesh(eyeGeo, materials.featureDark));

    const browGeo = trackGeo(
      makeTubeArc(
        [
          [s * 0.022, 0.136, 0.114],
          [s * 0.045, 0.143, 0.111],
          [s * 0.067, 0.135, 0.098],
        ],
        0.0058,
        14
      )
    );
    head.add(new THREE.Mesh(browGeo, materials.featureDark));
  });

  // Warm serene smile
  const smileGeo = trackGeo(
    makeTubeArc(
      [
        [-0.032, 0.062, 0.113],
        [0.0, 0.053, 0.12],
        [0.032, 0.062, 0.113],
      ],
      0.0042,
      14
    )
  );
  head.add(new THREE.Mesh(smileGeo, materials.featureDark));

  // Gender-specific clay hairstyle
  if (!isMale) {
    const hairCapGeo = trackGeo(
      new THREE.SphereGeometry(0.132, 28, 22, 0, Math.PI * 2, 0, Math.PI * 0.66)
    );
    const hairCap = new THREE.Mesh(hairCapGeo, materials.hair);
    hairCap.position.set(0, 0.116, -0.012);
    hairCap.rotation.x = -0.34;
    hairCap.scale.set(0.99, 1.07, 1.02);
    head.add(hairCap);

    [-1, 1].forEach((s) => {
      const sideHairGeo = trackGeo(new THREE.SphereGeometry(0.068, 18, 14));
      const sideHair = new THREE.Mesh(sideHairGeo, materials.hair);
      sideHair.position.set(s * 0.072, 0.168, 0.056);
      sideHair.scale.set(1.15, 0.68, 0.85);
      head.add(sideHair);
    });

    const bunGeo = trackGeo(new THREE.SphereGeometry(0.064, 24, 18));
    const bun = new THREE.Mesh(bunGeo, materials.hair);
    bun.position.set(0, 0.258, -0.032);
    bun.scale.set(1.08, 0.86, 1.02);
    head.add(bun);

    const tieGeo = trackGeo(new THREE.TorusGeometry(0.052, 0.009, 10, 22));
    tieGeo.rotateX(Math.PI / 2 - 0.18);
    const tie = new THREE.Mesh(tieGeo, materials.bottomTrim);
    tie.position.set(0, 0.23, -0.025);
    head.add(tie);
  } else {
    const hairBaseGeo = trackGeo(
      new THREE.SphereGeometry(0.132, 28, 22, 0, Math.PI * 2, 0, Math.PI * 0.64)
    );
    const hairBase = new THREE.Mesh(hairBaseGeo, materials.hair);
    hairBase.position.set(0, 0.118, -0.015);
    hairBase.rotation.x = -0.38;
    hairBase.scale.set(1.01, 1.05, 1.02);
    head.add(hairBase);

    const curlSpec: Array<[number, number, number, number]> = [
      [0.0, 0.235, 0.038, 0.044],
      [-0.048, 0.228, 0.032, 0.041],
      [0.048, 0.228, 0.032, 0.041],
      [-0.088, 0.2, 0.018, 0.038],
      [0.088, 0.2, 0.018, 0.038],
      [-0.106, 0.158, 0.008, 0.035],
      [0.106, 0.158, 0.008, 0.035],
      [0.0, 0.242, -0.02, 0.045],
      [-0.056, 0.232, -0.028, 0.042],
      [0.056, 0.232, -0.028, 0.042],
      [0.0, 0.205, -0.075, 0.048],
    ];
    curlSpec.forEach(([cx, cy, cz, cr]) => {
      const curlGeo = trackGeo(new THREE.SphereGeometry(cr, 14, 12));
      const curl = new THREE.Mesh(curlGeo, materials.hair);
      curl.position.set(cx, cy, cz);
      head.add(curl);
    });
  }

  // --- Arms Builder (Left & Right) ---
  const buildArm = (sideSign: -1 | 1) => {
    const shoulder = new THREE.Group();
    shoulder.position.set(sideSign * (isMale ? 0.195 : 0.168), 0.198, 0);
    spineUpper.add(shoulder);

    const shoulderBallGeo = trackGeo(
      new THREE.SphereGeometry(isMale ? 0.062 : 0.048, 20, 16)
    );
    const shoulderBall = new THREE.Mesh(
      shoulderBallGeo,
      isMale ? materials.topAccent : materials.skin
    );
    shoulder.add(shoulderBall);

    const upperArm = new THREE.Group();
    shoulder.add(upperArm);

    const upperLen = 0.265;
    if (isMale) {
      const sleeveGeo = trackGeo(
        makeLatheSegment(
          [
            [0.055, 0.0],
            [0.056, -0.065],
            [0.053, -0.125],
            [0.046, -0.128],
          ],
          20
        )
      );
      const sleeve = new THREE.Mesh(sleeveGeo, materials.topAccent);
      upperArm.add(sleeve);

      const armLowerGeo = trackGeo(
        new THREE.CapsuleGeometry(0.041, upperLen - 0.145, 10, 18)
      );
      const armLower = new THREE.Mesh(armLowerGeo, materials.skin);
      armLower.position.y = -0.182;
      upperArm.add(armLower);
    } else {
      const upperArmGeo = trackGeo(
        makeLatheSegment(
          [
            [0.0, 0.015],
            [0.045, 0.0],
            [0.041, -0.11],
            [0.036, -upperLen + 0.01],
            [0.0, -upperLen - 0.015],
          ],
          20
        )
      );
      upperArm.add(new THREE.Mesh(upperArmGeo, materials.skin));
    }

    const forearm = new THREE.Group();
    forearm.position.set(0, -upperLen, 0);
    upperArm.add(forearm);

    const elbowGeo = trackGeo(
      new THREE.SphereGeometry(isMale ? 0.039 : 0.035, 16, 14)
    );
    forearm.add(new THREE.Mesh(elbowGeo, materials.skin));

    const foreLen = 0.245;
    const foreGeo = trackGeo(
      makeLatheSegment(
        [
          [0.0, 0.01],
          [isMale ? 0.04 : 0.035, 0.0],
          [isMale ? 0.036 : 0.031, -0.11],
          [isMale ? 0.028 : 0.024, -foreLen],
          [0.0, -foreLen - 0.01],
        ],
        20
      )
    );
    forearm.add(new THREE.Mesh(foreGeo, materials.skin));

    const hand = new THREE.Group();
    hand.position.set(0, -foreLen, 0);
    forearm.add(hand);

    const palmGeo = trackGeo(new THREE.SphereGeometry(0.036, 16, 14));
    const palm = new THREE.Mesh(palmGeo, materials.skin);
    palm.position.set(0, -0.042, 0.004);
    palm.scale.set(0.84, 1.28, 0.56);
    hand.add(palm);

    const thumbGeo = trackGeo(new THREE.CapsuleGeometry(0.011, 0.024, 6, 10));
    const thumb = new THREE.Mesh(thumbGeo, materials.skin);
    thumb.position.set(-sideSign * 0.028, -0.032, 0.014);
    thumb.rotation.z = sideSign * 0.55;
    hand.add(thumb);

    return { shoulder, upperArm, forearm, hand };
  };

  // Character anatomical LEFT is +X, anatomical RIGHT is -X when facing +Z
  const leftArm = buildArm(1);
  const rightArm = buildArm(-1);

  // --- Legs Builder (Left & Right) ---
  const buildLeg = (sideSign: -1 | 1) => {
    const thigh = new THREE.Group();
    thigh.position.set(sideSign * (isMale ? 0.105 : 0.102), -0.045, 0);
    pelvis.add(thigh);

    const hipJointGeo = trackGeo(
      new THREE.SphereGeometry(isMale ? 0.088 : 0.086, 20, 16)
    );
    thigh.add(new THREE.Mesh(hipJointGeo, materials.bottomMain));

    const thighLen = 0.375;
    const thighGeo = trackGeo(
      makeLatheSegment(
        [
          [0.0, 0.02],
          [isMale ? 0.088 : 0.086, 0.0],
          [isMale ? 0.082 : 0.079, -0.14],
          [isMale ? 0.068 : 0.063, -0.29],
          [isMale ? 0.061 : 0.056, -thighLen],
          [0.0, -thighLen - 0.02],
        ],
        22
      )
    );
    thigh.add(new THREE.Mesh(thighGeo, materials.bottomMain));

    const shin = new THREE.Group();
    shin.position.set(0, -thighLen, 0);
    thigh.add(shin);

    const kneeJointGeo = trackGeo(
      new THREE.SphereGeometry(isMale ? 0.06 : 0.055, 18, 14)
    );
    shin.add(new THREE.Mesh(kneeJointGeo, materials.bottomMain));

    const shinLen = 0.375;
    const shinGeo = trackGeo(
      makeLatheSegment(
        [
          [0.0, 0.015],
          [isMale ? 0.06 : 0.055, 0.0],
          [isMale ? 0.062 : 0.056, -0.11],
          [isMale ? 0.052 : 0.045, -0.24],
          [isMale ? 0.044 : 0.036, -shinLen + 0.055],
          [0.0, -shinLen + 0.05],
        ],
        22
      )
    );
    shin.add(new THREE.Mesh(shinGeo, materials.bottomMain));

    if (isMale) {
      const cuffGeo = trackGeo(new THREE.CylinderGeometry(0.046, 0.041, 0.046, 20));
      const cuff = new THREE.Mesh(cuffGeo, materials.bottomTrim);
      cuff.position.y = -shinLen + 0.06;
      shin.add(cuff);
    }

    const ankleSkinGeo = trackGeo(
      new THREE.CylinderGeometry(
        isMale ? 0.035 : 0.031,
        isMale ? 0.033 : 0.03,
        0.065,
        18
      )
    );
    const ankleSkin = new THREE.Mesh(ankleSkinGeo, materials.skin);
    ankleSkin.position.y = -shinLen + 0.028;
    shin.add(ankleSkin);

    const foot = new THREE.Group();
    foot.position.set(0, -shinLen, 0);
    shin.add(foot);

    const heelGeo = trackGeo(new THREE.SphereGeometry(0.036, 16, 14));
    const heel = new THREE.Mesh(heelGeo, materials.skin);
    heel.position.set(0, -0.028, -0.008);
    heel.scale.set(0.95, 0.85, 1.05);
    foot.add(heel);

    const forefootGeo = trackGeo(new THREE.SphereGeometry(0.044, 18, 14));
    const forefoot = new THREE.Mesh(forefootGeo, materials.skin);
    forefoot.position.set(0, -0.034, 0.062);
    forefoot.scale.set(0.95, 0.58, 1.55);
    foot.add(forefoot);

    return { thigh, shin, foot };
  };

  const leftLeg = buildLeg(1);
  const rightLeg = buildLeg(-1);

  configureShadows(root, true, true);

  const joints: ClayJointMap = {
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

  return {
    stageGroup,
    joints,
    stoolGroup,
    matGroup,
    shadowMesh,
    materials,
    gender,
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      materials.dispose();
    },
  };
}
