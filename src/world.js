import * as THREE from 'three';
import { createEnvTexture } from './textures.js';

export const WORLD_RADIUS = 205;
export const WATER_LEVEL = -0.35;

/**
 * Deterministic biome classification at any (x, z) coordinate.
 */
export function getBiomeAt(x, z) {
  if (x >= -14.5 && x <= 14.5 && z >= -10.5 && z <= 8.5) return 'house';
  if (x > getCoastlineX(z) + 2) return 'ocean';
  if (x > getCoastlineX(z) - 10) return 'beach';
  if (x >= -58 && x <= 56 && z >= -24 && z <= 42) return 'neighborhood';
  if (z < -18 && x >= 10) return 'snow';
  if (z < -18 && x < 10) return 'forest';
  if (z > 38 && x < 54) return 'desert';
  if (x < -58 && z <= 38 && z >= -18) return 'forest';
  return 'neighborhood';
}

export function getBiomeLabel(biome) {
  switch (biome) {
    case 'house': return 'Owner\'s House';
    case 'neighborhood': return 'Little Streets';
    case 'forest': return 'Big Forest';
    case 'snow': return 'Snow Places';
    case 'desert': return 'Golden Desert';
    case 'beach': return 'Sandy Coast';
    case 'ocean': return 'Deep Ocean';
    default: return 'Wildlands';
  }
}

/**
 * Winding eastern coastline X coordinate as a function of Z.
 */
export function getCoastlineX(z) {
  return 72 + Math.sin(z * 0.024) * 14 + Math.cos(z * 0.055) * 6;
}

/**
 * Smooth terrain heightfield covering flat house/streets, rolling forest/snow hills,
 * desert dunes, and sloping ocean seabed.
 */
export function getTerrainHeight(x, z) {
  // Keep house + immediate yard + main little streets clean and flat
  const flatDist = Math.max(
    Math.abs(x) - 46,
    Math.abs(z - 8) - 28
  );
  const flatBlend = THREE.MathUtils.clamp(flatDist / 24, 0, 1);

  // Coastline & Ocean seabed slope
  const coastX = getCoastlineX(z);
  if (x > coastX - 10) {
    const intoOcean = x - coastX;
    if (intoOcean >= 0) {
      const seabed = -0.35 - Math.min(7.2, intoOcean * 0.19 + Math.sin(x * 0.12) * 0.35 + Math.cos(z * 0.1) * 0.35);
      return seabed;
    } else {
      // Gentle sandy beach approach
      const t = (intoOcean + 10) / 10; // 0..1
      return THREE.MathUtils.lerp(0.35 * flatBlend, -0.3, t);
    }
  }

  let h = 0;

  // Forest rolling hills (NW)
  if (x < 18 && z < -12) {
    const w = THREE.MathUtils.clamp((-12 - z) / 26, 0, 1) * THREE.MathUtils.clamp((18 - x) / 24, 0, 1);
    h += w * (Math.sin(x * 0.045) * Math.cos(z * 0.045) * 3.2 + Math.sin(x * 0.11 + z * 0.09) * 0.9 + 1.2);
  }

  // Snow alpine hills (NE)
  if (x > 4 && z < -14) {
    const w = THREE.MathUtils.clamp((-14 - z) / 28, 0, 1) * THREE.MathUtils.clamp((x - 4) / 26, 0, 1);
    const coastFade = THREE.MathUtils.clamp((coastX - 14 - x) / 20, 0, 1);
    h += w * coastFade * (3.5 + Math.sin(x * 0.05) * 2.8 + Math.cos(z * 0.06) * 2.4 + Math.sin((x + z) * 0.08) * 1.1);
  }

  // Desert rolling sand dunes (SW)
  if (z > 34 && x < coastX - 12) {
    const w = THREE.MathUtils.clamp((z - 34) / 26, 0, 1);
    const coastFade = THREE.MathUtils.clamp((coastX - 14 - x) / 22, 0, 1);
    // Keep oasis depression slightly lower at (-92, 118)
    const oasisDist = Math.hypot(x + 92, z - 118);
    const oasisDip = oasisDist < 18 ? -(1 - oasisDist / 18) * 2.2 : 0;
    h += w * coastFade * (1.8 + Math.sin(x * 0.055 + Math.sin(z * 0.03) * 2) * 2.2 + Math.cos(z * 0.04) * 1.2) + oasisDip;
  }

  return h * flatBlend;
}

export function getWaterDepthAt(x, z) {
  const groundY = getTerrainHeight(x, z);
  const coastX = getCoastlineX(z);
  const inOcean = x > coastX - 2;
  const inOasis = Math.hypot(x + 92, z - 118) < 12.5;
  if ((inOcean || inOasis) && groundY < WATER_LEVEL) {
    return WATER_LEVEL - groundY;
  }
  return 0;
}

/**
 * Axis-aligned 2D wall/obstacle collider list.
 */
function addBoxCollider(colliders, minX, maxX, minZ, maxZ, height = 4.5, tag = 'wall') {
  colliders.push({ minX, maxX, minZ, maxZ, height, tag });
}

export function createWorld(scene, skyScene = scene) {
  const colliders = []; // { minX, maxX, minZ, maxZ, height, tag }
  const houseRoofGroup = new THREE.Group();
  const dynamicFish = [];
  const animatedTokens = [];
  const burrowMounds = [];

  // 1. SKY DOME + ATMOSPHERE
  const skyGeo = new THREE.SphereGeometry(420, 32, 20);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      topColor: { value: new THREE.Color(0x2d78c8) },
      horizonColor: { value: new THREE.Color(0xcce7f7) },
      bottomColor: { value: new THREE.Color(0x8bbad4) },
    },
    vertexShader: `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 topColor;
      uniform vec3 horizonColor;
      uniform vec3 bottomColor;
      varying vec3 vWorldPos;
      void main() {
        float h = normalize(vWorldPos).y;
        vec3 col = h >= 0.0
          ? mix(horizonColor, topColor, pow(h, 0.55))
          : mix(horizonColor, bottomColor, clamp(-h * 3.0, 0.0, 1.0));
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const skyDome = new THREE.Mesh(skyGeo, skyMat);
  skyScene.add(skyDome);

  // Fluffy 3D clouds drifting overhead
  const cloudGroup = new THREE.Group();
  const cloudMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.96, metalness: 0 });
  const cloudGeo = new THREE.SphereGeometry(1, 12, 10);
  for (let i = 0; i < 28; i++) {
    const cg = new THREE.Group();
    const angle = (i / 28) * Math.PI * 2;
    const dist = 50 + (i % 5) * 38;
    cg.position.set(Math.cos(angle) * dist, 58 + (i % 4) * 9, Math.sin(angle) * dist);
    for (let p = 0; p < 4; p++) {
      const puff = new THREE.Mesh(cloudGeo, cloudMat);
      puff.position.set((p - 1.5) * 4.5, (p % 2) * 1.4, (p % 3 - 1) * 2.2);
      puff.scale.set(6.5 + (p % 2) * 2.5, 3.2, 4.8);
      cg.add(puff);
    }
    cloudGroup.add(cg);
  }
  skyScene.add(cloudGroup);

  // 2. CONTINUOUS VERTEX-COLORED MULTI-BIOME TERRAIN MESH
  const terrainSize = 440;
  const segs = 112;
  const terrainGeo = new THREE.PlaneGeometry(terrainSize, terrainSize, segs, segs);
  terrainGeo.rotateX(-Math.PI / 2);

  const posAttr = terrainGeo.attributes.position;
  const colors = new Float32Array(posAttr.count * 3);
  const cTmp = new THREE.Color();

  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const z = posAttr.getZ(i);
    const y = getTerrainHeight(x, z);
    posAttr.setY(i, y);

    const coastX = getCoastlineX(z);
    const noise = (Math.sin(x * 0.17) * Math.cos(z * 0.19) + 1) * 0.5;

    if (x > coastX + 2) {
      // Ocean seabed sand & turquoise shallows
      cTmp.setHex(y < -3.5 ? 0x6b7f7c : 0xcfb98a);
    } else if (x > coastX - 11) {
      // Golden sandy beach
      cTmp.setHex(0xe5cd94).lerp(new THREE.Color(0xd9bc7e), noise * 0.35);
    } else if (z > 36 && x < coastX - 11) {
      // Warm Golden Desert
      const oasisD = Math.hypot(x + 92, z - 118);
      if (oasisD < 14) {
        cTmp.setHex(0x699e4e);
      } else {
        cTmp.setHex(0xe3b86d).lerp(new THREE.Color(0xcf934a), noise * 0.45);
      }
    } else if (z < -18 && x > 10) {
      // Crisp Snow Places
      const snowBlend = THREE.MathUtils.clamp((x - 10) / 14, 0, 1) * THREE.MathUtils.clamp((-18 - z) / 14, 0, 1);
      cTmp.setHex(0x558c44).lerp(new THREE.Color(0xeef5fb), snowBlend);
      if (snowBlend > 0.6) cTmp.lerp(new THREE.Color(0xd3e4f2), noise * 0.25);
    } else if (z < -18 || x < -55) {
      // Deep lush Big Forest
      cTmp.setHex(0x3a6e32).lerp(new THREE.Color(0x53843e), noise * 0.5);
    } else {
      // Neighborhood manicured yard grass
      cTmp.setHex(0x5ea348).lerp(new THREE.Color(0x74b556), noise * 0.35);
    }

    colors[i * 3] = cTmp.r;
    colors[i * 3 + 1] = cTmp.g;
    colors[i * 3 + 2] = cTmp.b;
  }
  terrainGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  terrainGeo.computeVertexNormals();

  const terrainMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.92,
    metalness: 0.02,
  });
  const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
  terrainMesh.receiveShadow = true;
  scene.add(terrainMesh);

  // 3. ANIMATED SHIMMERING OCEAN + DESERT OASIS WATER SURFACE
  const waterTex = createEnvTexture('water');
  waterTex.repeat.set(22, 26);
  const waterMat = new THREE.MeshPhysicalMaterial({
    map: waterTex,
    color: 0x1e9cc4,
    roughness: 0.14,
    metalness: 0.08,
    transmission: 0.25,
    transparent: true,
    opacity: 0.78,
    side: THREE.DoubleSide,
  });
  const oceanGeo = new THREE.PlaneGeometry(190, 440, 40, 60);
  oceanGeo.rotateX(-Math.PI / 2);
  const oceanMesh = new THREE.Mesh(oceanGeo, waterMat);
  oceanMesh.position.set(148, WATER_LEVEL, 0);
  oceanMesh.receiveShadow = true;
  scene.add(oceanMesh);

  // Desert Oasis Pond
  const oasisWater = new THREE.Mesh(new THREE.CircleGeometry(12.5, 28), waterMat);
  oasisWater.rotation.x = -Math.PI / 2;
  oasisWater.position.set(-92, WATER_LEVEL, 118);
  scene.add(oasisWater);

  // 4. THE ENTIRE 3D OWNER'S HOUSE (4 FURNISHED ROOMS + OPEN DOORS + SMART ROOF!)
  const houseGroup = new THREE.Group();
  scene.add(houseGroup);

  const floorTex = createEnvTexture('floor');
  floorTex.repeat.set(7, 5);
  const woodTex = createEnvTexture('wood');
  const brickTex = createEnvTexture('brick');
  brickTex.repeat.set(4, 2);

  const floorMesh = new THREE.Mesh(
    new THREE.BoxGeometry(28.4, 0.24, 18.4),
    new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.72 })
  );
  floorMesh.position.set(0, 0.08, -1);
  floorMesh.receiveShadow = true;
  houseGroup.add(floorMesh);

  const wallExtMat = new THREE.MeshStandardMaterial({ color: 0xf4ece0, roughness: 0.82 });
  const wallIntMat = new THREE.MeshStandardMaterial({ color: 0xeee5d8, roughness: 0.88 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x6b472b, roughness: 0.7 });
  const roofMat = new THREE.MeshStandardMaterial({ map: brickTex, color: 0x8f4335, roughness: 0.85 });

  function addHouseWall(x1, z1, x2, z2, height = 5.2, thickness = 0.48, mat = wallExtMat) {
    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    const cx = (x1 + x2) / 2;
    const cz = (z1 + z2) / 2;
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(len, height, thickness), mat);
    mesh.position.set(cx, height / 2 + 0.12, cz);
    mesh.rotation.y = -Math.atan2(dz, dx);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    houseGroup.add(mesh);

    const minX = Math.min(x1, x2) - thickness * 0.65;
    const maxX = Math.max(x1, x2) + thickness * 0.65;
    const minZ = Math.min(z1, z2) - thickness * 0.65;
    const maxZ = Math.max(z1, z2) + thickness * 0.65;
    addBoxCollider(colliders, minX, maxX, minZ, maxZ, height, 'house');
  }

  // Exterior walls with wide open doorways:
  // South Front Wall (z = +8): Front Door gap at x = -2.2 .. +2.2
  addHouseWall(-14, 8, -2.2, 8);
  addHouseWall(2.2, 8, 14, 8);
  // North Back Wall (z = -10): Back Patio Door gap at x = 4.5 .. 9.5
  addHouseWall(-14, -10, 4.5, -10);
  addHouseWall(9.5, -10, 14, -10);
  // West Wall (x = -14): Pet Flap / Side Exit gap at z = 1.5 .. 4.5
  addHouseWall(-14, -10, -14, 1.5);
  addHouseWall(-14, 4.5, -14, 8);
  // East Wall (x = +14): Solid with window frames
  addHouseWall(14, -10, 14, 8);

  // Interior room dividing walls with generous open doorways:
  // Horizontal divider (z = -1) separating South (Living/Kitchen) & North (Bedroom/Sunroom)
  addHouseWall(-14, -1, -7.5, -1, 4.6, 0.32, wallIntMat);
  addHouseWall(-3.5, -1, 4.5, -1, 4.6, 0.32, wallIntMat);
  addHouseWall(8.5, -1, 14, -1, 4.6, 0.32, wallIntMat);
  // Vertical divider (x = 0) separating West (Living/Bedroom) & East (Kitchen/Sunroom)
  addHouseWall(0, -10, 0, -5.5, 4.6, 0.32, wallIntMat);
  addHouseWall(0, -2.0, 0, 2.2, 4.6, 0.32, wallIntMat);
  addHouseWall(0, 5.5, 0, 8, 4.6, 0.32, wallIntMat);

  // Front & Back wooden porches
  const porchMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.78 });
  const frontPorch = new THREE.Mesh(new THREE.BoxGeometry(8, 0.24, 3.6), porchMat);
  frontPorch.position.set(0, 0.08, 9.8);
  frontPorch.receiveShadow = true;
  houseGroup.add(frontPorch);

  const backPorch = new THREE.Mesh(new THREE.BoxGeometry(8, 0.24, 3.4), porchMat);
  backPorch.position.set(7, 0.08, -11.7);
  backPorch.receiveShadow = true;
  houseGroup.add(backPorch);

  // Smart pitched roof (hides when player is inside house!)
  const roofLeft = new THREE.Mesh(new THREE.BoxGeometry(30.6, 0.45, 12.2), roofMat);
  roofLeft.position.set(0, 7.2, -5.8);
  roofLeft.rotation.x = 0.42;
  roofLeft.castShadow = true;
  houseRoofGroup.add(roofLeft);

  const roofRight = new THREE.Mesh(new THREE.BoxGeometry(30.6, 0.45, 12.2), roofMat);
  roofRight.position.set(0, 7.2, 3.8);
  roofRight.rotation.x = -0.42;
  roofRight.castShadow = true;
  houseRoofGroup.add(roofRight);

  const chimney = new THREE.Mesh(new THREE.BoxGeometry(2.0, 4.2, 2.0), new THREE.MeshStandardMaterial({ map: brickTex, roughness: 0.9 }));
  chimney.position.set(-8.5, 8.6, -4.5);
  chimney.castShadow = true;
  houseRoofGroup.add(chimney);
  scene.add(houseRoofGroup);

  // --- FURNITURE INSIDE ALL 4 ROOMS OF THE HOUSE ---
  function addFurnitureBox(x, y, z, w, h, d, color, collide = false) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color, roughness: 0.72 }));
    m.position.set(x, y + h / 2, z);
    m.castShadow = true;
    m.receiveShadow = true;
    houseGroup.add(m);
    if (collide) {
      addBoxCollider(colliders, x - w / 2, x + w / 2, z - d / 2, z + d / 2, h, 'furniture');
    }
    return m;
  }

  // Living Room (SW: x -14..0, z -1..8)
  const rug = new THREE.Mesh(
    new THREE.BoxGeometry(6.8, 0.04, 4.8),
    new THREE.MeshStandardMaterial({ color: 0xb3523d, roughness: 0.95 })
  );
  rug.position.set(-7.2, 0.22, 3.4);
  rug.receiveShadow = true;
  houseGroup.add(rug);
  // Cozy Sofa
  addFurnitureBox(-10.8, 0.2, 3.4, 1.9, 0.85, 4.8, 0x3f657d, true);
  addFurnitureBox(-11.5, 0.8, 3.4, 0.55, 1.1, 4.8, 0x36586d, false);
  // Coffee table
  addFurnitureBox(-7.4, 0.2, 3.4, 1.8, 0.65, 2.8, 0x7c5332, true);
  // TV Stand & TV
  addFurnitureBox(-2.0, 0.2, 3.4, 1.1, 0.9, 3.4, 0x4d3726, true);
  addFurnitureBox(-1.9, 1.1, 3.4, 0.16, 1.4, 2.5, 0x16191f, false);
  // Cozy Round Pet Bed (where you start!)
  const petBedOuter = new THREE.Mesh(
    new THREE.TorusGeometry(1.15, 0.28, 12, 24),
    new THREE.MeshStandardMaterial({ color: 0xd98a4a, roughness: 0.92 })
  );
  petBedOuter.rotation.x = Math.PI / 2;
  petBedOuter.position.set(-5.8, 0.36, 6.2);
  houseGroup.add(petBedOuter);
  const petBedCushion = new THREE.Mesh(
    new THREE.CylinderGeometry(1.05, 1.05, 0.18, 22),
    new THREE.MeshStandardMaterial({ color: 0xf4dec1, roughness: 0.95 })
  );
  petBedCushion.position.set(-5.8, 0.28, 6.2);
  houseGroup.add(petBedCushion);

  // Kitchen (SE: x 0..14, z -1..8)
  addFurnitureBox(12.8, 0.2, 3.5, 1.6, 1.4, 7.6, 0xdfe4e8, true); // Counter
  addFurnitureBox(12.6, 0.2, 0.4, 1.7, 3.2, 1.8, 0xc7cfd6, true); // Fridge
  addFurnitureBox(6.8, 0.2, 3.8, 3.6, 1.15, 2.2, 0x8f623d, true); // Dining table
  // Pet food bowls
  for (const bx of [3.2, 4.2]) {
    const bowl = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.38, 0.2, 16),
      new THREE.MeshStandardMaterial({ color: bx < 3.6 ? 0x3b86c4 : 0xd65345, roughness: 0.35 })
    );
    bowl.position.set(bx, 0.3, 6.8);
    houseGroup.add(bowl);
  }

  // Bedroom (NW: x -14..0, z -10..-1)
  addFurnitureBox(-10.2, 0.2, -5.8, 4.8, 0.85, 3.8, 0x5c7c9e, true); // Bed
  addFurnitureBox(-12.3, 0.9, -5.8, 0.5, 1.5, 3.8, 0x6b4528, false); // Headboard
  addFurnitureBox(-11.4, 1.05, -6.7, 0.8, 0.32, 1.2, 0xf7f4ee, false); // Pillow 1
  addFurnitureBox(-11.4, 1.05, -4.9, 0.8, 0.32, 1.2, 0xf7f4ee, false); // Pillow 2
  addFurnitureBox(-2.2, 0.2, -8.8, 3.0, 1.6, 1.3, 0x734c2f, true); // Dresser

  // Sunroom / Back Hall (NE: x 0..14, z -10..-1)
  addFurnitureBox(12.2, 0.2, -8.2, 2.0, 1.0, 1.5, 0x8d6341, true); // Bench
  for (const [px, pz] of [[2.2, -8.4], [11.8, -2.5]]) {
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.34, 0.7, 12), new THREE.MeshStandardMaterial({ color: 0xb85d3d, roughness: 0.85 }));
    pot.position.set(px, 0.55, pz);
    const fern = new THREE.Mesh(new THREE.SphereGeometry(0.85, 12, 10), new THREE.MeshStandardMaterial({ color: 0x3f8a3b, roughness: 0.85 }));
    fern.position.set(px, 1.35, pz);
    houseGroup.add(pot, fern);
  }

  // 5. BACKYARD WOODEN FENCE (with wide front & back openings so you can run, jump, fly, or burrow!)
  const fenceMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.82 });
  function addFenceRun(x1, z1, x2, z2) {
    const len = Math.hypot(x2 - x1, z2 - z1);
    const rail = new THREE.Mesh(new THREE.BoxGeometry(len, 1.85, 0.26), fenceMat);
    rail.position.set((x1 + x2) / 2, 0.92, (z1 + z2) / 2);
    rail.rotation.y = -Math.atan2(z2 - z1, x2 - x1);
    rail.castShadow = true;
    rail.receiveShadow = true;
    scene.add(rail);
    addBoxCollider(
      colliders,
      Math.min(x1, x2) - 0.3,
      Math.max(x1, x2) + 0.3,
      Math.min(z1, z2) - 0.3,
      Math.max(z1, z2) + 0.3,
      1.85,
      'fence'
    );
  }
  // Backyard fence with open North gate (x: 4..10) and Front opening (z: +16)
  addFenceRun(-24, -22, 4, -22);
  addFenceRun(10, -22, 24, -22);
  addFenceRun(-24, -22, -24, 14);
  addFenceRun(24, -22, 24, 14);
  addFenceRun(-24, 14, -5, 14);
  addFenceRun(5, 14, 24, 14);

  // 6. LITTLE STREETS & NEIGHBORHOOD
  const asphaltTex = createEnvTexture('asphalt');
  asphaltTex.repeat.set(22, 2);
  const roadMat = new THREE.MeshStandardMaterial({ map: asphaltTex, roughness: 0.88 });
  const sidewalkMat = new THREE.MeshStandardMaterial({ color: 0xc9c6be, roughness: 0.86 });
  const stripeMat = new THREE.MeshStandardMaterial({ color: 0xf4cc46, roughness: 0.6 });
  const crosswalkMat = new THREE.MeshStandardMaterial({ color: 0xf5f5f0, roughness: 0.7 });

  function addStreet(x, z, w, d, horizontal = true) {
    // Sidewalks
    const sw = new THREE.Mesh(
      new THREE.BoxGeometry(horizontal ? w : w + 3.6, 0.14, horizontal ? d + 3.6 : d),
      sidewalkMat
    );
    sw.position.set(x, 0.05, z);
    sw.receiveShadow = true;
    scene.add(sw);

    const road = new THREE.Mesh(new THREE.BoxGeometry(w, 0.18, d), roadMat);
    road.position.set(x, 0.07, z);
    road.receiveShadow = true;
    scene.add(road);

    // Dashed yellow center lines
    const len = horizontal ? w : d;
    const dashes = Math.floor(len / 7);
    for (let i = 0; i < dashes; i++) {
      const offset = -len / 2 + 3.5 + i * 7;
      const dash = new THREE.Mesh(
        new THREE.BoxGeometry(horizontal ? 3.2 : 0.35, 0.03, horizontal ? 0.35 : 3.2),
        stripeMat
      );
      dash.position.set(horizontal ? x + offset : x, 0.17, horizontal ? z : z + offset);
      scene.add(dash);
    }
  }

  // Main East-West Neighborhood Street (runs from West Forest edge all the way to the Ocean Beach!)
  addStreet(4, 26, 128, 9.2, true);
  // North-South West Avenue (into Big Forest & down to Desert)
  addStreet(-44, 2, 8.6, 76, false);
  // North-South East Avenue (into Snow Places & South Coast)
  addStreet(44, 2, 8.6, 76, false);

  // Crosswalk right in front of the Owner's House
  for (let s = -3; s <= 3; s++) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.04, 7.6), crosswalkMat);
    bar.position.set(s * 1.15, 0.18, 26);
    scene.add(bar);
  }

  // Streetlamps, Mailboxes, Cute Neighbor Cottages & Parked 3D Cars
  const lampPostMat = new THREE.MeshStandardMaterial({ color: 0x2f353b, roughness: 0.45, metalness: 0.65 });
  const lampGlowMat = new THREE.MeshStandardMaterial({ color: 0xfff1c4, emissive: 0xffd275, emissiveIntensity: 1.1 });

  for (const lx of [-34, -14, 14, 34, 56]) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 6.2, 8), lampPostMat);
    pole.position.set(lx, 3.1, 19.6);
    pole.castShadow = true;
    const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 8), lampGlowMat);
    lantern.position.set(lx, 6.3, 19.6);
    scene.add(pole, lantern);
  }

  // Neighbor Cottages along the Little Streets
  const cottages = [
    { x: -34, z: 4, w: 11, d: 9, color: 0xe6d5b8, roof: 0x4b6a82 },
    { x: 34, z: 4, w: 11, d: 9, color: 0xd9e3d5, roof: 0x7c4a3a },
    { x: -18, z: 39, w: 12, d: 9, color: 0xf0dfd1, roof: 0x5c5368 },
    { x: 18, z: 39, w: 12, d: 9, color: 0xe4e8d3, roof: 0x3b6e5c },
  ];
  for (const c of cottages) {
    const g = new THREE.Group();
    g.position.set(c.x, 0, c.z);
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(c.w, 5.2, c.d),
      new THREE.MeshStandardMaterial({ color: c.color, roughness: 0.85 })
    );
    body.position.y = 2.6;
    body.castShadow = true;
    body.receiveShadow = true;
    const r = new THREE.Mesh(
      new THREE.ConeGeometry(Math.max(c.w, c.d) * 0.78, 3.8, 4),
      new THREE.MeshStandardMaterial({ color: c.roof, roughness: 0.82 })
    );
    r.position.y = 7.1;
    r.rotation.y = Math.PI / 4;
    r.castShadow = true;
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.8, 0.25), trimMat);
    door.position.set(0, 1.4, c.z > 26 ? -c.d / 2 : c.d / 2);
    g.add(body, r, door);
    scene.add(g);
    addBoxCollider(colliders, c.x - c.w / 2, c.x + c.w / 2, c.z - c.d / 2, c.z + c.d / 2, 6.0, 'cottage');
  }

  // Cute 3D Parked Cars on the Little Streets
  const cars = [
    { x: -24, z: 23.2, rot: 0, color: 0xc9423a },
    { x: 24, z: 28.8, rot: Math.PI, color: 0x3675a8 },
    { x: -41.5, z: 8, rot: Math.PI / 2, color: 0x3e8c58 },
    { x: 46.5, z: -8, rot: -Math.PI / 2, color: 0xdba030 },
  ];
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x1e2024, roughness: 0.8 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x8cc3de, roughness: 0.15, metalness: 0.2 });
  for (const car of cars) {
    const cg = new THREE.Group();
    cg.position.set(car.x, 0.2, car.z);
    cg.rotation.y = car.rot;
    const chassis = new THREE.Mesh(
      new THREE.BoxGeometry(4.4, 1.05, 2.15),
      new THREE.MeshStandardMaterial({ color: car.color, roughness: 0.35, metalness: 0.25 })
    );
    chassis.position.y = 0.82;
    chassis.castShadow = true;
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.85, 1.85), glassMat);
    cabin.position.set(-0.2, 1.72, 0);
    cabin.castShadow = true;
    cg.add(chassis, cabin);
    for (const wx of [-1.35, 1.35]) {
      for (const wz of [-1.05, 1.05]) {
        const w = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.28, 12), wheelMat);
        w.rotation.x = Math.PI / 2;
        w.position.set(wx, 0.42, wz);
        cg.add(w);
      }
    }
    scene.add(cg);
    const rx = Math.abs(Math.cos(car.rot)) > 0.5 ? 2.3 : 1.25;
    const rz = Math.abs(Math.cos(car.rot)) > 0.5 ? 1.25 : 2.3;
    addBoxCollider(colliders, car.x - rx, car.x + rx, car.z - rz, car.z + rz, 2.1, 'car');
  }

  // 7. INSTANCED BIOME PROPS (HUGE FOREST, SNOW PLACES, DESERT, OCEAN UNDERWATER!)
  const barkMat = new THREE.MeshStandardMaterial({ map: createEnvTexture('bark'), roughness: 0.92 });
  const pineGreenMat = new THREE.MeshStandardMaterial({ color: 0x265c2b, roughness: 0.88 });
  const oakGreenMat = new THREE.MeshStandardMaterial({ color: 0x3f7d32, roughness: 0.88 });
  const snowPineMat = new THREE.MeshStandardMaterial({ color: 0xdcebf5, roughness: 0.82 });
  const cactusMat = new THREE.MeshStandardMaterial({ color: 0x3c7d42, roughness: 0.84 });
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x797d7f, roughness: 0.92 });
  const redRockMat = new THREE.MeshStandardMaterial({ color: 0xb55d3c, roughness: 0.9 });
  const iceMat = new THREE.MeshPhysicalMaterial({ color: 0x9ce2ff, roughness: 0.14, metalness: 0.08, clearcoat: 0.9 });

  // Deterministic pseudo-random generator for rich repeatable biome placement
  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const dummy = new THREE.Object3D();

  // --- BIG FOREST TREES (220 towering realistic multi-tier pines & oaks!) ---
  const forestSpots = [];
  for (let i = 0; i < 340 && forestSpots.length < 220; i++) {
    const x = -188 + rand() * 192; // -188..+4
    const z = -188 + rand() * 218; // -188..+30
    // Keep clear of neighborhood & streets & sanctuary clearing
    if (x > -52 && z > -26) continue;
    if (Math.hypot(x + 118, z + 128) < 16) continue; // Wild Freedom Sanctuary clearing!
    if (Math.hypot(x + 88, z + 72) < 9) continue; // Forest Key clearing
    forestSpots.push({ x, z, scale: 0.85 + rand() * 0.95, isOak: rand() > 0.58 });
  }

  const pineCount = forestSpots.filter((s) => !s.isOak).length;
  const oakCount = forestSpots.filter((s) => s.isOak).length;

  const pineTrunkInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.32, 0.55, 5.4, 8), barkMat, pineCount);
  const pineCone1Inst = new THREE.InstancedMesh(new THREE.ConeGeometry(2.6, 5.8, 9), pineGreenMat, pineCount);
  const pineCone2Inst = new THREE.InstancedMesh(new THREE.ConeGeometry(1.9, 4.8, 9), pineGreenMat, pineCount);
  pineTrunkInst.castShadow = pineCone1Inst.castShadow = pineCone2Inst.castShadow = true;

  const oakTrunkInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.45, 0.72, 5.0, 8), barkMat, oakCount);
  const oakCanopyInst = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(3.2, 1), oakGreenMat, oakCount);
  oakTrunkInst.castShadow = oakCanopyInst.castShadow = true;

  let pi = 0;
  let oi = 0;
  for (const s of forestSpots) {
    const y = getTerrainHeight(s.x, s.z);
    if (!s.isOak) {
      dummy.position.set(s.x, y + 2.5 * s.scale, s.z);
      dummy.scale.setScalar(s.scale);
      dummy.rotation.set(0, rand() * Math.PI, 0);
      dummy.updateMatrix();
      pineTrunkInst.setMatrixAt(pi, dummy.matrix);

      dummy.position.set(s.x, y + 6.0 * s.scale, s.z);
      dummy.updateMatrix();
      pineCone1Inst.setMatrixAt(pi, dummy.matrix);

      dummy.position.set(s.x, y + 9.2 * s.scale, s.z);
      dummy.updateMatrix();
      pineCone2Inst.setMatrixAt(pi, dummy.matrix);
      pi++;
    } else {
      dummy.position.set(s.x, y + 2.3 * s.scale, s.z);
      dummy.scale.setScalar(s.scale);
      dummy.rotation.set(0, rand() * Math.PI, 0);
      dummy.updateMatrix();
      oakTrunkInst.setMatrixAt(oi, dummy.matrix);

      dummy.position.set(s.x, y + 6.2 * s.scale, s.z);
      dummy.scale.set(s.scale * 1.15, s.scale * 0.9, s.scale * 1.15);
      dummy.updateMatrix();
      oakCanopyInst.setMatrixAt(oi, dummy.matrix);
      oi++;
    }
    addBoxCollider(colliders, s.x - 0.55 * s.scale, s.x + 0.55 * s.scale, s.z - 0.55 * s.scale, s.z + 0.55 * s.scale, 8, 'tree');
  }
  scene.add(pineTrunkInst, pineCone1Inst, pineCone2Inst, oakTrunkInst, oakCanopyInst);

  // --- SNOW PLACES (Snowy Spruces, Ice Crystals, Snowman, Alpine Cabin!) ---
  const snowSpots = [];
  for (let i = 0; i < 160 && snowSpots.length < 95; i++) {
    const x = 18 + rand() * 145;
    const z = -188 + rand() * 158;
    if (x > getCoastlineX(z) - 16) continue;
    if (Math.hypot(x - 62, z + 96) < 12) continue; // Alpine Cabin clearing
    snowSpots.push({ x, z, scale: 0.8 + rand() * 0.95 });
  }
  const sTrunkInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.3, 0.5, 4.8, 8), barkMat, snowSpots.length);
  const sLeafInst = new THREE.InstancedMesh(new THREE.ConeGeometry(2.5, 6.2, 9), pineGreenMat, snowSpots.length);
  const sCapInst = new THREE.InstancedMesh(new THREE.ConeGeometry(2.0, 4.2, 9), snowPineMat, snowSpots.length);
  sTrunkInst.castShadow = sLeafInst.castShadow = sCapInst.castShadow = true;

  snowSpots.forEach((s, idx) => {
    const y = getTerrainHeight(s.x, s.z);
    dummy.position.set(s.x, y + 2.2 * s.scale, s.z);
    dummy.scale.setScalar(s.scale);
    dummy.rotation.set(0, rand() * Math.PI, 0);
    dummy.updateMatrix();
    sTrunkInst.setMatrixAt(idx, dummy.matrix);

    dummy.position.set(s.x, y + 5.8 * s.scale, s.z);
    dummy.updateMatrix();
    sLeafInst.setMatrixAt(idx, dummy.matrix);

    dummy.position.set(s.x, y + 7.4 * s.scale, s.z);
    dummy.updateMatrix();
    sCapInst.setMatrixAt(idx, dummy.matrix);
    addBoxCollider(colliders, s.x - 0.5 * s.scale, s.x + 0.5 * s.scale, s.z - 0.5 * s.scale, s.z + 0.5 * s.scale, 7, 'tree');
  });
  scene.add(sTrunkInst, sLeafInst, sCapInst);

  // Ice crystals + Cozy Alpine Cabin + Friendly Snowman in Snow Places
  for (let i = 0; i < 24; i++) {
    const x = 26 + rand() * 115;
    const z = -170 + rand() * 135;
    if (x > getCoastlineX(z) - 18) continue;
    const y = getTerrainHeight(x, z);
    const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(1.1 + rand() * 1.4, 0), iceMat);
    crystal.scale.set(0.8, 1.9, 0.8);
    crystal.position.set(x, y + 1.4, z);
    crystal.rotation.set((rand() - 0.5) * 0.3, rand() * Math.PI, (rand() - 0.5) * 0.3);
    crystal.castShadow = true;
    scene.add(crystal);
  }

  // Alpine Log Cabin at (62, -96)
  {
    const cx = 62;
    const cz = -96;
    const cy = getTerrainHeight(cx, cz);
    const cabin = new THREE.Group();
    cabin.position.set(cx, cy, cz);
    const walls = new THREE.Mesh(new THREE.BoxGeometry(9, 4.6, 7.5), new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.88 }));
    walls.position.y = 2.3;
    walls.castShadow = true;
    const sRoof = new THREE.Mesh(new THREE.ConeGeometry(7.2, 3.6, 4), snowPineMat);
    sRoof.position.y = 6.3;
    sRoof.rotation.y = Math.PI / 4;
    sRoof.castShadow = true;
    cabin.add(walls, sRoof);
    scene.add(cabin);
    addBoxCollider(colliders, cx - 4.6, cx + 4.6, cz - 3.8, cz + 3.8, 5.5, 'cabin');

    // Cute 3D Snowman nearby
    const smX = cx - 7.5;
    const smZ = cz + 5.5;
    const smY = getTerrainHeight(smX, smZ);
    const sm = new THREE.Group();
    sm.position.set(smX, smY, smZ);
    const b1 = new THREE.Mesh(new THREE.SphereGeometry(1.05, 14, 12), snowPineMat);
    b1.position.y = 0.9;
    const b2 = new THREE.Mesh(new THREE.SphereGeometry(0.75, 14, 12), snowPineMat);
    b2.position.y = 2.25;
    const b3 = new THREE.Mesh(new THREE.SphereGeometry(0.52, 14, 12), snowPineMat);
    b3.position.y = 3.28;
    const carrot = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.55, 8), new THREE.MeshStandardMaterial({ color: 0xe86b1a }));
    carrot.rotation.x = Math.PI / 2;
    carrot.position.set(0, 3.28, 0.62);
    sm.add(b1, b2, b3, carrot);
    scene.add(sm);
  }

  // --- GOLDEN DESERT (Saguaro Cacti, Red Rock Mesas & Natural Arch, Palm Oasis!) ---
  const cactiSpots = [];
  for (let i = 0; i < 140 && cactiSpots.length < 75; i++) {
    const x = -182 + rand() * 224;
    const z = 54 + rand() * 130;
    if (x > getCoastlineX(z) - 18) continue;
    if (Math.hypot(x + 92, z - 118) < 18) continue; // Oasis
    cactiSpots.push({ x, z, scale: 0.75 + rand() * 0.85, rot: rand() * Math.PI * 2 });
  }
  const cStemInst = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.45, 3.8, 6, 10), cactusMat, cactiSpots.length);
  const cArmLInst = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.3, 1.35, 5, 8), cactusMat, cactiSpots.length);
  const cArmRInst = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.28, 1.15, 5, 8), cactusMat, cactiSpots.length);
  cStemInst.castShadow = cArmLInst.castShadow = cArmRInst.castShadow = true;

  cactiSpots.forEach((c, idx) => {
    const y = getTerrainHeight(c.x, c.z);
    dummy.position.set(c.x, y + 2.2 * c.scale, c.z);
    dummy.scale.setScalar(c.scale);
    dummy.rotation.set(0, c.rot, 0);
    dummy.updateMatrix();
    cStemInst.setMatrixAt(idx, dummy.matrix);

    const cos = Math.cos(c.rot);
    const sin = Math.sin(c.rot);
    dummy.position.set(c.x + cos * 0.75 * c.scale, y + 2.6 * c.scale, c.z - sin * 0.75 * c.scale);
    dummy.rotation.set(0, c.rot, -0.45);
    dummy.updateMatrix();
    cArmLInst.setMatrixAt(idx, dummy.matrix);

    dummy.position.set(c.x - cos * 0.75 * c.scale, y + 2.1 * c.scale, c.z + sin * 0.75 * c.scale);
    dummy.rotation.set(0, c.rot, 0.48);
    dummy.updateMatrix();
    cArmRInst.setMatrixAt(idx, dummy.matrix);
    addBoxCollider(colliders, c.x - 0.55 * c.scale, c.x + 0.55 * c.scale, c.z - 0.55 * c.scale, c.z + 0.55 * c.scale, 4.5, 'cactus');
  });
  scene.add(cStemInst, cArmLInst, cArmRInst);

  // Red Sandstone Mesas & Grand Desert Rock Arch
  const mesas = [
    { x: -138, z: 92, rx: 14, h: 12, rz: 10 },
    { x: -56, z: 148, rx: 12, h: 10, rz: 11 },
    { x: -152, z: 158, rx: 16, h: 14, rz: 12 },
  ];
  for (const m of mesas) {
    const my = getTerrainHeight(m.x, m.z);
    const mesa = new THREE.Mesh(new THREE.CylinderGeometry(m.rx * 0.72, m.rx, m.h, 8), redRockMat);
    mesa.position.set(m.x, my + m.h / 2 - 1, m.z);
    mesa.castShadow = true;
    mesa.receiveShadow = true;
    scene.add(mesa);
    addBoxCollider(colliders, m.x - m.rx * 0.8, m.x + m.rx * 0.8, m.z - m.rz * 0.8, m.z + m.rz * 0.8, m.h, 'mesa');
  }

  // Natural Sandstone Arch right next to the Desert Oasis!
  {
    const ax = -76;
    const az = 114;
    const ay = getTerrainHeight(ax, az);
    const arch = new THREE.Mesh(new THREE.TorusGeometry(6.8, 1.55, 10, 22, Math.PI), redRockMat);
    arch.position.set(ax, ay + 0.4, az);
    arch.rotation.y = 0.55;
    arch.castShadow = true;
    scene.add(arch);
  }

  // Desert Oasis Palm Trees ringing (-92, 118)
  for (let p = 0; p < 8; p++) {
    const a = (p / 8) * Math.PI * 2;
    const px = -92 + Math.cos(a) * 14.5;
    const pz = 118 + Math.sin(a) * 14.5;
    const py = getTerrainHeight(px, pz);
    const palm = new THREE.Group();
    palm.position.set(px, py, pz);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.45, 7.2, 8), barkMat);
    trunk.position.y = 3.5;
    trunk.rotation.z = 0.14;
    trunk.castShadow = true;
    palm.add(trunk);
    for (let f = 0; f < 6; f++) {
      const frond = new THREE.Mesh(new THREE.SphereGeometry(0.75, 8, 6), oakGreenMat);
      frond.scale.set(3.2, 0.22, 0.85);
      const fa = (f / 6) * Math.PI * 2;
      frond.position.set(0.45 + Math.cos(fa) * 1.9, 6.8, Math.sin(fa) * 1.9);
      frond.rotation.y = -fa;
      frond.rotation.z = -0.35;
      palm.add(frond);
    }
    scene.add(palm);
  }

  // --- OCEAN COASTLINE: WOODEN PIER, BEACH UMBRELLAS, LIGHTHOUSE & FULL UNDERWATER WORLD! ---
  // Wooden Ocean Pier at z = 26 extending out into the Ocean!
  {
    const pierStart = getCoastlineX(26) - 4;
    const pierLen = 28;
    const deck = new THREE.Mesh(new THREE.BoxGeometry(pierLen, 0.35, 5.2), porchMat);
    deck.position.set(pierStart + pierLen / 2, 1.3, 26);
    deck.castShadow = true;
    deck.receiveShadow = true;
    scene.add(deck);
    for (let i = 0; i < 6; i++) {
      const px = pierStart + 2 + i * 4.8;
      for (const pz of [23.8, 28.2]) {
        const piling = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 6.5, 8), barkMat);
        piling.position.set(px, -1.6, pz);
        scene.add(piling);
      }
    }
  }

  // Tall Red & White Coastal Lighthouse on the northern beach headland
  {
    const lx = getCoastlineX(-24) - 8;
    const lz = -24;
    const ly = getTerrainHeight(lx, lz);
    const lh = new THREE.Group();
    lh.position.set(lx, ly, lz);
    for (let seg = 0; seg < 5; seg++) {
      const ring = new THREE.Mesh(
        new THREE.CylinderGeometry(2.2 - seg * 0.22, 2.42 - seg * 0.22, 3.2, 16),
        new THREE.MeshStandardMaterial({ color: seg % 2 === 0 ? 0xf5f5f2 : 0xc93b32, roughness: 0.75 })
      );
      ring.position.y = 1.6 + seg * 3.2;
      ring.castShadow = true;
      lh.add(ring);
    }
    const beacon = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 2.2, 14), lampGlowMat);
    beacon.position.y = 17.1;
    const cap = new THREE.Mesh(new THREE.ConeGeometry(1.6, 2.1, 14), new THREE.MeshStandardMaterial({ color: 0x2a3138 }));
    cap.position.y = 19.2;
    lh.add(beacon, cap);
    scene.add(lh);
    addBoxCollider(colliders, lx - 2.6, lx + 2.6, lz - 2.6, lz + 2.6, 18, 'lighthouse');
  }

  // Colorful Beach Umbrellas
  const umbrellaColors = [0xe04f43, 0x3689c9, 0xefb435, 0x39a87a];
  for (let u = 0; u < 6; u++) {
    const uz = 8 + u * 16;
    const ux = getCoastlineX(uz) - 6.5;
    const uy = getTerrainHeight(ux, uz);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 3.2, 8), trimMat);
    pole.position.set(ux, uy + 1.6, uz);
    const top = new THREE.Mesh(
      new THREE.ConeGeometry(2.2, 0.85, 12),
      new THREE.MeshStandardMaterial({ color: umbrellaColors[u % umbrellaColors.length], roughness: 0.8 })
    );
    top.position.set(ux, uy + 3.1, uz);
    top.castShadow = true;
    scene.add(pole, top);
  }

  // --- UNDERWATER WORLD (CORAL REEFS, KELP, SUNKEN TREASURE CHEST & SWIMMING 3D FISH!) ---
  const coralPalette = [0xf2637f, 0xf29f4b, 0xb866e0, 0x45d1b5, 0xf7d154];
  for (let c = 0; c < 65; c++) {
    const cz = -120 + rand() * 240;
    const cx = getCoastlineX(cz) + 12 + rand() * 68;
    const cy = getTerrainHeight(cx, cz);
    const col = coralPalette[c % coralPalette.length];
    const coral = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.75 + rand() * 1.15, 0),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.72 })
    );
    coral.scale.set(1.1, 1.45, 1.0);
    coral.position.set(cx, cy + 0.55, cz);
    scene.add(coral);
  }

  // Swaying Underwater Kelp Forest
  const kelpMat = new THREE.MeshStandardMaterial({ color: 0x268a5c, roughness: 0.82 });
  for (let k = 0; k < 55; k++) {
    const kz = -110 + rand() * 220;
    const kx = getCoastlineX(kz) + 14 + rand() * 58;
    const ky = getTerrainHeight(kx, kz);
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 3.6 + rand() * 2.4, 6), kelpMat);
    stalk.position.set(kx, ky + 2.0, kz);
    scene.add(stalk);
  }

  // Sunken Wooden Treasure Chest on the Deep Ocean Seafloor (at x = 112, z = 24)
  {
    const tx = 112;
    const tz = 24;
    const ty = getTerrainHeight(tx, tz);
    const chest = new THREE.Group();
    chest.position.set(tx, ty + 0.55, tz);
    const base = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.2, 1.5), porchMat);
    const gold = new THREE.Mesh(
      new THREE.SphereGeometry(0.85, 10, 8),
      new THREE.MeshStandardMaterial({ color: 0xffd245, emissive: 0x996500, emissiveIntensity: 0.4, metalness: 0.7, roughness: 0.2 })
    );
    gold.scale.set(1.1, 0.55, 0.7);
    gold.position.y = 0.65;
    chest.add(base, gold);
    scene.add(chest);
  }

  // Schools of Animated 3D Fish Swimming Underwater!
  const fishColors = [0xff8c38, 0x3ec6e8, 0xffe042, 0xf25c78, 0x70e088];
  for (let f = 0; f < 28; f++) {
    const fg = new THREE.Group();
    const fMat = new THREE.MeshStandardMaterial({ color: fishColors[f % fishColors.length], roughness: 0.35, metalness: 0.15 });
    const fBody = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), fMat);
    fBody.scale.set(0.55, 0.85, 1.7);
    const fTail = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.45, 5), fMat);
    fTail.rotation.x = Math.PI / 2;
    fTail.position.z = -0.58;
    fg.add(fBody, fTail);

    const centerZ = -70 + (f % 7) * 24;
    const centerX = getCoastlineX(centerZ) + 22 + (f % 4) * 14;
    const radius = 5 + (f % 5) * 2.5;
    const depth = -2.2 - (f % 4) * 1.1;
    scene.add(fg);
    dynamicFish.push({ mesh: fg, centerX, centerZ, radius, depth, speed: 0.45 + (f % 5) * 0.16, phase: f * 1.1 });
  }

  // 8. SCATTERED NATURAL BOULDERS ACROSS FOREST & COAST
  for (let r = 0; r < 45; r++) {
    const x = -175 + rand() * 235;
    const z = -175 + rand() * 340;
    if (x > -52 && x < 54 && z > -24 && z < 44) continue;
    if (x > getCoastlineX(z) - 4) continue;
    const y = getTerrainHeight(x, z);
    const s = 0.8 + rand() * 1.7;
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), rockMat);
    rock.scale.set(1.2, 0.72, 1.0);
    rock.position.set(x, y + s * 0.45, z);
    rock.rotation.set(rand(), rand(), rand());
    rock.castShadow = true;
    rock.receiveShadow = true;
    scene.add(rock);
  }

  // 9. WILD FREEDOM SANCTUARY ARCH (Deep Forest Clearing at -118, -128)
  const sanctuaryPos = new THREE.Vector3(-118, getTerrainHeight(-118, -128), -128);
  const sanctuaryGroup = new THREE.Group();
  sanctuaryGroup.position.copy(sanctuaryPos);
  const pillarMat = new THREE.MeshStandardMaterial({ color: 0x8f8a7e, roughness: 0.85 });
  for (const s of [-1, 1]) {
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.25, 8.5, 10), pillarMat);
    pillar.position.set(s * 4.5, 4.25, 0);
    pillar.castShadow = true;
    sanctuaryGroup.add(pillar);
  }
  const archTop = new THREE.Mesh(
    new THREE.TorusGeometry(4.5, 0.85, 10, 24, Math.PI),
    pillarMat
  );
  archTop.position.set(0, 8.0, 0);
  archTop.castShadow = true;
  sanctuaryGroup.add(archTop);

  const portalMat = new THREE.MeshBasicMaterial({
    color: 0x4ef2b0,
    transparent: true,
    opacity: 0.14,
    side: THREE.DoubleSide,
  });
  const portalDisk = new THREE.Mesh(new THREE.CircleGeometry(4.2, 24), portalMat);
  portalDisk.position.set(0, 4.6, 0);
  sanctuaryGroup.add(portalDisk);

  // Tall beacon beam visible from far away once unlocked
  const beaconBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 2.2, 70, 12, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xffe26a, transparent: true, opacity: 0.0, side: THREE.DoubleSide, depthWrite: false })
  );
  beaconBeam.position.set(0, 35, 0);
  sanctuaryGroup.add(beaconBeam);
  scene.add(sanctuaryGroup);

  // 10. 5 GOLDEN ESCAPE TOKENS (Collect any 3 to unlock Wild Freedom Sanctuary!)
  const tokenDefs = [
    { id: 'street', label: 'Little Street Key', biome: 'Little Streets', x: 30, z: 26, underwater: false },
    { id: 'forest', label: 'Big Forest Relic', biome: 'Big Forest', x: -88, z: -72, underwater: false },
    { id: 'snow', label: 'Snow Peak Crystal', biome: 'Snow Places', x: 64, z: -84, underwater: false },
    { id: 'desert', label: 'Desert Oasis Emblem', biome: 'Golden Desert', x: -86, z: 105, underwater: false },
    { id: 'ocean', label: 'Sunken Ocean Pearl (Aquatic Only!)', biome: 'Deep Ocean', x: 112, z: 24, underwater: true },
  ];

  const tokenMat = new THREE.MeshStandardMaterial({
    color: 0xffd645,
    emissive: 0xd98200,
    emissiveIntensity: 0.55,
    metalness: 0.78,
    roughness: 0.2,
  });
  const pearlMat = new THREE.MeshPhysicalMaterial({
    color: 0x9ef7ff,
    emissive: 0x1ea8c9,
    emissiveIntensity: 0.65,
    roughness: 0.08,
    clearcoat: 1.0,
  });

  const tokens = tokenDefs.map((def) => {
    const g = new THREE.Group();
    const baseY = getTerrainHeight(def.x, def.z) + (def.underwater ? 1.8 : 1.65);
    g.position.set(def.x, baseY, def.z);

    const core = new THREE.Mesh(
      def.underwater ? new THREE.SphereGeometry(0.68, 18, 14) : new THREE.OctahedronGeometry(0.75, 0),
      def.underwater ? pearlMat : tokenMat
    );
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.12, 0.09, 8, 24),
      def.underwater ? pearlMat : tokenMat
    );
    // Subtle vertical light pillar so players can spot tokens from a distance
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.55, 16, 10, 1, true),
      new THREE.MeshBasicMaterial({
        color: def.underwater ? 0x62eeff : 0xffdf66,
        transparent: true,
        opacity: 0.24,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    beam.position.y = 8;
    g.add(core, ring, beam);
    scene.add(g);

    const tObj = { ...def, mesh: g, core, ring, baseY, collected: false };
    animatedTokens.push(tObj);
    return tObj;
  });

  // 11. SUBTERRANEAN BURROW CHAMBER (Moves smoothly with player whenever underground!)
  const burrowChamber = new THREE.Group();
  const soilTex = createEnvTexture('soil');
  soilTex.repeat.set(5, 3);
  const tunnelMat = new THREE.MeshStandardMaterial({
    map: soilTex,
    color: 0x6e4b30,
    roughness: 0.96,
    side: THREE.BackSide,
  });
  const tunnelDome = new THREE.Mesh(new THREE.SphereGeometry(6.8, 20, 14), tunnelMat);
  tunnelDome.scale.set(1.1, 0.72, 1.1);
  burrowChamber.add(tunnelDome);

  const tunnelFloor = new THREE.Mesh(
    new THREE.CircleGeometry(6.8, 20),
    new THREE.MeshStandardMaterial({ map: soilTex, color: 0x4b311e, roughness: 0.98 })
  );
  tunnelFloor.rotation.x = -Math.PI / 2;
  tunnelFloor.position.y = -0.05;
  burrowChamber.add(tunnelFloor);

  // Embedded glowing earth roots & underground pebbles around the tunnel
  const rootMat = new THREE.MeshStandardMaterial({ color: 0x875f3c, roughness: 0.9 });
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const root = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.14, 2.8, 6), rootMat);
    root.position.set(Math.cos(a) * 4.5, 2.4, Math.sin(a) * 4.5);
    root.rotation.z = Math.cos(a) * 0.45;
    burrowChamber.add(root);
  }
  const burrowLight = new THREE.PointLight(0xffcf88, 2.2, 15);
  burrowLight.position.set(0, 2.2, 0);
  burrowChamber.add(burrowLight);
  burrowChamber.visible = false;
  skyScene.add(burrowChamber);

  // Helper to spawn a visible 3D dirt mound on the surface when burrowing/surfacing
  const moundMat = new THREE.MeshStandardMaterial({ map: soilTex, color: 0x5c3e26, roughness: 0.98 });
  const holeMat = new THREE.MeshBasicMaterial({ color: 0x1a1008 });

  function spawnBurrowMound(x, z) {
    const y = getTerrainHeight(x, z);
    const mg = new THREE.Group();
    mg.position.set(x, y, z);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.34, 8, 16), moundMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.12;
    const hole = new THREE.Mesh(new THREE.CircleGeometry(0.76, 14), holeMat);
    hole.rotation.x = -Math.PI / 2;
    hole.position.y = 0.08;
    mg.add(rim, hole);
    scene.add(mg);
    burrowMounds.push(mg);
    if (burrowMounds.length > 24) {
      const old = burrowMounds.shift();
      scene.remove(old);
    }
  }

  // Falling 3D Snowflakes (shown when in the Snow Places biome!)
  const snowCount = 320;
  const snowPos = new Float32Array(snowCount * 3);
  for (let i = 0; i < snowCount; i++) {
    snowPos[i * 3] = (Math.random() - 0.5) * 65;
    snowPos[i * 3 + 1] = Math.random() * 26;
    snowPos[i * 3 + 2] = (Math.random() - 0.5) * 65;
  }
  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
  const snowPoints = new THREE.Points(
    snowGeo,
    new THREE.PointsMaterial({ color: 0xffffff, size: 0.32, transparent: true, opacity: 0.85 })
  );
  snowPoints.visible = false;
  scene.add(snowPoints);

  // Per-frame world updates (water ripples, fish, tokens, roof cutaway, snow, sanctuary)
  function update(dt, elapsed, playerPos, isBurrowed, unlocked) {
    waterTex.offset.x = elapsed * 0.035;
    waterTex.offset.y = Math.sin(elapsed * 0.35) * 0.08;

    // Gentle cloud drift
    cloudGroup.rotation.y = elapsed * 0.004;

    // Smart house roof cutaway so you can see all 4 rooms clearly when inside!
    const insideHouse =
      playerPos.x >= -14.8 &&
      playerPos.x <= 14.8 &&
      playerPos.z >= -10.8 &&
      playerPos.z <= 8.8 &&
      playerPos.y < 5.6;
    houseRoofGroup.visible = !insideHouse;

    // Underwater fish swimming circles
    for (const f of dynamicFish) {
      const a = elapsed * f.speed + f.phase;
      const nx = f.centerX + Math.cos(a) * f.radius;
      const nz = f.centerZ + Math.sin(a) * f.radius;
      f.mesh.position.set(nx, f.depth + Math.sin(elapsed * 2 + f.phase) * 0.3, nz);
      f.mesh.rotation.y = -a;
    }

    // Floating spinning escape tokens
    for (const t of animatedTokens) {
      if (t.collected) continue;
      t.mesh.position.y = t.baseY + Math.sin(elapsed * 2.6 + t.x) * 0.3;
      t.core.rotation.y = elapsed * 1.8;
      t.ring.rotation.x = elapsed * 1.2;
      t.ring.rotation.y = elapsed * 0.9;
    }

    // Sanctuary portal glow when unlocked
    portalMat.opacity = unlocked ? 0.55 + Math.sin(elapsed * 4) * 0.16 : 0.12;
    beaconBeam.material.opacity = unlocked ? 0.3 + Math.sin(elapsed * 3) * 0.08 : 0.0;

    // Snowflakes follow player when inside Snow Places
    const inSnow = getBiomeAt(playerPos.x, playerPos.z) === 'snow' && !isBurrowed;
    snowPoints.visible = inSnow;
    if (inSnow) {
      snowPoints.position.set(playerPos.x, Math.max(0, playerPos.y - 2), playerPos.z);
      const arr = snowGeo.attributes.position.array;
      for (let i = 0; i < snowCount; i++) {
        arr[i * 3 + 1] -= dt * 3.8;
        arr[i * 3] += Math.sin(elapsed + i) * dt * 0.7;
        if (arr[i * 3 + 1] < 0) arr[i * 3 + 1] = 26;
      }
      snowGeo.attributes.position.needsUpdate = true;
    }

    // Burrow subterranean chamber tracks player
    burrowChamber.visible = isBurrowed;
    if (isBurrowed) {
      burrowChamber.position.set(playerPos.x, playerPos.y, playerPos.z);
    }
  }

  /**
   * Resolves horizontal collision against walls/houses/trees/cars (flying above or burrowing underneath bypasses low obstacles!).
   */
  function resolveCollisions(pos, radius, isBurrowed) {
    // Clamp inside world bounds
    pos.x = THREE.MathUtils.clamp(pos.x, -WORLD_RADIUS, WORLD_RADIUS);
    pos.z = THREE.MathUtils.clamp(pos.z, -WORLD_RADIUS, WORLD_RADIUS);

    for (const box of colliders) {
      // Flying cleanly over the obstacle!
      if (pos.y > box.height + 0.35) continue;
      // While underground burrowing, you can tunnel right beneath fences, furniture, cars, and cacti!
      if (isBurrowed && (box.tag === 'fence' || box.tag === 'furniture' || box.tag === 'car' || box.tag === 'cactus' || box.tag === 'house')) {
        continue;
      }
      const closestX = THREE.MathUtils.clamp(pos.x, box.minX, box.maxX);
      const closestZ = THREE.MathUtils.clamp(pos.z, box.minZ, box.maxZ);
      const dx = pos.x - closestX;
      const dz = pos.z - closestZ;
      const distSq = dx * dx + dz * dz;
      if (distSq < radius * radius) {
        const dist = Math.sqrt(distSq);
        if (dist > 0.0001) {
          const push = radius - dist;
          pos.x += (dx / dist) * push;
          pos.z += (dz / dist) * push;
        } else {
          // Inside box: push out along shortest axis
          const dl = Math.abs(pos.x - box.minX);
          const dr = Math.abs(box.maxX - pos.x);
          const dt = Math.abs(pos.z - box.minZ);
          const db = Math.abs(box.maxZ - pos.z);
          const m = Math.min(dl, dr, dt, db);
          if (m === dl) pos.x = box.minX - radius;
          else if (m === dr) pos.x = box.maxX + radius;
          else if (m === dt) pos.z = box.minZ - radius;
          else pos.z = box.maxZ + radius;
        }
      }
    }
  }

  return {
    colliders,
    tokens,
    sanctuaryPos,
    cottages,
    spawnBurrowMound,
    resolveCollisions,
    update,
    getTerrainHeight,
    getWaterDepthAt,
    getBiomeAt,
    getCoastlineX,
  };
}
