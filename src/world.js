import * as THREE from 'three';
import { createEnvTexture } from './textures.js';

export const WORLD_RADIUS = 205;
export const WATER_LEVEL = -0.35;

/**
 * Deterministic biome classification at any (x, z) coordinate.
 */
export function isOceanBiome(biome) {
  return typeof biome === 'string' && biome.startsWith('ocean');
}

export function getBiomeAt(x, z) {
  if (x >= -14.5 && x <= 14.5 && z >= -10.5 && z <= 8.5) return 'house';
  const coastX = getCoastlineX(z);
  if (x > coastX + 2) {
    const intoOcean = x - coastX;
    if (z < -62) return 'ocean_arctic';
    if (z >= 130) return 'ocean_shipwreck';
    if (intoOcean >= 64) return 'ocean_abyss';
    if (z < 45) return 'ocean_reef';
    return 'ocean_kelp';
  }
  if (x > coastX - 10) return 'beach';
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
    case 'ocean_arctic': return '🧊 Frozen Arctic Sea';
    case 'ocean_reef': return '🪸 Vibrant Coral Reef';
    case 'ocean_kelp': return '🌿 Giant Kelp Forest';
    case 'ocean_shipwreck': return '🏴‍☠️ Shipwreck Lagoon';
    case 'ocean_abyss': return '🌌 Bioluminescent Abyss';
    case 'ocean': return '🌊 Deep Ocean';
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
 * desert dunes, and sloping multi-biome ocean seabed + Abyss Trench.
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
      let depth = Math.min(6.4, intoOcean * 0.17 + Math.sin(x * 0.12) * 0.35 + Math.cos(z * 0.1) * 0.35);
      // Bioluminescent Abyss Trench drops deeply in the far-east outer sea!
      if (intoOcean > 52 && z > -70 && z < 138) {
        const xBlend = THREE.MathUtils.clamp((intoOcean - 52) / 22, 0, 1);
        const zBlend =
          THREE.MathUtils.clamp((z + 70) / 18, 0, 1) *
          THREE.MathUtils.clamp((138 - z) / 18, 0, 1);
        depth += xBlend * zBlend * 5.4;
      }
      return -0.35 - depth;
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

  // Desert rolling sand dunes (SW), flattened cleanly under the expanded City Zoo compound (-14..58, 50..126)
  if (z > 34 && x < coastX - 12) {
    const zooDist = Math.max(Math.abs(x - 22) - 36, Math.abs(z - 88) - 38);
    const zooFade = THREE.MathUtils.clamp(zooDist / 14, 0, 1);
    const w = THREE.MathUtils.clamp((z - 34) / 26, 0, 1);
    const coastFade = THREE.MathUtils.clamp((coastX - 14 - x) / 22, 0, 1);
    // Keep oasis depression slightly lower at (-92, 118)
    const oasisDist = Math.hypot(x + 92, z - 118);
    const oasisDip = oasisDist < 18 ? -(1 - oasisDist / 18) * 2.2 : 0;
    h += zooFade * (w * coastFade * (1.8 + Math.sin(x * 0.055 + Math.sin(z * 0.03) * 2) * 2.2 + Math.cos(z * 0.04) * 1.2) + oasisDip);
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
  const dynamicOceanCreatures = [];
  const swayingKelp = [];
  const ventBubbles = [];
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
      const intoOcean = x - coastX;
      if (z < -62) {
        // Frozen Arctic Sea: pale glacial ice-blue seabed
        cTmp.setHex(0x88b8cf).lerp(new THREE.Color(0x528099), noise * 0.45);
      } else if (z >= 130) {
        // Shipwreck Lagoon: warm amber-sunken sand
        cTmp.setHex(0xc9a568).lerp(new THREE.Color(0x7c7454), noise * 0.45);
      } else if (intoOcean >= 64) {
        // Bioluminescent Abyss Trench: dark volcanic basalt floor
        cTmp.setHex(0x182538).lerp(new THREE.Color(0x0f1a2b), noise * 0.5);
      } else if (z < 45) {
        // Vibrant Coral Reef: sunlit turquoise-gold coral sand
        cTmp.setHex(0xe0cb96).lerp(new THREE.Color(0x73c2be), noise * 0.4);
      } else {
        // Giant Kelp Forest: lush mossy emerald seabed
        cTmp.setHex(0x4a8260).lerp(new THREE.Color(0x2c5c49), noise * 0.5);
      }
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
  for (let i = 0; i < 160 && cactiSpots.length < 75; i++) {
    const x = -182 + rand() * 224;
    const z = 54 + rand() * 130;
    if (x > getCoastlineX(z) - 18) continue;
    if (x > -16 && x < 60 && z > 48 && z < 128) continue; // Keep expanded City Zoo clear!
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

  // --- 5 DISTINCT 3D OCEAN BIOMES (ARCTIC SEA, CORAL REEF, KELP FOREST, SHIPWRECK LAGOON, BIOLUMINESCENT ABYSS!) ---

  // 1) 🧊 FROZEN ARCTIC SEA (z < -62): Towering 3D Icebergs, Sea Ice Floes, Glacial Arches & Swimming 3D Narwhals!
  const snowCapMat = new THREE.MeshStandardMaterial({ color: 0xf0f7fc, roughness: 0.8 });
  const iceBergLocations = [
    { x: 112, z: -92, s: 1.3 },
    { x: 144, z: -116, s: 1.65 },
    { x: 176, z: -88, s: 1.45 },
    { x: 122, z: -148, s: 1.8 },
    { x: 162, z: -158, s: 1.5 },
    { x: 104, z: -124, s: 1.05 },
    { x: 186, z: -134, s: 1.7 },
    { x: 138, z: -182, s: 1.55 },
  ];
  for (const ib of iceBergLocations) {
    const g = new THREE.Group();
    g.position.set(ib.x, WATER_LEVEL, ib.z);
    // Above-water crystalline peak
    const peak = new THREE.Mesh(new THREE.ConeGeometry(4.2 * ib.s, 7.5 * ib.s, 6), iceMat);
    peak.position.y = 3.2 * ib.s;
    peak.castShadow = true;
    // Snow-topped flat floe shelf
    const shelf = new THREE.Mesh(new THREE.CylinderGeometry(4.6 * ib.s, 5.2 * ib.s, 1.3, 7), snowCapMat);
    shelf.position.y = 0.25;
    // Deep submerged glacial keel
    const keel = new THREE.Mesh(new THREE.ConeGeometry(4.8 * ib.s, 6.2 * ib.s, 6), iceMat);
    keel.rotation.x = Math.PI;
    keel.position.y = -3.1 * ib.s;
    g.add(peak, shelf, keel);
    scene.add(g);
    addBoxCollider(colliders, ib.x - 3.8 * ib.s, ib.x + 3.8 * ib.s, ib.z - 3.8 * ib.s, ib.z + 3.8 * ib.s, 7.5 * ib.s, 'iceberg');
  }
  // Underwater Glacial Crystal Arches in Arctic Sea
  for (const [ax, az] of [[128, -104], [156, -138]]) {
    const ay = getTerrainHeight(ax, az);
    const iceArch = new THREE.Mesh(new THREE.TorusGeometry(5.5, 1.15, 8, 18, Math.PI), iceMat);
    iceArch.position.set(ax, ay + 0.3, az);
    iceArch.rotation.y = ax * 0.1;
    scene.add(iceArch);
  }
  // 4 Swimming 3D Narwhals (torpedo body + spiral ivory tusk!)
  const narwhalMat = new THREE.MeshStandardMaterial({ color: 0x627c94, roughness: 0.4 });
  const tuskMat = new THREE.MeshStandardMaterial({ color: 0xf7f2df, roughness: 0.35, metalness: 0.1 });
  for (let n = 0; n < 4; n++) {
    const ng = new THREE.Group();
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.62, 12, 10), narwhalMat);
    body.scale.set(0.85, 0.85, 2.5);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.14, 0.65), narwhalMat);
    tail.position.z = -1.65;
    const tusk = new THREE.Mesh(new THREE.ConeGeometry(0.08, 1.95, 8), tuskMat);
    tusk.rotation.x = Math.PI / 2;
    tusk.position.set(0, 0.08, 2.35);
    ng.add(body, tail, tusk);
    scene.add(ng);
    dynamicOceanCreatures.push({
      kind: 'narwhal',
      mesh: ng,
      tail,
      centerX: 128 + n * 18,
      centerZ: -94 - n * 22,
      radius: 10 + n * 2.5,
      depth: -2.4 - (n % 2) * 1.3,
      speed: 0.36 + n * 0.05,
      phase: n * 1.7,
    });
  }

  // 2) 🪸 VIBRANT CORAL REEF (-62 <= z < 45, shallow-mid x): Staghorn Corals, Giant Clams, Treasure Chest & 3D Sea Turtles!
  const coralPalette = [0xf2637f, 0xf29f4b, 0xb866e0, 0x45d1b5, 0xf7d154, 0xff5a9c];
  const coralMats = coralPalette.map((col) => new THREE.MeshStandardMaterial({ color: col, roughness: 0.68 }));
  for (let c = 0; c < 68; c++) {
    const cz = -58 + rand() * 98;
    const cx = getCoastlineX(cz) + 10 + rand() * 48;
    const cy = getTerrainHeight(cx, cz);
    const cMat = coralMats[c % coralMats.length];
    if (c % 3 === 0) {
      // Branching 3D Staghorn Coral
      const cg = new THREE.Group();
      cg.position.set(cx, cy, cz);
      for (let b = 0; b < 4; b++) {
        const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.24, 1.5 + rand() * 1.1, 6), cMat);
        branch.position.set((b - 1.5) * 0.28, 0.8, (b % 2 - 0.5) * 0.28);
        branch.rotation.z = (b - 1.5) * 0.26;
        branch.rotation.x = (b % 2 - 0.5) * 0.22;
        cg.add(branch);
      }
      scene.add(cg);
    } else {
      const coral = new THREE.Mesh(new THREE.DodecahedronGeometry(0.72 + rand() * 1.05, 0), cMat);
      coral.scale.set(1.15, 1.3, 1.05);
      coral.position.set(cx, cy + 0.5, cz);
      scene.add(coral);
    }
  }
  // 5 Sculpted 3D Giant Clams with Glowing Pearls
  const clamShellMat = new THREE.MeshStandardMaterial({ color: 0xd9c2e8, roughness: 0.62 });
  const clamPearlMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x70f5ff, emissiveIntensity: 0.7, roughness: 0.12 });
  for (let cl = 0; cl < 5; cl++) {
    const cz = -42 + cl * 19;
    const cx = getCoastlineX(cz) + 22 + (cl % 3) * 12;
    const cy = getTerrainHeight(cx, cz);
    const clam = new THREE.Group();
    clam.position.set(cx, cy + 0.35, cz);
    const bot = new THREE.Mesh(new THREE.SphereGeometry(1.1, 12, 8, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5), clamShellMat);
    const top = new THREE.Mesh(new THREE.SphereGeometry(1.1, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5), clamShellMat);
    top.position.set(0, 0.32, -0.55);
    top.rotation.x = -0.68;
    const pOrb = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), clamPearlMat);
    pOrb.position.y = 0.25;
    clam.add(bot, top, pOrb);
    scene.add(clam);
  }
  // Sunken Wooden Treasure Chest in Vibrant Coral Reef (at x = 112, z = 24)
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
  // 5 Gliding 3D Sea Turtles in the Coral Reef!
  const turtleShellMat = new THREE.MeshStandardMaterial({ color: 0x3b7a4a, roughness: 0.55 });
  const turtleSkinMat = new THREE.MeshStandardMaterial({ color: 0x6ea868, roughness: 0.65 });
  for (let t = 0; t < 5; t++) {
    const tg = new THREE.Group();
    const shell = new THREE.Mesh(new THREE.SphereGeometry(0.68, 12, 10), turtleShellMat);
    shell.scale.set(1.0, 0.48, 1.28);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), turtleSkinMat);
    head.position.set(0, 0.02, 0.92);
    const finL = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.1, 0.34), turtleSkinMat);
    finL.position.set(0.68, -0.05, 0.22);
    const finR = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.1, 0.34), turtleSkinMat);
    finR.position.set(-0.68, -0.05, 0.22);
    tg.add(shell, head, finL, finR);
    scene.add(tg);
    const cz = -40 + t * 18;
    dynamicOceanCreatures.push({
      kind: 'turtle',
      mesh: tg,
      finL,
      finR,
      centerX: getCoastlineX(cz) + 28 + (t % 2) * 14,
      centerZ: cz,
      radius: 8 + t * 1.8,
      depth: -1.8 - (t % 3) * 0.9,
      speed: 0.32 + t * 0.04,
      phase: t * 1.3,
    });
  }

  // 3) 🌿 GIANT KELP FOREST (45 <= z < 130, coastal-mid x): Towering Swaying Kelp Columns, Mossy Sea Arches & 3D Manta Rays!
  const kelpMat = new THREE.MeshStandardMaterial({ color: 0x1e8a54, roughness: 0.78 });
  const kelpLeafMat = new THREE.MeshStandardMaterial({ color: 0x38b36b, roughness: 0.75 });
  const mossyRockMat = new THREE.MeshStandardMaterial({ color: 0x385e4d, roughness: 0.9 });
  for (let k = 0; k < 62; k++) {
    const kz = 48 + rand() * 78;
    const kx = getCoastlineX(kz) + 12 + rand() * 50;
    const ky = getTerrainHeight(kx, kz);
    const h = 4.2 + rand() * 2.6;
    const kg = new THREE.Group();
    kg.position.set(kx, ky, kz);
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.15, h, 6), kelpMat);
    stalk.position.y = h / 2;
    kg.add(stalk);
    for (let lf = 0; lf < 3; lf++) {
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.32, 6, 5), kelpLeafMat);
      leaf.scale.set(2.0, 0.3, 0.7);
      leaf.position.set((lf % 2 === 0 ? 1 : -1) * 0.42, h * (0.35 + lf * 0.25), 0);
      leaf.rotation.z = lf % 2 === 0 ? 0.35 : -0.35;
      kg.add(leaf);
    }
    scene.add(kg);
    swayingKelp.push({ group: kg, phase: kx * 0.15 + kz * 0.12 });
  }
  // 3 Mossy Underwater Sea Arches in Kelp Forest
  for (const [ax, az] of [[108, 68], [126, 98], [104, 116]]) {
    const ay = getTerrainHeight(ax, az);
    const mArch = new THREE.Mesh(new THREE.TorusGeometry(4.8, 1.05, 8, 18, Math.PI), mossyRockMat);
    mArch.position.set(ax, ay + 0.25, az);
    mArch.rotation.y = az * 0.05;
    scene.add(mArch);
  }
  // 4 Majestic Gliding 3D Manta Rays in the Kelp Forest!
  const mantaMat = new THREE.MeshStandardMaterial({ color: 0x264459, roughness: 0.45 });
  const mantaBellyMat = new THREE.MeshStandardMaterial({ color: 0xdbe9f0, roughness: 0.55 });
  for (let m = 0; m < 4; m++) {
    const mg = new THREE.Group();
    const core = new THREE.Mesh(new THREE.ConeGeometry(0.85, 1.8, 4), mantaMat);
    core.rotation.x = Math.PI / 2;
    core.scale.set(1.2, 0.26, 1.0);
    const wingL = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.09, 1.15), mantaMat);
    wingL.position.set(0.95, 0, -0.05);
    const wingR = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.09, 1.15), mantaMat);
    wingR.position.set(-0.95, 0, -0.05);
    const belly = new THREE.Mesh(new THREE.SphereGeometry(0.55, 8, 6), mantaBellyMat);
    belly.scale.set(1.2, 0.16, 1.3);
    belly.position.y = -0.08;
    const whipTail = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.07, 2.2, 5), mantaMat);
    whipTail.rotation.x = Math.PI / 2;
    whipTail.position.z = -1.75;
    mg.add(core, wingL, wingR, belly, whipTail);
    scene.add(mg);
    const mz = 58 + m * 20;
    dynamicOceanCreatures.push({
      kind: 'manta',
      mesh: mg,
      finL: wingL,
      finR: wingR,
      centerX: getCoastlineX(mz) + 32 + (m % 2) * 16,
      centerZ: mz,
      radius: 11 + m * 2,
      depth: -2.6 - (m % 2) * 1.2,
      speed: 0.38 + m * 0.04,
      phase: m * 1.6,
    });
  }

  // 4) 🏴‍☠️ SHIPWRECK LAGOON (z >= 130): Massive Sculpted 3D Sunken Pirate Galleon & Patrolling 3D Reef Sharks!
  {
    const sx = 132;
    const sz = 162;
    const sy = getTerrainHeight(sx, sz);
    const shipWoodMat = new THREE.MeshStandardMaterial({ color: 0x543822, roughness: 0.92 });
    const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x3b2514, roughness: 0.95 });
    const sailMat = new THREE.MeshStandardMaterial({ color: 0xd9cfb8, roughness: 0.9, side: THREE.DoubleSide });
    const ironMat = new THREE.MeshStandardMaterial({ color: 0x2f353b, roughness: 0.55, metalness: 0.7 });
    const goldHeapMat = new THREE.MeshStandardMaterial({ color: 0xffd23f, emissive: 0x996800, emissiveIntensity: 0.45, metalness: 0.8, roughness: 0.2 });

    const wreck = new THREE.Group();
    wreck.position.set(sx, sy + 0.5, sz);
    wreck.rotation.set(0.14, -0.45, 0.22); // Dramatic sunken tilt!

    // Lower hull & deck
    const hull = new THREE.Mesh(new THREE.BoxGeometry(7.2, 3.2, 19.5), shipWoodMat);
    hull.position.y = 1.6;
    const bow = new THREE.Mesh(new THREE.ConeGeometry(4.2, 6.2, 4), shipWoodMat);
    bow.rotation.x = Math.PI / 2;
    bow.rotation.y = Math.PI / 4;
    bow.position.set(0, 1.8, 12.2);
    const sternCabin = new THREE.Mesh(new THREE.BoxGeometry(6.8, 3.4, 5.2), darkWoodMat);
    sternCabin.position.set(0, 4.4, -7.2);
    wreck.add(hull, bow, sternCabin);

    // Exposed curved hull ribs
    for (let rb = -3; rb <= 3; rb++) {
      for (const side of [-1, 1]) {
        const rib = new THREE.Mesh(new THREE.BoxGeometry(0.35, 3.6, 0.45), darkWoodMat);
        rib.position.set(side * 3.65, 3.2, rb * 2.4);
        rib.rotation.z = side * -0.18;
        wreck.add(rib);
      }
    }

    // Broken Main Mast & Crow's Nest + Tattered Sail
    const mast1 = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.48, 12.5, 8), darkWoodMat);
    mast1.position.set(0, 8.2, 1.5);
    mast1.rotation.z = -0.12;
    const spar = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 8.8, 6), darkWoodMat);
    spar.rotation.z = Math.PI / 2 + 0.15;
    spar.position.set(0.4, 9.8, 1.5);
    const sail = new THREE.Mesh(new THREE.PlaneGeometry(7.8, 4.2), sailMat);
    sail.position.set(0.5, 7.8, 1.7);
    const mast2 = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.4, 7.2, 8), darkWoodMat);
    mast2.position.set(0, 5.5, -5.2);
    mast2.rotation.x = 0.25;
    wreck.add(mast1, spar, sail, mast2);

    // Spilled Barrels, Iron Anchor & Glowing Pirate Gold Hoard
    for (let b = 0; b < 5; b++) {
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 1.25, 10), shipWoodMat);
      barrel.position.set(-4.8 + b * 2.2, 0.65, 8.5 + (b % 2) * 3.4);
      barrel.rotation.z = 0.9;
      wreck.add(barrel);
    }
    const anchor = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.18, 6, 12, Math.PI), ironMat);
    anchor.position.set(5.4, 0.9, 7.2);
    anchor.rotation.z = Math.PI;
    const goldMound = new THREE.Mesh(new THREE.SphereGeometry(2.0, 12, 8), goldHeapMat);
    goldMound.scale.set(1.2, 0.45, 1.1);
    goldMound.position.set(0, 3.3, 2.5);
    wreck.add(anchor, goldMound);
    scene.add(wreck);
  }
  // 4 Patrolling 3D Reef Sharks circling Shipwreck Lagoon!
  const sharkMat = new THREE.MeshStandardMaterial({ color: 0x4b6375, roughness: 0.35, metalness: 0.12 });
  const sharkBellyMat = new THREE.MeshStandardMaterial({ color: 0xdce4ea, roughness: 0.45 });
  for (let sh = 0; sh < 4; sh++) {
    const sg = new THREE.Group();
    const sBody = new THREE.Mesh(new THREE.SphereGeometry(0.55, 12, 10), sharkMat);
    sBody.scale.set(0.82, 0.78, 2.7);
    const sBelly = new THREE.Mesh(new THREE.SphereGeometry(0.48, 10, 8), sharkBellyMat);
    sBelly.scale.set(0.75, 0.5, 2.2);
    sBelly.position.y = -0.18;
    const dorsal = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.95, 4), sharkMat);
    dorsal.position.set(0, 0.62, 0.15);
    dorsal.rotation.x = -0.35;
    const tailFin = new THREE.Mesh(new THREE.ConeGeometry(0.35, 1.25, 4), sharkMat);
    tailFin.position.set(0, 0.12, -1.75);
    tailFin.rotation.x = -Math.PI / 2;
    const pecL = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.08, 0.42), sharkMat);
    pecL.position.set(0.55, -0.15, 0.35);
    const pecR = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.08, 0.42), sharkMat);
    pecR.position.set(-0.55, -0.15, 0.35);
    sg.add(sBody, sBelly, dorsal, tailFin, pecL, pecR);
    scene.add(sg);
    dynamicOceanCreatures.push({
      kind: 'shark',
      mesh: sg,
      tail: tailFin,
      centerX: 132 + (sh % 2 === 0 ? -10 : 12),
      centerZ: 162 + (sh < 2 ? -12 : 12),
      radius: 13 + sh * 3.2,
      depth: -2.4 - (sh % 2) * 1.4,
      speed: 0.48 + sh * 0.06,
      phase: sh * 1.57,
    });
  }

  // 5) 🌌 BIOLUMINESCENT ABYSS TRENCH (intoOcean >= 64, -62 <= z < 130): Hydrothermal Lava Vents, Neon Mushrooms, Atlantis Arch & Glowing Jellyfish!
  const basaltMat = new THREE.MeshStandardMaterial({ color: 0x1e2530, roughness: 0.95 });
  const magmaMat = new THREE.MeshStandardMaterial({ color: 0xff5a1f, emissive: 0xff3c00, emissiveIntensity: 1.4, roughness: 0.3 });
  const bubbleMat = new THREE.MeshBasicMaterial({ color: 0x8ef7ff, transparent: true, opacity: 0.72 });
  const ventCoords = [
    [164, -36], [182, -12], [168, 12], [188, 42],
    [170, 68], [186, 92], [164, 112], [176, -48],
  ];
  for (const [vx, vz] of ventCoords) {
    const vy = getTerrainHeight(vx, vz);
    const chimney = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 2.2, 4.8, 8), basaltMat);
    chimney.position.set(vx, vy + 2.1, vz);
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.5, 8), magmaMat);
    core.position.set(vx, vy + 4.45, vz);
    scene.add(chimney, core);
    // Rising hydrothermal vent bubbles!
    for (let b = 0; b < 4; b++) {
      const bub = new THREE.Mesh(new THREE.SphereGeometry(0.18 + (b % 2) * 0.09, 6, 5), bubbleMat);
      bub.position.set(vx + (b - 1.5) * 0.28, vy + 5 + b * 1.6, vz);
      scene.add(bub);
      ventBubbles.push({ mesh: bub, baseX: vx, baseY: vy + 4.6, baseZ: vz, offset: b * 1.8, maxRise: 7.5 });
    }
  }
  // 28 Glowing Bioluminescent Sea Mushrooms in the Abyss Trench
  const bioMats = [
    new THREE.MeshStandardMaterial({ color: 0x3ef7ff, emissive: 0x16c8e8, emissiveIntensity: 1.1, roughness: 0.3 }),
    new THREE.MeshStandardMaterial({ color: 0xc25cff, emissive: 0x9028e8, emissiveIntensity: 1.1, roughness: 0.3 }),
    new THREE.MeshStandardMaterial({ color: 0xff4dd2, emissive: 0xd91c9e, emissiveIntensity: 1.0, roughness: 0.3 }),
    new THREE.MeshStandardMaterial({ color: 0x52ffad, emissive: 0x18cc74, emissiveIntensity: 1.0, roughness: 0.3 }),
  ];
  for (let m = 0; m < 28; m++) {
    const mz = -54 + rand() * 174;
    const mx = getCoastlineX(mz) + 68 + rand() * 48;
    const my = getTerrainHeight(mx, mz);
    const bMat = bioMats[m % bioMats.length];
    const mg = new THREE.Group();
    mg.position.set(mx, my, mz);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.26, 1.8 + rand() * 1.6, 6), basaltMat);
    stem.position.y = 1.0;
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.95 + rand() * 0.75, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), bMat);
    cap.position.y = 1.8;
    mg.add(stem, cap);
    scene.add(mg);
  }
  // Ancient Sunken Atlantis Stone Arch in the Abyss Trench at (176, 30)
  {
    const ax = 176;
    const az = 30;
    const ay = getTerrainHeight(ax, az);
    const atlantisMat = new THREE.MeshStandardMaterial({ color: 0x456b7d, roughness: 0.7 });
    const runeMat = new THREE.MeshStandardMaterial({ color: 0x52f7ff, emissive: 0x20d8ff, emissiveIntensity: 1.3 });
    const ag = new THREE.Group();
    ag.position.set(ax, ay, az);
    for (const s of [-1, 1]) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.05, 7.2, 10), atlantisMat);
      col.position.set(s * 4.2, 3.6, 0);
      const runeRing = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.12, 6, 14), runeMat);
      runeRing.rotation.x = Math.PI / 2;
      runeRing.position.set(s * 4.2, 4.5, 0);
      ag.add(col, runeRing);
    }
    const topArch = new THREE.Mesh(new THREE.TorusGeometry(4.2, 0.78, 8, 20, Math.PI), atlantisMat);
    topArch.position.set(0, 6.9, 0);
    ag.add(topArch);
    scene.add(ag);
  }
  // 10 Pulsing 3D Bioluminescent Jellyfish & 4 Glowing Deep-Sea Anglerfish!
  for (let j = 0; j < 10; j++) {
    const jg = new THREE.Group();
    const jMat = bioMats[j % bioMats.length].clone();
    jMat.transparent = true;
    jMat.opacity = 0.78;
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.68, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), jMat);
    jg.add(dome);
    for (let t = 0; t < 4; t++) {
      const a = (t / 4) * Math.PI * 2;
      const tent = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.015, 1.45, 5), jMat);
      tent.position.set(Math.cos(a) * 0.34, -0.72, Math.sin(a) * 0.34);
      jg.add(tent);
    }
    const jz = -46 + j * 18;
    const jx = getCoastlineX(jz) + 74 + (j % 3) * 15;
    scene.add(jg);
    dynamicOceanCreatures.push({
      kind: 'jellyfish',
      mesh: jg,
      centerX: jx,
      centerZ: jz,
      radius: 4.5,
      depth: -4.8 - (j % 3) * 1.4,
      speed: 0.28 + (j % 3) * 0.08,
      phase: j * 1.2,
    });
  }
  const anglerMat = new THREE.MeshStandardMaterial({ color: 0x2a2438, roughness: 0.65 });
  const lureMat = new THREE.MeshBasicMaterial({ color: 0x62ffff });
  for (let af = 0; af < 4; af++) {
    const fg = new THREE.Group();
    const aBody = new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 8), anglerMat);
    aBody.scale.set(0.95, 0.9, 1.35);
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.85, 5), anglerMat);
    stalk.position.set(0, 0.55, 0.55);
    stalk.rotation.x = 0.72;
    const lure = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 6), lureMat);
    lure.position.set(0, 0.72, 0.95);
    fg.add(aBody, stalk, lure);
    const az = -24 + af * 38;
    scene.add(fg);
    dynamicOceanCreatures.push({
      kind: 'angler',
      mesh: fg,
      centerX: getCoastlineX(az) + 84 + (af % 2) * 14,
      centerZ: az,
      radius: 9,
      depth: -7.5 - (af % 2) * 1.5,
      speed: 0.34,
      phase: af * 1.9,
    });
  }

  // Schools of Animated 3D Tropical Reef Fish Swimming Across the Shallows!
  const fishColors = [0xff8c38, 0x3ec6e8, 0xffe042, 0xf25c78, 0x70e088];
  const fishMats = fishColors.map((col) => new THREE.MeshStandardMaterial({ color: col, roughness: 0.35, metalness: 0.15 }));
  for (let f = 0; f < 30; f++) {
    const fg = new THREE.Group();
    const fMat = fishMats[f % fishMats.length];
    const fBody = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), fMat);
    fBody.scale.set(0.55, 0.85, 1.7);
    const fTail = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.45, 5), fMat);
    fTail.rotation.x = Math.PI / 2;
    fTail.position.z = -0.58;
    fg.add(fBody, fTail);

    const centerZ = -52 + (f % 8) * 26;
    const centerX = getCoastlineX(centerZ) + 18 + (f % 4) * 12;
    const radius = 5 + (f % 5) * 2.5;
    const depth = -1.9 - (f % 4) * 0.9;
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

  // 10. GOLDEN ESCAPE TOKENS (Collect any 3 to unlock Wild Freedom Sanctuary!)
  const tokenDefs = [
    { id: 'street', label: 'Little Street Key', biome: 'Little Streets', x: 30, z: 26, underwater: false },
    { id: 'forest', label: 'Big Forest Relic', biome: 'Big Forest', x: -88, z: -72, underwater: false },
    { id: 'snow', label: 'Snow Peak Crystal', biome: 'Snow Places', x: 64, z: -84, underwater: false },
    { id: 'desert', label: 'Desert Oasis Emblem', biome: 'Golden Desert', x: -86, z: 105, underwater: false },
    { id: 'ocean', label: 'Coral Reef Pearl (Aquatic Only!)', biome: 'Vibrant Coral Reef', x: 112, z: 24, underwater: true },
    { id: 'shipwreck', label: 'Sunken Pirate Crown (Shipwreck Lagoon!)', biome: 'Shipwreck Lagoon', x: 132, z: 162, underwater: true },
    { id: 'abyss', label: 'Abyssal Star Pearl (Bioluminescent Abyss!)', biome: 'Bioluminescent Abyss', x: 176, z: 30, underwater: true },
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

    // 5 Ocean Biomes 3D Marine Wildlife (Narwhals, Sea Turtles, Manta Rays, Reef Sharks, Jellyfish, Anglerfish!)
    for (const c of dynamicOceanCreatures) {
      const a = elapsed * c.speed + c.phase;
      if (c.kind === 'jellyfish') {
        const pulse = Math.sin(elapsed * 2.6 + c.phase);
        c.mesh.position.set(
          c.centerX + Math.cos(a) * c.radius * 0.6,
          c.depth + pulse * 0.85,
          c.centerZ + Math.sin(a) * c.radius * 0.6
        );
        c.mesh.scale.set(1 + pulse * 0.14, 1 - pulse * 0.12, 1 + pulse * 0.14);
      } else {
        const nx = c.centerX + Math.cos(a) * c.radius;
        const nz = c.centerZ + Math.sin(a) * c.radius;
        c.mesh.position.set(nx, c.depth + Math.sin(elapsed * 1.8 + c.phase) * 0.35, nz);
        c.mesh.rotation.y = -a;
        if (c.finL && c.finR) {
          const flap = Math.sin(elapsed * (c.kind === 'manta' ? 2.8 : 4.2) + c.phase) * 0.38;
          c.finL.rotation.z = flap;
          c.finR.rotation.z = -flap;
        }
        if (c.tail) {
          c.tail.rotation.y = Math.sin(elapsed * 6.5 + c.phase) * 0.35;
        }
      }
    }

    // Swaying Giant Kelp Forest stalks
    for (const k of swayingKelp) {
      k.group.rotation.z = Math.sin(elapsed * 1.4 + k.phase) * 0.12;
      k.group.rotation.x = Math.cos(elapsed * 1.1 + k.phase) * 0.08;
    }

    // Rising Hydrothermal Lava Vent bubbles in the Bioluminescent Abyss
    for (const b of ventBubbles) {
      const rise = ((elapsed * 1.9 + b.offset) % b.maxRise);
      b.mesh.position.set(
        b.baseX + Math.sin(elapsed * 3 + b.offset) * 0.35,
        b.baseY + rise,
        b.baseZ + Math.cos(elapsed * 2.5 + b.offset) * 0.35
      );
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

    // Snowflakes follow player when inside Snow Places or above-water Frozen Arctic Sea!
    const curBiome = getBiomeAt(playerPos.x, playerPos.z);
    const inSnow = (curBiome === 'snow' || (curBiome === 'ocean_arctic' && playerPos.y > WATER_LEVEL - 0.1)) && !isBurrowed;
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
