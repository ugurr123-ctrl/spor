import * as THREE from 'three';
import { Gender } from '../types';

export interface ClayMaterialSet {
  skin: THREE.MeshPhysicalMaterial;
  blush: THREE.MeshStandardMaterial;
  hair: THREE.MeshStandardMaterial;
  featureDark: THREE.MeshStandardMaterial;
  topMain: THREE.MeshPhysicalMaterial;
  topAccent: THREE.MeshPhysicalMaterial;
  bottomMain: THREE.MeshPhysicalMaterial;
  bottomTrim: THREE.MeshPhysicalMaterial;
  woodSeat: THREE.MeshStandardMaterial;
  woodLeg: THREE.MeshStandardMaterial;
  matMain: THREE.MeshStandardMaterial;
  matTrim: THREE.MeshStandardMaterial;
  contactShadow: THREE.MeshBasicMaterial;
  textures: THREE.Texture[];
  dispose: () => void;
}

/**
 * Generates a subtle procedural matte-clay micro-grain roughness/bump canvas texture
 * so sculpted character limbs feel warm and tactile rather than glossy plastic.
 */
function createClayGrainTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const img = ctx.createImageData(size, size);
    let seed = 1337;
    const nextRand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < img.data.length; i += 4) {
      const v = 122 + Math.floor(nextRand() * 14);
      img.data[i] = v;
      img.data[i + 1] = v;
      img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a soft radial contact shadow texture for floor grounding.
 */
function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size * 0.5,
      size * 0.5,
      size * 0.05,
      size * 0.5,
      size * 0.5,
      size * 0.48
    );
    grad.addColorStop(0, 'rgba(45, 30, 24, 0.34)');
    grad.addColorStop(0.55, 'rgba(45, 30, 24, 0.14)');
    grad.addColorStop(1, 'rgba(45, 30, 24, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createClayMaterials(
  gender: Gender,
  maxAnisotropy = 4
): ClayMaterialSet {
  const grainTex = createClayGrainTexture();
  grainTex.anisotropy = Math.min(4, maxAnisotropy);
  const shadowTex = createContactShadowTexture();

  const isMale = gender === 'male';

  const skin = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#F2B68B'),
    roughness: 0.72,
    metalness: 0.0,
    sheen: 0.22,
    sheenRoughness: 0.85,
    sheenColor: new THREE.Color('#FFD9BE'),
    bumpMap: grainTex,
    bumpScale: 0.0022,
  });

  const blush = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#E88C70'),
    roughness: 0.85,
    metalness: 0.0,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
  });

  const hair = new THREE.MeshStandardMaterial({
    color: new THREE.Color(isMale ? '#472E20' : '#5C3E2D'),
    roughness: 0.86,
    metalness: 0.0,
    bumpMap: grainTex,
    bumpScale: 0.0035,
  });

  const featureDark = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#432A1D'),
    roughness: 0.78,
    metalness: 0.0,
  });

  const topMain = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(isMale ? '#E8DFD3' : '#EAE1D7'),
    roughness: 0.9,
    metalness: 0.0,
    sheen: 0.35,
    sheenRoughness: 0.8,
    sheenColor: new THREE.Color('#FFF8F0'),
    bumpMap: grainTex,
    bumpScale: 0.003,
  });

  const topAccent = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(isMale ? '#4E686C' : '#DDD2C6'),
    roughness: 0.86,
    metalness: 0.0,
    sheen: 0.28,
    sheenRoughness: 0.75,
    sheenColor: new THREE.Color('#7C969A'),
    bumpMap: grainTex,
    bumpScale: 0.003,
  });

  const bottomMain = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#CC5C3D'),
    roughness: 0.82,
    metalness: 0.0,
    sheen: 0.25,
    sheenRoughness: 0.78,
    sheenColor: new THREE.Color('#E8876A'),
    bumpMap: grainTex,
    bumpScale: 0.0028,
  });

  const bottomTrim = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#B84B2E'),
    roughness: 0.84,
    metalness: 0.0,
    sheen: 0.2,
    sheenRoughness: 0.8,
    sheenColor: new THREE.Color('#D97053'),
  });

  const woodSeat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#DDB994'),
    roughness: 0.54,
    metalness: 0.02,
    bumpMap: grainTex,
    bumpScale: 0.003,
  });

  const woodLeg = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#C79E74'),
    roughness: 0.58,
    metalness: 0.02,
  });

  const matMain = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#D4E2DF'),
    roughness: 0.92,
    metalness: 0.0,
    bumpMap: grainTex,
    bumpScale: 0.0032,
  });

  const matTrim = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#B8CEC9'),
    roughness: 0.9,
    metalness: 0.0,
  });

  const contactShadow = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
  });

  const textures = [grainTex, shadowTex];
  const allMaterials: THREE.Material[] = [
    skin,
    blush,
    hair,
    featureDark,
    topMain,
    topAccent,
    bottomMain,
    bottomTrim,
    woodSeat,
    woodLeg,
    matMain,
    matTrim,
    contactShadow,
  ];

  return {
    skin,
    blush,
    hair,
    featureDark,
    topMain,
    topAccent,
    bottomMain,
    bottomTrim,
    woodSeat,
    woodLeg,
    matMain,
    matTrim,
    contactShadow,
    textures,
    dispose: () => {
      allMaterials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
    },
  };
}
