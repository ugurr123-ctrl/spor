import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

export const REQUIRED_BONE_NAMES = [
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
];

const EXPECTED_MODELS = [
  {
    file: 'esne-female-rig-v2.glb',
    expectedBytes: 4817840,
    expectedSha256: '3603194babc4e77935e980f91e0cc77866e112d1c41265fc4b3c9f7448327e4d',
    minTriangles: 75000,
    role: 'active-v2',
  },
  {
    file: 'esne-male-rig-v2.glb',
    expectedBytes: 5252744,
    expectedSha256: '72026365fee7d9c8f07f226f776414d3223ca521bc49cea6b639151cd5463987',
    minTriangles: 75000,
    role: 'active-v2',
  },
  {
    file: 'esne-female-rig.glb',
    expectedBytes: 3242900,
    minTriangles: 40000,
    role: 'backup-v1',
  },
  {
    file: 'esne-male-rig.glb',
    expectedBytes: 3516096,
    minTriangles: 40000,
    role: 'backup-v1',
  },
];

const COMPONENT_BYTE_SIZE = {
  5120: 1, // BYTE
  5121: 1, // UNSIGNED_BYTE
  5122: 2, // SHORT
  5123: 2, // UNSIGNED_SHORT
  5125: 4, // UNSIGNED_INT
  5126: 4, // FLOAT
};

const TYPE_COMPONENTS = {
  SCALAR: 1,
  VEC2: 2,
  VEC3: 3,
  VEC4: 4,
  MAT2: 4,
  MAT3: 9,
  MAT4: 16,
};

function readAccessorValues(gltf, binBuffer, accessorIndex) {
  const acc = gltf.accessors[accessorIndex];
  const bv = gltf.bufferViews[acc.bufferView];
  const compSize = COMPONENT_BYTE_SIZE[acc.componentType];
  const numComp = TYPE_COMPONENTS[acc.type];
  const stride = bv.byteStride || compSize * numComp;
  const baseOffset = (bv.byteOffset || 0) + (acc.byteOffset || 0);
  const out = new Array(acc.count);

  for (let i = 0; i < acc.count; i++) {
    const off = baseOffset + i * stride;
    const tuple = new Array(numComp);
    for (let c = 0; c < numComp; c++) {
      const p = off + c * compSize;
      switch (acc.componentType) {
        case 5121:
          tuple[c] = binBuffer.readUInt8(p);
          break;
        case 5123:
          tuple[c] = binBuffer.readUInt16LE(p);
          break;
        case 5125:
          tuple[c] = binBuffer.readUInt32LE(p);
          break;
        case 5126:
          tuple[c] = binBuffer.readFloatLE(p);
          break;
        default:
          throw new Error(`Unsupported componentType ${acc.componentType}`);
      }
    }
    out[i] = tuple;
  }
  return out;
}

export function verifyGlbFile(filePath, spec) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing GLB file: ${filePath}`);
  }
  const buf = fs.readFileSync(filePath);
  if (buf.length !== spec.expectedBytes) {
    throw new Error(
      `${spec.file}: byte size mismatch (got ${buf.length}, expected ${spec.expectedBytes})`
    );
  }
  const sha256 = crypto.createHash('sha256').update(buf).digest('hex');
  if (spec.expectedSha256 && sha256 !== spec.expectedSha256) {
    throw new Error(
      `${spec.file}: SHA256 mismatch (got ${sha256}, expected ${spec.expectedSha256})`
    );
  }
  if (buf.length < 20) {
    throw new Error(`${spec.file}: file too small for GLB header`);
  }

  const magic = buf.subarray(0, 4).toString('ascii');
  const version = buf.readUInt32LE(4);
  const declaredLen = buf.readUInt32LE(8);
  if (magic !== 'glTF') {
    throw new Error(`${spec.file}: invalid GLB magic "${magic}"`);
  }
  if (version !== 2) {
    throw new Error(`${spec.file}: unsupported GLB version ${version}`);
  }
  if (declaredLen !== buf.length) {
    throw new Error(
      `${spec.file}: header length mismatch (header=${declaredLen}, actual=${buf.length})`
    );
  }

  const jsonLen = buf.readUInt32LE(12);
  const jsonType = buf.readUInt32LE(16);
  if (jsonType !== 0x4e4f534a) {
    throw new Error(`${spec.file}: first chunk is not JSON`);
  }
  const jsonStart = 20;
  const jsonEnd = jsonStart + jsonLen;
  const gltf = JSON.parse(buf.subarray(jsonStart, jsonEnd).toString('utf8'));

  const binHeader = jsonEnd;
  if (binHeader + 8 > buf.length) {
    throw new Error(`${spec.file}: missing BIN chunk header`);
  }
  const binLen = buf.readUInt32LE(binHeader);
  const binType = buf.readUInt32LE(binHeader + 4);
  if (binType !== 0x004e4942) {
    throw new Error(`${spec.file}: second chunk is not BIN`);
  }
  const binStart = binHeader + 8;
  const binBuffer = buf.subarray(binStart, binStart + binLen);
  if (binStart + binLen > buf.length) {
    throw new Error(`${spec.file}: BIN chunk extends past EOF`);
  }

  // Validate skins & exact 22 joint names
  if (!Array.isArray(gltf.skins) || gltf.skins.length === 0) {
    throw new Error(`${spec.file}: no skin definitions found`);
  }
  const skin = gltf.skins[0];
  const jointNames = skin.joints.map((ni) => gltf.nodes[ni]?.name);
  if (jointNames.length !== REQUIRED_BONE_NAMES.length) {
    throw new Error(
      `${spec.file}: expected ${REQUIRED_BONE_NAMES.length} joints, found ${jointNames.length}`
    );
  }
  const jointSet = new Set(jointNames);
  const missing = REQUIRED_BONE_NAMES.filter((name) => !jointSet.has(name));
  if (missing.length > 0) {
    throw new Error(`${spec.file}: missing required bones: ${missing.join(', ')}`);
  }

  // Validate mesh attributes, triangle count, and normalized 4-weight skinning
  if (!Array.isArray(gltf.meshes) || gltf.meshes.length === 0) {
    throw new Error(`${spec.file}: no meshes found`);
  }
  let triangleCount = 0;
  let maxWeightErr = 0;
  let checkedVertices = 0;
  let hasSkinAttrs = false;

  for (const mesh of gltf.meshes) {
    for (const prim of mesh.primitives) {
      const attrs = prim.attributes || {};
      const requiredAttrs = ['POSITION', 'NORMAL', 'TEXCOORD_0', 'JOINTS_0', 'WEIGHTS_0'];
      for (const a of requiredAttrs) {
        if (attrs[a] === undefined) {
          throw new Error(`${spec.file}: primitive missing attribute ${a}`);
        }
      }
      hasSkinAttrs = true;

      if (prim.indices !== undefined) {
        triangleCount += gltf.accessors[prim.indices].count / 3;
      } else {
        triangleCount += gltf.accessors[attrs.POSITION].count / 3;
      }

      const joints = readAccessorValues(gltf, binBuffer, attrs.JOINTS_0);
      const weights = readAccessorValues(gltf, binBuffer, attrs.WEIGHTS_0);
      if (joints.length !== weights.length) {
        throw new Error(`${spec.file}: JOINTS_0/WEIGHTS_0 count mismatch`);
      }

      for (let i = 0; i < weights.length; i++) {
        const w = weights[i];
        const j = joints[i];
        if (w.length !== 4 || j.length !== 4) {
          throw new Error(`${spec.file}: expected 4 skin influences per vertex`);
        }
        let sum = 0;
        for (let k = 0; k < 4; k++) {
          if (!Number.isFinite(w[k]) || w[k] < -1e-5) {
            throw new Error(`${spec.file}: invalid skin weight at vertex ${i}`);
          }
          if (j[k] < 0 || j[k] >= skin.joints.length) {
            throw new Error(`${spec.file}: joint index ${j[k]} out of range at vertex ${i}`);
          }
          sum += w[k];
        }
        const err = Math.abs(sum - 1.0);
        if (err > maxWeightErr) maxWeightErr = err;
        checkedVertices++;
      }
    }
  }

  if (!hasSkinAttrs) {
    throw new Error(`${spec.file}: no skinned mesh primitives found`);
  }
  if (triangleCount < spec.minTriangles) {
    throw new Error(
      `${spec.file}: triangle count too low (${triangleCount} < ${spec.minTriangles})`
    );
  }
  if (maxWeightErr > 1e-3) {
    throw new Error(
      `${spec.file}: skin weights are not normalized (max error=${maxWeightErr.toFixed(6)})`
    );
  }

  const imageCount = Array.isArray(gltf.images) ? gltf.images.length : 0;
  if (imageCount < 1) {
    throw new Error(`${spec.file}: expected embedded PBR textures`);
  }

  return {
    file: spec.file,
    bytes: buf.length,
    triangles: Math.round(triangleCount),
    joints: jointNames.length,
    vertices: checkedVertices,
    maxWeightErr,
    textures: imageCount,
  };
}

export function verifyModelDirectory(dirPath, label) {
  const results = [];
  for (const spec of EXPECTED_MODELS) {
    const res = verifyGlbFile(path.join(dirPath, spec.file), spec);
    results.push(res);
    console.log(
      `[verify-models:${label}] OK (${spec.role}) ${res.file} | ${res.bytes}B | ${res.triangles} tris | ${res.joints} joints | ${res.textures} textures | maxWeightErr=${res.maxWeightErr.toExponential(2)}`
    );
  }
  return results;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === __filename;
if (isMain) {
  const checkDist = process.argv.includes('--dist');
  const targetDir = checkDist
    ? path.join(ROOT_DIR, 'dist/assets/models')
    : path.join(ROOT_DIR, 'public/assets/models');
  verifyModelDirectory(targetDir, checkDist ? 'dist' : 'public');
}
