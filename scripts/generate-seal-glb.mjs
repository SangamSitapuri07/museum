import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const output = path.resolve("public/models/artifacts/seal.glb");
const binaryChunks = [];
const bufferViews = [];
const accessors = [];
let binaryLength = 0;

function align(value, boundary = 4) {
  return Math.ceil(value / boundary) * boundary;
}
function pushBytes(bytes, target) {
  const offset = align(binaryLength);
  if (offset > binaryLength)
    binaryChunks.push(Buffer.alloc(offset - binaryLength));
  binaryChunks.push(bytes);
  binaryLength = offset + bytes.length;
  const view = { buffer: 0, byteOffset: offset, byteLength: bytes.length };
  if (target) view.target = target;
  bufferViews.push(view);
  return bufferViews.length - 1;
}
function floatAccessor(values, type, count, min, max) {
  const data = new Float32Array(values);
  const view = pushBytes(
    Buffer.from(data.buffer, data.byteOffset, data.byteLength),
    34962,
  );
  accessors.push({
    bufferView: view,
    componentType: 5126,
    count,
    type,
    min,
    max,
  });
  return accessors.length - 1;
}
function indexAccessor(values) {
  const data = new Uint16Array(values);
  const view = pushBytes(
    Buffer.from(data.buffer, data.byteOffset, data.byteLength),
    34963,
  );
  accessors.push({
    bufferView: view,
    componentType: 5123,
    count: data.length,
    type: "SCALAR",
    min: [Math.min(...data)],
    max: [Math.max(...data)],
  });
  return accessors.length - 1;
}

function makeBoxGeometry() {
  const positions = [];
  const normals = [];
  const indices = [];
  const faces = [
    {
      normal: [1, 0, 0],
      points: [
        [0.5, -0.5, -0.5],
        [0.5, 0.5, -0.5],
        [0.5, 0.5, 0.5],
        [0.5, -0.5, 0.5],
      ],
    },
    {
      normal: [-1, 0, 0],
      points: [
        [-0.5, -0.5, 0.5],
        [-0.5, 0.5, 0.5],
        [-0.5, 0.5, -0.5],
        [-0.5, -0.5, -0.5],
      ],
    },
    {
      normal: [0, 1, 0],
      points: [
        [-0.5, 0.5, -0.5],
        [-0.5, 0.5, 0.5],
        [0.5, 0.5, 0.5],
        [0.5, 0.5, -0.5],
      ],
    },
    {
      normal: [0, -1, 0],
      points: [
        [-0.5, -0.5, 0.5],
        [-0.5, -0.5, -0.5],
        [0.5, -0.5, -0.5],
        [0.5, -0.5, 0.5],
      ],
    },
    {
      normal: [0, 0, 1],
      points: [
        [-0.5, -0.5, 0.5],
        [0.5, -0.5, 0.5],
        [0.5, 0.5, 0.5],
        [-0.5, 0.5, 0.5],
      ],
    },
    {
      normal: [0, 0, -1],
      points: [
        [0.5, -0.5, -0.5],
        [-0.5, -0.5, -0.5],
        [-0.5, 0.5, -0.5],
        [0.5, 0.5, -0.5],
      ],
    },
  ];
  for (const face of faces) {
    const base = positions.length / 3;
    for (const point of face.points) {
      positions.push(...point);
      normals.push(...face.normal);
    }
    indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }
  const positionMin = [-0.5, -0.5, -0.5];
  const positionMax = [0.5, 0.5, 0.5];
  return {
    position: floatAccessor(
      positions,
      "VEC3",
      positions.length / 3,
      positionMin,
      positionMax,
    ),
    normal: floatAccessor(
      normals,
      "VEC3",
      normals.length / 3,
      [-1, -1, -1],
      [1, 1, 1],
    ),
    indices: indexAccessor(indices),
  };
}

const box = makeBoxGeometry();
const materials = [
  {
    name: "Warm steatite",
    pbrMetallicRoughness: {
      baseColorFactor: [0.62, 0.53, 0.39, 1],
      metallicFactor: 0.04,
      roughnessFactor: 0.92,
    },
  },
  {
    name: "Raised relief",
    pbrMetallicRoughness: {
      baseColorFactor: [0.37, 0.29, 0.2, 1],
      metallicFactor: 0.02,
      roughnessFactor: 0.88,
    },
  },
  {
    name: "Inlaid signs",
    pbrMetallicRoughness: {
      baseColorFactor: [0.86, 0.75, 0.55, 1],
      metallicFactor: 0.05,
      roughnessFactor: 0.75,
    },
  },
];
const meshes = materials.map((material, materialIndex) => ({
  name: material.name,
  primitives: [
    {
      attributes: { POSITION: box.position, NORMAL: box.normal },
      indices: box.indices,
      material: materialIndex,
      mode: 4,
    },
  ],
}));
const nodes = [];
function part(name, material, translation, scale, rotation) {
  const node = { name, mesh: material, translation, scale };
  if (rotation) node.rotation = rotation;
  nodes.push(node);
}
const z = 0.53;
part("Square seal body", 0, [0, 0, 0], [1, 0.14, 1]);
part("Carved border — top", 2, [0, 0.077, 0.42], [0.84, 0.022, 0.035]);
part("Carved border — bottom", 2, [0, 0.077, -0.42], [0.84, 0.022, 0.035]);
part("Carved border — left", 2, [-0.42, 0.077, 0], [0.035, 0.022, 0.84]);
part("Carved border — right", 2, [0.42, 0.077, 0], [0.035, 0.022, 0.84]);
part("Seated figure torso", 1, [0, 0.235, z], [0.18, 0.28, 0.07]);
part("Seated figure head", 1, [0, 0.43, z], [0.15, 0.14, 0.07]);
part(
  "Horn — left",
  1,
  [-0.095, 0.52, z],
  [0.055, 0.18, 0.045],
  [0, 0, -0.44, 0.9],
);
part(
  "Horn — right",
  1,
  [0.095, 0.52, z],
  [0.055, 0.18, 0.045],
  [0, 0, 0.44, 0.9],
);
part("Left arm", 1, [-0.19, 0.29, z], [0.23, 0.055, 0.06], [0, 0, -0.22, 0.98]);
part("Right arm", 1, [0.19, 0.29, z], [0.23, 0.055, 0.06], [0, 0, 0.22, 0.98]);
part(
  "Crossed leg — left",
  1,
  [-0.105, 0.12, z],
  [0.25, 0.055, 0.07],
  [0, 0, -0.09, 0.996],
);
part(
  "Crossed leg — right",
  1,
  [0.105, 0.12, z],
  [0.25, 0.055, 0.07],
  [0, 0, 0.09, 0.996],
);
part("Animal — left body", 1, [-0.31, 0.4, z], [0.22, 0.1, 0.06]);
part("Animal — left head", 1, [-0.39, 0.45, z], [0.08, 0.08, 0.055]);
part("Animal — right body", 1, [0.31, 0.4, z], [0.22, 0.1, 0.06]);
part("Animal — right head", 1, [0.39, 0.45, z], [0.08, 0.08, 0.055]);
part("Animal — lower left", 1, [-0.29, 0.19, z], [0.18, 0.075, 0.055]);
part("Animal — lower right", 1, [0.29, 0.19, z], [0.18, 0.075, 0.055]);
for (let index = 0; index < 5; index += 1) {
  part(
    `Indus sign ${index + 1}`,
    2,
    [-0.3 + index * 0.15, 0.078, -0.31],
    [0.065, 0.045, 0.035],
  );
}

const buffer = Buffer.concat(binaryChunks);
const document = {
  asset: {
    version: "2.0",
    generator: "Harappan Museum procedural seal generator",
  },
  scene: 0,
  scenes: [
    { name: "Harappan Seal Study", nodes: nodes.map((_, index) => index) },
  ],
  nodes,
  meshes,
  materials,
  accessors,
  bufferViews,
  buffers: [{ byteLength: buffer.length }],
};
let json = Buffer.from(JSON.stringify(document));
const jsonPadding = (4 - (json.length % 4)) % 4;
if (jsonPadding) json = Buffer.concat([json, Buffer.alloc(jsonPadding, 0x20)]);
const binPadding = (4 - (buffer.length % 4)) % 4;
const bin = binPadding
  ? Buffer.concat([buffer, Buffer.alloc(binPadding)])
  : buffer;
const totalLength = 12 + 8 + json.length + 8 + bin.length;
const header = Buffer.alloc(12);
header.writeUInt32LE(0x46546c67, 0);
header.writeUInt32LE(2, 4);
header.writeUInt32LE(totalLength, 8);
const jsonHeader = Buffer.alloc(8);
jsonHeader.writeUInt32LE(json.length, 0);
jsonHeader.writeUInt32LE(0x4e4f534a, 4);
const binHeader = Buffer.alloc(8);
binHeader.writeUInt32LE(bin.length, 0);
binHeader.writeUInt32LE(0x004e4942, 4);
await mkdir(path.dirname(output), { recursive: true });
await writeFile(
  output,
  Buffer.concat([header, jsonHeader, json, binHeader, bin]),
);
console.log(`Wrote Blender-compatible GLB: ${output} (${totalLength} bytes)`);
