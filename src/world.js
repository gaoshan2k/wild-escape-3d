import * as THREE from 'three';
import { createEnvTexture, createSignTexture } from './textures.js';

// 10x bigger world platform area (4,100 x 4,100 = 10x larger than 1,300 x 1,300)!
export const WORLD_RADIUS = 2050;
export const WATER_LEVEL = -0.35;

/**
 * Deterministic biome classification across all 17 Wildlands biomes (12 Land + 5 Ocean).
 */
export function isOceanBiome(biome) {
  return typeof biome === 'string' && biome.startsWith('ocean');
}

export function getBiomeAt(x, z) {
  if (x >= -14.5 && x <= 14.5 && z >= -10.5 && z <= 8.5) return 'house';
  const coastX = getCoastlineX(z);
  if (x > coastX + 2) {
    const intoOcean = x - coastX;
    if (z < -210) return 'ocean_arctic';
    if (z >= 340) return 'ocean_shipwreck';
    if (intoOcean >= 200) return 'ocean_abyss';
    if (z < 95) return 'ocean_reef';
    return 'ocean_kelp';
  }
  if (x > coastX - 16) return 'beach';
  if (x >= -62 && x <= 62 && z >= -26 && z <= 44) return 'neighborhood';
  if (x < -210 && z < -190) return 'volcano';
  if (x >= -210 && x < 10 && z < -220) return 'mushroom';
  if (x >= 10 && z < -250) return 'crystal';
  if (x >= 10 && z < -22) return 'snow';
  if (x < -220 && z < 150) return 'jungle';
  if (x < -210 && z >= 150) return 'savanna';
  if (x >= -210 && z >= 280) return 'sakura';
  if (z > 38) return 'desert';
  return 'forest';
}

export function getBiomeLabel(biome) {
  switch (biome) {
    case 'house': return '🏠 Owner\'s House';
    case 'neighborhood': return '🛣️ Little Streets';
    case 'forest': return '🌲 Big Forest';
    case 'snow': return '❄️ Snow Places';
    case 'desert': return '🏜️ Golden Desert';
    case 'beach': return '🏖️ Sandy Coast';
    case 'volcano': return '🌋 Volcanic Caldera';
    case 'jungle': return '🌴 Tropical Rainforest';
    case 'mushroom': return '🍄 Mushroom Highlands';
    case 'savanna': return '🦒 Golden Savanna';
    case 'sakura': return '🌸 Cherry Blossom Valley';
    case 'crystal': return '🔮 Crystal Cavern Peaks';
    case 'ocean_arctic': return '🧊 Frozen Arctic Sea';
    case 'ocean_reef': return '🪸 Vibrant Coral Reef';
    case 'ocean_kelp': return '🌿 Giant Kelp Forest';
    case 'ocean_shipwreck': return '🏴‍☠️ Shipwreck Lagoon';
    case 'ocean_abyss': return '🌌 Bioluminescent Abyss';
    case 'ocean': return '🌊 Deep Ocean';
    default: return 'Wildlands';
  }
}

export const ADOPTION_BOUNDS = {
  minX: -116,
  maxX: -60,
  minZ: 42,
  maxZ: 90,
  kennelPos: new THREE.Vector3(-107, 0.35, 60),
  kennelGateX: -100,
  kennelGateZ: 60,
  doorX: -88,
  doorZ: 42,
};

export function isInsideMainAdoption(x, z) {
  return (
    x >= ADOPTION_BOUNDS.minX &&
    x <= ADOPTION_BOUNDS.maxX &&
    z >= ADOPTION_BOUNDS.minZ &&
    z <= ADOPTION_BOUNDS.maxZ
  );
}

export const ZOO_AQUARIUM_BOUNDS = {
  minX: 56,
  maxX: 84,
  minZ: 76,
  maxZ: 118,
  dropPos: new THREE.Vector3(70, WATER_LEVEL - 2.2, 97),
  tunnelMinX: 84,
  tunnelMaxX: 176,
  tunnelMinZ: 92,
  tunnelMaxZ: 102,
  gateX: 84,
  gateZ: 97,
};

export function isInsideZooAquarium(x, z) {
  return (
    x >= ZOO_AQUARIUM_BOUNDS.minX &&
    x <= ZOO_AQUARIUM_BOUNDS.maxX &&
    z >= ZOO_AQUARIUM_BOUNDS.minZ &&
    z <= ZOO_AQUARIUM_BOUNDS.maxZ
  );
}

export function isInsideZooAquariumOrTunnel(x, z) {
  if (isInsideZooAquarium(x, z)) return true;
  return (
    x >= ZOO_AQUARIUM_BOUNDS.tunnelMinX &&
    x <= ZOO_AQUARIUM_BOUNDS.tunnelMaxX + 4 &&
    z >= ZOO_AQUARIUM_BOUNDS.tunnelMinZ &&
    z <= ZOO_AQUARIUM_BOUNDS.tunnelMaxZ
  );
}

/**
 * Winding eastern coastline X coordinate as a function of Z across the 10x bigger map.
 */
export function getCoastlineX(z) {
  return 155 + Math.sin(z * 0.011) * 28 + Math.cos(z * 0.026) * 12;
}

/**
 * Smooth terrain heightfield covering flat house/streets/town/adoption/zoo, all 12 land biomes,
 * towering volcano caldera, All-Water Zoo Aquarium + Ocean Tunnel, and sloping 5-biome ocean seabed.
 */
export function getTerrainHeight(x, z) {
  // Deep underwater basin for the Zoo's All-Water Marine Aquarium Tank & Underwater Ocean Escape Tunnel!
  if (isInsideZooAquariumOrTunnel(x, z)) {
    return -4.8;
  }

  // Keep house + expanded Town streets + massive connected Pet Adoption Center campus clean and flat
  const flatDist = Math.max(
    Math.abs(x) - 115,
    Math.abs(z - 12) - 56
  );
  const adoptDist = Math.max(
    Math.abs(x + 88) - 34,
    Math.abs(z - 66) - 30
  );
  const flatBlend = THREE.MathUtils.clamp(Math.min(flatDist, adoptDist) / 22, 0, 1);

  // Coastline & Ocean seabed slope
  const coastX = getCoastlineX(z);
  if (x > coastX - 16) {
    const intoOcean = x - coastX;
    if (intoOcean >= 0) {
      let depth = Math.min(7.2, intoOcean * 0.08 + Math.sin(x * 0.06) * 0.4 + Math.cos(z * 0.06) * 0.4);
      // Bioluminescent Abyss Trench drops deeply in the far-east outer sea!
      if (intoOcean > 175 && z > -220 && z < 350) {
        const xBlend = THREE.MathUtils.clamp((intoOcean - 175) / 48, 0, 1);
        const zBlend =
          THREE.MathUtils.clamp((z + 220) / 36, 0, 1) *
          THREE.MathUtils.clamp((350 - z) / 36, 0, 1);
        depth += xBlend * zBlend * 6.5;
      }
      return -0.35 - depth;
    } else {
      const t = (intoOcean + 16) / 16; // 0..1
      return THREE.MathUtils.lerp(0.35 * flatBlend, -0.3, t);
    }
  }

  let h = 0;
  const coastFade = THREE.MathUtils.clamp((coastX - 20 - x) / 28, 0, 1);
  const zooDist = Math.max(Math.abs(x - 36) - 54, Math.abs(z - 102) - 58);
  const zooFade = THREE.MathUtils.clamp(zooDist / 16, 0, 1);

  // Forest / Jungle rolling terrain (West & NW)
  if (x < 18 && z < 40) {
    const w = THREE.MathUtils.clamp((40 - z) / 34, 0, 1) * THREE.MathUtils.clamp((18 - x) / 26, 0, 1);
    h += w * (Math.sin(x * 0.025) * Math.cos(z * 0.025) * 4.2 + Math.sin(x * 0.06 + z * 0.05) * 1.4 + 1.4);
  }

  // Volcanic Caldera massive basalt ridge (Far-NW around -420, -400)
  const volcDist = Math.hypot(x + 420, z + 400);
  if (volcDist < 170) {
    const vt = 1 - volcDist / 170;
    h += vt * vt * 16.0;
    if (volcDist < 34) {
      h -= (1 - volcDist / 34) * 7.5; // Volcanic caldera crater dip!
    }
  }

  // Snow & Crystal Cavern Peaks (NE & Far-NE)
  if (x > 4 && z < -18) {
    const w = THREE.MathUtils.clamp((-18 - z) / 30, 0, 1) * THREE.MathUtils.clamp((x - 4) / 28, 0, 1);
    const crystalBoost = z < -240 ? THREE.MathUtils.clamp((-240 - z) / 60, 0, 1) * 5.0 : 0;
    h += w * coastFade * (3.6 + crystalBoost + Math.sin(x * 0.032) * 3.4 + Math.cos(z * 0.035) * 3.0);
  }

  // Desert / Savanna / Sakura rolling plains (South & SW)
  if (z > 34 && x < coastX - 16) {
    const w = THREE.MathUtils.clamp((z - 34) / 28, 0, 1);
    const oasisDist = Math.hypot(x + 92, z - 118);
    const oasisDip = oasisDist < 18 ? -(1 - oasisDist / 18) * 2.2 : 0;
    const koiDist = Math.hypot(x + 50, z - 465);
    const koiDip = koiDist < 22 ? -(1 - koiDist / 22) * 2.2 : 0;
    h += zooFade * (w * coastFade * (1.9 + Math.sin(x * 0.03 + Math.sin(z * 0.02) * 2) * 2.4 + Math.cos(z * 0.025) * 1.4) + oasisDip + koiDip);
  }

  return h * flatBlend;
}

export function getWaterDepthAt(x, z) {
  if (isInsideZooAquariumOrTunnel(x, z)) {
    return WATER_LEVEL - -4.8; // Full 4.45m crystal-clear water depth inside Aquarium Tank & Ocean Tunnel!
  }
  const groundY = getTerrainHeight(x, z);
  const coastX = getCoastlineX(z);
  const inOcean = x > coastX - 2;
  const inOasis = Math.hypot(x + 92, z - 118) < 12.5;
  const inKoiPond = Math.hypot(x + 50, z - 465) < 16;
  if ((inOcean || inOasis || inKoiPond) && groundY < WATER_LEVEL) {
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

  // 1. SKY DOME + ATMOSPHERE (Scaled for 10x bigger 4,100 x 4,100 world platform!)
  const skyGeo = new THREE.SphereGeometry(2800, 32, 20);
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

  // Fluffy 3D clouds drifting overhead across the huge 10x sky
  const cloudGroup = new THREE.Group();
  const cloudMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.96, metalness: 0 });
  const cloudGeo = new THREE.SphereGeometry(1, 10, 8);
  for (let i = 0; i < 64; i++) {
    const cg = new THREE.Group();
    const angle = (i / 64) * Math.PI * 2;
    const dist = 90 + (i % 10) * 195;
    cg.position.set(Math.cos(angle) * dist, 85 + (i % 4) * 18, Math.sin(angle) * dist);
    for (let p = 0; p < 4; p++) {
      const puff = new THREE.Mesh(cloudGeo, cloudMat);
      puff.position.set((p - 1.5) * 8.5, (p % 2) * 2.2, (p % 3 - 1) * 4.0);
      puff.scale.set(12.5 + (p % 2) * 4.5, 5.2, 8.8);
      cg.add(puff);
    }
    cloudGroup.add(cg);
  }
  skyScene.add(cloudGroup);

  // 2. CONTINUOUS VERTEX-COLORED 10x BIGGER PLATFORM TERRAIN MESH (4,200 x 4,200!)
  const terrainSize = 4200;
  const segs = 120;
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
    const noise = (Math.sin(x * 0.09) * Math.cos(z * 0.11) + 1) * 0.5;
    const b = getBiomeAt(x, z);

    if (b === 'ocean_arctic') {
      cTmp.setHex(0x88b8cf).lerp(new THREE.Color(0x528099), noise * 0.45);
    } else if (b === 'ocean_shipwreck') {
      cTmp.setHex(0xc9a568).lerp(new THREE.Color(0x7c7454), noise * 0.45);
    } else if (b === 'ocean_abyss') {
      cTmp.setHex(0x182538).lerp(new THREE.Color(0x0f1a2b), noise * 0.5);
    } else if (b === 'ocean_reef') {
      cTmp.setHex(0xe0cb96).lerp(new THREE.Color(0x73c2be), noise * 0.4);
    } else if (b === 'ocean_kelp') {
      cTmp.setHex(0x4a8260).lerp(new THREE.Color(0x2c5c49), noise * 0.5);
    } else if (b === 'beach') {
      cTmp.setHex(0xe5cd94).lerp(new THREE.Color(0xd9bc7e), noise * 0.35);
    } else if (b === 'volcano') {
      const craterDist = Math.hypot(x + 420, z + 400);
      if (craterDist < 34) {
        cTmp.setHex(0xff521b); // Glowing molten lava caldera floor!
      } else {
        cTmp.setHex(0x2e2a2c).lerp(new THREE.Color(0x4f342d), noise * 0.55);
      }
    } else if (b === 'jungle') {
      cTmp.setHex(0x1f6b36).lerp(new THREE.Color(0x2e8a42), noise * 0.5);
    } else if (b === 'mushroom') {
      cTmp.setHex(0x5c4273).lerp(new THREE.Color(0x3f6e62), noise * 0.45);
    } else if (b === 'crystal') {
      cTmp.setHex(0xd2e4f7).lerp(new THREE.Color(0xa68fe0), noise * 0.42);
    } else if (b === 'savanna') {
      cTmp.setHex(0xc99c47).lerp(new THREE.Color(0xa87c32), noise * 0.45);
    } else if (b === 'sakura') {
      cTmp.setHex(0x7ec26b).lerp(new THREE.Color(0xf2b6cc), noise * 0.35);
    } else if (b === 'desert') {
      const oasisD = Math.hypot(x + 92, z - 118);
      if (oasisD < 14) {
        cTmp.setHex(0x699e4e);
      } else {
        cTmp.setHex(0xe3b86d).lerp(new THREE.Color(0xcf934a), noise * 0.45);
      }
    } else if (b === 'snow') {
      cTmp.setHex(0xeef5fb).lerp(new THREE.Color(0xd3e4f2), noise * 0.3);
    } else if (b === 'forest') {
      cTmp.setHex(0x3a6e32).lerp(new THREE.Color(0x53843e), noise * 0.5);
    } else {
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

  // 3. HYPER-REALISTIC SHIMMERING 10x OCEAN + COASTAL SURF FOAM + UNDERWATER SUNBEAM SHAFTS
  const waterTex = createEnvTexture('water');
  waterTex.repeat.set(160, 210);
  const waterMat = new THREE.MeshStandardMaterial({
    map: waterTex,
    bumpMap: waterTex,
    bumpScale: 0.14,
    color: 0x1690ba,
    roughness: 0.14,
    metalness: 0.18,
    transparent: true,
    opacity: 0.82,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
    side: THREE.DoubleSide,
  });
  // Contour the ocean mesh cleanly along the winding coastline so it NEVER overlaps land, Aquarium, or Tunnel!
  const oceanGeo = new THREE.PlaneGeometry(2050, 4200, 48, 96);
  oceanGeo.rotateX(-Math.PI / 2);
  const oPos = oceanGeo.attributes.position;
  for (let i = 0; i < oPos.count; i++) {
    const lx = oPos.getX(i);
    const lz = oPos.getZ(i);
    const t = (lx + 1025) / 2050; // 0 at coastline -> 1 at far eastern ocean horizon
    const wx = getCoastlineX(lz) - 2 + t * 2050;
    oPos.setX(i, wx);
  }
  oPos.needsUpdate = true;
  oceanGeo.computeBoundingBox();
  oceanGeo.computeBoundingSphere();
  const oceanMesh = new THREE.Mesh(oceanGeo, waterMat);
  oceanMesh.position.set(0, WATER_LEVEL, 0);
  oceanMesh.renderOrder = 1;
  scene.add(oceanMesh);

  // Shimmering white coastal seafoam surf along the natural shoreline
  const foamMat = new THREE.MeshBasicMaterial({ color: 0xeefaff, transparent: true, opacity: 0.38, depthWrite: false });
  const foamGeo = new THREE.CircleGeometry(3.8, 10);
  foamGeo.rotateX(-Math.PI / 2);
  for (let fz = -340; fz <= 360; fz += 16) {
    const fx = getCoastlineX(fz) + 4.5;
    const foam = new THREE.Mesh(foamGeo, foamMat);
    foam.scale.set(0.85 + Math.sin(fz * 0.13) * 0.25, 1, 1.8);
    foam.position.set(fx, WATER_LEVEL + 0.06, fz);
    foam.renderOrder = 2;
    scene.add(foam);
  }

  // Realistic Underwater Sunbeam God-Rays piercing into the Ocean Reef, Kelp Forest & Tunnel Exit!
  const godRayMat = new THREE.MeshBasicMaterial({
    color: 0x8ef5ff,
    transparent: true,
    opacity: 0.11,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const godRayGeo = new THREE.CylinderGeometry(1.1, 3.6, 11.5, 10, 1, true);
  for (const [rx, rz] of [
    [186, 97], [212, 12], [235, 38], [220, -45], [250, 96], [245, 165], [198, -12], [268, 28],
  ]) {
    const ray = new THREE.Mesh(godRayGeo, godRayMat);
    ray.position.set(rx, WATER_LEVEL - 4.4, rz);
    ray.rotation.z = 0.22;
    ray.rotation.x = 0.08;
    scene.add(ray);
  }

  // Real-life Micro-Details: Wildflowers, Grass Tufts, River Stones, Mailbox & Red Fire Hydrants!
  const tuftMat = new THREE.MeshStandardMaterial({ color: 0x3b7a30, roughness: 0.92 });
  const petalColors = [0xffde59, 0xff7597, 0x99d6ff, 0xffffff, 0xc77dff];
  const stoneMatMicro = new THREE.MeshStandardMaterial({ color: 0x7e8387, roughness: 0.88 });
  for (let i = 0; i < 65; i++) {
    const ang = i * 2.39996;
    const rad = 16 + (i % 13) * 8.5;
    const gx = Math.cos(ang) * rad;
    const gz = Math.sin(ang) * rad;
    if (Math.abs(gx) < 16 && gz > -12 && gz < 12) continue;
    if (gx > getCoastlineX(gz) - 22) continue;
    if (gx > -14 && gx < 86 && gz > 50 && gz < 154) continue;
    const gy = getTerrainHeight(gx, gz);
    const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.52, 5), tuftMat);
    tuft.position.set(gx, gy + 0.24, gz);
    scene.add(tuft);
    if (i % 2 === 0) {
      const bloom = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 6, 5),
        new THREE.MeshStandardMaterial({ color: petalColors[i % petalColors.length], roughness: 0.6 })
      );
      bloom.position.set(gx + 0.14, gy + 0.42, gz - 0.08);
      scene.add(bloom);
    } else if (i % 3 === 0) {
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.32, 0), stoneMatMicro);
      rock.scale.set(1.3, 0.55, 1.0);
      rock.position.set(gx - 0.22, gy + 0.12, gz + 0.18);
      scene.add(rock);
    }
  }

  // Realistic Suburban Mailbox at Owner's Front Walk + Street Fire Hydrants along Little Streets
  const mbPost = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.3, 0.14), new THREE.MeshStandardMaterial({ color: 0x5c3e26, roughness: 0.85 }));
  mbPost.position.set(5.2, 0.65, 16.4);
  const mbBox = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.52, 10), new THREE.MeshStandardMaterial({ color: 0x2a4563, metalness: 0.45, roughness: 0.4 }));
  mbBox.rotation.z = Math.PI / 2;
  mbBox.position.set(5.2, 1.36, 16.4);
  const mbFlag = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.22, 0.09), new THREE.MeshStandardMaterial({ color: 0xd93829 }));
  mbFlag.position.set(5.42, 1.46, 16.58);
  scene.add(mbPost, mbBox, mbFlag);

  const hydMat = new THREE.MeshStandardMaterial({ color: 0xc92c24, roughness: 0.35, metalness: 0.32 });
  for (const [hx, hz] of [[-22, 19.2], [24, 19.2], [-48, 29.2], [52, 29.2]]) {
    const hBody = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.82, 10), hydMat);
    hBody.position.set(hx, 0.42, hz);
    const hCap = new THREE.Mesh(new THREE.SphereGeometry(0.17, 8, 6), hydMat);
    hCap.position.set(hx, 0.84, hz);
    const hNoz = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.46, 6), hydMat);
    hNoz.rotation.z = Math.PI / 2;
    hNoz.position.set(hx, 0.64, hz);
    scene.add(hBody, hCap, hNoz);
  }

  // Desert Oasis Pond & Cherry Blossom Koi Pond
  const oasisWater = new THREE.Mesh(new THREE.CircleGeometry(12.5, 28), waterMat);
  oasisWater.rotation.x = -Math.PI / 2;
  oasisWater.position.set(-92, WATER_LEVEL, 118);
  scene.add(oasisWater);

  const koiWater = new THREE.Mesh(new THREE.CircleGeometry(16, 28), waterMat);
  koiWater.rotation.x = -Math.PI / 2;
  koiWater.position.set(-50, WATER_LEVEL, 465);
  scene.add(koiWater);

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

  // Expanded Town Street Grid (Bigger Town connecting House, 16 Realistic Houses, Pet Adoption Center & Coast!)
  addStreet(4, 26, 232, 9.4, true); // Main East-West Town Boulevard (-112..+120)
  addStreet(0, -34, 186, 8.8, true); // North Town Avenue (-93..+93)
  addStreet(-44, 4, 8.8, 108, false); // West Avenue
  addStreet(-96, 10, 8.6, 96, false); // Adoption West Avenue
  addStreet(44, 2, 8.8, 96, false); // East Avenue
  addStreet(96, 4, 8.6, 108, false); // Coastal Town Avenue

  // Crosswalk right in front of the Owner's House
  for (let s = -3; s <= 3; s++) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.04, 7.6), crosswalkMat);
    bar.position.set(s * 1.15, 0.18, 26);
    scene.add(bar);
  }

  // Streetlamps along the expanded Town Boulevard
  const lampPostMat = new THREE.MeshStandardMaterial({ color: 0x2f353b, roughness: 0.45, metalness: 0.65 });
  const lampGlowMat = new THREE.MeshStandardMaterial({ color: 0xfff1c4, emissive: 0xffd275, emissiveIntensity: 1.1 });

  for (const lx of [-86, -60, -34, -14, 14, 34, 60, 86, 110]) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 6.2, 8), lampPostMat);
    pole.position.set(lx, 3.1, 19.6);
    pole.castShadow = true;
    const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 8), lampGlowMat);
    lantern.position.set(lx, 6.3, 19.6);
    scene.add(pole, lantern);
  }

  // 16 REALISTIC DETAILED 3D HOUSES across the Expanded Town (porches, steps, chimneys, glowing mullioned windows, shrubs & driveways!)
  const winGlassMat = new THREE.MeshStandardMaterial({
    color: 0xbde4fa,
    emissive: 0xffdf99,
    emissiveIntensity: 0.42,
    roughness: 0.18,
    metalness: 0.2,
  });
  const whiteTrimMat = new THREE.MeshStandardMaterial({ color: 0xf7f5f0, roughness: 0.72 });
  const shrubMat = new THREE.MeshStandardMaterial({ color: 0x2d6e35, roughness: 0.92 });
  const stoneStepMat = new THREE.MeshStandardMaterial({ color: 0xa6a39c, roughness: 0.88 });
  const brassKnobMat = new THREE.MeshStandardMaterial({ color: 0xf0c248, metalness: 0.85, roughness: 0.25 });

  const cottages = [
    // Inner Neighborhood Homes
    { x: -34, z: 4, w: 12, d: 9.5, color: 0xe8d8be, roof: 0x4b6a82, faceZ: 1 },
    { x: 34, z: 4, w: 12, d: 9.5, color: 0xd9e3d5, roof: 0x7c4a3a, faceZ: 1 },
    { x: -18, z: 40, w: 13, d: 9.5, color: 0xf0dfd1, roof: 0x5c5368, faceZ: -1 },
    { x: 18, z: 40, w: 13, d: 9.5, color: 0xe4e8d3, roof: 0x3b6e5c, faceZ: -1 },
    // West Town Suburbs (connecting toward Pet Adoption Center!)
    { x: -66, z: 4, w: 13, d: 10, color: 0xf2e6d5, roof: 0x6b4438, faceZ: 1 },
    { x: -82, z: -12, w: 12, d: 9.5, color: 0xdde6ed, roof: 0x3b5973, faceZ: 1 },
    { x: -66, z: -18, w: 12, d: 9.5, color: 0xede0c8, roof: 0x6e543a, faceZ: -1 },
    { x: -32, z: -50, w: 13, d: 10, color: 0xf5ebd8, roof: 0x7a4236, faceZ: 1 },
    { x: 0, z: -50, w: 14, d: 10, color: 0xdfe8dc, roof: 0x466353, faceZ: 1 },
    { x: 30, z: -50, w: 13, d: 10, color: 0xe8dfd5, roof: 0x535e75, faceZ: 1 },
    // East Town & Coastal Homes (leading out toward Ocean Beach!)
    { x: 66, z: 4, w: 13, d: 10, color: 0xf4e8d4, roof: 0x486e82, faceZ: 1 },
    { x: 66, z: -18, w: 12, d: 9.5, color: 0xe6ddd0, roof: 0x784839, faceZ: -1 },
    { x: 66, z: 40, w: 13, d: 10, color: 0xdce6e8, roof: 0x3a647a, faceZ: -1 },
    { x: 82, z: -50, w: 12, d: 9.5, color: 0xf0e5d1, roof: 0x69503b, faceZ: 1 },
    { x: 114, z: 4, w: 12, d: 9.5, color: 0xedf2f5, roof: 0x3b7899, faceZ: 1 },
    { x: 114, z: 40, w: 12, d: 9.5, color: 0xf5e9d6, roof: 0x874e38, faceZ: -1 },
  ];

  for (const c of cottages) {
    const g = new THREE.Group();
    g.position.set(c.x, 0, c.z);

    // Stone Foundation Base
    const found = new THREE.Mesh(new THREE.BoxGeometry(c.w + 0.5, 0.55, c.d + 0.5), stoneStepMat);
    found.position.y = 0.27;
    found.receiveShadow = true;

    // Main House Siding Walls
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(c.w, 5.4, c.d),
      new THREE.MeshStandardMaterial({ color: c.color, roughness: 0.84 })
    );
    body.position.y = 3.2;
    body.castShadow = true;
    body.receiveShadow = true;

    // Overhanging Pitched Gable/Hipped Shingle Roof + Brick Chimney
    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(Math.max(c.w, c.d) * 0.78, 4.1, 4),
      new THREE.MeshStandardMaterial({ color: c.roof, roughness: 0.82 })
    );
    roof.position.y = 7.9;
    roof.rotation.y = Math.PI / 4;
    roof.castShadow = true;

    const chimney = new THREE.Mesh(new THREE.BoxGeometry(1.3, 3.2, 1.3), new THREE.MeshStandardMaterial({ map: brickTex, roughness: 0.9 }));
    chimney.position.set(c.w * 0.24, 8.2, -c.d * 0.16);

    // Realistic Front Porch, Steps, Columns & Wooden Door with Brass Knob!
    const fz = c.faceZ * (c.d / 2);
    const porch = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.45, 2.0), stoneStepMat);
    porch.position.set(0, 0.25, fz + c.faceZ * 1.0);
    const awning = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.25, 2.2), new THREE.MeshStandardMaterial({ color: c.roof, roughness: 0.8 }));
    awning.position.set(0, 3.55, fz + c.faceZ * 1.05);
    for (const px of [-1.9, 1.9]) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 3.1, 6), whiteTrimMat);
      col.position.set(px, 1.95, fz + c.faceZ * 1.85);
      g.add(col);
    }
    const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(1.9, 3.1, 0.22), whiteTrimMat);
    doorFrame.position.set(0, 2.0, fz + c.faceZ * 0.04);
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.55, 2.85, 0.26), trimMat);
    door.position.set(0, 1.92, fz + c.faceZ * 0.06);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 6), brassKnobMat);
    knob.position.set(0.52, 1.85, fz + c.faceZ * 0.21);

    // Framed Glowing Glass Windows on Front & Sides + Manicured Front Shrubs!
    for (const wx of [-c.w * 0.31, c.w * 0.31]) {
      const wf = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.75, 0.2), whiteTrimMat);
      wf.position.set(wx, 3.25, fz + c.faceZ * 0.04);
      const wg = new THREE.Mesh(new THREE.BoxGeometry(1.68, 1.42, 0.24), winGlassMat);
      wg.position.set(wx, 3.25, fz + c.faceZ * 0.06);
      const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.75, 0), shrubMat);
      bush.scale.set(1.3, 0.85, 1.0);
      bush.position.set(wx, 0.65, fz + c.faceZ * 0.95);
      g.add(wf, wg, bush);
    }

    g.add(found, body, roof, chimney, porch, awning, doorFrame, door, knob);
    scene.add(g);
    addBoxCollider(colliders, c.x - c.w / 2, c.x + c.w / 2, c.z - c.d / 2, c.z + c.d / 2, 6.2, 'cottage');
  }

  // === MASSIVE, ULTRA-REALISTIC CONNECTED MAIN-WORLD 3D PET ADOPTION CENTER (x: -116..-60, z: 42..90) ===
  // 3.2x Bigger multi-room campus: Grand Portico, Parking Lot, Reception Lobby, 5 Glass/Steel Kennels,
  // Vet & Grooming Clinic, Indoor/Outdoor Agility Play Yard, 2 Escape Exits, and 4 lifelike Adopters!
  const mainAdoptionRoof = new THREE.Group();
  scene.add(mainAdoptionRoof);

  // Exterior Concrete Sidewalk Apron & Paved Visitor Parking Lot (North side, z: 32..42)
  const adoptApron = new THREE.Mesh(
    new THREE.BoxGeometry(62, 0.16, 56),
    new THREE.MeshStandardMaterial({ color: 0xc2c5ca, roughness: 0.86 })
  );
  adoptApron.position.set(-88, 0.08, 66);
  adoptApron.receiveShadow = true;
  scene.add(adoptApron);

  const parkingLot = new THREE.Mesh(
    new THREE.BoxGeometry(56, 0.08, 11),
    new THREE.MeshStandardMaterial({ color: 0x3b4048, roughness: 0.9 })
  );
  parkingLot.position.set(-88, 0.05, 36.2);
  parkingLot.receiveShadow = true;
  scene.add(parkingLot);
  const parkStripeMat = new THREE.MeshStandardMaterial({ color: 0xf2f4f7, roughness: 0.65 });
  for (let px = -112; px <= -64; px += 6) {
    if (px > -94 && px < -82) continue; // Keep front walkway clear
    const st = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.04, 6.2), parkStripeMat);
    st.position.set(px, 0.11, 36.2);
    scene.add(st);
  }

  // Polished Warm Oak & Tile Interior Floor (56 x 48)
  const adoptionFloor = new THREE.Mesh(
    new THREE.BoxGeometry(56.4, 0.24, 48.4),
    new THREE.MeshStandardMaterial({ map: floorTex, color: 0xefe7da, roughness: 0.58 })
  );
  adoptionFloor.position.set(-88, 0.16, 66);
  adoptionFloor.receiveShadow = true;
  scene.add(adoptionFloor);

  // Indoor/Outdoor Grassy Agility Play Yard Pad (South Wing: x -98..-62, z 74..89)
  const playYardPad = new THREE.Mesh(
    new THREE.BoxGeometry(34, 0.26, 14.5),
    new THREE.MeshStandardMaterial({ color: 0x5ba346, roughness: 0.92 })
  );
  playYardPad.position.set(-80, 0.19, 81.5);
  playYardPad.receiveShadow = true;
  scene.add(playYardPad);

  // Vet Clinic Clean Blue-White Tile Floor (East Wing: x -76..-61, z 43..72)
  const vetTileFloor = new THREE.Mesh(
    new THREE.BoxGeometry(15.2, 0.26, 29),
    new THREE.MeshStandardMaterial({ color: 0xd9eef5, roughness: 0.42 })
  );
  vetTileFloor.position.set(-68.5, 0.19, 57.5);
  vetTileFloor.receiveShadow = true;
  scene.add(vetTileFloor);

  const adoptionWallMat = new THREE.MeshStandardMaterial({ color: 0xf7f2ea, roughness: 0.78 });
  const adoptionBrickBaseMat = new THREE.MeshStandardMaterial({ color: 0xa6624b, roughness: 0.86 });
  const adoptionTrimMat = new THREE.MeshStandardMaterial({ color: 0x1d6c99, roughness: 0.52 });
  const adoptionGlassMat = new THREE.MeshStandardMaterial({ color: 0xcff2ff, roughness: 0.08, metalness: 0.22, transparent: true, opacity: 0.36 });
  const adoptionCageMat = new THREE.MeshStandardMaterial({ color: 0x3b444f, metalness: 0.75, roughness: 0.32 });
  const adoptionWoodMat = new THREE.MeshStandardMaterial({ map: woodTex, color: 0x8f5e36, roughness: 0.68 });
  const steelTableMat = new THREE.MeshStandardMaterial({ color: 0xc8d2dc, metalness: 0.75, roughness: 0.24 });

  function addAdoptionWall(x1, z1, x2, z2, height = 6.2, mat = adoptionWallMat, tag = 'wall', hasGlass = false) {
    const len = Math.hypot(x2 - x1, z2 - z1);
    const cx = (x1 + x2) / 2;
    const cz = (z1 + z2) / 2;
    const rotY = -Math.atan2(z2 - z1, x2 - x1);
    if (hasGlass) {
      const base = new THREE.Mesh(new THREE.BoxGeometry(len, 1.4, 0.58), adoptionBrickBaseMat);
      base.position.set(cx, 0.84, cz);
      base.rotation.y = rotY;
      base.castShadow = true;
      const glass = new THREE.Mesh(new THREE.BoxGeometry(len, height - 2.2, 0.14), adoptionGlassMat);
      glass.position.set(cx, 1.54 + (height - 2.2) / 2, cz);
      glass.rotation.y = rotY;
      const top = new THREE.Mesh(new THREE.BoxGeometry(len, 0.9, 0.62), adoptionWallMat);
      top.position.set(cx, height - 0.3, cz);
      top.rotation.y = rotY;
      scene.add(base, glass, top);
    } else {
      const m = new THREE.Mesh(new THREE.BoxGeometry(len, height, 0.58), mat);
      m.position.set(cx, height / 2 + 0.14, cz);
      m.rotation.y = rotY;
      m.castShadow = true;
      m.receiveShadow = true;
      scene.add(m);
    }
    addBoxCollider(colliders, Math.min(x1, x2) - 0.38, Math.max(x1, x2) + 0.38, Math.min(z1, z2) - 0.38, Math.max(z1, z2) + 0.38, height, tag);
  }

  // Exterior Architectural Walls with Panoramic Front Storefront Glass & TWO Escape Doors!
  // North Grand Entrance open at x: -92..-84, z = 42
  addAdoptionWall(-116, 42, -92, 42, 6.2, adoptionWallMat, 'wall', true);
  addAdoptionWall(-84, 42, -60, 42, 6.2, adoptionWallMat, 'wall', true);
  // South Back Play-Yard Exit open at x: -77..-71, z = 90
  addAdoptionWall(-116, 90, -77, 90, 6.2, adoptionWallMat, 'wall');
  addAdoptionWall(-71, 90, -60, 90, 6.2, adoptionWallMat, 'wall');
  addAdoptionWall(-116, 42, -116, 90, 6.2, adoptionWallMat, 'wall');
  addAdoptionWall(-60, 42, -60, 90, 6.2, adoptionWallMat, 'wall', true);

  // Grand Entrance Portico Canopy, 4 Stone Pillars, Flower Planters & Illuminated Storefront Signboard!
  const porticoRoof = new THREE.Mesh(new THREE.BoxGeometry(16, 0.55, 5.2), adoptionTrimMat);
  porticoRoof.position.set(-88, 5.8, 39.6);
  porticoRoof.castShadow = true;
  scene.add(porticoRoof);
  for (const px of [-94.8, -91.4, -84.6, -81.2]) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 5.5, 10), adoptionWallMat);
    col.position.set(px, 2.9, 37.5);
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1.0, 0.75), adoptionBrickBaseMat);
    base.position.set(px, 0.6, 37.5);
    scene.add(col, base);
  }
  const adoptBannerMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(16.5, 2.1),
    new THREE.MeshStandardMaterial({
      map: createSignTexture('PAWS & HAVEN PET ADOPTION CENTER', 'ADOPT A FRIEND · VET CLINIC & PLAY YARD', '#195478', '#ffe885'),
      side: THREE.DoubleSide,
    })
  );
  adoptBannerMesh.position.set(-88, 7.1, 41.55);
  adoptBannerMesh.rotation.y = Math.PI;
  const adoptSignBacking = new THREE.Mesh(new THREE.BoxGeometry(17.2, 2.4, 0.45), adoptionTrimMat);
  adoptSignBacking.position.set(-88, 7.1, 41.85);
  scene.add(adoptBannerMesh, adoptSignBacking);

  // Front Landscaped Flower Planters flanking the entrance
  for (const bx of [-98, -78]) {
    const box = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.75, 1.5), adoptionBrickBaseMat);
    box.position.set(bx, 0.5, 40.8);
    const hedge = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.65, 1.15), shrubMat);
    hedge.position.set(bx, 1.1, 40.8);
    scene.add(box, hedge);
  }

  // Smart Architectural Roof (cuts away cleanly when player steps inside!)
  const adoptionRoofMesh = new THREE.Mesh(
    new THREE.BoxGeometry(58.4, 0.65, 50.4),
    new THREE.MeshStandardMaterial({ color: 0x246b94, roughness: 0.72 })
  );
  adoptionRoofMesh.position.set(-88, 6.55, 66);
  const roofSkylight = new THREE.Mesh(new THREE.BoxGeometry(18, 0.35, 14), adoptionGlassMat);
  roofSkylight.position.set(-88, 6.95, 60);
  mainAdoptionRoof.add(adoptionRoofMesh, roofSkylight);

  // --- INTERIOR ZONE 1: GRAND RECEPTION LOBBY (Desk, Dual Monitors, Waiting Benches, Pet Supply Wall) ---
  const recDesk = new THREE.Mesh(new THREE.BoxGeometry(8.6, 1.35, 2.0), adoptionWoodMat);
  recDesk.position.set(-86, 0.9, 52);
  recDesk.castShadow = true;
  const recCounterTop = new THREE.Mesh(new THREE.BoxGeometry(8.9, 0.16, 2.3), new THREE.MeshStandardMaterial({ color: 0xf5f5f2, roughness: 0.32 }));
  recCounterTop.position.set(-86, 1.62, 52);
  scene.add(recDesk, recCounterTop);
  addBoxCollider(colliders, -90.5, -81.5, 50.8, 53.2, 1.8, 'furniture');
  for (const mx of [-88, -84]) {
    const mon = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.72, 0.1), new THREE.MeshStandardMaterial({ color: 0x1c2630, emissive: 0x3596d4, emissiveIntensity: 0.55 }));
    mon.position.set(mx, 2.15, 51.8);
    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.36, 0.14), steelTableMat);
    stand.position.set(mx, 1.82, 51.8);
    scene.add(mon, stand);
  }
  const deskSign = new THREE.Mesh(
    new THREE.PlaneGeometry(6.8, 1.1),
    new THREE.MeshStandardMaterial({ map: createSignTexture('ADOPTION DESK & CHECK-IN', 'WELCOME NEW PET PARENTS!', '#1d5d82', '#ffffff'), side: THREE.DoubleSide })
  );
  deskSign.position.set(-86, 3.6, 52.8);
  deskSign.rotation.y = Math.PI;
  scene.add(deskSign);

  // Waiting Room Benches + Pet Food & Supplies Display Shelf
  for (const [bx, bz] of [[-95, 46.5], [-79, 46.5]]) {
    const bench = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.58, 1.2), new THREE.MeshStandardMaterial({ color: 0x3a6e8c, roughness: 0.72 }));
    bench.position.set(bx, 0.55, bz);
    scene.add(bench);
  }
  const supplyShelf = new THREE.Mesh(new THREE.BoxGeometry(1.1, 3.4, 7.5), adoptionWoodMat);
  supplyShelf.position.set(-76.8, 1.9, 50);
  scene.add(supplyShelf);
  const bagColors = [0xe85a4f, 0x3da35d, 0xf2b838, 0x4585c4];
  for (let i = 0; i < 8; i++) {
    const bag = new THREE.Mesh(
      new THREE.BoxGeometry(0.65, 0.78, 0.65),
      new THREE.MeshStandardMaterial({ color: bagColors[i % bagColors.length], roughness: 0.78 })
    );
    bag.position.set(-76.5, 0.8 + Math.floor(i / 4) * 1.1, 47.5 + (i % 4) * 1.6);
    scene.add(bag);
  }

  // --- INTERIOR ZONE 2: WEST WING — 5 REALISTIC GLASS & STEEL ADOPTION KENNELS (x: -115..-100, z: 45..86) ---
  // Player's Breakable Holding Kennel is Kennel #2 (x: -115..-100, z: 54..66) — Break East Steel Bar Latch (x: -100, z: 60)!
  addAdoptionWall(-115, 54, -100, 54, 3.0, adoptionCageMat, 'fence');
  addAdoptionWall(-115, 66, -100, 66, 3.0, adoptionCageMat, 'fence');
  addAdoptionWall(-100, 54, -100, 57.6, 3.0, adoptionCageMat, 'fence');
  addAdoptionWall(-100, 62.4, -100, 66, 3.0, adoptionCageMat, 'fence');

  // Breakable Steel-Bar Kennel Latch Gate (x: -100, z: 57.6..62.4) with readable sign!
  const mainKennelDoor = new THREE.Group();
  mainKennelDoor.position.set(-100, 0.25, 60);
  const kBarMat = new THREE.MeshStandardMaterial({ color: 0x8ea0b0, metalness: 0.84, roughness: 0.24 });
  for (let kz = -2.0; kz <= 2.01; kz += 0.5) {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 2.8, 8), kBarMat);
    bar.position.set(0, 1.4, kz);
    mainKennelDoor.add(bar);
  }
  const kLatch = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 4.4), new THREE.MeshStandardMaterial({ color: 0xe6a632, roughness: 0.45 }));
  kLatch.position.set(0, 1.45, 0);
  const kSign = new THREE.Mesh(
    new THREE.PlaneGeometry(3.4, 0.65),
    new THREE.MeshStandardMaterial({ map: createSignTexture('HIT LATCH (F)', 'BREAK OUT TO ESCAPE!', '#8a2323', '#ffe878'), side: THREE.DoubleSide })
  );
  kSign.position.set(-0.2, 2.2, 0);
  kSign.rotation.y = -Math.PI / 2;
  mainKennelDoor.add(kLatch, kSign);
  scene.add(mainKennelDoor);

  const mainKennelCollider = { minX: -100.5, maxX: -99.5, minZ: 57.5, maxZ: 62.5, height: 3.1, tag: 'fence' };
  colliders.push(mainKennelCollider);

  let mainAdoptionKennelOpen = false;
  function setMainAdoptionKennelOpen(open) {
    mainAdoptionKennelOpen = open;
    mainKennelDoor.visible = !open;
    mainKennelCollider.height = open ? -10 : 3.1;
  }

  // Cozy Pet Beds, Stainless Food/Water Bowls & Toys inside ALL 5 Adoption Kennels (including Player's!)
  const bedColors = [0xd95f6a, 0x3f8ec4, 0x4ca66b, 0xe8a23a, 0x8f5fd9];
  const bowlMat = new THREE.MeshStandardMaterial({ color: 0xd0d7de, metalness: 0.8, roughness: 0.22 });
  for (let ki = 0; ki < 5; ki++) {
    const kz = 48 + ki * 9.5;
    if (ki !== 1) {
      // Partition dividers for the neighboring 4 adoption suites
      const part = new THREE.Mesh(new THREE.BoxGeometry(12, 2.4, 0.2), adoptionGlassMat);
      part.position.set(-108, 1.4, kz + 4.4);
      scene.add(part);
    }
    const bed = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.25, 0.3, 14), new THREE.MeshStandardMaterial({ color: bedColors[ki], roughness: 0.88 }));
    bed.position.set(-111.5, 0.4, kz);
    const waterBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 0.22, 10), bowlMat);
    waterBowl.position.set(-105.5, 0.36, kz - 1.4);
    const foodBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 0.22, 10), bowlMat);
    foodBowl.position.set(-105.5, 0.36, kz + 1.4);
    const toy = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), new THREE.MeshStandardMaterial({ color: 0xffd230, roughness: 0.5 }));
    toy.position.set(-108.5, 0.48, kz + 1.8);
    scene.add(bed, waterBowl, foodBowl, toy);
  }

  // --- INTERIOR ZONE 3: VET EXAM & GROOMING CLINIC (East Wing: x -74..-62, z 45..70) ---
  const vetTable = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.2, 1.8), steelTableMat);
  vetTable.position.set(-67, 0.85, 56);
  const vetCabinet = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.6, 8.5), new THREE.MeshStandardMaterial({ color: 0xf0f5f7, roughness: 0.55 }));
  vetCabinet.position.set(-61.2, 1.5, 58);
  const groomTub = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.1, 1.8), new THREE.MeshStandardMaterial({ color: 0x62b4d9, roughness: 0.28 }));
  groomTub.position.set(-67, 0.8, 65);
  const vetSign = new THREE.Mesh(
    new THREE.PlaneGeometry(5.6, 1.05),
    new THREE.MeshStandardMaterial({ map: createSignTexture('🩺 VET CLINIC & GROOMING', 'HEALTH CHECKS & SPA CARE', '#1f7a68', '#ffffff'), side: THREE.DoubleSide })
  );
  vetSign.position.set(-61.2, 4.1, 58);
  vetSign.rotation.y = -Math.PI / 2;
  scene.add(vetTable, vetCabinet, groomTub, vetSign);
  addBoxCollider(colliders, -68.8, -65.2, 55.0, 57.0, 1.6, 'furniture');

  // --- INTERIOR ZONE 4: AGILITY PLAY YARD (Tunnel, Ramp, Cat Tree Tower!) ---
  const agTunnel = new THREE.Mesh(
    new THREE.CylinderGeometry(1.15, 1.15, 5.2, 12, 1, true),
    new THREE.MeshStandardMaterial({ color: 0xe6493e, roughness: 0.65, side: THREE.DoubleSide })
  );
  agTunnel.rotation.z = Math.PI / 2;
  agTunnel.position.set(-85, 1.35, 81.5);
  const catBase = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.2, 1.8), adoptionWoodMat);
  catBase.position.set(-72, 0.4, 82);
  const catPost = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 2.8, 8), new THREE.MeshStandardMaterial({ color: 0xd4b68c, roughness: 0.95 }));
  catPost.position.set(-72, 1.8, 82);
  const catPerch = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.18, 12), new THREE.MeshStandardMaterial({ color: 0x8f6b4a, roughness: 0.88 }));
  catPerch.position.set(-72, 3.25, 82);
  scene.add(agTunnel, catBase, catPost, catPerch);

  // --- 4 LIFELIKE SCULPTED 3D ADOPTERS & SHELTER STAFF ROAMING THE BIG ADOPTION CENTER! ---
  const mainAdoptionAdopters = [];
  const adopterSpecs = [
    { name: 'Pet Adopter (Sarah)', shirt: 0xd95f8a, pants: 0x2e4359, hair: 0x3b2416, x: -86, z: 58, wps: [[-95, 56], [-78, 56], [-78, 72], [-95, 72]] },
    { name: 'Pet Adopter (David)', shirt: 0x3b8c6e, pants: 0x3d434a, hair: 0x1f1a16, x: -92, z: 48, wps: [[-98, 47], [-78, 47], [-82, 62], [-96, 64]] },
    { name: 'Family Adopter (Maya)', shirt: 0x6e59c4, pants: 0x26384d, hair: 0x4a2e18, x: -80, z: 78, wps: [[-94, 78], [-68, 78], [-68, 85], [-92, 85]] },
    { name: 'Shelter Vet (Dr. Alex)', shirt: 0x2a88a8, pants: 0x2c3e50, hair: 0x5c3c20, x: -70, z: 52, wps: [[-72, 48], [-64, 52], [-64, 68], [-74, 64]] },
  ];
  for (const ad of adopterSpecs) {
    const ag = new THREE.Group();
    const skinM = new THREE.MeshStandardMaterial({ color: 0xefc29d, roughness: 0.72 });
    const shirtM = new THREE.MeshStandardMaterial({ color: ad.shirt, roughness: 0.74 });
    const pantsM = new THREE.MeshStandardMaterial({ color: ad.pants, roughness: 0.84 });
    const hairM = new THREE.MeshStandardMaterial({ color: ad.hair, roughness: 0.85 });
    const shoeM = new THREE.MeshStandardMaterial({ color: 0x22262b, roughness: 0.65 });
    const aTorso = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.56, 6, 10), shirtM);
    aTorso.scale.set(1.15, 1.0, 0.72);
    aTorso.position.y = 1.38;
    aTorso.castShadow = true;
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.16, 8), skinM);
    neck.position.y = 1.88;
    const aHead = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 12), skinM);
    aHead.position.y = 2.12;
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.255, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.56), hairM);
    hair.position.set(0, 2.16, -0.02);
    const aLegs = [];
    for (const s of [-0.15, 0.15]) {
      const l = new THREE.Group();
      l.position.set(s, 0.96, 0);
      const legM = new THREE.Mesh(new THREE.CapsuleGeometry(0.105, 0.66, 5, 8), pantsM);
      legM.position.y = -0.38;
      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, 0.28), shoeM);
      shoe.position.set(0, -0.82, 0.05);
      l.add(legM, shoe);
      ag.add(l);
      aLegs.push(l);
    }
    for (const s of [-0.36, 0.36]) {
      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.5, 4, 8), shirtM);
      arm.position.set(s, 1.32, 0);
      ag.add(arm);
    }
    const heart = new THREE.Mesh(new THREE.OctahedronGeometry(0.2, 0), new THREE.MeshBasicMaterial({ color: 0xff69b4 }));
    heart.position.y = 2.75;
    ag.add(aTorso, neck, aHead, hair, heart);
    ag.position.set(ad.x, 0.25, ad.z);
    scene.add(ag);
    mainAdoptionAdopters.push({
      name: ad.name,
      mesh: ag,
      legs: aLegs,
      heart,
      pos: new THREE.Vector3(ad.x, 0.25, ad.z),
      waypoints: ad.wps.map(([wx, wz]) => new THREE.Vector3(wx, 0.25, wz)),
      wpIndex: 1,
      stunTimer: 0,
      cooldown: 0,
    });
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

  // =========================================================================
  // 8. SIX BRAND-NEW 3D BIOMES ACROSS THE 10x BIGGER (1,300 x 1,300) WORLD!
  // =========================================================================

  // 8A) 🌋 VOLCANIC CALDERA (Far-NW: x < -210, z < -190) — Giant Molten Lava Crater + Obsidian Basalt Spires!
  {
    const vx = -420;
    const vz = -400;
    const vy = getTerrainHeight(vx, vz);
    const lavaPoolMat = new THREE.MeshStandardMaterial({
      color: 0xff5a1a,
      emissive: 0xff3b00,
      emissiveIntensity: 1.5,
      roughness: 0.25,
    });
    const lavaPool = new THREE.Mesh(new THREE.CircleGeometry(32, 28), lavaPoolMat);
    lavaPool.rotation.x = -Math.PI / 2;
    lavaPool.position.set(vx, vy + 0.6, vz);
    scene.add(lavaPool);

    // Towering Jagged Basalt Spires around the Volcanic Caldera (Instanced!)
    const spireCoords = [];
    for (let i = 0; i < 64; i++) {
      const sx = -610 + rand() * 380;
      const sz = -610 + rand() * 395;
      if (Math.hypot(sx - vx, sz - vz) < 36) continue;
      spireCoords.push({ x: sx, z: sz, s: 1.2 + rand() * 2.6, r: rand() * Math.PI });
    }
    const spireInst = new THREE.InstancedMesh(new THREE.ConeGeometry(2.6, 12, 6), basaltMat, spireCoords.length);
    const magmaTipInst = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1.1, 0), magmaMat, Math.min(20, spireCoords.length));
    spireCoords.forEach((sp, idx) => {
      const sy = getTerrainHeight(sp.x, sp.z);
      dummy.position.set(sp.x, sy + 5.2 * sp.s, sp.z);
      dummy.scale.set(sp.s, sp.s, sp.s);
      dummy.rotation.set(0, sp.r, 0);
      dummy.updateMatrix();
      spireInst.setMatrixAt(idx, dummy.matrix);
      if (idx < 20) {
        dummy.position.set(sp.x + 2.8, sy + 0.8, sp.z);
        dummy.scale.setScalar(1.0 + (idx % 3) * 0.45);
        dummy.updateMatrix();
        magmaTipInst.setMatrixAt(idx, dummy.matrix);
      }
    });
    scene.add(spireInst, magmaTipInst);
  }

  // 8B) 🌴 TROPICAL RAINFOREST JUNGLE (Far-West: x < -220, -190 <= z < 150) — Towering Canopy Trees + Stepped Jungle Temple!
  {
    const jungleLeafMat = new THREE.MeshStandardMaterial({ color: 0x16783a, roughness: 0.85 });
    const jSpots = [];
    for (let i = 0; i < 150; i++) {
      const jx = -610 + rand() * 370;
      const jz = -180 + rand() * 320;
      if (Math.hypot(jx + 410, jz + 20) < 28) continue; // Temple clearing!
      jSpots.push({ x: jx, z: jz, s: 1.25 + rand() * 1.35, r: rand() * Math.PI });
    }
    const jTrunkInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.55, 0.95, 11, 7), barkMat, jSpots.length);
    const jTopInst = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(4.8, 1), jungleLeafMat, jSpots.length);
    jSpots.forEach((s, idx) => {
      const jy = getTerrainHeight(s.x, s.z);
      dummy.position.set(s.x, jy + 5.2 * s.s, s.z);
      dummy.scale.setScalar(s.s);
      dummy.rotation.set(0, s.r, 0);
      dummy.updateMatrix();
      jTrunkInst.setMatrixAt(idx, dummy.matrix);
      dummy.position.set(s.x, jy + 11.2 * s.s, s.z);
      dummy.scale.set(s.s * 1.25, s.s * 0.65, s.s * 1.25);
      dummy.updateMatrix();
      jTopInst.setMatrixAt(idx, dummy.matrix);
    });
    scene.add(jTrunkInst, jTopInst);

    // Ancient Stepped 3D Jungle Stone Pyramid Temple at (-410, -20)
    const tx = -410;
    const tz = -20;
    const ty = getTerrainHeight(tx, tz);
    const templeMat = new THREE.MeshStandardMaterial({ color: 0x6b7562, roughness: 0.92 });
    const temple = new THREE.Group();
    temple.position.set(tx, ty, tz);
    for (let tier = 0; tier < 4; tier++) {
      const sz = 24 - tier * 5;
      const box = new THREE.Mesh(new THREE.BoxGeometry(sz, 3.2, sz), templeMat);
      box.position.y = 1.6 + tier * 3.1;
      temple.add(box);
    }
    scene.add(temple);
  }

  // 8C) 🍄 GLOWING MUSHROOM HIGHLANDS (Far-North: -210 <= x < 10, z < -220) — Giant Walk-Under 3D Mushrooms!
  {
    const mStemMat = new THREE.MeshStandardMaterial({ color: 0xf2ebd9, roughness: 0.85 });
    const mRedMat = new THREE.MeshStandardMaterial({ color: 0xe63946, emissive: 0x5c0c14, emissiveIntensity: 0.35, roughness: 0.55 });
    const mGlowMat = new THREE.MeshStandardMaterial({ color: 0x45f7e8, emissive: 0x16b8c4, emissiveIntensity: 0.9, roughness: 0.35 });
    const mSpots = [];
    for (let i = 0; i < 110; i++) {
      const mx = -200 + rand() * 200;
      const mz = -610 + rand() * 375;
      mSpots.push({ x: mx, z: mz, s: 1.1 + rand() * 2.1, glow: i % 3 === 0 });
    }
    const redCount = mSpots.filter((m) => !m.glow).length;
    const glowCount = mSpots.length - redCount;
    const mStemInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.65, 1.05, 6.4, 8), mStemMat, mSpots.length);
    const mRedCapInst = new THREE.InstancedMesh(new THREE.SphereGeometry(3.4, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), mRedMat, redCount);
    const mGlowCapInst = new THREE.InstancedMesh(new THREE.SphereGeometry(3.2, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), mGlowMat, glowCount);
    let ri = 0;
    let gi = 0;
    mSpots.forEach((m, idx) => {
      const my = getTerrainHeight(m.x, m.z);
      dummy.position.set(m.x, my + 3.0 * m.s, m.z);
      dummy.scale.setScalar(m.s);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      mStemInst.setMatrixAt(idx, dummy.matrix);
      dummy.position.set(m.x, my + 6.1 * m.s, m.z);
      dummy.updateMatrix();
      if (m.glow) {
        mGlowCapInst.setMatrixAt(gi++, dummy.matrix);
      } else {
        mRedCapInst.setMatrixAt(ri++, dummy.matrix);
      }
    });
    scene.add(mStemInst, mRedCapInst, mGlowCapInst);
  }

  // 8D) 🦒 GOLDEN SAVANNA (Far-SW: x < -210, z >= 150) — Flat-Topped Acacia Trees & Red Termite Mounds!
  {
    const acaciaLeafMat = new THREE.MeshStandardMaterial({ color: 0x628c32, roughness: 0.88 });
    const savSpots = [];
    for (let i = 0; i < 95; i++) {
      const sx = -610 + rand() * 385;
      const sz = 165 + rand() * 445;
      savSpots.push({ x: sx, z: sz, s: 1.0 + rand() * 1.15, r: rand() * Math.PI });
    }
    const aTrunkInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.35, 0.58, 7.2, 7), barkMat, savSpots.length);
    const aTopInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(4.8, 2.8, 1.15, 9), acaciaLeafMat, savSpots.length);
    const moundInst = new THREE.InstancedMesh(new THREE.ConeGeometry(1.5, 4.4, 7), redRockMat, 28);
    savSpots.forEach((s, idx) => {
      const sy = getTerrainHeight(s.x, s.z);
      dummy.position.set(s.x, sy + 3.4 * s.s, s.z);
      dummy.scale.setScalar(s.s);
      dummy.rotation.set(0, s.r, 0.08);
      dummy.updateMatrix();
      aTrunkInst.setMatrixAt(idx, dummy.matrix);
      dummy.position.set(s.x, sy + 7.1 * s.s, s.z);
      dummy.rotation.set(0, s.r, 0);
      dummy.updateMatrix();
      aTopInst.setMatrixAt(idx, dummy.matrix);
      if (idx < 28) {
        dummy.position.set(s.x + 6.5, sy + 2.0, s.z - 4.5);
        dummy.scale.setScalar(0.8 + (idx % 3) * 0.35);
        dummy.updateMatrix();
        moundInst.setMatrixAt(idx, dummy.matrix);
      }
    });
    scene.add(aTrunkInst, aTopInst, moundInst);
  }

  // 8E) 🌸 CHERRY BLOSSOM VALLEY (Far-South: -210 <= x <= coastX-18, z >= 280) — Pink Sakura Trees & Vermilion Torii Gate!
  {
    const sakuraPinkMat = new THREE.MeshStandardMaterial({ color: 0xffa6c9, roughness: 0.78 });
    const sakuraDarkMat = new THREE.MeshStandardMaterial({ color: 0x4f342c, roughness: 0.9 });
    const toriiRedMat = new THREE.MeshStandardMaterial({ color: 0xd62828, roughness: 0.55 });
    const sSpots = [];
    for (let i = 0; i < 120; i++) {
      const sx = -200 + rand() * 320;
      const sz = 292 + rand() * 320;
      if (sx > getCoastlineX(sz) - 24) continue;
      if (Math.hypot(sx + 50, sz - 465) < 26) continue; // Koi pond & Torii clearing
      sSpots.push({ x: sx, z: sz, s: 1.0 + rand() * 1.1, r: rand() * Math.PI });
    }
    const sTrunkInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.38, 0.62, 5.8, 7), sakuraDarkMat, sSpots.length);
    const sCanopyInst = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(3.8, 1), sakuraPinkMat, sSpots.length);
    sSpots.forEach((s, idx) => {
      const sy = getTerrainHeight(s.x, s.z);
      dummy.position.set(s.x, sy + 2.8 * s.s, s.z);
      dummy.scale.setScalar(s.s);
      dummy.rotation.set(0, s.r, 0);
      dummy.updateMatrix();
      sTrunkInst.setMatrixAt(idx, dummy.matrix);
      dummy.position.set(s.x, sy + 6.4 * s.s, s.z);
      dummy.scale.set(s.s * 1.25, s.s * 0.85, s.s * 1.25);
      dummy.updateMatrix();
      sCanopyInst.setMatrixAt(idx, dummy.matrix);
    });
    scene.add(sTrunkInst, sCanopyInst);

    // Sculpted Vermilion 3D Japanese Torii Gate next to the Koi Pond (-50, 438)
    const tx = -50;
    const tz = 438;
    const ty = getTerrainHeight(tx, tz);
    const torii = new THREE.Group();
    torii.position.set(tx, ty, tz);
    for (const s of [-1, 1]) {
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.68, 10.5, 10), toriiRedMat);
      pillar.position.set(s * 4.2, 5.25, 0);
      torii.add(pillar);
    }
    const topBeam = new THREE.Mesh(new THREE.BoxGeometry(12.2, 1.0, 1.1), toriiRedMat);
    topBeam.position.y = 10.4;
    const lowBeam = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.72, 0.8), toriiRedMat);
    lowBeam.position.y = 8.4;
    torii.add(topBeam, lowBeam);
    scene.add(torii);
  }

  // 8F) 🔮 CRYSTAL CAVERN PEAKS (Far-NE: x >= 10, z < -250) — Giant Glowing Amethyst & Cyan Crystal Prisms!
  {
    const amethystMat = new THREE.MeshPhysicalMaterial({
      color: 0xb85cff,
      emissive: 0x6218b8,
      emissiveIntensity: 0.75,
      roughness: 0.14,
      clearcoat: 1.0,
    });
    const cyanCrystalMat = new THREE.MeshPhysicalMaterial({
      color: 0x52f2ff,
      emissive: 0x109cb8,
      emissiveIntensity: 0.75,
      roughness: 0.14,
      clearcoat: 1.0,
    });
    const cSpots = [];
    for (let i = 0; i < 88; i++) {
      const cx = 18 + rand() * 130;
      const cz = -610 + rand() * 345;
      if (cx > getCoastlineX(cz) - 22) continue;
      cSpots.push({ x: cx, z: cz, s: 1.1 + rand() * 2.4, tilt: (rand() - 0.5) * 0.45, cyan: i % 2 === 0 });
    }
    const cAme = cSpots.filter((c) => !c.cyan);
    const cCya = cSpots.filter((c) => c.cyan);
    const ameInst = new THREE.InstancedMesh(new THREE.OctahedronGeometry(1.8, 0), amethystMat, cAme.length);
    const cyaInst = new THREE.InstancedMesh(new THREE.OctahedronGeometry(1.8, 0), cyanCrystalMat, cCya.length);
    cAme.forEach((c, idx) => {
      const cy = getTerrainHeight(c.x, c.z);
      dummy.position.set(c.x, cy + 2.8 * c.s, c.z);
      dummy.scale.set(c.s * 0.75, c.s * 2.2, c.s * 0.75);
      dummy.rotation.set(c.tilt, idx, c.tilt * 0.7);
      dummy.updateMatrix();
      ameInst.setMatrixAt(idx, dummy.matrix);
    });
    cCya.forEach((c, idx) => {
      const cy = getTerrainHeight(c.x, c.z);
      dummy.position.set(c.x, cy + 2.8 * c.s, c.z);
      dummy.scale.set(c.s * 0.75, c.s * 2.2, c.s * 0.75);
      dummy.rotation.set(-c.tilt, idx, c.tilt * 0.7);
      dummy.updateMatrix();
      cyaInst.setMatrixAt(idx, dummy.matrix);
    });
    scene.add(ameInst, cyaInst);
  }

  // 8G) EXTRA OUTER 10x OCEAN BIOME LANDMARKS (Colossal Arctic Icebergs, Deep Abyss Vents & Outer Shipwreck!)
  {
    // Giant Arctic Sea Icebergs far North (z: -240..-560)
    for (const [ix, iz, sc] of [[240, -280, 2.8], [380, -340, 3.4], [520, -290, 3.1], [290, -460, 3.6], [460, -510, 3.2]]) {
      const g = new THREE.Group();
      g.position.set(ix, WATER_LEVEL, iz);
      const peak = new THREE.Mesh(new THREE.ConeGeometry(5.5 * sc, 9.5 * sc, 6), iceMat);
      peak.position.y = 4.2 * sc;
      const shelf = new THREE.Mesh(new THREE.CylinderGeometry(6.0 * sc, 6.8 * sc, 1.8, 7), snowCapMat);
      shelf.position.y = 0.4;
      g.add(peak, shelf);
      scene.add(g);
    }
    // Outer Shipwreck Lagoon Galleon Marker at (310, 440)
    const sx = 310;
    const sz = 440;
    const sy = getTerrainHeight(sx, sz);
    const outerHull = new THREE.Mesh(new THREE.BoxGeometry(9.5, 4.2, 24), porchMat);
    outerHull.position.set(sx, sy + 2.2, sz);
    outerHull.rotation.set(0.15, 0.45, -0.2);
    scene.add(outerHull);

    // Far-East Bioluminescent Abyss Trench Giant Glowing Vents (x: 410..560)
    for (const [vx, vz] of [[420, -80], [490, 30], [440, 160], [540, 240], [470, -140]]) {
      const vy = getTerrainHeight(vx, vz);
      const ch = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 3.2, 7.2, 8), basaltMat);
      ch.position.set(vx, vy + 3.4, vz);
      const core = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 0.65, 8), magmaMat);
      core.position.set(vx, vy + 7.1, vz);
      scene.add(ch, core);
    }
  }

  // 8H. SCATTERED NATURAL BOULDERS ACROSS FOREST & COAST
  for (let r = 0; r < 50; r++) {
    const x = -220 + rand() * 340;
    const z = -220 + rand() * 440;
    if (x > -52 && x < 54 && z > -24 && z < 44) continue;
    if (x > -16 && x < 60 && z > 48 && z < 128) continue;
    if (x > getCoastlineX(z) - 6) continue;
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

  // 10. GOLDEN ESCAPE TOKENS ACROSS ALL 17 BIOMES (Collect any 3 to unlock Wild Freedom Sanctuary!)
  const tokenDefs = [
    { id: 'street', label: 'Little Street Key', biome: 'Little Streets', x: 30, z: 26, underwater: false },
    { id: 'forest', label: 'Big Forest Relic', biome: 'Big Forest', x: -88, z: -72, underwater: false },
    { id: 'snow', label: 'Snow Peak Crystal', biome: 'Snow Places', x: 64, z: -84, underwater: false },
    { id: 'desert', label: 'Desert Oasis Emblem', biome: 'Golden Desert', x: -86, z: 105, underwater: false },
    { id: 'ocean', label: 'Coral Reef Pearl (Aquatic Only!)', biome: 'Vibrant Coral Reef', x: 205, z: 24, underwater: true },
    { id: 'shipwreck', label: 'Sunken Pirate Crown (Shipwreck Lagoon!)', biome: 'Shipwreck Lagoon', x: 310, z: 440, underwater: true },
    { id: 'abyss', label: 'Abyssal Star Pearl (Bioluminescent Abyss!)', biome: 'Bioluminescent Abyss', x: 440, z: 30, underwater: true },
    { id: 'volcano', label: 'Volcanic Magma Core', biome: 'Volcanic Caldera', x: -375, z: -380, underwater: false },
    { id: 'jungle', label: 'Jungle Temple Idol', biome: 'Tropical Rainforest', x: -410, z: -42, underwater: false },
    { id: 'mushroom', label: 'Glowing Spore Crown', biome: 'Mushroom Highlands', x: -105, z: -380, underwater: false },
    { id: 'savanna', label: 'Savanna Sun Relic', biome: 'Golden Savanna', x: -390, z: 340, underwater: false },
    { id: 'sakura', label: 'Sakura Blossom Charm', biome: 'Cherry Blossom Valley', x: -50, z: 438, underwater: false },
    { id: 'crystal', label: 'Crystal Peak Prism', biome: 'Crystal Cavern Peaks', x: 85, z: -390, underwater: false },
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

  // 11. CLEAR SEE-WHERE-YOU-ARE-GOING SUBTERRANEAN BURROW TUNNEL (No blind dome!)
  const burrowChamber = new THREE.Group();
  const soilTex = createEnvTexture('soil');
  soilTex.repeat.set(5, 3);

  const tunnelFloor = new THREE.Mesh(
    new THREE.CircleGeometry(3.8, 22),
    new THREE.MeshStandardMaterial({ map: soilTex, color: 0x5c3d24, roughness: 0.96, transparent: true, opacity: 0.88 })
  );
  tunnelFloor.rotation.x = -Math.PI / 2;
  tunnelFloor.position.y = -0.05;
  burrowChamber.add(tunnelFloor);

  // Glowing golden-earth tunnel rim + surface-level mole-trail ring directly overhead so you always see where you are going!
  const tunnelRim = new THREE.Mesh(
    new THREE.TorusGeometry(3.8, 0.16, 8, 28),
    new THREE.MeshStandardMaterial({ color: 0xd99b52, emissive: 0x8f561c, emissiveIntensity: 0.55, roughness: 0.7 })
  );
  tunnelRim.rotation.x = Math.PI / 2;
  tunnelRim.position.y = 0.08;
  burrowChamber.add(tunnelRim);

  const surfaceBeacon = new THREE.Mesh(
    new THREE.RingGeometry(0.9, 1.45, 22),
    new THREE.MeshBasicMaterial({ color: 0xffd275, side: THREE.DoubleSide, transparent: true, opacity: 0.72, depthWrite: false })
  );
  surfaceBeacon.rotation.x = -Math.PI / 2;
  surfaceBeacon.position.y = 2.68;
  burrowChamber.add(surfaceBeacon);

  const burrowLight = new THREE.PointLight(0xffcf88, 2.0, 16);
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

    // Keep sky dome centered on player across the massive 10x world!
    skyDome.position.set(playerPos.x, 0, playerPos.z);

    // Gentle cloud drift
    cloudGroup.rotation.y = elapsed * 0.004;

    // Smart house & Main-World Pet Adoption Center roof cutaways!
    const insideHouse =
      playerPos.x >= -14.8 &&
      playerPos.x <= 14.8 &&
      playerPos.z >= -10.8 &&
      playerPos.z <= 8.8 &&
      playerPos.y < 5.6;
    houseRoofGroup.visible = !insideHouse;

    const insideAdopt = isInsideMainAdoption(playerPos.x, playerPos.z) && playerPos.y < 5.6;
    mainAdoptionRoof.visible = !insideAdopt;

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

    // Snowflakes follow player in Snow Places, Crystal Cavern Peaks, or above-water Frozen Arctic Sea!
    const curBiome = getBiomeAt(playerPos.x, playerPos.z);
    const inSnow = (curBiome === 'snow' || curBiome === 'crystal' || (curBiome === 'ocean_arctic' && playerPos.y > WATER_LEVEL - 0.1)) && !isBurrowed;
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

    // Clear underground cutaway: make terrain translucent while burrowed so you can see exactly where you are going!
    if (terrainMat.transparent !== isBurrowed) {
      terrainMat.transparent = isBurrowed;
      terrainMat.opacity = isBurrowed ? 0.36 : 1.0;
      terrainMat.needsUpdate = true;
    }
    burrowChamber.visible = isBurrowed;
    if (isBurrowed) {
      burrowChamber.position.set(playerPos.x, playerPos.y, playerPos.z);
    }
  }

  function updateMainAdoptionAdopters(dt, elapsed, playerPos, playerHidden, timeFrozen, onAdopted) {
    if (timeFrozen) return;
    for (const ad of mainAdoptionAdopters) {
      ad.heart.rotation.y = elapsed * 2.4;
      if (ad.cooldown > 0) ad.cooldown -= dt;
      if (ad.stunTimer > 0) {
        ad.stunTimer -= dt;
        continue;
      }
      const inCenter = isInsideMainAdoption(playerPos.x, playerPos.z) && !playerHidden;
      const goal = inCenter && Math.hypot(playerPos.x - ad.pos.x, playerPos.z - ad.pos.z) < 16 ? playerPos : ad.waypoints[ad.wpIndex];
      const dx = goal.x - ad.pos.x;
      const dz = goal.z - ad.pos.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 1.2) {
        const spd = inCenter ? 4.8 : 2.8;
        ad.pos.x = THREE.MathUtils.clamp(ad.pos.x + (dx / dist) * spd * dt, ADOPTION_BOUNDS.minX + 1.4, ADOPTION_BOUNDS.maxX - 1.4);
        ad.pos.z = THREE.MathUtils.clamp(ad.pos.z + (dz / dist) * spd * dt, ADOPTION_BOUNDS.minZ + 1.4, ADOPTION_BOUNDS.maxZ - 1.4);
        ad.mesh.rotation.y = Math.atan2(dx, dz);
        const sw = Math.sin(elapsed * 7) * 0.45;
        ad.legs[0].rotation.x = sw;
        ad.legs[1].rotation.x = -sw;
      } else if (!inCenter) {
        ad.wpIndex = (ad.wpIndex + 1) % ad.waypoints.length;
      }
      ad.mesh.position.copy(ad.pos);
      if (inCenter && ad.cooldown <= 0 && Math.hypot(playerPos.x - ad.pos.x, playerPos.z - ad.pos.z) < 2.15) {
        ad.cooldown = 6.0;
        if (onAdopted) onAdopted(ad);
      }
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
    mainAdoptionAdopters,
    setMainAdoptionKennelOpen,
    isMainAdoptionKennelOpen: () => mainAdoptionKennelOpen,
    updateMainAdoptionAdopters,
    spawnBurrowMound,
    resolveCollisions,
    update,
    getTerrainHeight,
    getWaterDepthAt,
    getBiomeAt,
    getCoastlineX,
  };
}
