import * as THREE from 'three';
import { createEnvTexture, createSignTexture } from './textures.js';
import { buildAnimalModel, animateAnimal } from './animals.js';

// 10x bigger world platform area (4,100 x 4,100 = 10x larger than 1,300 x 1,300)!
export const WORLD_RADIUS = 2050;
export const WATER_LEVEL = -0.35;

export const HOUSE_BOUNDS = {
  minX: -20,
  maxX: 20,
  minZ: -16,
  maxZ: 10,
};

export function isInsideHouse(x, z) {
  return (
    x >= HOUSE_BOUNDS.minX - 0.5 &&
    x <= HOUSE_BOUNDS.maxX + 0.5 &&
    z >= HOUSE_BOUNDS.minZ - 0.5 &&
    z <= HOUSE_BOUNDS.maxZ + 0.5
  );
}

export const HOUSE_PET_BED_POS = new THREE.Vector3(-6.8, 0.34, -6.2);
export const HOUSE_BATHTUB_POS = new THREE.Vector3(4.2, 0.65, -11.8);
export const HOUSE_FOOD_BOWL_POS = new THREE.Vector3(6.2, 0.3, 7.6);

export const OCEAN_ISLANDS = [
  { id: 'palm', name: '🌴 Emerald Palm Island', x: 310, z: -35, radius: 52, maxH: 7.2, kind: 'palm' },
  { id: 'lighthouse', name: '🗼 Lighthouse Rock Island', x: 365, z: 165, radius: 48, maxH: 9.5, kind: 'lighthouse' },
  { id: 'pirate', name: '🏴‍☠️ Pirate Treasure Island', x: 515, z: 55, radius: 58, maxH: 8.2, kind: 'pirate' },
  { id: 'volcano_isle', name: '🌋 Volcanic Atoll Island', x: 540, z: 295, radius: 56, maxH: 13.5, kind: 'volcano' },
  { id: 'glacier_isle', name: '🧊 Glacier Iceberg Island', x: 395, z: -305, radius: 54, maxH: 9.0, kind: 'glacier' },
];

export function getIslandAt(x, z) {
  for (const isl of OCEAN_ISLANDS) {
    if (Math.hypot(x - isl.x, z - isl.z) <= isl.radius * 1.04) {
      return isl;
    }
  }
  return null;
}

/**
 * Deterministic biome classification across all Wildlands biomes (12 Land + 5 Ocean + 5 Islands).
 */
export function isOceanBiome(biome) {
  return typeof biome === 'string' && biome.startsWith('ocean');
}

export function getBiomeAt(x, z) {
  if (isInsideHouse(x, z)) return 'house';
  const isl = getIslandAt(x, z);
  if (isl) return `island_${isl.kind}`;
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
    case 'island_palm': return '🌴 Emerald Palm Island';
    case 'island_lighthouse': return '🗼 Lighthouse Rock Island';
    case 'island_pirate': return '🏴‍☠️ Pirate Treasure Island';
    case 'island_volcano': return '🌋 Volcanic Atoll Island';
    case 'island_glacier': return '🧊 Glacier Iceberg Island';
    case 'ocean': return '🌊 Deep Ocean';
    default: return 'Wildlands';
  }
}

export const ADOPTION_BOUNDS = {
  minX: -140,
  maxX: -60,
  minZ: 42,
  maxZ: 106,
  kennelPos: new THREE.Vector3(-129, 0.35, 60),
  kennelGateX: -120,
  kennelGateZ: 60,
  doorX: -94,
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

export const POUND_BOUNDS = {
  minX: -168,
  maxX: -112,
  minZ: -108,
  maxZ: -62,
  dropPos: new THREE.Vector3(-159, 0.35, -98),
  vanDropPos: new THREE.Vector3(-104, 0.25, -82),
  ventX: -165,
  ventZ: -98,
  forestExitPos: new THREE.Vector3(-184, 0.35, -98),
  cellMinX: -165,
  cellMaxX: -153,
  cellMinZ: -104,
  cellMaxZ: -92,
};

export function isInsidePound(x, z) {
  return (
    x >= POUND_BOUNDS.minX &&
    x <= POUND_BOUNDS.maxX &&
    z >= POUND_BOUNDS.minZ &&
    z <= POUND_BOUNDS.maxZ
  );
}

export function isInsidePoundCell(x, z) {
  return (
    x >= POUND_BOUNDS.cellMinX - 0.5 &&
    x <= POUND_BOUNDS.cellMaxX + 0.5 &&
    z >= POUND_BOUNDS.cellMinZ - 0.5 &&
    z <= POUND_BOUNDS.cellMaxZ + 0.5
  );
}

// BIG REALISTIC WHITE-AND-BLUE BIO-RESEARCH LAB (70m x 64m, North of Town!)
export const LAB_BOUNDS = {
  minX: -42,
  maxX: 28,
  minZ: -134,
  maxZ: -70,
  dropPos: new THREE.Vector3(-27, 0.35, -114),
  releasePos: new THREE.Vector3(-7, 0.35, -62),
  bayMinX: -36,
  bayMaxX: -18,
  bayMinZ: -124,
  bayMaxZ: -104,
  vent1X: -27,
  vent1Z: -124,
  vent2X: 28,
  vent2Z: -129,
  tunnelMinX: -32,
  tunnelMaxX: 29,
  tunnelMinZ: -133,
  tunnelMaxZ: -125,
  exitPos: new THREE.Vector3(33, 0.35, -129),
};

export function isInsideLab(x, z) {
  return (
    x >= LAB_BOUNDS.minX &&
    x <= LAB_BOUNDS.maxX &&
    z >= LAB_BOUNDS.minZ &&
    z <= LAB_BOUNDS.maxZ
  );
}

export function isInsideLabTunnel(x, z) {
  return (
    x >= LAB_BOUNDS.tunnelMinX &&
    x <= LAB_BOUNDS.tunnelMaxX &&
    z >= LAB_BOUNDS.tunnelMinZ &&
    z <= LAB_BOUNDS.tunnelMaxZ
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
 * Smooth terrain heightfield covering flat house/streets/town/adoption/pound/lab/zoo, all 12 land biomes,
 * towering volcano caldera, All-Water Zoo Aquarium + Ocean Tunnel, 5 walkable Ocean Islands, and sloping ocean seabed.
 */
export function getTerrainHeight(x, z) {
  // Deep underwater basin for the Zoo's All-Water Marine Aquarium Tank & Underwater Ocean Escape Tunnel!
  if (isInsideZooAquariumOrTunnel(x, z)) {
    return -4.8;
  }

  // Keep house + expanded Town streets + Grand Pet Adoption Center + Big City Animal Pound + Research Lab clean and flat
  const flatDist = Math.max(
    Math.abs(x) - 115,
    Math.abs(z - 12) - 56
  );
  const adoptDist = Math.max(
    Math.abs(x + 100) - 48,
    Math.abs(z - 74) - 40
  );
  const poundDist = Math.max(
    Math.abs(x + 144) - 44,
    Math.abs(z + 85) - 30
  );
  const labDist = Math.max(
    Math.abs(x + 7) - 42,
    Math.abs(z + 102) - 40
  );
  const flatBlend = THREE.MathUtils.clamp(Math.min(flatDist, adoptDist, poundDist, labDist) / 22, 0, 1);

  // Coastline & Ocean seabed slope + 5 Realistic Walkable 3D Ocean Islands!
  const coastX = getCoastlineX(z);
  if (x > coastX - 16) {
    const intoOcean = x - coastX;
    let baseSeaY;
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
      baseSeaY = -0.35 - depth;
    } else {
      const t = (intoOcean + 16) / 16; // 0..1
      baseSeaY = THREE.MathUtils.lerp(0.35 * flatBlend, -0.3, t);
    }

    // Smoothly rise above ocean level on each of the 5 Ocean Islands!
    for (const isl of OCEAN_ISLANDS) {
      const d = Math.hypot(x - isl.x, z - isl.z);
      const outerR = isl.radius * 1.32;
      if (d < outerR) {
        const u = Math.max(0, 1 - d / outerR);
        // Smooth S-curve island shelf + undulating hills
        const shape = u * u * (3 - 2 * u);
        const ripple = Math.sin(x * 0.09 + isl.x) * Math.cos(z * 0.09 + isl.z) * 0.75 * shape;
        let peak = isl.maxH * Math.pow(shape, 1.15) + ripple;
        if (isl.kind === 'volcano' && d < 14) {
          peak -= (1 - d / 14) * 5.2; // Summit lagoon crater dip
        }
        const islandY = THREE.MathUtils.lerp(baseSeaY, peak + 0.55, Math.min(1, shape * 1.35));
        baseSeaY = Math.max(baseSeaY, islandY);
      }
    }
    return baseSeaY;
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

  // 1. PHYSICAL ATMOSPHERIC SKY DOME (Rayleigh zenith-horizon gradient + live Mie solar corona + golden-hour glow!)
  const skyGeo = new THREE.SphereGeometry(2800, 40, 24);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      topColor: { value: new THREE.Color(0x1f69bd) },
      horizonColor: { value: new THREE.Color(0xcce7f7) },
      bottomColor: { value: new THREE.Color(0x8bbad4) },
      sunDir: { value: new THREE.Vector3(0.45, 0.72, -0.35).normalize() },
      sunColor: { value: new THREE.Color(0xfff1cc) },
      daylight: { value: 1.0 },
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
      uniform vec3 sunDir;
      uniform vec3 sunColor;
      uniform float daylight;
      varying vec3 vWorldPos;
      void main() {
        vec3 dir = normalize(vWorldPos);
        float h = dir.y;
        vec3 col = h >= 0.0
          ? mix(horizonColor, topColor, pow(h, 0.52))
          : mix(horizonColor, bottomColor, clamp(-h * 3.0, 0.0, 1.0));
        // Subtle atmospheric horizon scattering haze
        float horizonBand = exp(-abs(h) * 8.5);
        col = mix(col, horizonColor * 1.08, horizonBand * 0.28);
        // Physical Mie solar scattering glow & bright crisp sun disc
        float sunAmt = max(dot(dir, normalize(sunDir)), 0.0);
        float mieHalo = pow(sunAmt, 12.0) * 0.42 + pow(sunAmt, 96.0) * 0.75;
        float sunDisc = smoothstep(0.9982, 0.9994, sunAmt);
        col += sunColor * (mieHalo * (0.25 + 0.75 * daylight) + sunDisc * 1.45 * daylight);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const skyDome = new THREE.Mesh(skyGeo, skyMat);
  skyScene.add(skyDome);

  // Fluffy 3D cumulus clouds drifting overhead with soft realistic shading across the huge 10x sky
  const cloudGroup = new THREE.Group();
  const cloudMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.94,
    metalness: 0,
    transparent: true,
    opacity: 0.92,
  });
  const cloudGeo = new THREE.SphereGeometry(1, 10, 8);
  for (let i = 0; i < 64; i++) {
    const cg = new THREE.Group();
    const angle = (i / 64) * Math.PI * 2;
    const dist = 90 + (i % 10) * 195;
    cg.position.set(Math.cos(angle) * dist, 85 + (i % 4) * 18, Math.sin(angle) * dist);
    for (let p = 0; p < 5; p++) {
      const puff = new THREE.Mesh(cloudGeo, cloudMat);
      puff.position.set((p - 2) * 8.0, (p === 2 ? 3.2 : (p % 2) * 1.8), ((p % 3) - 1) * 4.2);
      puff.scale.set(12.0 + (p === 2 ? 6.0 : (p % 2) * 4.0), 4.6 + (p === 2 ? 2.4 : 0), 8.6);
      cg.add(puff);
    }
    cloudGroup.add(cg);
  }
  skyScene.add(cloudGroup);

  // 2. CONTINUOUS VERTEX-COLORED + MICRO-TEXTURED 10x BIGGER PLATFORM TERRAIN MESH (4,200 x 4,200!)
  const terrainSize = 4200;
  const segs = 140;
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

  // Real-life tactile ground micro-detail (grass blades, soil grains, pebbles) tiled over biome vertex colors!
  const terrainDetailTex = createEnvTexture('terrain_detail');
  terrainDetailTex.repeat.set(340, 340);
  const terrainMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    map: terrainDetailTex,
    bumpMap: terrainDetailTex,
    bumpScale: 0.16,
    roughness: 0.91,
    metalness: 0.02,
    envMapIntensity: 0.45,
  });
  const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
  terrainMesh.receiveShadow = true;
  scene.add(terrainMesh);

  // 3. REAL-TIME GLSL ANIMATED OCEAN WATER (Multi-Wave Swells, Fresnel Sky Reflection, Live Sun Glints & Turquoise Shallows!)
  const waterTex = createEnvTexture('water');
  waterTex.repeat.set(175, 225);
  const waterMat = new THREE.MeshStandardMaterial({
    map: waterTex,
    bumpMap: waterTex,
    bumpScale: 0.24,
    color: 0x1384ad,
    roughness: 0.06,
    metalness: 0.28,
    envMapIntensity: 1.8,
    transparent: true,
    opacity: 0.84,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
    side: THREE.DoubleSide,
  });

  const oceanShaderMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
    uniforms: {
      uTime: { value: 0 },
      uSunDir: { value: new THREE.Vector3(0.45, 0.72, -0.35).normalize() },
      uSunColor: { value: new THREE.Color(0xfff4d6) },
      uSkyTop: { value: new THREE.Color(0x1f69bd) },
      uSkyHor: { value: new THREE.Color(0xcce7f7) },
      uDaylight: { value: 1.0 },
    },
    vertexShader: `
      uniform float uTime;
      varying vec3 vWorldPos;
      varying float vWaveH;
      varying float vCoastT;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        // Multi-directional real ocean swells
        float w1 = sin(wp.x * 0.055 + uTime * 1.15) * cos(wp.z * 0.042 + uTime * 0.85) * 0.16;
        float w2 = sin(wp.x * 0.13 - wp.z * 0.09 + uTime * 1.75) * 0.07;
        float w3 = cos(wp.z * 0.21 + wp.x * 0.06 - uTime * 2.15) * 0.035;
        float wave = w1 + w2 + w3;
        wp.y += wave;
        vWorldPos = wp.xyz;
        vWaveH = wave;
        vCoastT = clamp((wp.x - 160.0) / 140.0, 0.0, 1.0);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uSkyTop;
      uniform vec3 uSkyHor;
      uniform float uDaylight;
      varying vec3 vWorldPos;
      varying float vWaveH;
      varying float vCoastT;

      void main() {
        vec2 p = vWorldPos.xz;
        // High-frequency analytical capillary ripples for sparkling real-life water surface normals
        float nx =
          cos(p.x * 0.24 + uTime * 1.55) * 0.065 +
          cos(p.x * 0.58 - p.y * 0.41 + uTime * 2.35) * 0.042 +
          sin(p.x * 1.25 + p.y * 0.95 - uTime * 3.1) * 0.022;
        float nz =
          sin(p.y * 0.22 + uTime * 1.35) * 0.065 +
          sin(p.y * 0.52 + p.x * 0.37 - uTime * 2.15) * 0.042 +
          cos(p.y * 1.18 - p.x * 0.88 + uTime * 2.95) * 0.022;
        vec3 N = normalize(vec3(nx, 1.0, nz));
        vec3 V = normalize(cameraPosition - vWorldPos);
        if (!gl_FrontFacing) N = -N;

        // Schlick Fresnel sky reflection
        float ndotv = clamp(dot(N, V), 0.0, 1.0);
        float fresnel = 0.06 + 0.94 * pow(1.0 - ndotv, 4.2);

        // Shallow sunlit turquoise -> deep pelagic ocean navy
        vec3 shallowCol = vec3(0.08, 0.56, 0.64) * (0.32 + 0.68 * uDaylight);
        vec3 deepCol = vec3(0.02, 0.16, 0.32) * (0.28 + 0.72 * uDaylight);
        vec3 waterBody = mix(shallowCol, deepCol, smoothstep(0.0, 1.0, vCoastT));

        // Reflected sky gradient along reflection vector
        vec3 R = reflect(-V, N);
        vec3 skyRefl = mix(uSkyHor, uSkyTop, pow(clamp(R.y, 0.0, 1.0), 0.55));
        vec3 col = mix(waterBody, skyRefl, clamp(fresnel * 0.78, 0.08, 0.86));

        // Crisp sparkling sun-glint specular path dancing on wave ripples
        vec3 L = normalize(uSunDir);
        vec3 H = normalize(L + V);
        float specSharp = pow(max(dot(N, H), 0.0), 220.0) * 1.85;
        float specBroad = pow(max(dot(N, H), 0.0), 28.0) * 0.28;
        col += uSunColor * (specSharp + specBroad) * (0.22 + 0.78 * uDaylight);

        // Subtle foaming wave crests & nearshore shimmer
        float crestFoam = smoothstep(0.17, 0.26, vWaveH) * 0.32;
        float shoreFoam = (1.0 - smoothstep(0.0, 0.11, vCoastT)) * (0.22 + 0.18 * sin(p.y * 0.35 + uTime * 2.2));
        col = mix(col, vec3(0.92, 0.98, 1.0) * (0.4 + 0.6 * uDaylight), clamp(crestFoam + shoreFoam, 0.0, 0.58));

        // Distance atmospheric blend toward horizon
        float camDist = length(cameraPosition - vWorldPos);
        float fogT = 1.0 - exp(-camDist * 0.00095);
        col = mix(col, uSkyHor, clamp(fogT * 0.88, 0.0, 0.92));

        float alpha = mix(0.76, 0.93, clamp(vCoastT * 0.65 + fresnel * 0.45, 0.0, 1.0));
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });

  // Contour the ocean mesh cleanly along the winding coastline so it NEVER overlaps land, Aquarium, or Tunnel!
  const oceanGeo = new THREE.PlaneGeometry(2050, 4200, 68, 112);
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
  const oceanMesh = new THREE.Mesh(oceanGeo, oceanShaderMat);
  oceanMesh.position.set(0, WATER_LEVEL, 0);
  oceanMesh.renderOrder = 1;
  scene.add(oceanMesh);

  // Shimmering white coastal seafoam surf along the natural shoreline
  const foamMat = new THREE.MeshBasicMaterial({ color: 0xeefaff, transparent: true, opacity: 0.42, depthWrite: false });
  const foamGeo = new THREE.CircleGeometry(3.8, 10);
  foamGeo.rotateX(-Math.PI / 2);
  const shoreFoams = [];
  for (let fz = -340; fz <= 360; fz += 16) {
    const fx = getCoastlineX(fz) + 4.5;
    const foam = new THREE.Mesh(foamGeo, foamMat);
    foam.scale.set(0.85 + Math.sin(fz * 0.13) * 0.25, 1, 1.8);
    foam.position.set(fx, WATER_LEVEL + 0.06, fz);
    foam.renderOrder = 2;
    scene.add(foam);
    shoreFoams.push({ mesh: foam, baseX: fx, phase: fz * 0.08 });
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

  // 4. BIG HYPER-REALISTIC 3D OWNER'S HOUSE (5 FURNISHED ROOMS + NORMAL PITCHED GABLE ROOF + WORKING BATHTUB + YOUR OWN PET BED!)
  const houseGroup = new THREE.Group();
  scene.add(houseGroup);

  const floorTex = createEnvTexture('floor');
  floorTex.repeat.set(10, 7);
  const woodTex = createEnvTexture('wood');
  const brickTex = createEnvTexture('brick');
  brickTex.repeat.set(6, 3);
  const tileTex = createEnvTexture('floor').clone();
  tileTex.needsUpdate = true;
  tileTex.repeat.set(4, 4);

  // Main hardwood floor + raised concrete foundation skirting
  const foundationMesh = new THREE.Mesh(
    new THREE.BoxGeometry(40.8, 0.32, 26.8),
    new THREE.MeshStandardMaterial({ color: 0x9e9a92, roughness: 0.92 })
  );
  foundationMesh.position.set(0, 0.04, -3);
  foundationMesh.receiveShadow = true;
  houseGroup.add(foundationMesh);

  const floorMesh = new THREE.Mesh(
    new THREE.BoxGeometry(40.2, 0.24, 26.2),
    new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.68 })
  );
  floorMesh.position.set(0, 0.14, -3);
  floorMesh.receiveShadow = true;
  houseGroup.add(floorMesh);

  // Bathroom ceramic tile floor (x: -2..10, z: -16..-2)
  const bathTileFloor = new THREE.Mesh(
    new THREE.BoxGeometry(11.8, 0.05, 13.8),
    new THREE.MeshStandardMaterial({ color: 0xdff0f5, roughness: 0.28, metalness: 0.05 })
  );
  bathTileFloor.position.set(4, 0.27, -9);
  bathTileFloor.receiveShadow = true;
  houseGroup.add(bathTileFloor);

  // Kitchen light marble tile floor (x: 0..20, z: -2..10)
  const kitchenTileFloor = new THREE.Mesh(
    new THREE.BoxGeometry(19.6, 0.04, 11.6),
    new THREE.MeshStandardMaterial({ color: 0xefe9dd, roughness: 0.35 })
  );
  kitchenTileFloor.position.set(10, 0.27, 4);
  kitchenTileFloor.receiveShadow = true;
  houseGroup.add(kitchenTileFloor);

  const sidingTex = createEnvTexture('siding').clone();
  sidingTex.needsUpdate = true;
  sidingTex.repeat.set(8, 2);
  const shingleTex = createEnvTexture('shingles').clone();
  shingleTex.needsUpdate = true;
  shingleTex.repeat.set(14, 7);

  const wallExtMat = new THREE.MeshStandardMaterial({ map: sidingTex, bumpMap: sidingTex, bumpScale: 0.05, color: 0xf7f0e4, roughness: 0.78 });
  const wallIntMat = new THREE.MeshStandardMaterial({ color: 0xf2ece2, roughness: 0.86 });
  const bathWallMat = new THREE.MeshStandardMaterial({ color: 0xd8ecef, roughness: 0.6 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0xfaf8f5, roughness: 0.52 });
  const shutterMat = new THREE.MeshStandardMaterial({ color: 0x2a4d69, roughness: 0.68 });
  const windowGlassMat = new THREE.MeshStandardMaterial({
    color: 0xaedcf5,
    emissive: 0x3b6c8c,
    emissiveIntensity: 0.16,
    roughness: 0.06,
    metalness: 0.35,
    envMapIntensity: 1.5,
    transparent: true,
    opacity: 0.74,
  });
  const roofShingleMat = new THREE.MeshStandardMaterial({
    map: shingleTex,
    bumpMap: shingleTex,
    bumpScale: 0.12,
    color: 0x8f8884,
    roughness: 0.88,
  });
  const gableWallMat = new THREE.MeshStandardMaterial({ map: sidingTex, color: 0xf4ece0, roughness: 0.8 });

  function addHouseWall(x1, z1, x2, z2, height = 5.6, thickness = 0.5, mat = wallExtMat) {
    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    const cx = (x1 + x2) / 2;
    const cz = (z1 + z2) / 2;
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(len, height, thickness), mat);
    mesh.position.set(cx, height / 2 + 0.2, cz);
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

  // Exterior walls of the BIG 40x26 House with wide open doorways:
  // South Front Wall (z = +10): Front Main Door gap at x = -2.6 .. +2.6
  addHouseWall(-20, 10, -2.6, 10);
  addHouseWall(2.6, 10, 20, 10);
  // North Back Wall (z = -16): Back Sunroom Patio Door gap at x = 12.5 .. 17.8
  addHouseWall(-20, -16, 12.5, -16);
  addHouseWall(17.8, -16, 20, -16);
  // West Wall (x = -20): Cozy Side Pet Door gap at z = 2.5 .. 5.8
  addHouseWall(-20, -16, -20, 2.5);
  addHouseWall(-20, 5.8, -20, 10);
  // East Wall (x = +20)
  addHouseWall(20, -16, 20, 10);

  // Decorative realistic exterior windows with mullions, sills & blue shutters!
  function addHouseWindow(x, z, rotY = 0) {
    const wg = new THREE.Group();
    wg.position.set(x, 3.2, z);
    wg.rotation.y = rotY;
    const frame = new THREE.Mesh(new THREE.BoxGeometry(3.1, 2.2, 0.62), trimMat);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(2.7, 1.85, 0.66), windowGlassMat);
    const barV = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.9, 0.7), trimMat);
    const barH = new THREE.Mesh(new THREE.BoxGeometry(2.75, 0.1, 0.7), trimMat);
    const sill = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.18, 0.84), trimMat);
    sill.position.y = -1.14;
    for (const s of [-1, 1]) {
      const shutter = new THREE.Mesh(new THREE.BoxGeometry(0.62, 2.15, 0.14), shutterMat);
      shutter.position.set(s * 1.9, 0, 0.34);
      wg.add(shutter);
    }
    wg.add(frame, glass, barV, barH, sill);
    houseGroup.add(wg);
  }
  for (const wx of [-14, -7.8, 7.8, 14.5]) addHouseWindow(wx, 10, 0);
  for (const wx of [-14, -6.5, 4.2]) addHouseWindow(wx, -16, Math.PI);
  for (const wz of [-10, -2, 6]) addHouseWindow(20, wz, Math.PI / 2);
  addHouseWindow(-20, -9, -Math.PI / 2);

  // Interior room dividing walls with generous open archways so pets & owners walk freely:
  // Horizontal divider (z = -2) separating South (Living/Kitchen) & North (Bedroom/Bathroom/Sunroom)
  addHouseWall(-20, -2, -13.5, -2, 5.0, 0.34, wallIntMat);
  addHouseWall(-9.2, -2, -1.8, -2, 5.0, 0.34, wallIntMat);
  addHouseWall(2.6, -2, 10.2, -2, 5.0, 0.34, bathWallMat);
  addHouseWall(14.5, -2, 20, -2, 5.0, 0.34, wallIntMat);
  // Vertical divider (x = 0) between Living Room & Kitchen (z: -2..10)
  addHouseWall(0, -2, 0, 2.4, 5.0, 0.34, wallIntMat);
  addHouseWall(0, 6.2, 0, 10, 5.0, 0.34, wallIntMat);
  // Vertical dividers in North wing: Bedroom (-20..-2) | Bathroom (-2..10) | Sunroom (10..20)
  addHouseWall(-2, -16, -2, -10.5, 5.0, 0.34, bathWallMat);
  addHouseWall(-2, -6.2, -2, -2, 5.0, 0.34, bathWallMat);
  addHouseWall(10, -16, 10, -10.5, 5.0, 0.34, bathWallMat);
  addHouseWall(10, -6.2, 10, -2, 5.0, 0.34, bathWallMat);

  // Front Wrap Porch with White Colonial Columns, Railings & Stone Steps
  const porchMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.76 });
  const frontPorch = new THREE.Mesh(new THREE.BoxGeometry(14.5, 0.28, 4.4), porchMat);
  frontPorch.position.set(0, 0.14, 12.2);
  frontPorch.receiveShadow = true;
  houseGroup.add(frontPorch);
  const frontStep = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.16, 1.2), new THREE.MeshStandardMaterial({ color: 0xb0aba0, roughness: 0.85 }));
  frontStep.position.set(0, 0.08, 14.9);
  houseGroup.add(frontStep);
  for (const px of [-6.6, -2.8, 2.8, 6.6]) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 4.8, 12), trimMat);
    col.position.set(px, 2.68, 14.0);
    col.castShadow = true;
    houseGroup.add(col);
  }
  const welcomeMat = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.04, 1.3), new THREE.MeshStandardMaterial({ color: 0x8f5b34, roughness: 0.95 }));
  welcomeMat.position.set(0, 0.3, 11.4);
  houseGroup.add(welcomeMat);

  // Back Garden Patio Deck
  const backPorch = new THREE.Mesh(new THREE.BoxGeometry(11.5, 0.28, 4.0), porchMat);
  backPorch.position.set(14.2, 0.14, -18.0);
  backPorch.receiveShadow = true;
  houseGroup.add(backPorch);

  // =========================================================================
  // NORMAL PITCHED GABLE ROOF (True Residential A-Frame Shingle Roof with Closed Gable Ends,
  // Overhanging Eaves, White Rain Gutters & Downspouts, Ridge Cap, Porch Awning, Dormers & Brick Chimney!
  // Automatically hides cleanly when you walk inside so you can see all 5 rooms!)
  // =========================================================================
  const roofEaveY = 5.82;
  const roofPeakY = 11.4;
  const roofHalfSpanZ = 14.2; // covers z = -17.2 .. +11.2 (1.2m realistic overhang!)
  const roofRise = roofPeakY - roofEaveY;
  const roofSlopeLen = Math.hypot(roofHalfSpanZ, roofRise);
  const roofAngle = Math.atan2(roofRise, roofHalfSpanZ);

  // North slope (-Z side): +z ridge edge rises UP (+Y), -z eave slopes DOWN (-Y) => rotation.x = -roofAngle
  const roofSlopeNorth = new THREE.Mesh(new THREE.BoxGeometry(42.8, 0.36, roofSlopeLen + 0.36), roofShingleMat);
  roofSlopeNorth.position.set(0, roofEaveY + roofRise / 2, -3 - roofHalfSpanZ / 2);
  roofSlopeNorth.rotation.x = -roofAngle;
  roofSlopeNorth.castShadow = true;
  roofSlopeNorth.receiveShadow = true;
  houseRoofGroup.add(roofSlopeNorth);

  // South slope (+Z side): -z ridge edge rises UP (+Y), +z eave slopes DOWN (-Y) => rotation.x = +roofAngle
  const roofSlopeSouth = new THREE.Mesh(new THREE.BoxGeometry(42.8, 0.36, roofSlopeLen + 0.36), roofShingleMat);
  roofSlopeSouth.position.set(0, roofEaveY + roofRise / 2, -3 + roofHalfSpanZ / 2);
  roofSlopeSouth.rotation.x = roofAngle;
  roofSlopeSouth.castShadow = true;
  roofSlopeSouth.receiveShadow = true;
  houseRoofGroup.add(roofSlopeSouth);

  // Shingle ridge cap, white eave fascia gutters & corner rain downspouts
  const ridgeCap = new THREE.Mesh(new THREE.BoxGeometry(43.0, 0.34, 0.62), roofShingleMat);
  ridgeCap.position.set(0, roofPeakY + 0.14, -3);
  houseRoofGroup.add(ridgeCap);
  for (const ez of [-3 - roofHalfSpanZ, -3 + roofHalfSpanZ]) {
    const fascia = new THREE.Mesh(new THREE.BoxGeometry(43.1, 0.32, 0.24), trimMat);
    fascia.position.set(0, roofEaveY - 0.04, ez);
    houseRoofGroup.add(fascia);
  }
  for (const [dx, dz] of [[-20.3, 10.3], [20.3, 10.3], [-20.3, -16.3], [20.3, -16.3]]) {
    const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 5.7, 6), trimMat);
    spout.position.set(dx, 3.0, dz);
    houseGroup.add(spout);
  }

  // Closed Triangular Gable End Walls on West (x = -20) & East (x = +20) with Attic Louver Vents!
  const gableShape = new THREE.Shape();
  gableShape.moveTo(-13.2, 0);
  gableShape.lineTo(13.2, 0);
  gableShape.lineTo(0, roofRise + 0.06);
  gableShape.closePath();
  const gableGeo = new THREE.ExtrudeGeometry(gableShape, { depth: 0.48, bevelEnabled: false });
  gableGeo.rotateY(Math.PI / 2);
  for (const gx of [-20.24, 19.76]) {
    const gableMesh = new THREE.Mesh(gableGeo, gableWallMat);
    gableMesh.position.set(gx, roofEaveY - 0.06, -3);
    gableMesh.castShadow = true;
    gableMesh.receiveShadow = true;
    houseRoofGroup.add(gableMesh);
    const atticVent = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.56, 12), trimMat);
    atticVent.rotation.z = Math.PI / 2;
    atticVent.position.set(gx + 0.24, roofEaveY + roofRise * 0.52, -3);
    houseRoofGroup.add(atticVent);
  }

  // Front Porch Sloped Roof Awning (slopes DOWN away from house toward +Z => rotation.x = +0.18)
  const porchRoof = new THREE.Mesh(new THREE.BoxGeometry(15.2, 0.24, 4.9), roofShingleMat);
  porchRoof.position.set(0, 5.32, 12.25);
  porchRoof.rotation.x = 0.18;
  porchRoof.castShadow = true;
  porchRoof.receiveShadow = true;
  const porchFascia = new THREE.Mesh(new THREE.BoxGeometry(15.3, 0.24, 0.18), trimMat);
  porchFascia.position.set(0, 4.88, 14.66);
  houseRoofGroup.add(porchRoof, porchFascia);

  // Two Classic Front Dormer Windows on the South Roof Slope with solid triangular gable fronts!
  const dormGableShape = new THREE.Shape();
  dormGableShape.moveTo(-1.7, 0);
  dormGableShape.lineTo(1.7, 0);
  dormGableShape.lineTo(0, 1.05);
  dormGableShape.closePath();
  const dormGableGeo = new THREE.ExtrudeGeometry(dormGableShape, { depth: 3.0, bevelEnabled: false });
  for (const dx of [-10.5, 10.5]) {
    const dormBox = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.2, 3.0), gableWallMat);
    dormBox.position.set(dx, 8.2, 4.5);
    const dormGable = new THREE.Mesh(dormGableGeo, gableWallMat);
    dormGable.position.set(dx, 9.3, 3.0);
    const dormWin = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.5, 0.2), windowGlassMat);
    dormWin.position.set(dx, 8.2, 6.02);
    const dormFrame = new THREE.Mesh(new THREE.BoxGeometry(2.25, 1.75, 0.16), trimMat);
    dormFrame.position.set(dx, 8.2, 5.98);
    const dormRoofL = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.2, 3.5), roofShingleMat);
    dormRoofL.position.set(dx - 0.96, 9.85, 4.5);
    dormRoofL.rotation.z = 0.54;
    const dormRoofR = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.2, 3.5), roofShingleMat);
    dormRoofR.position.set(dx + 0.96, 9.85, 4.5);
    dormRoofR.rotation.z = -0.54;
    houseRoofGroup.add(dormBox, dormGable, dormFrame, dormWin, dormRoofL, dormRoofR);
  }

  // Realistic Brick Chimney with Concrete Cap & Clay Flue Pipe
  const chimney = new THREE.Mesh(new THREE.BoxGeometry(2.2, 5.2, 2.2), new THREE.MeshStandardMaterial({ map: brickTex, color: 0xa6503b, roughness: 0.9 }));
  chimney.position.set(-13.5, 10.6, -0.5);
  chimney.castShadow = true;
  const chimneyCap = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.26, 2.55), new THREE.MeshStandardMaterial({ color: 0x6b6762, roughness: 0.85 }));
  chimneyCap.position.set(-13.5, 13.3, -0.5);
  const chimneyFlue = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.72, 10), new THREE.MeshStandardMaterial({ color: 0x8a4d3b, roughness: 0.85 }));
  chimneyFlue.position.set(-13.5, 13.72, -0.5);
  houseRoofGroup.add(chimney, chimneyCap, chimneyFlue);
  scene.add(houseRoofGroup);

  // --- REALISTIC FURNITURE & INTERACTIVE PET CARE STATIONS ACROSS ALL 5 ROOMS ---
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

  // 1) LIVING ROOM (SW: x -20..0, z -2..10)
  const rug = new THREE.Mesh(
    new THREE.BoxGeometry(9.2, 0.04, 6.2),
    new THREE.MeshStandardMaterial({ color: 0xb3523d, roughness: 0.95 })
  );
  rug.position.set(-9.5, 0.28, 4.0);
  rug.receiveShadow = true;
  houseGroup.add(rug);
  // Plush L-shaped Sectional Sofa + Throw Pillows
  addFurnitureBox(-14.6, 0.26, 4.0, 2.2, 0.88, 6.2, 0x3b637d, true);
  addFurnitureBox(-15.5, 0.9, 4.0, 0.55, 1.15, 6.2, 0x31536a, false);
  addFurnitureBox(-11.8, 0.26, 7.6, 4.2, 0.88, 2.0, 0x3b637d, true);
  addFurnitureBox(-14.2, 1.15, 2.3, 0.65, 0.55, 0.8, 0xe8b04b, false);
  addFurnitureBox(-14.2, 1.15, 5.7, 0.65, 0.55, 0.8, 0xc95f49, false);
  // Coffee table + decorative mug & book
  addFurnitureBox(-10.0, 0.26, 4.0, 2.4, 0.68, 3.4, 0x7c5332, true);
  // Brick Fireplace with glowing warm hearth & real flickering indoor PointLight on North-West living wall
  addFurnitureBox(-18.6, 0.26, -0.4, 2.2, 3.6, 3.2, 0x9c4c38, true);
  const fireGlow = new THREE.Mesh(
    new THREE.BoxGeometry(0.6, 1.1, 1.5),
    new THREE.MeshStandardMaterial({ color: 0xff9a3b, emissive: 0xff5a12, emissiveIntensity: 2.0 })
  );
  fireGlow.position.set(-17.5, 0.95, -0.4);
  const hearthLight = new THREE.PointLight(0xff9b48, 2.4, 22, 1.6);
  hearthLight.position.set(-16.2, 2.1, -0.4);
  const kitchenWarmLight = new THREE.PointLight(0xffe8c2, 1.6, 24, 1.5);
  kitchenWarmLight.position.set(10.0, 4.4, 3.5);
  houseGroup.add(fireGlow, hearthLight, kitchenWarmLight);

  // Real-life indoor potted houseplants & framed landscape wall paintings!
  const potMat = new THREE.MeshStandardMaterial({ color: 0xb86644, roughness: 0.85 });
  const leafPotMat = new THREE.MeshStandardMaterial({ map: createEnvTexture('foliage'), color: 0x3b8a38, roughness: 0.72 });
  for (const [px, pz] of [[-18.6, 6.4], [-1.2, 8.8], [18.2, 8.6], [13.5, -14.8]]) {
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.28, 0.62, 10), potMat);
    pot.position.set(px, 0.58, pz);
    pot.castShadow = true;
    const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(0.62, 1), leafPotMat);
    crown.scale.set(1.0, 1.25, 1.0);
    crown.position.set(px, 1.32, pz);
    crown.castShadow = true;
    houseGroup.add(pot, crown);
  }
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x5c3c22, roughness: 0.65 });
  for (const [ax, ay, az, ry, col] of [
    [-10.5, 3.1, -1.76, 0, 0x4c91b8],
    [10.5, 3.1, -1.76, 0, 0xd48b4e],
    [-19.68, 3.1, 3.8, Math.PI / 2, 0x5c9e59],
  ]) {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.6, 0.1), frameMat);
    frame.position.set(ax, ay, az);
    frame.rotation.y = ry;
    const canvasArt = new THREE.Mesh(new THREE.BoxGeometry(2.05, 1.25, 0.13), new THREE.MeshStandardMaterial({ color: col, roughness: 0.6 }));
    canvasArt.position.set(ax, ay, az);
    canvasArt.rotation.y = ry;
    houseGroup.add(frame, canvasArt);
  }
  // Big Flat-Screen TV & Media Console + Bookshelf filled with colorful 3D books + Floor Lamp + Cozy Armchair!
  addFurnitureBox(-2.2, 0.26, 4.0, 1.2, 0.95, 4.6, 0x4d3726, true);
  addFurnitureBox(-2.1, 1.22, 4.0, 0.16, 1.8, 3.4, 0x16191f, false);
  addFurnitureBox(-18.8, 0.26, 8.6, 1.4, 3.4, 2.4, 0x6b4528, true);
  const bookCols = [0xc94238, 0x2f6fa3, 0x438a4e, 0xd9a12b, 0x7d4c9c, 0xd97434];
  for (let s = 0; s < 3; s++) {
    for (let b = 0; b < 6; b++) {
      const bk = new THREE.Mesh(
        new THREE.BoxGeometry(0.45, 0.44 + (b % 2) * 0.08, 0.28),
        new THREE.MeshStandardMaterial({ color: bookCols[(s * 2 + b) % bookCols.length], roughness: 0.78 })
      );
      bk.position.set(-18.28, 0.92 + s * 0.92, 7.7 + b * 0.34);
      houseGroup.add(bk);
    }
  }
  // Living Room Standing Floor Lamp with warm glowing linen shade
  const lampPole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 2.6, 8), new THREE.MeshStandardMaterial({ color: 0x3b322b, metalness: 0.6, roughness: 0.35 }));
  lampPole.position.set(-15.2, 1.56, 8.6);
  const lampShade = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.48, 0.56, 14, 1, true),
    new THREE.MeshStandardMaterial({ color: 0xfff3d4, emissive: 0xffcc70, emissiveIntensity: 0.75, side: THREE.DoubleSide })
  );
  lampShade.position.set(-15.2, 2.86, 8.6);
  houseGroup.add(lampPole, lampShade);
  // Welcome Doormat, Glowing Front Porch Lanterns, Concrete Driveway & Front Yard Flower Beds!
  const doormat = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.05, 1.3), new THREE.MeshStandardMaterial({ color: 0x8f6239, roughness: 0.98 }));
  doormat.position.set(0, 0.45, 11.1);
  houseGroup.add(doormat);
  for (const lx of [-3.4, 3.4]) {
    const lant = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.48, 0.32),
      new THREE.MeshStandardMaterial({ color: 0xfff0b8, emissive: 0xffc65c, emissiveIntensity: 1.4, roughness: 0.2 })
    );
    lant.position.set(lx, 3.7, 10.35);
    houseGroup.add(lant);
  }
  const driveway = new THREE.Mesh(
    new THREE.BoxGeometry(8.2, 0.12, 16.5),
    new THREE.MeshStandardMaterial({ color: 0xbcbab2, roughness: 0.9 })
  );
  driveway.position.set(13.5, 0.07, 18.2);
  driveway.receiveShadow = true;
  scene.add(driveway);
  for (const bx of [-13.5, -9.2, 9.2, 13.5]) {
    const bed = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.28, 1.4), new THREE.MeshStandardMaterial({ color: 0x5c3e26, roughness: 0.95 }));
    bed.position.set(bx, 0.16, 11.2);
    scene.add(bed);
    for (let f = -1; f <= 1; f++) {
      const bush = new THREE.Mesh(new THREE.SphereGeometry(0.42, 8, 6), new THREE.MeshStandardMaterial({ color: 0x2e7535, roughness: 0.88 }));
      bush.position.set(bx + f * 0.95, 0.52, 11.2);
      const flw = new THREE.Mesh(
        new THREE.SphereGeometry(0.14, 6, 5),
        new THREE.MeshStandardMaterial({ color: f === 0 ? 0xff6b8b : f < 0 ? 0xffd94a : 0xa675ff, roughness: 0.6 })
      );
      flw.position.set(bx + f * 0.95, 0.86, 11.25);
      scene.add(bush, flw);
    }
  }

  // 2) KITCHEN & DINING ROOM (SE: x 0..20, z -2..10)
  addFurnitureBox(18.6, 0.26, 4.0, 1.8, 1.45, 10.6, 0xe5eaee, true); // Wrap Counter
  addFurnitureBox(18.4, 0.26, -0.2, 2.0, 3.6, 2.1, 0xc7cfd6, true); // Double-Door Stainless Fridge
  // Realistic 4-Burner Stove/Oven + Stainless Sink & Chrome Faucet + Upper Cabinets!
  const stoveTop = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.08, 2.1), new THREE.MeshStandardMaterial({ color: 0x24282e, roughness: 0.45, metalness: 0.55 }));
  stoveTop.position.set(18.5, 1.74, 3.4);
  houseGroup.add(stoveTop);
  for (const [bx, bz] of [[18.2, 2.9], [18.8, 2.9], [18.2, 3.9], [18.8, 3.9]]) {
    const burner = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.06, 12), new THREE.MeshStandardMaterial({ color: 0x111317, metalness: 0.7 }));
    burner.position.set(bx, 1.79, bz);
    houseGroup.add(burner);
  }
  const sinkBasin = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.08, 1.8), new THREE.MeshStandardMaterial({ color: 0x9aa6b0, metalness: 0.85, roughness: 0.2 }));
  sinkBasin.position.set(18.5, 1.73, 6.6);
  const sinkFaucet = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.65, 8), new THREE.MeshStandardMaterial({ color: 0xd9e3eb, metalness: 0.9, roughness: 0.16 }));
  sinkFaucet.position.set(19.1, 2.05, 6.6);
  const upperCab = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.6, 7.6), new THREE.MeshStandardMaterial({ color: 0xd9cbb8, roughness: 0.72 }));
  upperCab.position.set(19.1, 3.85, 5.2);
  houseGroup.add(sinkBasin, sinkFaucet, upperCab);

  addFurnitureBox(13.2, 0.26, 4.2, 2.2, 1.38, 5.4, 0xdbe0e5, true); // Marble Kitchen Island
  addFurnitureBox(7.2, 0.26, 2.8, 4.4, 1.18, 2.6, 0x8f623d, true); // Family Dining Table
  // Plates & Fruit Bowl centerpiece on the Dining Table
  const fruitBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.28, 0.22, 12), new THREE.MeshStandardMaterial({ color: 0xf0e9dc, roughness: 0.3 }));
  fruitBowl.position.set(7.2, 1.56, 2.8);
  houseGroup.add(fruitBowl);
  for (const [fx, fz, fc] of [[7.1, 2.75, 0xd93829], [7.32, 2.85, 0xf2b705], [7.22, 2.68, 0x52a832]]) {
    const fr = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), new THREE.MeshStandardMaterial({ color: fc, roughness: 0.4 }));
    fr.position.set(fx, 1.72, fz);
    houseGroup.add(fr);
  }
  for (const cx of [5.8, 8.6]) {
    for (const cz of [1.1, 4.5]) {
      addFurnitureBox(cx, 0.26, cz, 0.9, 0.72, 0.9, 0x6b4528, false);
    }
  }

  // INTERACTIVE PET FEEDING STATION (Owner refills with yummy 3D treats & kibble!)
  const feedMat = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 0.04, 1.35),
    new THREE.MeshStandardMaterial({ color: 0x3f88b5, roughness: 0.85 })
  );
  feedMat.position.set(HOUSE_FOOD_BOWL_POS.x + 0.55, 0.29, HOUSE_FOOD_BOWL_POS.z);
  houseGroup.add(feedMat);

  const foodBowl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.48, 0.24, 18),
    new THREE.MeshStandardMaterial({ color: 0xd65345, roughness: 0.32 })
  );
  foodBowl.position.set(HOUSE_FOOD_BOWL_POS.x, 0.38, HOUSE_FOOD_BOWL_POS.z);
  houseGroup.add(foodBowl);

  // Visible 3D mound of kibble & golden treats inside your food bowl!
  const foodKibbleMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.36, 12, 8),
    new THREE.MeshStandardMaterial({ color: 0x8a5226, emissive: 0x4a2408, emissiveIntensity: 0.25, roughness: 0.88 })
  );
  foodKibbleMesh.scale.set(1.0, 0.46, 1.0);
  foodKibbleMesh.position.set(HOUSE_FOOD_BOWL_POS.x, 0.46, HOUSE_FOOD_BOWL_POS.z);
  foodKibbleMesh.visible = true;
  houseGroup.add(foodKibbleMesh);

  const waterBowl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.48, 0.24, 18),
    new THREE.MeshStandardMaterial({ color: 0x3b86c4, roughness: 0.32 })
  );
  waterBowl.position.set(HOUSE_FOOD_BOWL_POS.x + 1.15, 0.38, HOUSE_FOOD_BOWL_POS.z);
  houseGroup.add(waterBowl);
  const waterDisc = new THREE.Mesh(
    new THREE.CircleGeometry(0.36, 16),
    new THREE.MeshStandardMaterial({ color: 0x62d9ff, roughness: 0.12, metalness: 0.1 })
  );
  waterDisc.rotation.x = -Math.PI / 2;
  waterDisc.position.set(HOUSE_FOOD_BOWL_POS.x + 1.15, 0.49, HOUSE_FOOD_BOWL_POS.z);
  houseGroup.add(waterDisc);

  let foodBowlFull = true;
  function setFoodBowlFull(full) {
    foodBowlFull = !!full;
    foodKibbleMesh.visible = foodBowlFull;
  }

  // 3) MASTER BEDROOM & YOUR OWN COZY SLEEPING PET BED (NW: x -20..-2, z -16..-2)
  addFurnitureBox(-14.8, 0.26, -11.2, 5.6, 0.92, 4.4, 0x5c7c9e, true); // King Master Bed
  addFurnitureBox(-17.4, 1.0, -11.2, 0.55, 1.7, 4.4, 0x6b4528, false); // Headboard
  addFurnitureBox(-16.4, 1.2, -12.3, 0.9, 0.35, 1.4, 0xf7f4ee, false); // Pillow 1
  addFurnitureBox(-16.4, 1.2, -10.1, 0.9, 0.35, 1.4, 0xf7f4ee, false); // Pillow 2
  addFurnitureBox(-17.2, 0.26, -7.8, 1.2, 1.0, 1.2, 0x734c2f, true); // Nightstand
  const bedLamp = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.3, 0.42, 12),
    new THREE.MeshStandardMaterial({ color: 0xfff3d4, emissive: 0xffc864, emissiveIntensity: 0.72 })
  );
  bedLamp.position.set(-17.2, 1.56, -7.8);
  houseGroup.add(bedLamp);
  addFurnitureBox(-10.2, 0.26, -14.6, 3.8, 1.75, 1.4, 0x734c2f, true); // Dresser

  // YOUR OWN COZY 3D PET BED (Walk in to sleep inside! Press JUMP to get out!)
  const petBedGroup = new THREE.Group();
  petBedGroup.position.set(HOUSE_PET_BED_POS.x, 0.28, HOUSE_PET_BED_POS.z);
  const petBedOuter = new THREE.Mesh(
    new THREE.TorusGeometry(1.55, 0.36, 14, 28),
    new THREE.MeshStandardMaterial({ color: 0xc96b4b, roughness: 0.92 })
  );
  petBedOuter.rotation.x = Math.PI / 2;
  petBedOuter.position.y = 0.24;
  petBedOuter.castShadow = true;
  const petBedCushion = new THREE.Mesh(
    new THREE.CylinderGeometry(1.42, 1.48, 0.24, 24),
    new THREE.MeshStandardMaterial({ color: 0xf7e3c6, roughness: 0.95 })
  );
  petBedCushion.position.y = 0.14;
  const petBedBlanket = new THREE.Mesh(
    new THREE.BoxGeometry(1.25, 0.14, 0.95),
    new THREE.MeshStandardMaterial({ color: 0x6ca6c9, roughness: 0.92 })
  );
  petBedBlanket.position.set(-0.35, 0.28, -0.35);
  petBedBlanket.rotation.y = 0.35;
  const petBedPillow = new THREE.Mesh(
    new THREE.SphereGeometry(0.36, 12, 10),
    new THREE.MeshStandardMaterial({ color: 0xfff5e4, roughness: 0.92 })
  );
  petBedPillow.scale.set(1.2, 0.55, 0.85);
  petBedPillow.position.set(0.55, 0.34, -0.55);
  const bedSignTex = createSignTexture('MY PET BED', 'WALK IN TO SLEEP · JUMP TO EXIT', '#783c26', '#fff2cc');
  const bedSign = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 0.72, 0.12),
    new THREE.MeshStandardMaterial({ map: bedSignTex, roughness: 0.55 })
  );
  bedSign.position.set(0, 1.35, -1.7);
  const bedSignPost = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.25, 8), trimMat);
  bedSignPost.position.set(0, 0.62, -1.7);
  petBedGroup.add(petBedOuter, petBedCushion, petBedBlanket, petBedPillow, bedSign, bedSignPost);
  houseGroup.add(petBedGroup);

  // 4) SPA BATHROOM WITH WORKING 3D BATHTUB, FAUCET, RUNNING WATER & SOAP BUBBLES (x: -2..10, z: -16..-2)
  const porcelainMat = new THREE.MeshStandardMaterial({ color: 0xf7fbfc, roughness: 0.18, metalness: 0.08 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xd9e3eb, metalness: 0.88, roughness: 0.16 });
  const tubGroup = new THREE.Group();
  tubGroup.position.set(HOUSE_BATHTUB_POS.x, 0.28, HOUSE_BATHTUB_POS.z);

  // Bathtub sculpted basin walls (open hollow top so you sit RIGHT INSIDE the warm bath!)
  const tubBase = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.24, 2.3), porcelainMat);
  tubBase.position.y = 0.12;
  const tubWallN = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.05, 0.22), porcelainMat);
  tubWallN.position.set(0, 0.58, -1.04);
  const tubWallS = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.05, 0.22), porcelainMat);
  tubWallS.position.set(0, 0.58, 1.04);
  const tubWallW = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.05, 2.3), porcelainMat);
  tubWallW.position.set(-1.98, 0.58, 0);
  const tubWallE = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.05, 2.3), porcelainMat);
  tubWallE.position.set(1.98, 0.58, 0);

  // Shiny Chrome Faucet, Spout & Hot/Cold Knobs on East rim
  const faucetPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.72, 10), chromeMat);
  faucetPipe.position.set(1.85, 1.32, 0);
  const faucetSpout = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.075, 0.65, 10), chromeMat);
  faucetSpout.rotation.z = Math.PI / 2;
  faucetSpout.position.set(1.58, 1.56, 0);
  const knobHot = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.12, 10), new THREE.MeshStandardMaterial({ color: 0xe64938, metalness: 0.4, roughness: 0.3 }));
  knobHot.position.set(1.85, 1.16, -0.35);
  const knobCold = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.12, 10), new THREE.MeshStandardMaterial({ color: 0x3b96e6, metalness: 0.4, roughness: 0.3 }));
  knobCold.position.set(1.85, 1.16, 0.35);

  // Cute Yellow Rubber Ducky perched on the bathtub rim!
  const duckMat = new THREE.MeshStandardMaterial({ color: 0xffd633, roughness: 0.35 });
  const duckBody = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), duckMat);
  duckBody.scale.set(1.2, 0.85, 0.9);
  duckBody.position.set(-1.55, 1.2, 0.95);
  const duckHead = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 8), duckMat);
  duckHead.position.set(-1.42, 1.34, 0.95);

  // Animated Running Water Stream from Faucet + Rising Soapy Bathwater + 14 Floating Soap Bubbles!
  const bathStreamMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.09, 1.2, 10),
    new THREE.MeshStandardMaterial({ color: 0x7ef2ff, emissive: 0x2cb5d4, emissiveIntensity: 0.45, transparent: true, opacity: 0.82 })
  );
  bathStreamMesh.position.set(1.28, 0.95, 0);
  bathStreamMesh.visible = false;

  const bathWaterMesh = new THREE.Mesh(
    new THREE.BoxGeometry(3.7, 0.12, 1.85),
    new THREE.MeshStandardMaterial({ color: 0x6ce8ff, emissive: 0x2692b8, emissiveIntensity: 0.25, roughness: 0.12, transparent: true, opacity: 0.78 })
  );
  bathWaterMesh.position.set(0, 0.26, 0);
  bathWaterMesh.visible = false;

  const bathBubbles = [];
  const bathBubbleMat = new THREE.MeshStandardMaterial({
    color: 0xeefbff,
    emissive: 0x99e8ff,
    emissiveIntensity: 0.35,
    roughness: 0.08,
    transparent: true,
    opacity: 0.78,
  });
  for (let i = 0; i < 14; i++) {
    const bm = new THREE.Mesh(new THREE.SphereGeometry(0.11 + (i % 4) * 0.045, 8, 8), bathBubbleMat);
    bm.visible = false;
    tubGroup.add(bm);
    bathBubbles.push({
      mesh: bm,
      bx: (Math.sin(i * 2.1) * 1.3),
      bz: (Math.cos(i * 1.7) * 0.65),
      phase: i * 0.8,
    });
  }

  tubGroup.add(tubBase, tubWallN, tubWallS, tubWallW, tubWallE, faucetPipe, faucetSpout, knobHot, knobCold, duckBody, duckHead, bathStreamMesh, bathWaterMesh);
  houseGroup.add(tubGroup);

  // Bathmat, Vanity Sink, Mirror & Towel Rack
  const bathMatMesh = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.05, 1.4), new THREE.MeshStandardMaterial({ color: 0x4ca6a8, roughness: 0.95 }));
  bathMatMesh.position.set(HOUSE_BATHTUB_POS.x, 0.3, HOUSE_BATHTUB_POS.z + 1.9);
  houseGroup.add(bathMatMesh);
  addFurnitureBox(0.2, 0.26, -14.8, 3.2, 1.45, 1.2, 0xeaeff2, true); // Vanity
  addFurnitureBox(0.2, 2.2, -15.4, 2.4, 1.8, 0.12, 0xc7e6f5, false); // Mirror

  let bathActive = false;
  let bathFillLevel = 0;
  function setBathActive(active) {
    bathActive = !!active;
    if (!bathActive) {
      bathStreamMesh.visible = false;
    }
  }

  // 5) SUNROOM / GARDEN MUDROOM (Far-NE: x 10..20, z -16..-2)
  addFurnitureBox(18.2, 0.26, -9.2, 2.0, 1.0, 3.2, 0x8d6341, true); // Bench
  for (const [px, pz] of [[11.6, -14.2], [18.4, -3.5], [11.8, -3.5]]) {
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.36, 0.72, 12), new THREE.MeshStandardMaterial({ color: 0xb85d3d, roughness: 0.85 }));
    pot.position.set(px, 0.62, pz);
    const fern = new THREE.Mesh(new THREE.SphereGeometry(0.95, 12, 10), new THREE.MeshStandardMaterial({ color: 0x3f8a3b, roughness: 0.85 }));
    fern.position.set(px, 1.48, pz);
    houseGroup.add(pot, fern);
  }

  // 5. BACKYARD WOODEN FENCE (expanded cleanly around the bigger 40x26 house!)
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
  // Expanded yard fence (x: -25..25, z: -24..16) with wide open North gate & Front driveway gap
  addFenceRun(-25, -24, 10, -24);
  addFenceRun(18, -24, 25, -24);
  addFenceRun(-25, -24, -25, 16);
  addFenceRun(25, -24, 25, 16);
  addFenceRun(-25, 16, -6, 16);
  addFenceRun(6, 16, 25, 16);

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

  const cottageSidingTex = createEnvTexture('siding').clone();
  cottageSidingTex.needsUpdate = true;
  cottageSidingTex.repeat.set(3, 2);
  const cottageShingleTex = createEnvTexture('shingles').clone();
  cottageShingleTex.needsUpdate = true;
  cottageShingleTex.repeat.set(4, 3);

  for (const c of cottages) {
    const g = new THREE.Group();
    g.position.set(c.x, 0, c.z);

    // Stone Foundation Base
    const found = new THREE.Mesh(new THREE.BoxGeometry(c.w + 0.5, 0.55, c.d + 0.5), stoneStepMat);
    found.position.y = 0.27;
    found.receiveShadow = true;

    // Main House Clapboard Siding Walls
    const cottageWallMat = new THREE.MeshStandardMaterial({
      map: cottageSidingTex,
      bumpMap: cottageSidingTex,
      bumpScale: 0.04,
      color: c.color,
      roughness: 0.82,
    });
    const body = new THREE.Mesh(new THREE.BoxGeometry(c.w, 5.4, c.d), cottageWallMat);
    body.position.y = 3.2;
    body.castShadow = true;
    body.receiveShadow = true;

    // Normal Pitched Gable Shingle Roof (2 clean slopes + ridge cap + closed triangular gable walls + white eave fascia!)
    const cEaveY = 5.9;
    const cRise = 3.2;
    const cHalfZ = c.d / 2 + 0.72;
    const cSlopeLen = Math.hypot(cHalfZ, cRise);
    const cAngle = Math.atan2(cRise, cHalfZ);
    const cRoofMat = new THREE.MeshStandardMaterial({
      map: cottageShingleTex,
      bumpMap: cottageShingleTex,
      bumpScale: 0.1,
      color: c.roof,
      roughness: 0.86,
    });
    const roofGroup = new THREE.Group();
    const slopeN = new THREE.Mesh(new THREE.BoxGeometry(c.w + 1.3, 0.26, cSlopeLen + 0.22), cRoofMat);
    slopeN.position.set(0, cEaveY + cRise / 2, -cHalfZ / 2);
    slopeN.rotation.x = -cAngle;
    slopeN.castShadow = true;
    slopeN.receiveShadow = true;
    const slopeS = new THREE.Mesh(new THREE.BoxGeometry(c.w + 1.3, 0.26, cSlopeLen + 0.22), cRoofMat);
    slopeS.position.set(0, cEaveY + cRise / 2, cHalfZ / 2);
    slopeS.rotation.x = cAngle;
    slopeS.castShadow = true;
    slopeS.receiveShadow = true;
    const cRidge = new THREE.Mesh(new THREE.BoxGeometry(c.w + 1.35, 0.24, 0.42), cRoofMat);
    cRidge.position.set(0, cEaveY + cRise + 0.08, 0);
    roofGroup.add(slopeN, slopeS, cRidge);

    for (const ez of [-cHalfZ, cHalfZ]) {
      const eave = new THREE.Mesh(new THREE.BoxGeometry(c.w + 1.35, 0.22, 0.18), whiteTrimMat);
      eave.position.set(0, cEaveY - 0.02, ez);
      roofGroup.add(eave);
    }
    const cGableShape = new THREE.Shape();
    cGableShape.moveTo(-c.d / 2, 0);
    cGableShape.lineTo(c.d / 2, 0);
    cGableShape.lineTo(0, cRise + 0.04);
    cGableShape.closePath();
    const cGableGeo = new THREE.ExtrudeGeometry(cGableShape, { depth: 0.34, bevelEnabled: false });
    cGableGeo.rotateY(Math.PI / 2);
    for (const gx of [-c.w / 2, c.w / 2 - 0.34]) {
      const gm = new THREE.Mesh(cGableGeo, cottageWallMat);
      gm.position.set(gx, cEaveY - 0.04, 0);
      gm.castShadow = true;
      roofGroup.add(gm);
    }

    const chimney = new THREE.Mesh(new THREE.BoxGeometry(1.3, 3.2, 1.3), new THREE.MeshStandardMaterial({ map: brickTex, roughness: 0.9 }));
    chimney.position.set(c.w * 0.24, 8.2, -c.d * 0.16);

    // Realistic Front Porch, Steps, Columns & Wooden Door with Brass Knob!
    const fz = c.faceZ * (c.d / 2);
    const porch = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.45, 2.0), stoneStepMat);
    porch.position.set(0, 0.25, fz + c.faceZ * 1.0);
    const awning = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.22, 2.3), cRoofMat);
    awning.position.set(0, 3.58, fz + c.faceZ * 1.05);
    awning.rotation.x = c.faceZ * 0.16;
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

    g.add(found, body, roofGroup, chimney, porch, awning, doorFrame, door, knob);
    scene.add(g);
    addBoxCollider(colliders, c.x - c.w / 2, c.x + c.w / 2, c.z - c.d / 2, c.z + c.d / 2, 6.2, 'cottage');
  }

  // === MASSIVE, HYPER-REALISTIC CONNECTED MAIN-WORLD 3D PET ADOPTION CENTER (80m x 64m: x: -140..-60, z: 42..106) ===
  // Way bigger & life-like: Striped Parking Lot, Grand Portico, Atrium Lobby, Pet Supply Boutique,
  // 10 Glass/Steel Adoption Suites with 10 LIVING ANIMATED 3D ANIMALS UP FOR ADOPTION, Vet & Spa Clinic,
  // Huge Grassy Agility Play Park, 2 Escape Exits, and 6 Lifelike Roaming Adopters!
  const mainAdoptionRoof = new THREE.Group();
  scene.add(mainAdoptionRoof);
  const adoptablePets = [];

  // Exterior Concrete Sidewalk Apron & Paved Visitor Parking Lot (North side, z: 31..42)
  const adoptApron = new THREE.Mesh(
    new THREE.BoxGeometry(88, 0.16, 72),
    new THREE.MeshStandardMaterial({ color: 0xc2c5ca, roughness: 0.86 })
  );
  adoptApron.position.set(-100, 0.08, 74);
  adoptApron.receiveShadow = true;
  scene.add(adoptApron);

  const parkingLot = new THREE.Mesh(
    new THREE.BoxGeometry(80, 0.08, 12),
    new THREE.MeshStandardMaterial({ color: 0x3b4048, roughness: 0.9 })
  );
  parkingLot.position.set(-100, 0.05, 35.8);
  parkingLot.receiveShadow = true;
  scene.add(parkingLot);
  const parkStripeMat = new THREE.MeshStandardMaterial({ color: 0xf2f4f7, roughness: 0.65 });
  for (let px = -136; px <= -64; px += 6) {
    if (px > -101 && px < -87) continue; // Keep grand walkway clear
    const st = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.04, 6.4), parkStripeMat);
    st.position.set(px, 0.11, 35.8);
    scene.add(st);
  }

  // Polished Warm Oak & Tile Interior Floor (80 x 64)
  const adoptionFloor = new THREE.Mesh(
    new THREE.BoxGeometry(80.4, 0.24, 64.4),
    new THREE.MeshStandardMaterial({ map: floorTex, color: 0xf0e8dc, roughness: 0.56 })
  );
  adoptionFloor.position.set(-100, 0.16, 74);
  adoptionFloor.receiveShadow = true;
  scene.add(adoptionFloor);

  // Huge Grassy Meet-and-Greet Agility Play Park (South Wing: x -116..-62, z 74..104)
  const playYardPad = new THREE.Mesh(
    new THREE.BoxGeometry(52, 0.26, 29),
    new THREE.MeshStandardMaterial({ color: 0x57a343, roughness: 0.92 })
  );
  playYardPad.position.set(-89, 0.19, 89);
  playYardPad.receiveShadow = true;
  scene.add(playYardPad);

  // Vet Clinic & Spa Clean Blue-White Tile Floor (East Wing: x -78..-61, z 43..73)
  const vetTileFloor = new THREE.Mesh(
    new THREE.BoxGeometry(17.2, 0.26, 30),
    new THREE.MeshStandardMaterial({ color: 0xd9eef5, roughness: 0.4 })
  );
  vetTileFloor.position.set(-69.5, 0.19, 58);
  vetTileFloor.receiveShadow = true;
  scene.add(vetTileFloor);

  const adoptionWallMat = new THREE.MeshStandardMaterial({ color: 0xf7f2ea, roughness: 0.78 });
  const adoptionBrickBaseMat = new THREE.MeshStandardMaterial({ color: 0xa6624b, roughness: 0.86 });
  const adoptionTrimMat = new THREE.MeshStandardMaterial({ color: 0x1d6c99, roughness: 0.52 });
  const adoptionGlassMat = new THREE.MeshStandardMaterial({ color: 0xcff2ff, roughness: 0.08, metalness: 0.22, transparent: true, opacity: 0.34 });
  const adoptionCageMat = new THREE.MeshStandardMaterial({ color: 0x3b444f, metalness: 0.75, roughness: 0.32 });
  const adoptionWoodMat = new THREE.MeshStandardMaterial({ map: woodTex, color: 0x8f5e36, roughness: 0.68 });
  const steelTableMat = new THREE.MeshStandardMaterial({ color: 0xc8d2dc, metalness: 0.75, roughness: 0.24 });

  function addAdoptionWall(x1, z1, x2, z2, height = 6.6, mat = adoptionWallMat, tag = 'wall', hasGlass = false) {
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

  // Exterior Architectural Walls with Panoramic Storefront Glass & TWO Wide Escape Doors!
  // North Grand Entrance open at x: -99..-89, z = 42
  addAdoptionWall(-140, 42, -99, 42, 6.6, adoptionWallMat, 'wall', true);
  addAdoptionWall(-89, 42, -60, 42, 6.6, adoptionWallMat, 'wall', true);
  // South Play-Yard Exit open at x: -84..-76, z = 106
  addAdoptionWall(-140, 106, -84, 106, 6.6, adoptionWallMat, 'wall');
  addAdoptionWall(-76, 106, -60, 106, 6.6, adoptionWallMat, 'wall');
  addAdoptionWall(-140, 42, -140, 106, 6.6, adoptionWallMat, 'wall');
  addAdoptionWall(-60, 42, -60, 106, 6.6, adoptionWallMat, 'wall', true);

  // Grand Entrance Portico Canopy, 4 Stone Pillars, Flower Planters & Giant Illuminated Storefront Sign!
  const porticoRoof = new THREE.Mesh(new THREE.BoxGeometry(20, 0.55, 5.8), adoptionTrimMat);
  porticoRoof.position.set(-94, 6.1, 39.2);
  porticoRoof.castShadow = true;
  scene.add(porticoRoof);
  for (const px of [-102.5, -98.2, -89.8, -85.5]) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.3, 5.8, 10), adoptionWallMat);
    col.position.set(px, 3.05, 36.8);
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.82, 1.1, 0.82), adoptionBrickBaseMat);
    base.position.set(px, 0.65, 36.8);
    scene.add(col, base);
  }
  const adoptBannerMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 2.6),
    new THREE.MeshStandardMaterial({
      map: createSignTexture('PAWS & HAVEN GRAND PET ADOPTION CENTER', 'ADOPT A NEW BEST FRIEND · 10 PET SUITES · VET CLINIC & PLAY PARK', '#195478', '#ffe885'),
      side: THREE.DoubleSide,
    })
  );
  adoptBannerMesh.position.set(-94, 7.6, 41.55);
  adoptBannerMesh.rotation.y = Math.PI;
  const adoptSignBacking = new THREE.Mesh(new THREE.BoxGeometry(24.8, 2.9, 0.45), adoptionTrimMat);
  adoptSignBacking.position.set(-94, 7.6, 41.85);
  scene.add(adoptBannerMesh, adoptSignBacking);

  // Front Landscaped Flower Planters flanking the grand portico
  for (const bx of [-108, -80]) {
    const box = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.78, 1.6), adoptionBrickBaseMat);
    box.position.set(bx, 0.5, 40.6);
    const hedge = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.7, 1.25), shrubMat);
    hedge.position.set(bx, 1.15, 40.6);
    scene.add(box, hedge);
  }

  // Smart Architectural Roof with Dual Glass Skylights (cuts away cleanly when player steps inside!)
  const adoptionRoofMesh = new THREE.Mesh(
    new THREE.BoxGeometry(82.4, 0.65, 66.4),
    new THREE.MeshStandardMaterial({ color: 0x246b94, roughness: 0.72 })
  );
  adoptionRoofMesh.position.set(-100, 6.95, 74);
  const roofSkylight1 = new THREE.Mesh(new THREE.BoxGeometry(24, 0.35, 16), adoptionGlassMat);
  roofSkylight1.position.set(-94, 7.35, 58);
  const roofSkylight2 = new THREE.Mesh(new THREE.BoxGeometry(30, 0.35, 18), adoptionGlassMat);
  roofSkylight2.position.set(-90, 7.35, 88);
  mainAdoptionRoof.add(adoptionRoofMesh, roofSkylight1, roofSkylight2);

  // --- INTERIOR ZONE 1: GRAND ATRIUM RECEPTION LOBBY & PET BOUTIQUE ---
  const recDesk = new THREE.Mesh(new THREE.BoxGeometry(10.5, 1.35, 2.2), adoptionWoodMat);
  recDesk.position.set(-94, 0.9, 53);
  recDesk.castShadow = true;
  const recCounterTop = new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.16, 2.5), new THREE.MeshStandardMaterial({ color: 0xf5f5f2, roughness: 0.32 }));
  recCounterTop.position.set(-94, 1.62, 53);
  scene.add(recDesk, recCounterTop);
  addBoxCollider(colliders, -99.5, -88.5, 51.8, 54.2, 1.8, 'furniture');
  for (const mx of [-96.5, -91.5]) {
    const mon = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.72, 0.1), new THREE.MeshStandardMaterial({ color: 0x1c2630, emissive: 0x3596d4, emissiveIntensity: 0.55 }));
    mon.position.set(mx, 2.15, 52.8);
    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.36, 0.14), steelTableMat);
    stand.position.set(mx, 1.82, 52.8);
    scene.add(mon, stand);
  }
  const deskSign = new THREE.Mesh(
    new THREE.PlaneGeometry(8.5, 1.25),
    new THREE.MeshStandardMaterial({ map: createSignTexture('ADOPTION DESK & CHECK-IN', 'MEET YOUR NEW BEST FRIEND TODAY!', '#1d5d82', '#ffffff'), side: THREE.DoubleSide })
  );
  deskSign.position.set(-94, 3.8, 53.9);
  deskSign.rotation.y = Math.PI;
  scene.add(deskSign);

  // Comfy Waiting Lounge Sofas + Pet Food & Boutique Shelves
  for (const [bx, bz] of [[-107, 47], [-82, 47]]) {
    const bench = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.65, 1.4), new THREE.MeshStandardMaterial({ color: 0x3a6e8c, roughness: 0.72 }));
    bench.position.set(bx, 0.58, bz);
    const back = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.85, 0.28), new THREE.MeshStandardMaterial({ color: 0x2f5b75, roughness: 0.78 }));
    back.position.set(bx, 1.05, bz + 0.55);
    scene.add(bench, back);
  }
  const supplyShelf = new THREE.Mesh(new THREE.BoxGeometry(1.2, 3.6, 10.5), adoptionWoodMat);
  supplyShelf.position.set(-80, 2.0, 56);
  scene.add(supplyShelf);
  const bagColors = [0xe85a4f, 0x3da35d, 0xf2b838, 0x4585c4, 0x9b5de5];
  for (let i = 0; i < 12; i++) {
    const bag = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.82, 0.68),
      new THREE.MeshStandardMaterial({ color: bagColors[i % bagColors.length], roughness: 0.78 })
    );
    bag.position.set(-79.6, 0.85 + Math.floor(i / 6) * 1.2, 51.8 + (i % 6) * 1.65);
    scene.add(bag);
  }

  // --- INTERIOR ZONE 2: WEST ADOPTION GALLERY — YOUR BREAKABLE KENNEL + 10 LIVING ANIMATED 3D ADOPT-ME PET SUITES! ---
  // Player's Breakable Holding Kennel (x: -138..-120, z: 54..66) — Break East Steel Bar Latch (x: -120, z: 60)!
  addAdoptionWall(-138, 54, -120, 54, 3.2, adoptionCageMat, 'fence');
  addAdoptionWall(-138, 66, -120, 66, 3.2, adoptionCageMat, 'fence');
  addAdoptionWall(-120, 54, -120, 57.6, 3.2, adoptionCageMat, 'fence');
  addAdoptionWall(-120, 62.4, -120, 66, 3.2, adoptionCageMat, 'fence');

  const mainKennelDoor = new THREE.Group();
  mainKennelDoor.position.set(ADOPTION_BOUNDS.kennelGateX, 0.25, ADOPTION_BOUNDS.kennelGateZ);
  const kBarMat = new THREE.MeshStandardMaterial({ color: 0x8ea0b0, metalness: 0.84, roughness: 0.24 });
  for (let kz = -2.0; kz <= 2.01; kz += 0.5) {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 3.0, 8), kBarMat);
    bar.position.set(0, 1.5, kz);
    mainKennelDoor.add(bar);
  }
  const kLatch = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 4.4), new THREE.MeshStandardMaterial({ color: 0xe6a632, roughness: 0.45 }));
  kLatch.position.set(0, 1.45, 0);
  const kSign = new THREE.Mesh(
    new THREE.PlaneGeometry(3.4, 0.65),
    new THREE.MeshStandardMaterial({ map: createSignTexture('HIT LATCH (F)', 'BREAK OUT TO ESCAPE!', '#8a2323', '#ffe878'), side: THREE.DoubleSide })
  );
  kSign.position.set(-0.2, 2.3, 0);
  kSign.rotation.y = -Math.PI / 2;
  mainKennelDoor.add(kLatch, kSign);
  scene.add(mainKennelDoor);

  const mainKennelCollider = { minX: -120.5, maxX: -119.5, minZ: 57.5, maxZ: 62.5, height: 3.2, tag: 'fence' };
  colliders.push(mainKennelCollider);

  let mainAdoptionKennelOpen = false;
  function setMainAdoptionKennelOpen(open) {
    mainAdoptionKennelOpen = open;
    mainKennelDoor.visible = !open;
    mainKennelCollider.height = open ? -10 : 3.2;
  }

  // Cozy Bed & Bowls inside YOUR Holding Suite
  const bowlMat = new THREE.MeshStandardMaterial({ color: 0xd0d7de, metalness: 0.8, roughness: 0.22 });
  const mySuiteBed = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.4, 0.3, 14), new THREE.MeshStandardMaterial({ color: 0x3f8ec4, roughness: 0.88 }));
  mySuiteBed.position.set(-134, 0.4, 60);
  scene.add(mySuiteBed);

  // 10 REALISTIC GLASS ADOPTION SUITES WITH 10 LIVING ANIMATED 3D ANIMALS UP FOR ADOPTION!!
  const adoptSuiteSpecs = [
    { id: 'dog', label: 'BUDDY · GOLDEN RETRIEVER', x: -129, z: 48, bedCol: 0xd95f6a },
    { id: 'cat', label: 'LUNA · TABBY CAT', x: -129, z: 72, bedCol: 0x4ca66b },
    { id: 'rabbit', label: 'SNOWBALL · ARCTIC RABBIT', x: -129, z: 83, bedCol: 0xe8a23a },
    { id: 'dwarf_hamster', label: 'PEANUT · DWARF HAMSTER', x: -129, z: 94, bedCol: 0x8f5fd9 },
    { id: 'guinea_pig', label: 'MOCHI · GUINEA PIG', x: -129, z: 101.5, bedCol: 0xe67e22 },
    { id: 'fennec_fox', label: 'SUNNY · FENNEC FOX', x: -112, z: 62, bedCol: 0xf0b838 },
    { id: 'red_panda', label: 'MAPLE · RED PANDA', x: -112, z: 72, bedCol: 0xd94b34 },
    { id: 'parrot', label: 'RIO · MACAW PARROT', x: -102, z: 64, bedCol: 0x24a89e },
    { id: 'ferret', label: 'NOODLE · FERRET', x: -112, z: 82, bedCol: 0x5c80bc },
    { id: 'quokka', label: 'SMILEY · QUOKKA', x: -112, z: 92, bedCol: 0x7cb556 },
  ];
  adoptSuiteSpecs.forEach((su, idx) => {
    const sg = new THREE.Group();
    sg.position.set(su.x, 0.28, su.z);
    // Glass boutique suite surround (6.8 x 6.4)
    const gN = new THREE.Mesh(new THREE.BoxGeometry(6.8, 2.4, 0.14), adoptionGlassMat);
    gN.position.set(0, 1.2, -3.1);
    const gS = new THREE.Mesh(new THREE.BoxGeometry(6.8, 2.4, 0.14), adoptionGlassMat);
    gS.position.set(0, 1.2, 3.1);
    const gE = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.4, 6.2), adoptionGlassMat);
    gE.position.set(3.4, 1.2, 0);
    const gW = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.4, 6.2), adoptionGlassMat);
    gW.position.set(-3.4, 1.2, 0);
    const bed = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.1, 0.24, 12), new THREE.MeshStandardMaterial({ color: su.bedCol, roughness: 0.9 }));
    bed.position.set(-1.6, 0.16, -1.4);
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.18, 10), bowlMat);
    bowl.position.set(1.6, 0.14, 1.4);
    const plaque = new THREE.Mesh(
      new THREE.PlaneGeometry(3.8, 0.65),
      new THREE.MeshStandardMaterial({ map: createSignTexture('ADOPT ME!', su.label, '#1d5d82', '#ffe885'), side: THREE.DoubleSide })
    );
    plaque.position.set(3.52, 2.2, 0);
    plaque.rotation.y = Math.PI / 2;
    sg.add(gN, gS, gE, gW, bed, bowl, plaque);
    scene.add(sg);

    const rig = buildAnimalModel(su.id);
    rig.root.position.set(su.x, 0.32, su.z);
    scene.add(rig.root);
    adoptablePets.push({ id: su.id, rig, cx: su.x, cz: su.z, phase: idx * 1.1 });
    // Solid glass suite walls so NO ONE can walk through any Adoption Suite!
    addBoxCollider(colliders, su.x - 3.45, su.x + 3.45, su.z - 3.15, su.z + 3.15, 2.8, 'adoption_wall');
  });

  // --- INTERIOR ZONE 3: EXPANDED VET EXAM & GROOMING SPA CLINIC (East Wing: x -77..-61, z 44..72) ---
  for (const vz of [51, 60]) {
    const vetTable = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.2, 1.9), steelTableMat);
    vetTable.position.set(-67.5, 0.85, vz);
    scene.add(vetTable);
  }
  const vetCabinet = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.8, 14), new THREE.MeshStandardMaterial({ color: 0xf0f5f7, roughness: 0.55 }));
  vetCabinet.position.set(-61.2, 1.6, 58);
  const groomTub = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.15, 2.0), new THREE.MeshStandardMaterial({ color: 0x62b4d9, roughness: 0.28 }));
  groomTub.position.set(-67.5, 0.82, 68);
  const vetSign = new THREE.Mesh(
    new THREE.PlaneGeometry(7.2, 1.2),
    new THREE.MeshStandardMaterial({ map: createSignTexture('🩺 VET CLINIC & PET SPA', 'EXAMS, VACCINES & GROOMING CARE', '#1f7a68', '#ffffff'), side: THREE.DoubleSide })
  );
  vetSign.position.set(-61.2, 4.4, 58);
  vetSign.rotation.y = -Math.PI / 2;
  scene.add(vetCabinet, groomTub, vetSign);
  addBoxCollider(colliders, -69.5, -65.5, 50.0, 52.0, 1.6, 'furniture');

  // --- INTERIOR ZONE 4: HUGE GRASSY AGILITY & MEET-AND-GREET PLAY PARK (z: 74..104) ---
  for (const [tx, tz] of [[-95, 84], [-76, 94]]) {
    const agTunnel = new THREE.Mesh(
      new THREE.CylinderGeometry(1.2, 1.2, 5.8, 12, 1, true),
      new THREE.MeshStandardMaterial({ color: tx < -85 ? 0xe6493e : 0x3894d9, roughness: 0.65, side: THREE.DoubleSide })
    );
    agTunnel.rotation.z = Math.PI / 2;
    agTunnel.position.set(tx, 1.4, tz);
    scene.add(agTunnel);
  }
  // Wooden Agility A-Frame Ramp + Hoop Jump + 2 Tall Cat Climbing Towers!
  const rampL = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.24, 2.6), adoptionWoodMat);
  rampL.position.set(-86, 1.45, 96);
  rampL.rotation.z = 0.42;
  const rampR = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.24, 2.6), adoptionWoodMat);
  rampR.position.set(-82, 1.45, 96);
  rampR.rotation.z = -0.42;
  const jumpHoop = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.14, 8, 18), new THREE.MeshStandardMaterial({ color: 0xffc830, roughness: 0.4 }));
  jumpHoop.position.set(-72, 1.9, 82);
  scene.add(rampL, rampR, jumpHoop);
  for (const [cx, cz] of [[-68, 86], [-100, 96]]) {
    const catBase = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.2, 2.0), adoptionWoodMat);
    catBase.position.set(cx, 0.4, cz);
    const catPost = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 3.2, 8), new THREE.MeshStandardMaterial({ color: 0xd4b68c, roughness: 0.95 }));
    catPost.position.set(cx, 2.0, cz);
    const catPerch = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.18, 12), new THREE.MeshStandardMaterial({ color: 0x8f6b4a, roughness: 0.88 }));
    catPerch.position.set(cx, 3.65, cz);
    scene.add(catBase, catPost, catPerch);
  }

  // --- 6 LIFELIKE SCULPTED 3D ADOPTERS & SHELTER STAFF ROAMING THE GRAND ADOPTION CENTER! ---
  const mainAdoptionAdopters = [];
  const adopterSpecs = [
    { name: 'Pet Adopter (Sarah)', shirt: 0xd95f8a, pants: 0x2e4359, hair: 0x3b2416, x: -94, z: 58, wps: [[-105, 56], [-84, 56], [-84, 72], [-105, 72]] },
    { name: 'Pet Adopter (David)', shirt: 0x3b8c6e, pants: 0x3d434a, hair: 0x1f1a16, x: -98, z: 48, wps: [[-116, 47], [-84, 47], [-88, 62], [-116, 62]] },
    { name: 'Family Adopter (Maya)', shirt: 0x6e59c4, pants: 0x26384d, hair: 0x4a2e18, x: -86, z: 82, wps: [[-102, 80], [-68, 80], [-68, 98], [-102, 98]] },
    { name: 'Shelter Vet (Dr. Alex)', shirt: 0x2a88a8, pants: 0x2c3e50, hair: 0x5c3c20, x: -70, z: 52, wps: [[-74, 48], [-64, 52], [-64, 70], [-74, 66]] },
    { name: 'Pet Lover (Chloe)', shirt: 0xe68838, pants: 0x384b61, hair: 0x6e4726, x: -118, z: 78, wps: [[-120, 68], [-118, 96], [-105, 94], [-105, 70]] },
    { name: 'Volunteer (Noah)', shirt: 0x469658, pants: 0x2c333b, hair: 0x241c16, x: -76, z: 90, wps: [[-94, 88], [-66, 88], [-66, 102], [-94, 102]] },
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

  // =========================================================================
  // 14 REALISTIC ROAD-DRIVING 3D VEHICLES (Sedans, SUVs, Pickup Trucks, Delivery Vans & Yellow Taxis!)
  // Actually drive smoothly in the RIGHT-HAND LANES of all town streets with spinning wheels, headlights,
  // taillights, alloy rims, braking for animals/cars & live colliders — plus 2 parked family cars in driveways!
  // =========================================================================
  const wheelTireMat = new THREE.MeshStandardMaterial({ color: 0x1a1c20, roughness: 0.85 });
  const wheelRimMat = new THREE.MeshStandardMaterial({ color: 0xd0d7de, metalness: 0.82, roughness: 0.22 });
  const carGlassMat = new THREE.MeshStandardMaterial({ color: 0x7cb8d9, roughness: 0.08, metalness: 0.42, envMapIntensity: 1.7 });
  const bumperMat = new THREE.MeshStandardMaterial({ color: 0x2a2f36, roughness: 0.5, metalness: 0.35 });
  const headlightMat = new THREE.MeshStandardMaterial({ color: 0xfff8d6, emissive: 0xffe896, emissiveIntensity: 1.1 });
  const taillightMat = new THREE.MeshStandardMaterial({ color: 0xd92424, emissive: 0xff2b2b, emissiveIntensity: 0.95 });
  const taxiSignMat = new THREE.MeshStandardMaterial({ color: 0xffe045, emissive: 0xffcc00, emissiveIntensity: 0.8 });

  function buildRealisticCar(colorHex, kind = 'sedan') {
    const cg = new THREE.Group();
    const paintMat = new THREE.MeshStandardMaterial({
      color: colorHex,
      roughness: 0.22,
      metalness: 0.42,
      envMapIntensity: 1.45,
    });
    const isVan = kind === 'van';
    const isSuv = kind === 'suv';
    const isPickup = kind === 'pickup';
    const len = isVan ? 5.2 : isPickup ? 5.0 : isSuv ? 4.7 : 4.4;
    const wid = isVan ? 2.15 : 2.05;

    // Lower chassis & front/rear chrome bumpers + radiator grille (car faces +Z in local space!)
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(wid, 0.82, len), paintMat);
    chassis.position.y = 0.74;
    chassis.castShadow = true;
    chassis.receiveShadow = true;
    const frontBumper = new THREE.Mesh(new THREE.BoxGeometry(wid + 0.08, 0.3, 0.24), bumperMat);
    frontBumper.position.set(0, 0.48, len / 2 + 0.04);
    const rearBumper = new THREE.Mesh(new THREE.BoxGeometry(wid + 0.08, 0.3, 0.24), bumperMat);
    rearBumper.position.set(0, 0.48, -len / 2 - 0.04);
    const grille = new THREE.Mesh(new THREE.BoxGeometry(wid * 0.56, 0.34, 0.08), bumperMat);
    grille.position.set(0, 0.76, len / 2 + 0.03);
    cg.add(chassis, frontBumper, rearBumper, grille);

    // Upper Cabin / Greenhouse tailored by vehicle type
    if (isVan) {
      const vanBody = new THREE.Mesh(new THREE.BoxGeometry(wid - 0.08, 1.15, len - 0.7), paintMat);
      vanBody.position.set(0, 1.72, -0.22);
      vanBody.castShadow = true;
      const windshield = new THREE.Mesh(new THREE.BoxGeometry(wid - 0.24, 0.78, 0.14), carGlassMat);
      windshield.position.set(0, 1.66, len / 2 - 0.58);
      windshield.rotation.x = -0.22;
      cg.add(vanBody, windshield);
    } else if (isPickup) {
      const cab = new THREE.Mesh(new THREE.BoxGeometry(wid - 0.16, 0.92, 1.75), paintMat);
      cab.position.set(0, 1.56, 0.55);
      cab.castShadow = true;
      const cabGlass = new THREE.Mesh(new THREE.BoxGeometry(wid - 0.12, 0.62, 1.55), carGlassMat);
      cabGlass.position.set(0, 1.62, 0.58);
      const bedLiner = new THREE.Mesh(new THREE.BoxGeometry(wid - 0.28, 0.14, 2.05), bumperMat);
      bedLiner.position.set(0, 1.12, -1.32);
      const cargo = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.68, 0.95), new THREE.MeshStandardMaterial({ color: 0xa67442, roughness: 0.85 }));
      cargo.position.set(0.2, 1.48, -1.25);
      cg.add(cab, cabGlass, bedLiner, cargo);
    } else {
      const cabLen = isSuv ? 3.05 : 2.25;
      const cabH = isSuv ? 0.95 : 0.78;
      const cabZ = isSuv ? -0.35 : -0.18;
      const cabinGlass = new THREE.Mesh(new THREE.BoxGeometry(wid - 0.24, cabH, cabLen), carGlassMat);
      cabinGlass.position.set(0, 1.15 + cabH / 2, cabZ);
      cabinGlass.castShadow = true;
      const roofCap = new THREE.Mesh(new THREE.BoxGeometry(wid - 0.3, 0.14, cabLen - 0.32), paintMat);
      roofCap.position.set(0, 1.16 + cabH, cabZ);
      cg.add(cabinGlass, roofCap);
      if (kind === 'taxi') {
        const sign = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.24, 0.32), taxiSignMat);
        sign.position.set(0, 1.32 + cabH, cabZ + 0.1);
        cg.add(sign);
      }
    }

    // Side Mirrors, Glowing Headlights (+Z front) & Red Taillights (-Z rear)
    for (const s of [-1, 1]) {
      const mir = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.16), paintMat);
      mir.position.set(s * (wid / 2 + 0.1), 1.24, 0.72);
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.22, 0.08), headlightMat);
      hl.position.set(s * (wid * 0.34), 0.84, len / 2 + 0.03);
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.22, 0.08), taillightMat);
      tl.position.set(s * (wid * 0.34), 0.84, -len / 2 - 0.03);
      cg.add(mir, hl, tl);
    }

    // 4 Spinning Wheels with Tires & Silver Alloy Hubcaps
    const wheels = [];
    const wheelZ = len * 0.31;
    for (const wz of [wheelZ, -wheelZ]) {
      for (const wx of [-(wid / 2 + 0.02), wid / 2 + 0.02]) {
        const wg = new THREE.Group();
        wg.position.set(wx, 0.4, wz);
        const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.28, 14), wheelTireMat);
        tire.rotation.z = Math.PI / 2;
        const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.3, 8), wheelRimMat);
        rim.rotation.z = Math.PI / 2;
        wg.add(tire, rim);
        cg.add(wg);
        wheels.push(wg);
      }
    }

    return { group: cg, wheels };
  }

  // Real-Road Closed Right-Hand-Lane Loops matching the exact street grid in world.js!
  // Streets: Main Blvd z=26, North Ave z=-34, West Ave x=-44, Adoption Ave x=-96, East Ave x=44, Coastal Ave x=96
  const ROAD_LOOPS = [
    // Loop 0: Central Town Outer Loop (Main Blvd Eastbound -> East Ave Northbound -> North Ave Westbound -> West Ave Southbound)
    [
      [-46.1, 28.2], [46.1, 28.2], [46.1, -36.1], [-46.1, -36.1],
    ],
    // Loop 1: Central Town Counter-Loop (Main Blvd Westbound -> West Ave Northbound -> North Ave Eastbound -> East Ave Southbound)
    [
      [41.9, 23.8], [-41.9, 23.8], [-41.9, -31.9], [41.9, -31.9],
    ],
    // Loop 2: Full Grand Boulevard & Coastal-to-Adoption Loop (Clockwise Right-Hand Lanes!)
    [
      [-98.1, 28.2], [98.1, 28.2], [98.1, -36.1], [-98.1, -36.1],
    ],
    // Loop 3: Full Grand Boulevard Counter-Loop (Westbound along Main Blvd right past the Owner's House!)
    [
      [93.9, 23.8], [-93.9, 23.8], [-93.9, -31.9], [93.9, -31.9],
    ],
    // Loop 4: East Coastal Neighborhood Loop (East Ave <-> Coastal Ave)
    [
      [41.9, 28.2], [98.1, 28.2], [98.1, -36.1], [41.9, -36.1],
    ],
    // Loop 5: West Adoption Neighborhood Loop (Adoption Ave <-> West Ave)
    [
      [-98.1, 28.2], [-41.9, 28.2], [-41.9, -36.1], [-98.1, -36.1],
    ],
  ];

  const roadCarSpecs = [
    { loop: 0, startSeg: 0, t: 0.2, speed: 10.5, color: 0xc93b34, kind: 'sedan' },
    { loop: 0, startSeg: 1, t: 0.45, speed: 9.8, color: 0x2e6ba3, kind: 'suv' },
    { loop: 0, startSeg: 2, t: 0.65, speed: 11.2, color: 0xf0be26, kind: 'taxi' },
    { loop: 1, startSeg: 0, t: 0.15, speed: 10.2, color: 0x3b8a54, kind: 'pickup' },
    { loop: 1, startSeg: 2, t: 0.5, speed: 9.6, color: 0xe6e8eb, kind: 'van' },
    { loop: 2, startSeg: 0, t: 0.12, speed: 11.8, color: 0x5d4b9c, kind: 'sedan' },
    { loop: 2, startSeg: 0, t: 0.62, speed: 10.8, color: 0xd96b27, kind: 'suv' },
    { loop: 2, startSeg: 2, t: 0.3, speed: 11.4, color: 0x2b7e8c, kind: 'sedan' },
    { loop: 2, startSeg: 3, t: 0.55, speed: 9.5, color: 0xf2c229, kind: 'taxi' },
    { loop: 3, startSeg: 0, t: 0.25, speed: 11.0, color: 0x8c2e48, kind: 'sedan' },
    { loop: 3, startSeg: 0, t: 0.78, speed: 10.0, color: 0x45637d, kind: 'pickup' },
    { loop: 3, startSeg: 2, t: 0.45, speed: 10.6, color: 0xeff2f5, kind: 'van' },
    { loop: 4, startSeg: 1, t: 0.35, speed: 10.4, color: 0x389488, kind: 'suv' },
    { loop: 5, startSeg: 3, t: 0.5, speed: 9.9, color: 0xc24c38, kind: 'sedan' },
  ];

  const roadCars = [];
  for (const spec of roadCarSpecs) {
    const pts = ROAD_LOOPS[spec.loop];
    const p0 = pts[spec.startSeg % pts.length];
    const p1 = pts[(spec.startSeg + 1) % pts.length];
    const sx = THREE.MathUtils.lerp(p0[0], p1[0], spec.t);
    const sz = THREE.MathUtils.lerp(p0[1], p1[1], spec.t);
    const yaw = Math.atan2(p1[0] - p0[0], p1[1] - p0[1]);
    const built = buildRealisticCar(spec.color, spec.kind);
    built.group.position.set(sx, 0.16, sz);
    built.group.rotation.y = yaw;
    scene.add(built.group);
    const dynCol = { minX: sx - 1.8, maxX: sx + 1.8, minZ: sz - 1.8, maxZ: sz + 1.8, height: 2.2, tag: 'car' };
    colliders.push(dynCol);
    roadCars.push({
      group: built.group,
      wheels: built.wheels,
      pts,
      wpIdx: (spec.startSeg + 1) % pts.length,
      pos: new THREE.Vector3(sx, 0.16, sz),
      yaw,
      baseSpeed: spec.speed,
      curSpeed: spec.speed,
      collider: dynCol,
    });
  }

  // Plus 2 realistic family cars neatly parked in concrete residential driveways!
  for (const pk of [
    { x: 13.5, z: 16.5, yaw: 0, color: 0x35648c, kind: 'suv' },
    { x: -34, z: 13.5, yaw: 0, color: 0xb83c34, kind: 'sedan' },
  ]) {
    const built = buildRealisticCar(pk.color, pk.kind);
    built.group.position.set(pk.x, 0.16, pk.z);
    built.group.rotation.y = pk.yaw;
    scene.add(built.group);
    addBoxCollider(colliders, pk.x - 1.25, pk.x + 1.25, pk.z - 2.35, pk.z + 2.35, 2.2, 'car');
  }

  // 7. INSTANCED BIOME PROPS (HUGE FOREST, SNOW PLACES, DESERT, OCEAN UNDERWATER!)
  const barkTex = createEnvTexture('bark');
  const barkMat = new THREE.MeshStandardMaterial({ map: barkTex, bumpMap: barkTex, bumpScale: 0.14, roughness: 0.92 });
  const pineTex = createEnvTexture('pine_needles');
  const pineGreenMat = new THREE.MeshStandardMaterial({ map: pineTex, bumpMap: pineTex, bumpScale: 0.16, color: 0x3b7a42, roughness: 0.86 });
  const foliageTex = createEnvTexture('foliage');
  const oakGreenMat = new THREE.MeshStandardMaterial({ map: foliageTex, bumpMap: foliageTex, bumpScale: 0.18, color: 0x569a42, roughness: 0.84 });
  const snowPineMat = new THREE.MeshStandardMaterial({ map: pineTex, color: 0xe6f2fa, roughness: 0.8 });
  const cactusMat = new THREE.MeshStandardMaterial({ color: 0x3c7d42, roughness: 0.84 });
  const rockMat = new THREE.MeshStandardMaterial({ map: terrainDetailTex, bumpMap: terrainDetailTex, bumpScale: 0.14, color: 0x797d7f, roughness: 0.92 });
  const redRockMat = new THREE.MeshStandardMaterial({ map: terrainDetailTex, bumpMap: terrainDetailTex, bumpScale: 0.14, color: 0xb55d3c, roughness: 0.9 });
  const iceMat = new THREE.MeshPhysicalMaterial({ color: 0x9ce2ff, roughness: 0.12, metalness: 0.08, clearcoat: 0.95 });

  // Deterministic pseudo-random generator for rich repeatable biome placement
  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const dummy = new THREE.Object3D();

  // --- BIG FOREST TREES (220 towering realistic 3-tier pines & multi-lobe leafy oaks!) ---
  const forestSpots = [];
  for (let i = 0; i < 340 && forestSpots.length < 220; i++) {
    const x = -188 + rand() * 192; // -188..+4
    const z = -188 + rand() * 218; // -188..+30
    // Keep clear of neighborhood, Research Lab campus & streets & sanctuary clearing
    if (x > -52 && z > -26) continue;
    if (x > -48 && x < 35 && z > -142 && z < -34) continue;
    if (Math.hypot(x + 118, z + 128) < 16) continue; // Wild Freedom Sanctuary clearing!
    if (Math.hypot(x + 88, z + 72) < 9) continue; // Forest Key clearing
    forestSpots.push({ x, z, scale: 0.85 + rand() * 0.95, isOak: rand() > 0.58 });
  }

  const pineCount = forestSpots.filter((s) => !s.isOak).length;
  const oakCount = forestSpots.filter((s) => s.isOak).length;

  const pineTrunkInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.28, 0.56, 5.8, 8), barkMat, pineCount);
  const pineCone1Inst = new THREE.InstancedMesh(new THREE.ConeGeometry(2.8, 5.2, 10), pineGreenMat, pineCount);
  const pineCone2Inst = new THREE.InstancedMesh(new THREE.ConeGeometry(2.15, 4.6, 10), pineGreenMat, pineCount);
  const pineCone3Inst = new THREE.InstancedMesh(new THREE.ConeGeometry(1.4, 3.8, 10), pineGreenMat, pineCount);
  pineTrunkInst.castShadow = pineCone1Inst.castShadow = pineCone2Inst.castShadow = pineCone3Inst.castShadow = true;
  pineCone1Inst.receiveShadow = pineCone2Inst.receiveShadow = true;

  const oakTrunkInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.42, 0.74, 5.2, 8), barkMat, oakCount);
  const oakCanopyInst = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(3.0, 2), oakGreenMat, oakCount);
  const oakLobeAInst = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(2.2, 1), oakGreenMat, oakCount);
  const oakLobeBInst = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(2.05, 1), oakGreenMat, oakCount);
  oakTrunkInst.castShadow = oakCanopyInst.castShadow = oakLobeAInst.castShadow = oakLobeBInst.castShadow = true;
  oakCanopyInst.receiveShadow = oakLobeAInst.receiveShadow = oakLobeBInst.receiveShadow = true;

  let pi = 0;
  let oi = 0;
  for (const s of forestSpots) {
    const y = getTerrainHeight(s.x, s.z);
    if (!s.isOak) {
      const rY = rand() * Math.PI * 2;
      dummy.position.set(s.x, y + 2.7 * s.scale, s.z);
      dummy.scale.setScalar(s.scale);
      dummy.rotation.set(0, rY, 0);
      dummy.updateMatrix();
      pineTrunkInst.setMatrixAt(pi, dummy.matrix);

      dummy.position.set(s.x, y + 5.5 * s.scale, s.z);
      dummy.updateMatrix();
      pineCone1Inst.setMatrixAt(pi, dummy.matrix);

      dummy.position.set(s.x, y + 8.3 * s.scale, s.z);
      dummy.rotation.set(0, rY + 0.5, 0);
      dummy.updateMatrix();
      pineCone2Inst.setMatrixAt(pi, dummy.matrix);

      dummy.position.set(s.x, y + 10.8 * s.scale, s.z);
      dummy.rotation.set(0, rY + 1.1, 0);
      dummy.updateMatrix();
      pineCone3Inst.setMatrixAt(pi, dummy.matrix);
      pi++;
    } else {
      const rY = rand() * Math.PI * 2;
      dummy.position.set(s.x, y + 2.4 * s.scale, s.z);
      dummy.scale.setScalar(s.scale);
      dummy.rotation.set(0, rY, 0);
      dummy.updateMatrix();
      oakTrunkInst.setMatrixAt(oi, dummy.matrix);

      dummy.position.set(s.x, y + 6.5 * s.scale, s.z);
      dummy.scale.set(s.scale * 1.12, s.scale * 0.92, s.scale * 1.12);
      dummy.updateMatrix();
      oakCanopyInst.setMatrixAt(oi, dummy.matrix);

      dummy.position.set(s.x + Math.cos(rY) * 1.8 * s.scale, y + 5.6 * s.scale, s.z + Math.sin(rY) * 1.8 * s.scale);
      dummy.scale.set(s.scale * 1.05, s.scale * 0.85, s.scale * 1.0);
      dummy.updateMatrix();
      oakLobeAInst.setMatrixAt(oi, dummy.matrix);

      dummy.position.set(s.x - Math.cos(rY + 0.8) * 1.65 * s.scale, y + 5.9 * s.scale, s.z - Math.sin(rY + 0.8) * 1.65 * s.scale);
      dummy.scale.set(s.scale * 0.98, s.scale * 0.88, s.scale * 1.04);
      dummy.updateMatrix();
      oakLobeBInst.setMatrixAt(oi, dummy.matrix);
      oi++;
    }
    addBoxCollider(colliders, s.x - 0.55 * s.scale, s.x + 0.55 * s.scale, s.z - 0.55 * s.scale, s.z + 0.55 * s.scale, 8, 'tree');
  }
  scene.add(pineTrunkInst, pineCone1Inst, pineCone2Inst, pineCone3Inst, oakTrunkInst, oakCanopyInst, oakLobeAInst, oakLobeBInst);

  // --- SNOW PLACES (Snowy Spruces, Ice Crystals, Snowman, Alpine Cabin!) ---
  const snowSpots = [];
  for (let i = 0; i < 160 && snowSpots.length < 95; i++) {
    const x = 18 + rand() * 145;
    const z = -188 + rand() * 158;
    if (x > getCoastlineX(z) - 16) continue;
    if (x < 35 && z > -142 && z < -62) continue;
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
    if (x < 35 && z > -142 && z < -62) continue;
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
    { id: 'island_palm', label: 'Emerald Island Coconut Idol', biome: 'Emerald Palm Island', x: 312, z: -32, underwater: false },
    { id: 'island_lighthouse', label: 'Lighthouse Beacon Crystal', biome: 'Lighthouse Rock Island', x: 368, z: 162, underwater: false },
    { id: 'island_pirate', label: 'Pirate Gold Doubloon', biome: 'Pirate Treasure Island', x: 518, z: 54, underwater: false },
  ];

  // =========================================================================
  // 10B. 5 REALISTIC SCULPTED 3D OCEAN ISLANDS (Walkable Beaches, Palms,
  //      Rotating 3D Lighthouse, Pirate Treasure Chest, Volcanic Crater & Arctic Igloo!)
  // =========================================================================
  const lighthouseBeams = [];
  const palmTrunkMat = new THREE.MeshStandardMaterial({ color: 0x8a623c, roughness: 0.9 });
  const palmFrondMat = new THREE.MeshStandardMaterial({ color: 0x3b8e3d, roughness: 0.78, side: THREE.DoubleSide });
  const islandRockMat = new THREE.MeshStandardMaterial({ color: 0x6b7075, roughness: 0.92 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xffd53b, emissive: 0x996500, emissiveIntensity: 0.4, metalness: 0.85, roughness: 0.22 });

  function addIslandPalmTree(px, pz, scale = 1.0) {
    const py = getTerrainHeight(px, pz);
    if (py < WATER_LEVEL + 0.18) return;
    const pg = new THREE.Group();
    pg.position.set(px, py - 0.1, pz);
    const lean = ((px * 13 + pz * 7) % 10 - 5) * 0.04;
    const h = 6.2 * scale;
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18 * scale, 0.34 * scale, h, 8), palmTrunkMat);
    trunk.position.y = h / 2;
    trunk.rotation.z = lean;
    trunk.castShadow = true;
    pg.add(trunk);
    const topX = -Math.sin(lean) * h * 0.9;
    const topY = Math.cos(lean) * h;
    for (let f = 0; f < 6; f++) {
      const ang = (f / 6) * Math.PI * 2 + px * 0.1;
      const frond = new THREE.Mesh(new THREE.ConeGeometry(0.85 * scale, 3.8 * scale, 4), palmFrondMat);
      frond.scale.set(0.9, 1.0, 0.16);
      frond.position.set(topX + Math.cos(ang) * 1.55 * scale, topY - 0.2, Math.sin(ang) * 1.55 * scale);
      frond.rotation.z = -Math.PI / 2.4;
      frond.rotation.y = -ang;
      pg.add(frond);
    }
    scene.add(pg);
    addBoxCollider(colliders, px - 0.45, px + 0.45, pz - 0.45, pz + 0.45, h, 'tree');
  }

  for (const isl of OCEAN_ISLANDS) {
    // High-resolution local terrain mesh (28x28) so every island has silky-smooth beaches & slopes!
    const sz = isl.radius * 2.75;
    const iGeo = new THREE.PlaneGeometry(sz, sz, 28, 28);
    iGeo.rotateX(-Math.PI / 2);
    const pAttr = iGeo.attributes.position;
    const cols = new Float32Array(pAttr.count * 3);
    const colTmp = new THREE.Color();
    for (let i = 0; i < pAttr.count; i++) {
      const lx = pAttr.getX(i);
      const lz = pAttr.getZ(i);
      const wx = isl.x + lx;
      const wz = isl.z + lz;
      const wy = getTerrainHeight(wx, wz);
      pAttr.setY(i, wy + 0.04);
      const distC = Math.hypot(lx, lz);
      if (isl.kind === 'glacier') {
        colTmp.setHex(wy < 0.8 ? 0x99d6f0 : 0xeef7fc);
      } else if (isl.kind === 'volcano') {
        if (distC < 12) colTmp.setHex(0xff5a1f);
        else if (wy < 1.2) colTmp.setHex(0xdcc288);
        else colTmp.setHex(0x3a3234);
      } else if (isl.kind === 'lighthouse') {
        if (wy < 1.1) colTmp.setHex(0xe2ca8e);
        else if (wy < 4.5) colTmp.setHex(0x4e8c45);
        else colTmp.setHex(0x6d757a);
      } else {
        // Palm & Pirate islands: golden beach -> lush tropical green interior!
        if (wy < 1.45) colTmp.setHex(0xebd294);
        else colTmp.setHex(0x3d8f40);
      }
      cols[i * 3] = colTmp.r;
      cols[i * 3 + 1] = colTmp.g;
      cols[i * 3 + 2] = colTmp.b;
    }
    iGeo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
    iGeo.computeVertexNormals();
    const islMesh = new THREE.Mesh(
      iGeo,
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0.02 })
    );
    islMesh.position.set(isl.x, 0, isl.z);
    islMesh.receiveShadow = true;
    scene.add(islMesh);

    // Sculpted coastal boulders around island shores
    for (let r = 0; r < 7; r++) {
      const a = r * 0.92 + isl.x * 0.1;
      const rx = isl.x + Math.cos(a) * (isl.radius * 0.82);
      const rz = isl.z + Math.sin(a) * (isl.radius * 0.82);
      const ry = getTerrainHeight(rx, rz);
      const rock = new THREE.Mesh(
        new THREE.DodecahedronGeometry(1.4 + (r % 3) * 0.7, 1),
        isl.kind === 'glacier'
          ? new THREE.MeshStandardMaterial({ color: 0xbde8ff, roughness: 0.25 })
          : islandRockMat
      );
      rock.scale.set(1.25, 0.72, 1.1);
      rock.position.set(rx, ry + 0.35, rz);
      rock.castShadow = true;
      scene.add(rock);
    }

    // Island-Specific Realistic 3D Landmarks!
    if (isl.kind === 'palm') {
      for (let p = 0; p < 12; p++) {
        const a = (p / 12) * Math.PI * 2;
        const rad = 12 + (p % 3) * 10;
        addIslandPalmTree(isl.x + Math.cos(a) * rad, isl.z + Math.sin(a) * rad, 0.9 + (p % 3) * 0.2);
      }
      // Cozy Tropical Tiki Hut + Campfire on Emerald Palm Island
      const hy = getTerrainHeight(isl.x - 6, isl.z + 4);
      const hutGroup = new THREE.Group();
      hutGroup.position.set(isl.x - 6, hy, isl.z + 4);
      for (const [px, pz] of [[-2.4, -2.4], [2.4, -2.4], [-2.4, 2.4], [2.4, 2.4]]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 3.6, 8), palmTrunkMat);
        post.position.set(px, 1.8, pz);
        hutGroup.add(post);
      }
      const thatch = new THREE.Mesh(new THREE.ConeGeometry(4.4, 2.4, 8), new THREE.MeshStandardMaterial({ color: 0xc29b48, roughness: 0.95 }));
      thatch.position.y = 4.6;
      thatch.castShadow = true;
      hutGroup.add(thatch);
      scene.add(hutGroup);
      // Warm beach campfire
      const fy = getTerrainHeight(isl.x + 12, isl.z - 8);
      const flame = new THREE.Mesh(
        new THREE.ConeGeometry(0.55, 1.35, 8),
        new THREE.MeshStandardMaterial({ color: 0xff9b2b, emissive: 0xff4d0a, emissiveIntensity: 1.8 })
      );
      flame.position.set(isl.x + 12, fy + 0.65, isl.z - 8);
      scene.add(flame);
    } else if (isl.kind === 'lighthouse') {
      // Towering Red-and-White Striped 3D Lighthouse with Rotating Beam + Wooden Dock!
      const ly = getTerrainHeight(isl.x, isl.z);
      const lh = new THREE.Group();
      lh.position.set(isl.x, ly - 0.3, isl.z);
      for (let s = 0; s < 5; s++) {
        const seg = new THREE.Mesh(
          new THREE.CylinderGeometry(2.6 - s * 0.28, 2.9 - s * 0.28, 3.4, 16),
          new THREE.MeshStandardMaterial({ color: s % 2 === 0 ? 0xf5f5f2 : 0xc9362b, roughness: 0.65 })
        );
        seg.position.y = 1.7 + s * 3.4;
        seg.castShadow = true;
        lh.add(seg);
      }
      const lanternRoom = new THREE.Mesh(
        new THREE.CylinderGeometry(1.45, 1.45, 2.4, 14),
        new THREE.MeshStandardMaterial({ color: 0xfff5c2, emissive: 0xffe270, emissiveIntensity: 1.4, roughness: 0.15 })
      );
      lanternRoom.position.y = 18.2;
      const lhCap = new THREE.Mesh(new THREE.ConeGeometry(1.85, 2.0, 14), new THREE.MeshStandardMaterial({ color: 0xc9362b, roughness: 0.55 }));
      lhCap.position.y = 20.4;
      const beamPivot = new THREE.Group();
      beamPivot.position.y = 18.2;
      const beamCone = new THREE.Mesh(
        new THREE.ConeGeometry(3.2, 34, 12, 1, true),
        new THREE.MeshBasicMaterial({ color: 0xfff3a8, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false })
      );
      beamCone.rotation.z = Math.PI / 2;
      beamCone.position.x = 17;
      beamPivot.add(beamCone);
      lighthouseBeams.push(beamPivot);
      lh.add(lanternRoom, lhCap, beamPivot);
      scene.add(lh);
      addBoxCollider(colliders, isl.x - 3.0, isl.x + 3.0, isl.z - 3.0, isl.z + 3.0, 20, 'wall');
      // Wooden island pier extending west toward the mainland
      const dock = new THREE.Mesh(new THREE.BoxGeometry(16, 0.35, 3.6), porchMat);
      dock.position.set(isl.x - isl.radius - 4, WATER_LEVEL + 0.55, isl.z);
      scene.add(dock);
      for (let p = 0; p < 5; p++) {
        addIslandPalmTree(isl.x + Math.cos(p * 1.2) * 24, isl.z + Math.sin(p * 1.2) * 24, 0.9);
      }
    } else if (isl.kind === 'pirate') {
      for (let p = 0; p < 10; p++) {
        const a = (p / 10) * Math.PI * 2;
        addIslandPalmTree(isl.x + Math.cos(a) * (16 + (p % 3) * 11), isl.z + Math.sin(a) * (16 + (p % 3) * 11), 1.0);
      }
      // Open Golden Pirate Treasure Chest spilling treasure!
      const cy = getTerrainHeight(isl.x + 4, isl.z + 2);
      const chest = new THREE.Group();
      chest.position.set(isl.x + 4, cy, isl.z + 2);
      const cBase = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.3, 1.5), new THREE.MeshStandardMaterial({ color: 0x6b3f1e, roughness: 0.78 }));
      cBase.position.y = 0.65;
      const cGold = new THREE.Mesh(new THREE.SphereGeometry(0.95, 10, 8), goldMat);
      cGold.scale.set(1.15, 0.45, 0.7);
      cGold.position.y = 1.25;
      const cLid = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.45, 1.5), new THREE.MeshStandardMaterial({ color: 0x5c3418, roughness: 0.75 }));
      cLid.position.set(0, 1.65, -0.7);
      cLid.rotation.x = -0.85;
      chest.add(cBase, cGold, cLid);
      scene.add(chest);
      // Beached wooden pirate rowboat on the western cove
      const by = getTerrainHeight(isl.x - 32, isl.z - 6);
      const boatHull = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.9, 2.2), new THREE.MeshStandardMaterial({ color: 0x734a26, roughness: 0.85 }));
      boatHull.position.set(isl.x - 32, by + 0.42, isl.z - 6);
      boatHull.rotation.y = 0.45;
      scene.add(boatHull);
    } else if (isl.kind === 'volcano') {
      // Glowing molten summit lava pool inside Volcanic Atoll Island!
      const vy = getTerrainHeight(isl.x, isl.z);
      const lavaPool = new THREE.Mesh(
        new THREE.CircleGeometry(10.5, 20),
        new THREE.MeshStandardMaterial({ color: 0xff6a1a, emissive: 0xff3b08, emissiveIntensity: 1.5, roughness: 0.35 })
      );
      lavaPool.rotation.x = -Math.PI / 2;
      lavaPool.position.set(isl.x, vy + 0.55, isl.z);
      scene.add(lavaPool);
      for (let p = 0; p < 7; p++) {
        const a = (p / 7) * Math.PI * 2;
        addIslandPalmTree(isl.x + Math.cos(a) * 34, isl.z + Math.sin(a) * 34, 0.85);
      }
    } else if (isl.kind === 'glacier') {
      // Cozy Arctic Igloo + Crystal Ice Arch on Glacier Iceberg Island!
      const gy = getTerrainHeight(isl.x, isl.z);
      const iglooMat = new THREE.MeshStandardMaterial({ color: 0xeaf6ff, roughness: 0.35 });
      const iglooDome = new THREE.Mesh(new THREE.SphereGeometry(4.2, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), iglooMat);
      iglooDome.position.set(isl.x, gy - 0.1, isl.z);
      const iglooTunnel = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 3.2, 12, 1, false, 0, Math.PI), iglooMat);
      iglooTunnel.rotation.x = Math.PI / 2;
      iglooTunnel.rotation.z = Math.PI / 2;
      iglooTunnel.position.set(isl.x, gy + 0.1, isl.z + 4.0);
      const iceArch = new THREE.Mesh(
        new THREE.TorusGeometry(6.5, 1.25, 10, 20, Math.PI),
        new THREE.MeshStandardMaterial({ color: 0x8adfff, emissive: 0x246b94, emissiveIntensity: 0.35, roughness: 0.18 })
      );
      iceArch.position.set(isl.x - 16, getTerrainHeight(isl.x - 16, isl.z + 8), isl.z + 8);
      scene.add(iglooDome, iglooTunnel, iceArch);
    }
  }

  // =========================================================================
  // 10C. BIG REALISTIC 3D CITY ANIMAL POUND (56m x 46m Facility + 6 Living 3D
  //      Animals Inside Neighboring Kennels + Your Locked Cell + 1-Hit Breakable
  //      Metal Air Vent Grate + Crawl-Through Air Duct Straight to the Big Forest!)
  // =========================================================================
  const poundGroup = new THREE.Group();
  const poundRoof = new THREE.Group();
  scene.add(poundGroup, poundRoof);

  const poundConcMat = new THREE.MeshStandardMaterial({ color: 0xb5b8bc, roughness: 0.88 });
  const poundWallMat = new THREE.MeshStandardMaterial({ color: 0xced2d6, roughness: 0.82 });
  const poundBrickMat = new THREE.MeshStandardMaterial({ map: brickTex, color: 0x7d6558, roughness: 0.86 });
  const poundBarMat = new THREE.MeshStandardMaterial({ color: 0x353c45, metalness: 0.82, roughness: 0.28 });
  const poundDuctMat = new THREE.MeshStandardMaterial({ color: 0x8e9aa6, metalness: 0.72, roughness: 0.34, side: THREE.DoubleSide });
  const poundTrimMat = new THREE.MeshStandardMaterial({ color: 0x264463, roughness: 0.55 });

  // Asphalt Police & Animal-Control Loading Driveway on East side (-112..-94)
  const poundLot = new THREE.Mesh(
    new THREE.BoxGeometry(20, 0.14, 46),
    new THREE.MeshStandardMaterial({ color: 0x3a3f47, roughness: 0.9 })
  );
  poundLot.position.set(-102, 0.08, -85);
  poundLot.receiveShadow = true;
  poundGroup.add(poundLot);

  // Big Concrete Pound Slab Floor (x: -168..-112, z: -108..-62)
  const poundFloor = new THREE.Mesh(new THREE.BoxGeometry(56.4, 0.28, 46.4), poundConcMat);
  poundFloor.position.set(-140, 0.14, -85);
  poundFloor.receiveShadow = true;
  poundGroup.add(poundFloor);

  // Center Concrete Kennel Corridor Strip + Drain Grates
  const corridorFloor = new THREE.Mesh(
    new THREE.BoxGeometry(14, 0.04, 42),
    new THREE.MeshStandardMaterial({ color: 0x9aa0a6, roughness: 0.75 })
  );
  corridorFloor.position.set(-145, 0.29, -85);
  poundGroup.add(corridorFloor);

  function addPoundWall(x1, z1, x2, z2, height = 6.0, mat = poundWallMat, tag = 'pound_wall', colliderH = 14) {
    const len = Math.hypot(x2 - x1, z2 - z1);
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(len, height, 0.55), mat);
    mesh.position.set((x1 + x2) / 2, height / 2 + 0.24, (z1 + z2) / 2);
    mesh.rotation.y = -Math.atan2(z2 - z1, x2 - x1);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    poundGroup.add(mesh);
    addBoxCollider(
      colliders,
      Math.min(x1, x2) - 0.35,
      Math.max(x1, x2) + 0.35,
      Math.min(z1, z2) - 0.35,
      Math.max(z1, z2) + 0.35,
      colliderH,
      tag
    );
  }

  function addPoundBars(x1, z1, x2, z2, height = 4.6, tag = 'pound_wall', colliderH = 14) {
    const len = Math.hypot(x2 - x1, z2 - z1);
    const bars = Math.max(4, Math.floor(len / 0.72));
    for (let i = 0; i <= bars; i++) {
      const t = i / bars;
      const bx = x1 + (x2 - x1) * t;
      const bz = z1 + (z2 - z1) * t;
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, height, 8), poundBarMat);
      bar.position.set(bx, height / 2 + 0.24, bz);
      poundGroup.add(bar);
    }
    const topRail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.22, 0.24), poundBarMat);
    topRail.position.set((x1 + x2) / 2, height + 0.24, (z1 + z2) / 2);
    topRail.rotation.y = -Math.atan2(z2 - z1, x2 - x1);
    poundGroup.add(topRail);
    addBoxCollider(
      colliders,
      Math.min(x1, x2) - 0.3,
      Math.max(x1, x2) + 0.3,
      Math.min(z1, z2) - 0.3,
      Math.max(z1, z2) + 0.3,
      colliderH,
      tag
    );
  }

  // Exterior Municipal Walls (East entrance door gap at z = -88..-81; West vent opening at z = -99.8..-96.2!)
  addPoundWall(-168, -108, -112, -108, 6.2, poundBrickMat);
  addPoundWall(-168, -62, -112, -62, 6.2, poundBrickMat);
  addPoundWall(-112, -108, -112, -88, 6.2, poundBrickMat);
  addPoundWall(-112, -81, -112, -62, 6.2, poundBrickMat);
  // West Exterior Wall with Vent Tunnel Portal at z = -99.8 .. -96.2!
  addPoundWall(-168, -108, -168, -99.8, 6.2, poundBrickMat);
  addPoundWall(-168, -96.2, -168, -62, 6.2, poundBrickMat);
  const westVentHeader = new THREE.Mesh(new THREE.BoxGeometry(0.6, 3.6, 4.0), poundBrickMat);
  westVentHeader.position.set(-168, 4.6, -98);
  poundGroup.add(westVentHeader);

  // Readable "CITY ANIMAL POUND & CONTROL" Roof Banner facing East Driveway!
  const poundSignTex = createSignTexture(
    'CITY ANIMAL POUND & CONTROL',
    'MUNICIPAL HOLDING FACILITY · POLICE INTAKE',
    '#1f3a56',
    '#ffe478'
  );
  const poundBanner = new THREE.Mesh(
    new THREE.BoxGeometry(0.65, 2.8, 22),
    new THREE.MeshStandardMaterial({ map: poundSignTex, roughness: 0.42 })
  );
  poundBanner.position.set(-111.5, 7.2, -85);
  poundGroup.add(poundBanner);

  // Smart Pound Cutaway Roof (hides cleanly when inside the Pound!)
  const pRoofSlab = new THREE.Mesh(
    new THREE.BoxGeometry(57.4, 0.55, 47.4),
    new THREE.MeshStandardMaterial({ color: 0x454f59, roughness: 0.84 })
  );
  pRoofSlab.position.set(-140, 6.5, -85);
  poundRoof.add(pRoofSlab);

  // Reception Desk, Intake Monitors & Medical Bench on East Lobby (-128..-114)
  const poundDesk = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.35, 11.5), poundTrimMat);
  poundDesk.position.set(-121, 0.92, -93);
  poundGroup.add(poundDesk);
  const poundMonitor = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.72, 1.25),
    new THREE.MeshStandardMaterial({ color: 0x1a2836, emissive: 0x55c4ff, emissiveIntensity: 0.55 })
  );
  poundMonitor.position.set(-121.6, 1.98, -93);
  poundGroup.add(poundMonitor);
  const vetExamTable = new THREE.Mesh(
    new THREE.BoxGeometry(3.4, 1.05, 1.9),
    new THREE.MeshStandardMaterial({ color: 0xd9e3eb, metalness: 0.65, roughness: 0.25 })
  );
  vetExamTable.position.set(-122, 0.78, -70);
  poundGroup.add(vetExamTable);

  // YOUR LOCKED POUND HOLDING CELL (x: -165..-153, z: -104..-92)
  // Solid concrete North/South walls + Unbreakable Steel Bars on East corridor wall!
  addPoundWall(-165, -104, -153, -104, 4.8, poundWallMat);
  addPoundWall(-165, -92, -153, -92, 4.8, poundWallMat);
  addPoundBars(-153, -104, -153, -92, 4.8); // Locked steel front cell bars!
  // West cell wall leaves exact gap for the 1-Hit Breakable Air Vent at z = -99.8..-96.2
  addPoundWall(-165, -104, -165, -99.8, 4.8, poundWallMat);
  addPoundWall(-165, -96.2, -165, -92, 4.8, poundWallMat);

  // Metal water bowl & grey mat inside your Pound cell
  const cellMat = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.08, 1.9), new THREE.MeshStandardMaterial({ color: 0x6c757d, roughness: 0.95 }));
  cellMat.position.set(-158, 0.31, -95.5);
  poundGroup.add(cellMat);

  // 1-HIT BREAKABLE METAL AIR VENT GRATE (The ONLY way to escape the Pound!)
  const ventGrateGroup = new THREE.Group();
  ventGrateGroup.position.set(POUND_BOUNDS.ventX, 1.32, POUND_BOUNDS.ventZ);
  const ventFrame = new THREE.Mesh(new THREE.BoxGeometry(0.45, 2.1, 3.6), poundBarMat);
  ventGrateGroup.add(ventFrame);
  for (let s = -4; s <= 4; s++) {
    const slat = new THREE.Mesh(
      new THREE.BoxGeometry(0.52, 0.12, 3.3),
      new THREE.MeshStandardMaterial({ color: 0xc2ccd6, metalness: 0.78, roughness: 0.28 })
    );
    slat.position.y = s * 0.2;
    slat.rotation.z = 0.25;
    ventGrateGroup.add(slat);
  }
  const ventSignTex = createSignTexture('AIR VENT', 'HIT ONCE (F) TO BREAK & CRAWL TO FOREST!', '#8a2d1b', '#fff0a6');
  const ventSign = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.95, 3.2),
    new THREE.MeshStandardMaterial({ map: ventSignTex, roughness: 0.45 })
  );
  ventSign.position.set(0.32, 1.65, 0);
  ventGrateGroup.add(ventSign);
  poundGroup.add(ventGrateGroup);

  const poundVentCollider = {
    minX: POUND_BOUNDS.ventX - 0.45,
    maxX: POUND_BOUNDS.ventX + 0.45,
    minZ: POUND_BOUNDS.ventZ - 1.9,
    maxZ: POUND_BOUNDS.ventZ + 1.9,
    height: 14,
    tag: 'pound_wall',
  };
  colliders.push(poundVentCollider);

  let poundVentBroken = false;
  function setPoundVentBroken(broken) {
    poundVentBroken = !!broken;
    ventGrateGroup.visible = !poundVentBroken;
    poundVentCollider.height = poundVentBroken ? -10 : 14;
  }

  // GALVANIZED METAL CRAWL-THROUGH AIR DUCT TUNNEL (x: -165..-183, z: -99.8..-96.2) -> STRAIGHT TO BIG FOREST!
  const ductFloor = new THREE.Mesh(new THREE.BoxGeometry(18.5, 0.16, 3.6), poundDuctMat);
  ductFloor.position.set(-174.2, 0.26, -98);
  const ductTop = new THREE.Mesh(new THREE.BoxGeometry(18.5, 0.16, 3.6), poundDuctMat);
  ductTop.position.set(-174.2, 2.55, -98);
  const ductWallN = new THREE.Mesh(new THREE.BoxGeometry(18.5, 2.35, 0.18), poundDuctMat);
  ductWallN.position.set(-174.2, 1.4, -99.85);
  const ductWallS = new THREE.Mesh(new THREE.BoxGeometry(18.5, 2.35, 0.18), poundDuctMat);
  ductWallS.position.set(-174.2, 1.4, -96.15);
  poundGroup.add(ductFloor, ductTop, ductWallN, ductWallS);
  addBoxCollider(colliders, -183, -165, -100.1, -99.6, 3.2, 'pound_wall');
  addBoxCollider(colliders, -183, -165, -96.4, -95.9, 3.2, 'pound_wall');
  // Glowing green guide strips inside the vent duct leading straight into the Big Forest!
  for (let vx = -167; vx >= -181; vx -= 3.5) {
    const strip = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 0.06, 0.45),
      new THREE.MeshStandardMaterial({ color: 0x6bff9e, emissive: 0x26d96a, emissiveIntensity: 1.1 })
    );
    strip.position.set(vx, 0.36, -98);
    poundGroup.add(strip);
  }

  // 6 NEIGHBORING STEEL-BAR POUND KENNELS WITH LIVING ANIMATED 3D ANIMALS INSIDE!
  const poundAnimals = [];
  const poundOccupants = [
    { id: 'dog', name: 'Golden Retriever', minX: -165, maxX: -153, minZ: -91, maxZ: -80, barX: -153 },
    { id: 'cat', name: 'Tabby Cat', minX: -165, maxX: -153, minZ: -79, maxZ: -68, barX: -153 },
    { id: 'fox', name: 'Red Fox', minX: -138, maxX: -126, minZ: -104, maxZ: -93, barX: -138 },
    { id: 'raccoon', name: 'Bandit Raccoon', minX: -138, maxX: -126, minZ: -92, maxZ: -81, barX: -138 },
    { id: 'rabbit', name: 'Arctic Rabbit', minX: -138, maxX: -126, minZ: -80, maxZ: -69, barX: -138 },
    { id: 'wolf', name: 'Timber Wolf', minX: -152, maxX: -140, minZ: -74, maxZ: -63, barZ: -74 },
  ];
  poundOccupants.forEach((occ, idx) => {
    addPoundWall(occ.minX, occ.minZ, occ.maxX, occ.minZ, 4.4, poundWallMat, 'pound_wall', 5);
    addPoundWall(occ.minX, occ.maxZ, occ.maxX, occ.maxZ, 4.4, poundWallMat, 'pound_wall', 5);
    if (occ.barX === occ.maxX) {
      addPoundBars(occ.maxX, occ.minZ, occ.maxX, occ.maxZ, 4.4, 'pound_wall', 5);
    } else if (occ.barX === occ.minX) {
      addPoundBars(occ.minX, occ.minZ, occ.minX, occ.maxZ, 4.4, 'pound_wall', 5);
      addPoundWall(occ.maxX, occ.minZ, occ.maxX, occ.maxZ, 4.4, poundWallMat, 'pound_wall', 5);
    } else {
      addPoundBars(occ.minX, occ.minZ, occ.maxX, occ.minZ, 4.4, 'pound_wall', 5);
    }
    const cx = (occ.minX + occ.maxX) / 2;
    const cz = (occ.minZ + occ.maxZ) / 2;
    const pBed = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 1.05, 0.16, 14),
      new THREE.MeshStandardMaterial({ color: idx % 2 === 0 ? 0x5c7f99 : 0xa3684c, roughness: 0.92 })
    );
    pBed.position.set(cx, 0.34, cz - 1.5);
    const pBowl = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.34, 0.14, 10),
      new THREE.MeshStandardMaterial({ color: 0xc2ccd6, metalness: 0.7, roughness: 0.25 })
    );
    pBowl.position.set(cx + 1.8, 0.34, cz + 1.6);
    poundGroup.add(pBed, pBowl);

    const rig = buildAnimalModel(occ.id);
    rig.root.position.set(cx, 0.3, cz);
    poundGroup.add(rig.root);
    poundAnimals.push({
      id: occ.id,
      rig,
      cx,
      cz,
      rx: (occ.maxX - occ.minX) * 0.26,
      rz: (occ.maxZ - occ.minZ) * 0.26,
      phase: idx * 1.35,
    });
  });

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

  // =========================================================================
  // REAL-LIFE LIVING NATURE LAYER (Instanced 3D Grass Blades, Soaring Sky Birds,
  // Fluttering Garden Butterflies, Fireflies & Biome-Adaptive Atmospheric Motes!)
  // =========================================================================

  // 1) 2,400 GPU Wind-Swaying Instanced 3D Grass Blades around House Yard, Meadows, Forest Edge & Adoption Park (1 draw call!)
  const grassBladeGeo = new THREE.ConeGeometry(0.11, 0.58, 3);
  grassBladeGeo.translate(0, 0.29, 0);
  const grassWindUniforms = { uWindTime: { value: 0 } };
  const grassBladeMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.85,
    metalness: 0.0,
  });
  grassBladeMat.onBeforeCompile = (shader) => {
    shader.uniforms.uWindTime = grassWindUniforms.uWindTime;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uWindTime;')
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         vec4 instWorld = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
         float bend = smoothstep(0.0, 0.58, position.y);
         float gust = sin(uWindTime * 2.1 + instWorld.x * 0.16 + instWorld.z * 0.12) * 0.15 +
                      cos(uWindTime * 3.4 - instWorld.z * 0.24) * 0.06;
         transformed.x += gust * bend * bend;
         transformed.z += gust * 0.55 * bend * bend;`
      );
  };
  const grassPlacements = [];
  const grassColorPalette = [0x4c8f38, 0x5da342, 0x3e7d2f, 0x6ab349, 0x7cb853, 0x458034];
  for (let i = 0; i < 3200; i++) {
    const ang = i * 2.3999632;
    const rad = 18 + Math.sqrt(i / 3200) * 205;
    const gx = Math.cos(ang) * rad + Math.sin(i * 1.7) * 6;
    const gz = Math.sin(ang) * rad + Math.cos(i * 1.3) * 6;
    if (isInsideHouse(gx, gz)) continue;
    if (gx > -26 && gx < 26 && gz > -20 && gz < 28 && Math.abs(gx) < 22 && gz > 14) continue; // front road/driveway
    if (gx > -15 && gx < 60 && gz > 50 && gz < 156) continue; // zoo courtyard
    if (gx > -142 && gx < -58 && gz > 40 && gz < 108) continue; // adoption building
    if (gx > -172 && gx < -108 && gz > -112 && gz < -58) continue; // pound building
    if (gx > getCoastlineX(gz) - 10) continue; // stay off ocean beach
    const b = getBiomeAt(gx, gz);
    if (b === 'snow' || b === 'desert' || b === 'volcano' || b === 'crystal' || b.startsWith('ocean')) continue;
    const gy = getTerrainHeight(gx, gz);
    if (gy < WATER_LEVEL + 0.15) continue;
    grassPlacements.push({
      x: gx,
      y: gy,
      z: gz,
      rotY: (i * 1.618) % (Math.PI * 2),
      sx: 0.75 + (i % 5) * 0.14,
      sy: 0.65 + (i % 7) * 0.15,
      color: grassColorPalette[i % grassColorPalette.length],
    });
    if (grassPlacements.length >= 2400) break;
  }
  const grassInstanced = new THREE.InstancedMesh(grassBladeGeo, grassBladeMat, grassPlacements.length);
  grassInstanced.receiveShadow = true;
  const gDummy = new THREE.Object3D();
  const gCol = new THREE.Color();
  for (let i = 0; i < grassPlacements.length; i++) {
    const gp = grassPlacements[i];
    gDummy.position.set(gp.x, gp.y, gp.z);
    gDummy.rotation.set((i % 3 - 1) * 0.14, gp.rotY, ((i * 7) % 3 - 1) * 0.12);
    gDummy.scale.set(gp.sx, gp.sy, gp.sx);
    gDummy.updateMatrix();
    grassInstanced.setMatrixAt(i, gDummy.matrix);
    gCol.setHex(gp.color);
    grassInstanced.setColorAt(i, gCol);
  }
  grassInstanced.instanceMatrix.needsUpdate = true;
  if (grassInstanced.instanceColor) grassInstanced.instanceColor.needsUpdate = true;
  scene.add(grassInstanced);

  // 2) 14 Soaring Wild Sky Birds gliding in natural thermal circles overhead
  const skyBirds = [];
  const birdBodyMat = new THREE.MeshStandardMaterial({ color: 0x383d42, roughness: 0.78 });
  const birdWingMat = new THREE.MeshStandardMaterial({ color: 0x262a2e, roughness: 0.82, side: THREE.DoubleSide });
  const birdBodyGeo = new THREE.SphereGeometry(0.24, 6, 5);
  birdBodyGeo.scale(0.8, 0.7, 2.2);
  const birdWingGeo = new THREE.BoxGeometry(1.15, 0.05, 0.42);
  birdWingGeo.translate(0.56, 0, 0);
  for (let i = 0; i < 14; i++) {
    const bg = new THREE.Group();
    const body = new THREE.Mesh(birdBodyGeo, birdBodyMat);
    const wingL = new THREE.Mesh(birdWingGeo, birdWingMat);
    wingL.scale.x = -1;
    const wingR = new THREE.Mesh(birdWingGeo, birdWingMat);
    bg.add(body, wingL, wingR);
    scene.add(bg);
    skyBirds.push({
      group: bg,
      wingL,
      wingR,
      cx: (i % 5 - 2) * 85,
      cz: (Math.floor(i / 5) - 1) * 90,
      radius: 28 + (i % 4) * 18,
      altitude: 28 + (i % 5) * 7.5,
      speed: 0.22 + (i % 4) * 0.05,
      phase: i * 1.15,
    });
  }

  // 3) 24 Fluttering Real-Life 3D Butterflies around the House Yard, Flowers & Meadows
  const butterflies = [];
  const bfColors = [0xffa62b, 0xffe066, 0x70d6ff, 0xff70a6, 0xf7f7ff, 0xc77dff];
  const bfWingGeo = new THREE.PlaneGeometry(0.26, 0.22);
  bfWingGeo.translate(0.13, 0, 0);
  for (let i = 0; i < 24; i++) {
    const bfg = new THREE.Group();
    const mat = new THREE.MeshBasicMaterial({ color: bfColors[i % bfColors.length], side: THREE.DoubleSide });
    const wL = new THREE.Mesh(bfWingGeo, mat);
    wL.scale.x = -1;
    const wR = new THREE.Mesh(bfWingGeo, mat);
    bfg.add(wL, wR);
    const ang = (i / 24) * Math.PI * 2;
    const rad = 16 + (i % 6) * 11;
    const cx = Math.cos(ang) * rad;
    const cz = Math.sin(ang) * rad;
    scene.add(bfg);
    butterflies.push({
      group: bfg,
      wL,
      wR,
      cx,
      cz,
      radius: 3.5 + (i % 4) * 1.8,
      baseY: Math.max(0.8, getTerrainHeight(cx, cz) + 1.15 + (i % 3) * 0.45),
      phase: i * 0.9,
      speed: 0.8 + (i % 4) * 0.22,
    });
  }

  // 4) Real-Life Biome Atmospheric Motes (Golden Sun Pollen by Day, Glowing Fireflies at Night, Sakura Petals, Desert Dust, Volcano Embers, Underwater Plankton!)
  const moteCount = 120;
  const motePos = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    motePos[i * 3] = (Math.random() - 0.5) * 48;
    motePos[i * 3 + 1] = 0.4 + Math.random() * 11;
    motePos[i * 3 + 2] = (Math.random() - 0.5) * 48;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  const moteMat = new THREE.PointsMaterial({
    color: 0xfff2b2,
    size: 0.22,
    transparent: true,
    opacity: 0.52,
    depthWrite: false,
  });
  const ambientMotes = new THREE.Points(moteGeo, moteMat);
  scene.add(ambientMotes);

  // =========================================================================
  // 15. BIG REALISTIC WHITE-AND-BLUE BIO-RESEARCH LABORATORY (70m x 64m)
  // Pure white architectural panels, glowing blue horizontal strips, glass observation bays,
  // 5 other living 3D animals being studied, 10 white-coat lab scientists with clipboards,
  // realistic microscopes/test tubes/monitors, and a breakable Air Vent -> Internal Lab Tunnel!
  // =========================================================================
  const labGroup = new THREE.Group();
  const labRoofGroup = new THREE.Group();
  scene.add(labGroup, labRoofGroup);

  const labWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf4f8fc, roughness: 0.34, metalness: 0.08 });
  const labFloorMat = new THREE.MeshStandardMaterial({ color: 0xeaf1f7, roughness: 0.24, metalness: 0.1 });
  const labBlueStripMat = new THREE.MeshStandardMaterial({
    color: 0x1e88ff,
    emissive: 0x1064e0,
    emissiveIntensity: 0.72,
    roughness: 0.25,
    metalness: 0.22,
  });
  const labDarkSteelMat = new THREE.MeshStandardMaterial({ color: 0x455669, metalness: 0.72, roughness: 0.3 });
  const labDuctMat = new THREE.MeshStandardMaterial({ color: 0x9aa8b5, metalness: 0.68, roughness: 0.36 });
  const labGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xcceeff,
    roughness: 0.06,
    metalness: 0.08,
    transparent: true,
    opacity: 0.34,
    clearcoat: 1.0,
  });

  // Clean asphalt Lab Access Driveway connecting North Ave (z = -34) to the Research Lab Entrance (z = -70)
  const labDriveway = new THREE.Mesh(new THREE.BoxGeometry(12.5, 0.18, 36.5), roadMat);
  labDriveway.position.set(-7, 0.08, -52);
  labDriveway.receiveShadow = true;
  labGroup.add(labDriveway);
  for (const sx of [-13.6, -0.4]) {
    const curb = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.22, 36.5), labWhiteMat);
    curb.position.set(sx, 0.11, -52);
    labGroup.add(curb);
  }

  // Sterile White Concrete Campus Apron & Tiled Interior Lab Floor
  const labW = LAB_BOUNDS.maxX - LAB_BOUNDS.minX; // 70
  const labD = LAB_BOUNDS.maxZ - LAB_BOUNDS.minZ; // 64
  const labCX = (LAB_BOUNDS.minX + LAB_BOUNDS.maxX) / 2; // -7
  const labCZ = (LAB_BOUNDS.minZ + LAB_BOUNDS.maxZ) / 2; // -102

  const labApron = new THREE.Mesh(new THREE.BoxGeometry(labW + 8, 0.24, labD + 8), sidewalkMat);
  labApron.position.set(labCX, 0.12, labCZ);
  labApron.receiveShadow = true;
  labGroup.add(labApron);

  const labFloor = new THREE.Mesh(new THREE.BoxGeometry(labW, 0.28, labD), labFloorMat);
  labFloor.position.set(labCX, 0.18, labCZ);
  labFloor.receiveShadow = true;
  labGroup.add(labFloor);

  // Crisp Blue Hallway Guiding Strips painted along the sterile white lab floor!
  for (const [bx, bz, bw, bd] of [
    [-7, -96, 56, 0.72],
    [-7, -76, 56, 0.72],
    [-14, -98, 0.72, 46],
    [12, -98, 0.72, 46],
  ]) {
    const fStrip = new THREE.Mesh(new THREE.BoxGeometry(bw, 0.04, bd), labBlueStripMat);
    fStrip.position.set(bx, 0.33, bz);
    labGroup.add(fStrip);
  }

  // Helper to build gleaming White Lab Walls with signature dual Blue Horizontal Strips + solid colliders!
  function addLabWall(x1, z1, x2, z2, height = 6.8, isGlass = false, blueStrips = true, tag = 'lab_wall') {
    const len = Math.hypot(x2 - x1, z2 - z1);
    const cx = (x1 + x2) / 2;
    const cz = (z1 + z2) / 2;
    const rotY = -Math.atan2(z2 - z1, x2 - x1);
    const thickness = isGlass ? 0.28 : 0.62;
    const wall = new THREE.Mesh(new THREE.BoxGeometry(len, height, thickness), isGlass ? labGlassMat : labWhiteMat);
    wall.position.set(cx, height / 2 + 0.25, cz);
    wall.rotation.y = rotY;
    wall.castShadow = !isGlass;
    wall.receiveShadow = true;
    labGroup.add(wall);

    if (blueStrips) {
      for (const sy of [1.25, height - 0.62]) {
        const strip = new THREE.Mesh(new THREE.BoxGeometry(len + 0.08, isGlass ? 0.16 : 0.42, thickness + 0.1), labBlueStripMat);
        strip.position.set(cx, sy + 0.25, cz);
        strip.rotation.y = rotY;
        labGroup.add(strip);
      }
    }
    if (isGlass) {
      const cap = new THREE.Mesh(new THREE.BoxGeometry(len + 0.1, 0.24, thickness + 0.12), labDarkSteelMat);
      cap.position.set(cx, height + 0.25, cz);
      cap.rotation.y = rotY;
      labGroup.add(cap);
    }
    addBoxCollider(
      colliders,
      Math.min(x1, x2) - 0.36,
      Math.max(x1, x2) + 0.36,
      Math.min(z1, z2) - 0.36,
      Math.max(z1, z2) + 0.36,
      height + 0.6,
      tag
    );
  }

  // Outer Perimeter Walls (Big White Building with Blue Strips!)
  // South Entrance Wall (z = -70) with wide glass sliding doors (locked from inside bay, openable entrance lobby)
  addLabWall(-42, -70, -13, -70, 7.2, false, true);
  addLabWall(-1, -70, 28, -70, 7.2, false, true);
  // Glass entrance transom & blue-striped clinical canopy
  const labCanopy = new THREE.Mesh(new THREE.BoxGeometry(16, 0.42, 4.6), labWhiteMat);
  labCanopy.position.set(-7, 5.4, -67.8);
  labCanopy.castShadow = true;
  const labCanopyStrip = new THREE.Mesh(new THREE.BoxGeometry(16.2, 0.22, 4.72), labBlueStripMat);
  labCanopyStrip.position.set(-7, 5.64, -67.8);
  labGroup.add(labCanopy, labCanopyStrip);

  const labSignTex = createSignTexture('APEX BIO-RESEARCH LAB', 'SPECIMEN OBSERVATION · AUTHORIZED PERSONNEL', '#f4f9ff', '#0b5fd6');
  const labFrontSign = new THREE.Mesh(
    new THREE.BoxGeometry(14.5, 2.1, 0.35),
    new THREE.MeshStandardMaterial({ map: labSignTex, roughness: 0.32 })
  );
  labFrontSign.position.set(-7, 6.75, -69.5);
  labGroup.add(labFrontSign);

  // West Wall (x = -42) & North Wall (z = -134)
  addLabWall(-42, -134, -42, -70, 7.2, false, true);
  addLabWall(-42, -134, 28, -134, 7.2, false, true);
  // East Wall (x = +28) — with openable Exterior Vent #2 Duct gap at z = -131.2 .. -126.8!
  addLabWall(28, -134, 28, -131.2, 7.2, false, true);
  addLabWall(28, -126.8, 28, -70, 7.2, false, true);

  // Cutaway White-and-Blue Roof with Rooftop HVAC Chillers, Satellite Dish & Skylights (auto-hides when inside!)
  const labRoofSlab = new THREE.Mesh(new THREE.BoxGeometry(labW + 1.4, 0.55, labD + 1.4), labWhiteMat);
  labRoofSlab.position.set(labCX, 7.65, labCZ);
  labRoofSlab.castShadow = true;
  const labRoofTrim = new THREE.Mesh(new THREE.BoxGeometry(labW + 1.7, 0.32, labD + 1.7), labBlueStripMat);
  labRoofTrim.position.set(labCX, 7.42, labCZ);
  labRoofGroup.add(labRoofSlab, labRoofTrim);
  for (const [hx, hz] of [[-26, -86], [10, -86], [-18, -114], [14, -114]]) {
    const hvac = new THREE.Mesh(new THREE.BoxGeometry(6.5, 2.2, 4.6), labDuctMat);
    hvac.position.set(hx, 8.95, hz);
    hvac.castShadow = true;
    const hvacStrip = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.25, 4.7), labBlueStripMat);
    hvacStrip.position.set(hx, 9.7, hz);
    labRoofGroup.add(hvac, hvacStrip);
  }

  // Cool Clinical Interior Lighting inside the Lab
  const labLightA = new THREE.PointLight(0xd8efff, 1.8, 52, 1.4);
  labLightA.position.set(-24, 6.2, -110);
  const labLightB = new THREE.PointLight(0xd8efff, 1.8, 52, 1.4);
  labLightB.position.set(8, 6.2, -98);
  labGroup.add(labLightA, labLightB);

  // === YOUR GLASS BIO-CONTAINMENT OBSERVATION BAY (x: -36..-18, z: -124..-104) ===
  // West wall (-36) solid white/blue, East (-18) & South (-104) clear observation glass so scientists study you!
  addLabWall(-36, -124, -36, -104, 5.8, false, true);
  addLabWall(-18, -124, -18, -104, 5.8, true, true);
  addLabWall(-36, -104, -18, -104, 5.8, true, true);
  // North wall of your bay (z = -124) with Breakable Air Vent #1 gap at x = -29.2 .. -24.8!
  addLabWall(-36, -124, -29.2, -124, 5.8, false, true);
  addLabWall(-24.8, -124, -18, -124, 5.8, false, true);

  // Inside your bay: Clinical Observation Pad, Stainless Water Bowl & Glowing ECG Vital Monitor Screen!
  const bayPad = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.3, 0.16, 20), new THREE.MeshStandardMaterial({ color: 0xd0e7f7, roughness: 0.6 }));
  bayPad.position.set(-27, 0.36, -114);
  const bayRing = new THREE.Mesh(new THREE.TorusGeometry(2.25, 0.08, 8, 28), labBlueStripMat);
  bayRing.rotation.x = Math.PI / 2;
  bayRing.position.set(-27, 0.38, -114);
  const ecgTex = createSignTexture('VITALS · SPECIMEN #01', 'BPM 88 · SCANNING · TAG ACTIVE', '#0a1f36', '#4ef7ff');
  const ecgScreen = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.7, 0.16), new THREE.MeshStandardMaterial({ map: ecgTex, emissive: 0x165e8a, emissiveIntensity: 0.55 }));
  ecgScreen.position.set(-35.4, 3.1, -114);
  ecgScreen.rotation.y = Math.PI / 2;
  labGroup.add(bayPad, bayRing, ecgScreen);

  // === INTERNAL CRAWLABLE 3D LAB VENTILATION TUNNEL (x: -32..28, z: -133.5..-124.5) ===
  // Runs RIGHT INSIDE the North service wing of the Lab from your bay all the way East to the exit grate!
  const labTunnelFloor = new THREE.Mesh(new THREE.BoxGeometry(61, 0.2, 8.6), labDuctMat);
  labTunnelFloor.position.set(-2, 0.36, -129);
  labTunnelFloor.receiveShadow = true;
  labGroup.add(labTunnelFloor);
  // South duct separation wall dividing the Tunnel (z: -134..-124.5) from the Main Lab floor (z: -124..-70)
  addLabWall(-18, -124.5, 28, -124.5, 5.2, false, true);
  // Glowing blue LED guide strips & ribbed metal arches inside the Vent Tunnel!
  for (let tx = -28; tx <= 24; tx += 6.5) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(3.6, 0.14, 8, 16, Math.PI), labDarkSteelMat);
    rib.position.set(tx, 0.4, -129);
    rib.rotation.y = Math.PI / 2;
    const led = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.12, 0.18), labBlueStripMat);
    led.position.set(tx, 3.4, -129);
    labGroup.add(rib, led);
  }
  // Spinning 3D Ventilation Exhaust Fan inside the Lab Tunnel!
  const labTunnelFan = new THREE.Group();
  labTunnelFan.position.set(2, 2.9, -133.3);
  for (let fb = 0; fb < 4; fb++) {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.85, 0.08), labDarkSteelMat);
    blade.rotation.z = (fb * Math.PI) / 2;
    labTunnelFan.add(blade);
  }
  labGroup.add(labTunnelFan);

  // Breakable Metal Air Vent Grate #1 (Inside Your Containment Bay -> Opens into the Lab Vent Tunnel!)
  const labVent1Group = new THREE.Group();
  labVent1Group.position.set(LAB_BOUNDS.vent1X, 1.55, LAB_BOUNDS.vent1Z);
  const vFrame1 = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.7, 0.34), labDarkSteelMat);
  labVent1Group.add(vFrame1);
  for (let slat = -0.9; slat <= 0.9; slat += 0.36) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.12, 0.42), new THREE.MeshStandardMaterial({ color: 0x7ef2ff, emissive: 0x1680b8, emissiveIntensity: 0.45, metalness: 0.75, roughness: 0.25 }));
    bar.position.y = slat;
    labVent1Group.add(bar);
  }
  const vSignTex1 = createSignTexture('AIR VENT · HIT (F)', 'BREAK TO ENTER LAB TUNNEL', '#163047', '#7ef7ff');
  const vSign1 = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.72, 0.1), new THREE.MeshStandardMaterial({ map: vSignTex1, roughness: 0.4 }));
  vSign1.position.set(0, 1.8, 0.24);
  labVent1Group.add(vSign1);
  labGroup.add(labVent1Group);

  const labVent1Collider = {
    minX: LAB_BOUNDS.vent1X - 2.35,
    maxX: LAB_BOUNDS.vent1X + 2.35,
    minZ: LAB_BOUNDS.vent1Z - 0.55,
    maxZ: LAB_BOUNDS.vent1Z + 0.55,
    height: 6.2,
    tag: 'lab_wall',
  };
  colliders.push(labVent1Collider);

  // Breakable Metal Air Vent Grate #2 (East End of Lab Vent Tunnel -> Blasts Open Straight Outside!)
  const labVent2Group = new THREE.Group();
  labVent2Group.position.set(LAB_BOUNDS.vent2X, 1.55, LAB_BOUNDS.vent2Z);
  labVent2Group.rotation.y = Math.PI / 2;
  const vFrame2 = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.7, 0.34), labDarkSteelMat);
  labVent2Group.add(vFrame2);
  for (let slat = -0.9; slat <= 0.9; slat += 0.36) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.12, 0.42), new THREE.MeshStandardMaterial({ color: 0xffe066, emissive: 0xb87616, emissiveIntensity: 0.5, metalness: 0.75, roughness: 0.25 }));
    bar.position.y = slat;
    labVent2Group.add(bar);
  }
  const vSignTex2 = createSignTexture('EXIT VENT · HIT (F)', 'BREAK TO ESCAPE LAB!', '#2b2414', '#ffe57f');
  const vSign2 = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.72, 0.1), new THREE.MeshStandardMaterial({ map: vSignTex2, roughness: 0.4 }));
  vSign2.position.set(0, 1.8, -0.24);
  vSign2.rotation.y = Math.PI;
  labVent2Group.add(vSign2);
  labGroup.add(labVent2Group);

  const labVent2Collider = {
    minX: LAB_BOUNDS.vent2X - 0.55,
    maxX: LAB_BOUNDS.vent2X + 0.55,
    minZ: LAB_BOUNDS.vent2Z - 2.35,
    maxZ: LAB_BOUNDS.vent2Z + 2.35,
    height: 6.2,
    tag: 'lab_wall',
  };
  colliders.push(labVent2Collider);

  let labVent1Broken = false;
  let labVent2Broken = false;
  function setLabVent1Broken(broken) {
    labVent1Broken = !!broken;
    labVent1Group.visible = !labVent1Broken;
    labVent1Collider.height = labVent1Broken ? -10 : 6.2;
    if (!labVent1Broken) labVent1Group.rotation.set(0, 0, 0);
  }
  function setLabVent2Broken(broken) {
    labVent2Broken = !!broken;
    labVent2Group.visible = !labVent2Broken;
    labVent2Collider.height = labVent2Broken ? -10 : 6.2;
    if (!labVent2Broken) labVent2Group.rotation.set(0, Math.PI / 2, 0);
  }
  function setLabVent1Damage(hits) {
    labVent1Group.rotation.z = hits * 0.09;
    labVent1Group.rotation.x = hits * 0.07;
  }
  function setLabVent2Damage(hits) {
    labVent2Group.rotation.z = hits * 0.11;
    labVent2Group.rotation.x = hits * 0.08;
  }

  // === 5 OTHER LIVING 3D ANIMALS INSIDE REALISTIC GLASS LAB STUDY BAYS ===
  const labStudyAnimals = [];
  const labSpecimenSpecs = [
    { id: 'red_panda', cx: -6, cz: -115, rx: 1.6, rz: 1.5, phase: 0.3 },
    { id: 'fox', cx: 8, cz: -115, rx: 1.7, rz: 1.5, phase: 1.4 },
    { id: 'wolf', cx: 20, cz: -115, rx: 1.6, rz: 1.5, phase: 2.5 },
    { id: 'owl', cx: 20, cz: -95, rx: 1.5, rz: 1.5, phase: 3.6 },
    { id: 'platypus', cx: 20, cz: -80, rx: 1.6, rz: 1.4, phase: 4.7 },
  ];
  for (const sp of labSpecimenSpecs) {
    // Glass observation pod enclosure + blue LED base ring + vital monitor
    const podBase = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.22, 8.2), labWhiteMat);
    podBase.position.set(sp.cx, 0.34, sp.cz);
    const podGlass = new THREE.Mesh(new THREE.BoxGeometry(8.0, 4.6, 8.0), labGlassMat);
    podGlass.position.set(sp.cx, 2.7, sp.cz);
    const podStrip = new THREE.Mesh(new THREE.BoxGeometry(8.16, 0.22, 8.16), labBlueStripMat);
    podStrip.position.set(sp.cx, 4.95, sp.cz);
    labGroup.add(podBase, podGlass, podStrip);
    addBoxCollider(colliders, sp.cx - 4.1, sp.cx + 4.1, sp.cz - 4.1, sp.cz + 4.1, 5.2, 'lab_wall');

    const rig = buildAnimalModel(sp.id);
    rig.root.position.set(sp.cx, 0.45, sp.cz);
    labGroup.add(rig.root);
    labStudyAnimals.push({ ...sp, rig });
  }

  // === 6 REALISTIC LAB WORKSTATIONS (Microscopes, Glowing Test Tubes, Monitors, Centrifuges & Carts!) ===
  const tubeColors = [0x3bf5ff, 0x4cff8f, 0xffd245, 0x5c8aff];
  for (const [bx, bz] of [
    [-26, -86], [-10, -86], [4, -86],
    [-26, -77], [4, -98], [-10, -101],
  ]) {
    const bench = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.15, 1.75), labWhiteMat);
    bench.position.set(bx, 0.85, bz);
    bench.castShadow = true;
    const topStrip = new THREE.Mesh(new THREE.BoxGeometry(4.46, 0.12, 1.8), labBlueStripMat);
    topStrip.position.set(bx, 1.44, bz);
    // 3D Microscope
    const mBase = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.12, 0.46), labDarkSteelMat);
    mBase.position.set(bx - 1.2, 1.56, bz);
    const mArm = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.62, 8), labWhiteMat);
    mArm.position.set(bx - 1.2, 1.9, bz - 0.1);
    mArm.rotation.x = 0.28;
    // Dual Holographic/Blue Lab Computer Screen
    const mon = new THREE.Mesh(
      new THREE.BoxGeometry(1.05, 0.65, 0.08),
      new THREE.MeshStandardMaterial({ color: 0x0e2847, emissive: 0x269eff, emissiveIntensity: 0.85, roughness: 0.2 })
    );
    mon.position.set(bx + 0.15, 1.95, bz - 0.35);
    labGroup.add(bench, topStrip, mBase, mArm, mon);
    // 4 Glowing Glass Test Tubes in a Steel Rack!
    for (let ti = 0; ti < 4; ti++) {
      const tube = new THREE.Mesh(
        new THREE.CylinderGeometry(0.055, 0.055, 0.42, 8),
        new THREE.MeshStandardMaterial({ color: tubeColors[ti], emissive: tubeColors[ti], emissiveIntensity: 0.65, transparent: true, opacity: 0.88 })
      );
      tube.position.set(bx + 1.15 + ti * 0.2, 1.72, bz + 0.15);
      labGroup.add(tube);
    }
    addBoxCollider(colliders, bx - 2.3, bx + 2.3, bz - 0.95, bz + 0.95, 1.9, 'furniture');
  }

  // === 10 ANIMATED WHITE-COAT LAB SCIENTISTS INSIDE THE LAB STUDYING YOU & OTHER ANIMALS! ===
  const labScientists = [];
  function buildLabScientistMesh(skinHex, hairHex) {
    const g = new THREE.Group();
    const coatMat = new THREE.MeshStandardMaterial({ color: 0xf7fbff, roughness: 0.65 });
    const blueTrim = new THREE.MeshStandardMaterial({ color: 0x1c7ef2, roughness: 0.5 });
    const gloveMat = new THREE.MeshStandardMaterial({ color: 0x4db8ff, roughness: 0.45 });
    const skinM = new THREE.MeshStandardMaterial({ color: skinHex, roughness: 0.65 });
    const hairM = new THREE.MeshStandardMaterial({ color: hairHex, roughness: 0.85 });

    const legs = [];
    for (const s of [-1, 1]) {
      const lp = new THREE.Group();
      lp.position.set(s * 0.15, 0.9, 0);
      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.095, 0.65, 6, 8), new THREE.MeshStandardMaterial({ color: 0x2c3c4f, roughness: 0.85 }));
      leg.position.y = -0.4;
      lp.add(leg);
      g.add(lp);
      legs.push(lp);
    }
    // Crisp White Lab Coat with Signature Blue Stripe Trim!
    const coat = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.68, 8, 12), coatMat);
    coat.position.y = 1.38;
    coat.scale.set(1.1, 1.0, 0.78);
    coat.castShadow = true;
    const blueBand = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.14, 14), blueTrim);
    blueBand.scale.set(1.06, 1, 0.78);
    blueBand.position.y = 1.18;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.21, 12, 10), skinM);
    head.position.y = 2.08;
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), hairM);
    hair.position.y = 2.12;
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.09, 0.06), new THREE.MeshStandardMaterial({ color: 0x8ce8ff, transparent: true, opacity: 0.65 }));
    visor.position.set(0, 2.1, 0.21);

    const arms = [];
    for (const s of [-1, 1]) {
      const ap = new THREE.Group();
      ap.position.set(s * 0.35, 1.68, 0);
      const slv = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.45, 6, 8), coatMat);
      slv.position.y = -0.25;
      const glove = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 6), gloveMat);
      glove.position.y = -0.52;
      ap.add(slv, glove);
      g.add(ap);
      arms.push(ap);
    }
    // 3D Lab Clipboard in right hand for studying specimens!
    const clipboard = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.42, 0.04), new THREE.MeshStandardMaterial({ color: 0x1e6bd6, roughness: 0.55 }));
    clipboard.position.set(0, -0.45, 0.24);
    clipboard.rotation.x = -0.6;
    const paper = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.34, 0.05), coatMat);
    paper.position.copy(clipboard.position);
    paper.rotation.copy(clipboard.rotation);
    arms[1].add(clipboard, paper);

    // 3D Glowing Medical Syringe in left hand (visible when administering Lab shots & injections!)
    const syringeMesh = new THREE.Group();
    const barrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.048, 0.048, 0.34, 10),
      new THREE.MeshStandardMaterial({ color: 0xdff6ff, transparent: true, opacity: 0.72, roughness: 0.15 })
    );
    barrel.rotation.x = Math.PI / 2;
    const syringeFluidMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 0.95, roughness: 0.25 });
    const fluid = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.24, 10), syringeFluidMat);
    fluid.rotation.x = Math.PI / 2;
    fluid.position.z = 0.03;
    const needle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.008, 0.012, 0.24, 6),
      new THREE.MeshStandardMaterial({ color: 0xd6e4f0, metalness: 0.9, roughness: 0.15 })
    );
    needle.rotation.x = Math.PI / 2;
    needle.position.z = 0.28;
    const plunger = new THREE.Mesh(
      new THREE.CylinderGeometry(0.02, 0.02, 0.2, 8),
      new THREE.MeshStandardMaterial({ color: 0x1e6bd6, roughness: 0.4 })
    );
    plunger.rotation.x = Math.PI / 2;
    plunger.position.z = -0.22;
    syringeMesh.add(barrel, fluid, needle, plunger);
    syringeMesh.position.set(0, -0.48, 0.28);
    syringeMesh.visible = false;
    arms[0].add(syringeMesh);

    g.add(coat, blueBand, head, hair, visor);
    return { root: g, legs, arms, syringeMesh, syringeFluidMat, syringePlunger: plunger, syringeFluid: fluid };
  }

  const scientistDefs = [
    // 4 Scientists stationed right outside YOUR glass bay watching & studying you!
    { x: -16.2, z: -115, watchBay: true, injector: true, skin: 0xf0c29e, hair: 0x2b1d14, name: 'Dr. Vance' },
    { x: -16.2, z: -110, watchBay: true, injector: true, skin: 0xd99b72, hair: 0x1a1512, name: 'Dr. Chen' },
    { x: -24.5, z: -101.8, watchBay: true, skin: 0xe6b58f, hair: 0x6b4226, name: 'Dr. Patel' },
    { x: -30.5, z: -101.8, watchBay: true, skin: 0x9c6848, hair: 0x141210, name: 'Dr. Brooks' },
    // 6 Roaming Scientists inspecting workstations & the other 5 animal pods!
    { x: -12, z: -94, waypoints: [new THREE.Vector3(-12, 0.34, -94), new THREE.Vector3(-16, 0.34, -108), new THREE.Vector3(2, 0.34, -94)], skin: 0xf2c8a4, hair: 0x4f321e, name: 'Dr. Rivera' },
    { x: 6, z: -105, waypoints: [new THREE.Vector3(6, 0.34, -105), new THREE.Vector3(12, 0.34, -114), new THREE.Vector3(12, 0.34, -92)], skin: 0xc98b63, hair: 0x181512, name: 'Dr. Kim' },
    { x: 12, z: -84, waypoints: [new THREE.Vector3(12, 0.34, -84), new THREE.Vector3(-4, 0.34, -80), new THREE.Vector3(12, 0.34, -98)], skin: 0xe8b896, hair: 0x7d4c24, name: 'Dr. Novak' },
    { x: -20, z: -82, waypoints: [new THREE.Vector3(-20, 0.34, -82), new THREE.Vector3(-28, 0.34, -98), new THREE.Vector3(-14, 0.34, -76)], skin: 0xb57c58, hair: 0x1e1815, name: 'Dr. Alvarez' },
    { x: -4, z: -76, waypoints: [new THREE.Vector3(-4, 0.34, -76), new THREE.Vector3(-16, 0.34, -102), new THREE.Vector3(8, 0.34, -76)], skin: 0xedd0b4, hair: 0x9e7438, name: 'Dr. Lin' },
    { x: 13, z: -106, waypoints: [new THREE.Vector3(13, 0.34, -106), new THREE.Vector3(13, 0.34, -78), new THREE.Vector3(-2, 0.34, -106)], skin: 0xdba078, hair: 0x261a14, name: 'Dr. Okafor' },
  ];
  scientistDefs.forEach((sd, idx) => {
    const rig = buildLabScientistMesh(sd.skin, sd.hair);
    const startPos = new THREE.Vector3(sd.x, 0.34, sd.z);
    rig.root.position.copy(startPos);
    labGroup.add(rig.root);
    labScientists.push({
      ...sd,
      rig,
      homePos: startPos.clone(),
      pos: startPos,
      wpIdx: 1,
      phase: idx * 1.1,
    });
  });

  // =========================================================================
  // 16. INTERACTIVE FUN & PHYSICS TOYS (3 Bouncy Trampolines + 6 Kickable 3D Balls!)
  // =========================================================================
  const trampolines = [];
  const trampFrameMat = new THREE.MeshStandardMaterial({ color: 0x2e3844, metalness: 0.72, roughness: 0.35 });
  const trampPadMat = new THREE.MeshStandardMaterial({ color: 0x1f8fff, roughness: 0.48 });
  const trampMatMat = new THREE.MeshStandardMaterial({ color: 0x1a1d22, roughness: 0.85 });
  for (const [tx, tz, power] of [
    [-16, -20.5, 20.5], // Owner's House Backyard Trampoline!
    [30, 6.5, 21.5],    // Neighborhood Park Super-Bouncer!
    [122, 14, 22.0],    // Sandy Beach Coastal Trampoline!
  ]) {
    const ty = getTerrainHeight(tx, tz);
    const tg = new THREE.Group();
    tg.position.set(tx, ty, tz);
    const pad = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.28, 10, 26), trampPadMat);
    pad.rotation.x = Math.PI / 2;
    pad.position.y = 0.82;
    pad.castShadow = true;
    const matMesh = new THREE.Mesh(new THREE.CylinderGeometry(2.12, 2.12, 0.1, 24), trampMatMat);
    matMesh.position.y = 0.82;
    matMesh.receiveShadow = true;
    tg.add(pad, matMesh);
    for (let li = 0; li < 6; li++) {
      const a = (li / 6) * Math.PI * 2;
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.85, 6), trampFrameMat);
      leg.position.set(Math.cos(a) * 2.15, 0.42, Math.sin(a) * 2.15);
      tg.add(leg);
    }
    scene.add(tg);
    trampolines.push({ group: tg, matMesh, x: tx, y: ty, z: tz, radius: 2.35, power, bounceAnim: 0, cooldown: 0 });
  }

  // 6 Kickable / Bouncing Realistic 3D Balls (Soccer Balls in House Yard & Park, Beach Balls on the Coast!)
  const physicsBalls = [];
  const ballSpecs = [
    { x: -11, z: 18, kind: 'soccer', colorA: 0xf7f7f7, colorB: 0x1b1e24, radius: 0.48 },
    { x: 10, z: -19, kind: 'soccer', colorA: 0xf7f7f7, colorB: 0x1b1e24, radius: 0.48 },
    { x: 26, z: 12, kind: 'soccer', colorA: 0xffe44d, colorB: 0x22262e, radius: 0.5 },
    { x: 132, z: 22, kind: 'beach', colorA: 0xff4c5b, colorB: 0x3bd4ff, radius: 0.62 },
    { x: 136, z: -6, kind: 'beach', colorA: 0xffcf33, colorB: 0x45e88b, radius: 0.62 },
    { x: 128, z: 42, kind: 'beach', colorA: 0x9b6bff, colorB: 0xff77aa, radius: 0.62 },
  ];
  for (const bs of ballSpecs) {
    const bg = new THREE.Group();
    const s1 = new THREE.Mesh(
      new THREE.SphereGeometry(bs.radius, 16, 14),
      new THREE.MeshStandardMaterial({ color: bs.colorA, roughness: 0.35, metalness: 0.05 })
    );
    s1.castShadow = true;
    const band = new THREE.Mesh(
      new THREE.TorusGeometry(bs.radius * 0.96, bs.radius * 0.14, 8, 18),
      new THREE.MeshStandardMaterial({ color: bs.colorB, roughness: 0.45 })
    );
    const band2 = band.clone();
    band2.rotation.y = Math.PI / 2;
    bg.add(s1, band, band2);
    const by = getTerrainHeight(bs.x, bs.z) + bs.radius;
    bg.position.set(bs.x, by, bs.z);
    scene.add(bg);
    physicsBalls.push({
      group: bg,
      kind: bs.kind,
      radius: bs.radius,
      pos: new THREE.Vector3(bs.x, by, bs.z),
      vel: new THREE.Vector3(),
      kickCooldown: 0,
    });
  }

  // === 12 INTERACTIVE REALISTIC 3D WILD BERRY BUSHES (Forage to heal & boost — regrows every 25s!) ===
  const berryBushes = [];
  const bushLeafMat = new THREE.MeshStandardMaterial({ color: 0x2f6b32, roughness: 0.88 });
  const berryDefs = [
    { x: -24, z: -16, kind: 'Backyard Raspberries', color: 0xe63956 },
    { x: 26, z: 14, kind: 'Park Blueberries', color: 0x3b6ef5 },
    { x: 35, z: -10, kind: 'Park Blackberries', color: 0x5c2e91 },
    { x: -54, z: -26, kind: 'Forest Raspberries', color: 0xe63956 },
    { x: -72, z: -48, kind: 'Forest Blueberries', color: 0x3b6ef5 },
    { x: -88, z: -18, kind: 'Wild Strawberries', color: 0xff4554 },
    { x: -64, z: 22, kind: 'Forest Blackberries', color: 0x5c2e91 },
    { x: -95, z: 45, kind: 'Golden Cloudberries', color: 0xffbe30 },
    { x: -46, z: -64, kind: 'Wild Blueberries', color: 0x3b6ef5 },
    { x: 14, z: -56, kind: 'North Trail Raspberries', color: 0xe63956 },
    { x: -120, z: -90, kind: 'Sakura Sweet Berries', color: 0xff6ea8 },
    { x: -115, z: 110, kind: 'Highland Glowberries', color: 0x45f2c8 },
  ];
  for (const bd of berryDefs) {
    const by = getTerrainHeight(bd.x, bd.z);
    const bg = new THREE.Group();
    bg.position.set(bd.x, by, bd.z);
    // Lush layered foliage dome
    const mainF = new THREE.Mesh(new THREE.DodecahedronGeometry(0.92, 1), bushLeafMat);
    mainF.position.y = 0.68;
    mainF.scale.set(1.2, 0.85, 1.15);
    mainF.castShadow = true;
    const sideF = new THREE.Mesh(new THREE.DodecahedronGeometry(0.62, 1), bushLeafMat);
    sideF.position.set(0.55, 0.5, 0.32);
    bg.add(mainF, sideF);
    // Cluster of 9 shiny ripe 3D berries on top/sides
    const berryCluster = new THREE.Group();
    const bMat = new THREE.MeshStandardMaterial({ color: bd.color, emissive: bd.color, emissiveIntensity: 0.25, roughness: 0.32 });
    const bGeo = new THREE.SphereGeometry(0.11, 7, 6);
    for (let bi = 0; bi < 9; bi++) {
      const ang = (bi / 9) * Math.PI * 2;
      const rad = 0.45 + (bi % 3) * 0.22;
      const berry = new THREE.Mesh(bGeo, bMat);
      berry.position.set(Math.cos(ang) * rad, 0.72 + (bi % 2) * 0.28, Math.sin(ang) * rad);
      berryCluster.add(berry);
    }
    bg.add(berryCluster);
    scene.add(bg);
    berryBushes.push({
      pos: new THREE.Vector3(bd.x, by, bd.z),
      kind: bd.kind,
      berryColor: bd.color,
      berryCluster,
      ripe: true,
      regrowTimer: 0,
    });
  }

  function updateInteractiveToys(dt, elapsed, playerPos, playerVel, isBurrowed, isUnderwater, onTrampolineBounce, onBallKick, onBerryForage) {
    // 1. Bouncy 3D Trampolines!
    for (const tr of trampolines) {
      if (tr.cooldown > 0) tr.cooldown = Math.max(0, tr.cooldown - dt);
      if (tr.bounceAnim > 0) {
        tr.bounceAnim = Math.max(0, tr.bounceAnim - dt * 4.5);
        tr.matMesh.position.y = 0.82 - Math.sin(tr.bounceAnim * Math.PI) * 0.32;
      } else {
        tr.matMesh.position.y = 0.82;
      }
      if (!isBurrowed && !isUnderwater && tr.cooldown <= 0) {
        const d = Math.hypot(playerPos.x - tr.x, playerPos.z - tr.z);
        if (d < tr.radius && playerPos.y >= tr.y - 0.2 && playerPos.y <= tr.y + 1.45 && playerVel.y <= 3.5) {
          tr.cooldown = 0.55;
          tr.bounceAnim = 1.0;
          if (onTrampolineBounce) onTrampolineBounce(tr);
        }
      }
    }

    // 2. Kickable / Bouncing 3D Physics Balls!
    for (const ball of physicsBalls) {
      if (ball.kickCooldown > 0) ball.kickCooldown = Math.max(0, ball.kickCooldown - dt);
      if (!isBurrowed) {
        const dx = ball.pos.x - playerPos.x;
        const dz = ball.pos.z - playerPos.z;
        const dist = Math.hypot(dx, dz);
        const dy = Math.abs(ball.pos.y - (playerPos.y + 0.5));
        if (dist < ball.radius + 0.88 && dy < 1.35) {
          const nx = dist > 0.01 ? dx / dist : Math.sin(elapsed);
          const nz = dist > 0.01 ? dz / dist : Math.cos(elapsed);
          const pSpeed = Math.hypot(playerVel.x, playerVel.z);
          const kickForce = Math.max(10.5, pSpeed * 1.45);
          ball.vel.x = nx * kickForce + playerVel.x * 0.45;
          ball.vel.z = nz * kickForce + playerVel.z * 0.45;
          ball.vel.y = Math.max(ball.vel.y, 4.8 + Math.min(5.5, pSpeed * 0.35));
          if (ball.kickCooldown <= 0) {
            ball.kickCooldown = 0.42;
            if (onBallKick) onBallKick(ball);
          }
        }
      }

      // Gravity, friction, ground bounce & solid wall reflection!
      ball.vel.y -= 20 * dt;
      const preX = ball.pos.x + ball.vel.x * dt;
      const preZ = ball.pos.z + ball.vel.z * dt;
      ball.pos.x = preX;
      ball.pos.y += ball.vel.y * dt;
      ball.pos.z = preZ;
      resolveCollisions(ball.pos, ball.radius, false);
      if (Math.abs(ball.pos.x - preX) > 0.02) ball.vel.x *= -0.68;
      if (Math.abs(ball.pos.z - preZ) > 0.02) ball.vel.z *= -0.68;

      const gy = getTerrainHeight(ball.pos.x, ball.pos.z);
      const wd = getWaterDepthAt(ball.pos.x, ball.pos.z);
      const floorY = wd > 0.15 ? WATER_LEVEL + ball.radius * 0.4 : gy + ball.radius;
      if (ball.pos.y <= floorY) {
        ball.pos.y = floorY;
        if (ball.vel.y < -1.8) {
          ball.vel.y = -ball.vel.y * (ball.kind === 'beach' ? 0.72 : 0.58);
        } else {
          ball.vel.y = 0;
        }
        const drag = ball.kind === 'beach' ? 1.15 : 1.75;
        ball.vel.x *= Math.max(0, 1 - drag * dt);
        ball.vel.z *= Math.max(0, 1 - drag * dt);
      }
      ball.group.position.copy(ball.pos);
      ball.group.rotation.x += (ball.vel.z * dt) / ball.radius;
      ball.group.rotation.z -= (ball.vel.x * dt) / ball.radius;
    }

    // 3. Wild 3D Berry Bush Foraging & Natural Regrowth!
    for (const bush of berryBushes) {
      if (!bush.ripe) {
        bush.regrowTimer -= dt;
        if (bush.regrowTimer <= 0) {
          bush.ripe = true;
          bush.berryCluster.visible = true;
        }
        continue;
      }
      if (!isBurrowed && !isUnderwater) {
        const dB = Math.hypot(playerPos.x - bush.pos.x, playerPos.z - bush.pos.z);
        if (dB < 2.05 && Math.abs(playerPos.y - bush.pos.y) < 1.8) {
          bush.ripe = false;
          bush.regrowTimer = 25.0;
          bush.berryCluster.visible = false;
          if (onBerryForage) onBerryForage(bush);
        }
      }
    }
  }

  // Per-frame world updates (GLSL ocean waves, GPU wind grass, fireplace flicker, road cars + horns, Lab cutaway/scientists/animals, surf waves, birds/butterflies/motes, fish, tokens, roof cutaway, bath water, lighthouse, snow, sanctuary)
  function update(dt, elapsed, playerPos, isBurrowed, unlocked, nightFactor = 0, onCarHorn = null, labStudyState = null) {
    waterTex.offset.x = elapsed * 0.036;
    waterTex.offset.y = Math.sin(elapsed * 0.42) * 0.09;

    // Drive GPU real-time wind waves on all 2,400 grass blades!
    grassWindUniforms.uWindTime.value = elapsed;

    // Drive GLSL animated ocean water & sync live sun/sky/daylight colors from physical sky dome!
    oceanShaderMat.uniforms.uTime.value = elapsed;
    oceanShaderMat.uniforms.uSunDir.value.copy(skyMat.uniforms.sunDir.value);
    oceanShaderMat.uniforms.uSunColor.value.copy(skyMat.uniforms.sunColor.value);
    oceanShaderMat.uniforms.uSkyTop.value.copy(skyMat.uniforms.topColor.value);
    oceanShaderMat.uniforms.uSkyHor.value.copy(skyMat.uniforms.horizonColor.value);
    oceanShaderMat.uniforms.uDaylight.value = skyMat.uniforms.daylight.value;

    // Warm living fireplace flicker, cozy indoor lighting & car headlights at dusk/night
    hearthLight.intensity = 2.1 + Math.sin(elapsed * 9.5) * 0.35 + Math.cos(elapsed * 15.2) * 0.18;
    kitchenWarmLight.intensity = 1.2 + nightFactor * 1.4;
    headlightMat.emissiveIntensity = 0.8 + nightFactor * 2.2;

    // Drive all 14 realistic 3D neighborhood cars strictly along right-hand road lanes with braking, horns & spinning wheels!
    for (let ci = 0; ci < roadCars.length; ci++) {
      const car = roadCars[ci];
      if (car.hornCd > 0) car.hornCd = Math.max(0, car.hornCd - dt);
      const wp = car.pts[car.wpIdx];
      const cdx = wp[0] - car.pos.x;
      const cdz = wp[1] - car.pos.z;
      const cDist = Math.hypot(cdx, cdz);
      if (cDist < 1.25) {
        car.wpIdx = (car.wpIdx + 1) % car.pts.length;
      } else {
        const fx = cdx / cDist;
        const fz = cdz / cDist;
        let blocked = false;
        let blockedByPlayer = false;
        // Politely brake & honk if the player steps right onto the road ahead of this car!
        if (!isBurrowed && playerPos.y < 2.6) {
          const pdx = playerPos.x - car.pos.x;
          const pdz = playerPos.z - car.pos.z;
          const fwdDist = pdx * fx + pdz * fz;
          const latDist = Math.abs(pdx * (-fz) + pdz * fx);
          if (fwdDist > 1.2 && fwdDist < 7.2 && latDist < 2.2) {
            blocked = true;
            blockedByPlayer = true;
          }
        }
        if (blockedByPlayer && car.curSpeed > 4.5 && !car.hornCd) {
          car.hornCd = 3.2;
          if (onCarHorn) onCarHorn(car);
        }
        // Keep realistic following distance behind any car ahead in the same lane!
        if (!blocked) {
          for (let cj = 0; cj < roadCars.length; cj++) {
            if (ci === cj) continue;
            const other = roadCars[cj];
            const odx = other.pos.x - car.pos.x;
            const odz = other.pos.z - car.pos.z;
            const fwdDist = odx * fx + odz * fz;
            const latDist = Math.abs(odx * (-fz) + odz * fx);
            if (fwdDist > 0.5 && fwdDist < 8.4 && latDist < 2.0) {
              blocked = true;
              break;
            }
          }
        }
        const targetSpd = blocked ? 0 : car.baseSpeed;
        car.curSpeed = THREE.MathUtils.lerp(car.curSpeed, targetSpd, Math.min(1, (blocked ? 7.5 : 3.2) * dt));
        const moveStep = Math.min(cDist, car.curSpeed * dt);
        car.pos.x += fx * moveStep;
        car.pos.z += fz * moveStep;

        const targetYaw = Math.atan2(fx, fz);
        let yDiff = targetYaw - car.yaw;
        while (yDiff > Math.PI) yDiff -= Math.PI * 2;
        while (yDiff < -Math.PI) yDiff += Math.PI * 2;
        car.yaw += yDiff * Math.min(1, 8.5 * dt);

        car.group.position.set(car.pos.x, 0.16, car.pos.z);
        car.group.rotation.y = car.yaw;
        for (const w of car.wheels) {
          w.rotation.x += moveStep / 0.4;
        }
        // Update solid yaw-oriented collider so nobody can walk through moving cars!
        const cosY = Math.abs(Math.cos(car.yaw));
        const sinY = Math.abs(Math.sin(car.yaw));
        const hx = 1.12 * cosY + 2.38 * sinY;
        const hz = 2.38 * cosY + 1.12 * sinY;
        car.collider.minX = car.pos.x - hx;
        car.collider.maxX = car.pos.x + hx;
        car.collider.minZ = car.pos.z - hz;
        car.collider.maxZ = car.pos.z + hz;
      }
    }

    // Spin the Lab Ventilation Tunnel exhaust fan & hide Lab Roof when inside!
    labTunnelFan.rotation.z = elapsed * 4.8;
    const insideLabNow = isInsideLab(playerPos.x, playerPos.z) && playerPos.y < 7.2;
    labRoofGroup.visible = !insideLabNow;

    // Animate the 5 living 3D animals inside the Research Lab's glass study bays!
    for (const sa of labStudyAnimals) {
      const t = elapsed * 0.8 + sa.phase;
      const nx = sa.cx + Math.cos(t) * sa.rx;
      const nz = sa.cz + Math.sin(t) * sa.rz;
      sa.rig.root.position.set(nx, 0.46, nz);
      sa.rig.root.rotation.y = -t;
      animateAnimal(sa.rig, {
        time: elapsed + sa.phase,
        speedRatio: 0.44,
        isGrounded: true,
        isFlying: false,
        isUnderwater: false,
        isBurrowed: false,
        isCrouching: false,
        attackTimer: 0,
        specialTimer: 0,
        ragdollTimer: 0,
        animalId: sa.id,
      });
    }

    // Animate all 10 White-Coat Lab Scientists studying you, slowly administering 3D syringe infusions & roaming the Lab!
    const labInjectingNow = !!(labStudyState && labStudyState.injecting && insideLabNow);
    const labSerumHex = (labStudyState && labStudyState.serumColor) || 0x38bdf8;
    const labInjProg = THREE.MathUtils.clamp((labStudyState && labStudyState.injectProgress) || 0, 0, 1);
    for (const sc of labScientists) {
      if (sc.watchBay) {
        const lookX = insideLabNow ? playerPos.x : LAB_BOUNDS.dropPos.x;
        const lookZ = insideLabNow ? playerPos.z : LAB_BOUNDS.dropPos.z;
        if (sc.injector && labInjectingNow) {
          // Walk in slowly & carefully with glowing 3D syringe, holding steady as the plunger depresses slowly!
          const sideOff = sc.name === 'Dr. Vance' ? 1.55 : -1.55;
          const targetX = THREE.MathUtils.clamp(playerPos.x + sideOff, -34.2, -19.5);
          const targetZ = THREE.MathUtils.clamp(playerPos.z + (sc.name === 'Dr. Vance' ? -0.6 : 0.7), -122.0, -105.6);
          sc.pos.x = THREE.MathUtils.lerp(sc.pos.x, targetX, Math.min(1, 2.2 * dt));
          sc.pos.z = THREE.MathUtils.lerp(sc.pos.z, targetZ, Math.min(1, 2.2 * dt));
          sc.rig.root.position.copy(sc.pos);
          sc.rig.root.rotation.y = Math.atan2(playerPos.x - sc.pos.x, playerPos.z - sc.pos.z);
          if (sc.rig.syringeMesh) {
            sc.rig.syringeMesh.visible = true;
            sc.rig.syringeFluidMat.color.setHex(labSerumHex);
            sc.rig.syringeFluidMat.emissive.setHex(labSerumHex);
            // Physically slide plunger slowly forward & visibly drain serum inside glass barrel!
            if (sc.rig.syringePlunger) {
              sc.rig.syringePlunger.position.z = -0.22 + labInjProg * 0.16;
            }
            if (sc.rig.syringeFluid) {
              sc.rig.syringeFluid.scale.y = Math.max(0.12, 1.0 - labInjProg * 0.86);
            }
          }
          // Steady, careful slow syringe infusion arm hold (no frantic jabbing!)
          sc.rig.arms[0].rotation.x = -1.28 - labInjProg * 0.18 + Math.sin(elapsed * 3.2 + sc.phase) * 0.04;
          sc.rig.arms[1].rotation.x = -0.65;
          const stepSw = Math.sin(elapsed * 3.5 + sc.phase) * 0.08;
          sc.rig.legs[0].rotation.x = stepSw;
          sc.rig.legs[1].rotation.x = -stepSw;
        } else {
          // Smoothly step back outside glass observation post with clipboard
          if (sc.homePos) {
            sc.pos.x = THREE.MathUtils.lerp(sc.pos.x, sc.homePos.x, Math.min(1, 2.2 * dt));
            sc.pos.z = THREE.MathUtils.lerp(sc.pos.z, sc.homePos.z, Math.min(1, 2.2 * dt));
            sc.rig.root.position.copy(sc.pos);
          }
          if (sc.rig.syringeMesh) {
            sc.rig.syringeMesh.visible = false;
            if (sc.rig.syringePlunger) sc.rig.syringePlunger.position.z = -0.22;
            if (sc.rig.syringeFluid) sc.rig.syringeFluid.scale.y = 1.0;
          }
          sc.rig.root.rotation.y = Math.atan2(lookX - sc.pos.x, lookZ - sc.pos.z);
          sc.rig.arms[1].rotation.x = -0.65 + Math.sin(elapsed * 4.5 + sc.phase) * 0.14;
          sc.rig.arms[0].rotation.x = -0.3 + Math.cos(elapsed * 2.2 + sc.phase) * 0.1;
          sc.rig.legs[0].rotation.x = 0;
          sc.rig.legs[1].rotation.x = 0;
        }
      } else if (sc.waypoints) {
        const goal = sc.waypoints[sc.wpIdx];
        const dx = goal.x - sc.pos.x;
        const dz = goal.z - sc.pos.z;
        const dist = Math.hypot(dx, dz);
        if (dist > 0.8) {
          sc.pos.x += (dx / dist) * 2.6 * dt;
          sc.pos.z += (dz / dist) * 2.6 * dt;
          resolveCollisions(sc.pos, 0.48, false);
          sc.rig.root.position.copy(sc.pos);
          sc.rig.root.rotation.y = Math.atan2(dx, dz);
          const sw = Math.sin(elapsed * 6.5 + sc.phase) * 0.42;
          sc.rig.legs[0].rotation.x = sw;
          sc.rig.legs[1].rotation.x = -sw;
          sc.rig.arms[1].rotation.x = -0.52;
        } else {
          sc.wpIdx = (sc.wpIdx + 1) % sc.waypoints.length;
        }
      }
    }

    // Rhythmic real-life coastal surf waves rolling gently onto the sandy shore
    for (let i = 0; i < shoreFoams.length; i++) {
      const sf = shoreFoams[i];
      const wave = Math.sin(elapsed * 1.45 + sf.phase);
      sf.mesh.position.x = sf.baseX - wave * 1.85;
      sf.mesh.scale.x = 0.8 + (wave + 1) * 0.22;
    }

    // Keep sky dome centered on player across the massive 10x world!
    skyDome.position.set(playerPos.x, 0, playerPos.z);

    // Gentle cloud drift
    cloudGroup.rotation.y = elapsed * 0.004;

    // Soaring Wild Sky Birds gliding overhead
    for (const b of skyBirds) {
      const a = elapsed * b.speed + b.phase;
      const nx = b.cx + Math.cos(a) * b.radius;
      const nz = b.cz + Math.sin(a) * b.radius;
      b.group.position.set(nx, b.altitude + Math.sin(elapsed * 0.7 + b.phase) * 2.2, nz);
      b.group.rotation.y = -a;
      const glideFlap = Math.sin(elapsed * 4.8 + b.phase) * (Math.sin(elapsed * 0.6 + b.phase) > 0.2 ? 0.55 : 0.08);
      b.wingL.rotation.z = -glideFlap;
      b.wingR.rotation.z = glideFlap;
    }

    // Fluttering 3D Butterflies (active during daylight, resting at night!)
    const showButterflies = nightFactor < 0.55;
    for (const bf of butterflies) {
      bf.group.visible = showButterflies;
      if (!showButterflies) continue;
      const a = elapsed * bf.speed + bf.phase;
      const bx = bf.cx + Math.cos(a) * bf.radius;
      const bz = bf.cz + Math.sin(a * 1.3) * bf.radius;
      const by = bf.baseY + Math.sin(elapsed * 3.8 + bf.phase) * 0.55;
      bf.group.position.set(bx, by, bz);
      bf.group.rotation.y = -a + Math.PI / 2;
      const flap = Math.sin(elapsed * 18 + bf.phase) * 0.95;
      bf.wL.rotation.z = -flap;
      bf.wR.rotation.z = flap;
    }

    // Rotating Lighthouse Rock Island Beacon!
    for (const lb of lighthouseBeams) {
      lb.rotation.y = elapsed * 0.85;
    }

    // Working 3D Bathtub Faucet Stream, Rising Bathwater & Floating Soap Bubbles!
    if (bathActive) {
      bathFillLevel = Math.min(1, bathFillLevel + dt * 0.55);
      bathStreamMesh.visible = true;
      bathStreamMesh.scale.set(1 + Math.sin(elapsed * 24) * 0.12, 1, 1 + Math.cos(elapsed * 24) * 0.12);
    } else {
      bathFillLevel = Math.max(0, bathFillLevel - dt * 0.32);
      bathStreamMesh.visible = false;
    }
    bathWaterMesh.visible = bathFillLevel > 0.02;
    if (bathWaterMesh.visible) {
      bathWaterMesh.position.y = 0.25 + bathFillLevel * 0.58;
    }
    for (const bb of bathBubbles) {
      bb.mesh.visible = bathFillLevel > 0.12;
      if (bb.mesh.visible) {
        const lift = ((elapsed * 0.9 + bb.phase) % 1.45);
        bb.mesh.position.set(
          bb.bx + Math.sin(elapsed * 2.6 + bb.phase) * 0.16,
          0.35 + bathFillLevel * 0.5 + lift * (bathActive ? 1.1 : 0.35),
          bb.bz + Math.cos(elapsed * 2.1 + bb.phase) * 0.14
        );
      }
    }

    // Smart house (normal pitched gable roof) & Main-World Pet Adoption Center roof cutaways!
    const insideHouse = isInsideHouse(playerPos.x, playerPos.z) && playerPos.y < 6.0;
    houseRoofGroup.visible = !insideHouse;

    const insideAdopt = isInsideMainAdoption(playerPos.x, playerPos.z) && playerPos.y < 5.6;
    mainAdoptionRoof.visible = !insideAdopt;

    const insidePound = isInsidePound(playerPos.x, playerPos.z) && playerPos.y < 6.4;
    poundRoof.visible = !insidePound;

    // Animate the 10 living 3D animals up for adoption inside the Grand Pet Adoption Center!
    for (const ap of adoptablePets) {
      const t = elapsed * 0.85 + ap.phase;
      const nx = ap.cx + Math.cos(t) * 1.35;
      const nz = ap.cz + Math.sin(t) * 1.25;
      ap.rig.root.position.set(nx, 0.32, nz);
      ap.rig.root.rotation.y = -t;
      animateAnimal(ap.rig, {
        time: elapsed + ap.phase,
        speedRatio: 0.42,
        isGrounded: true,
        isFlying: false,
        isUnderwater: false,
        isBurrowed: false,
        isCrouching: false,
        attackTimer: 0,
        specialTimer: 0,
        ragdollTimer: 0,
        animalId: ap.id,
      });
    }

    // Animate the 6 living 3D animals inside the Big City Animal Pound kennels!
    for (const pa of poundAnimals) {
      const t = elapsed * 0.75 + pa.phase;
      const nx = pa.cx + Math.cos(t) * pa.rx;
      const nz = pa.cz + Math.sin(t) * pa.rz;
      pa.rig.root.position.set(nx, 0.3, nz);
      pa.rig.root.rotation.y = -t;
      animateAnimal(pa.rig, {
        time: elapsed + pa.phase,
        speedRatio: 0.45,
        isGrounded: true,
        isFlying: false,
        isUnderwater: false,
        isBurrowed: false,
        isCrouching: false,
        attackTimer: 0,
        specialTimer: 0,
        ragdollTimer: 0,
        animalId: pa.id,
      });
    }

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

    // Real-life biome-adaptive ambient particles (Fireflies at night, Sakura Petals, Desert Dust, Volcano Embers, Underwater Plankton, Golden Sun Pollen)
    const underwaterMotes = playerPos.y < WATER_LEVEL - 0.25 && !isBurrowed;
    ambientMotes.visible = !isBurrowed && !insideHouse && !inSnow;
    if (ambientMotes.visible) {
      ambientMotes.position.set(playerPos.x, Math.max(-5, playerPos.y - 3), playerPos.z);
      let driftY = 0.25;
      if (underwaterMotes) {
        moteMat.color.setHex(0xa8f5ff);
        moteMat.size = 0.18;
        moteMat.opacity = 0.48;
        driftY = 0.55;
      } else if (curBiome === 'sakura') {
        moteMat.color.setHex(0xffb5d1);
        moteMat.size = 0.26;
        moteMat.opacity = 0.78;
        driftY = -1.15;
      } else if (curBiome === 'volcano') {
        moteMat.color.setHex(0xff6b2b);
        moteMat.size = 0.25;
        moteMat.opacity = 0.85;
        driftY = 1.65;
      } else if (curBiome === 'desert' || curBiome === 'savanna') {
        moteMat.color.setHex(0xf2d39b);
        moteMat.size = 0.19;
        moteMat.opacity = 0.42;
        driftY = 0.12;
      } else if (nightFactor > 0.4) {
        // Warm flickering golden fireflies at dusk & night!
        moteMat.color.setHex(0xffe966);
        moteMat.size = 0.28 + Math.sin(elapsed * 5.2) * 0.06;
        moteMat.opacity = 0.55 + Math.sin(elapsed * 3.8) * 0.25;
        driftY = 0.18;
      } else {
        // Subtle sunlit pollen / golden dust motes in daylight meadows & forest
        moteMat.color.setHex(0xfff7cf);
        moteMat.size = 0.16;
        moteMat.opacity = 0.34;
        driftY = 0.15;
      }
      const mArr = moteGeo.attributes.position.array;
      for (let i = 0; i < moteCount; i++) {
        mArr[i * 3] += Math.sin(elapsed * 0.9 + i * 1.7) * dt * 0.85;
        mArr[i * 3 + 1] += (driftY + Math.cos(elapsed * 1.2 + i) * 0.25) * dt;
        mArr[i * 3 + 2] += Math.cos(elapsed * 0.8 + i * 1.3) * dt * 0.75;
        if (mArr[i * 3 + 1] > 11.5) mArr[i * 3 + 1] = 0.5;
        if (mArr[i * 3 + 1] < 0.2) mArr[i * 3 + 1] = 11.2;
      }
      moteGeo.attributes.position.needsUpdate = true;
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
        resolveCollisions(ad.pos, 0.52, false);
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
   * Resolves horizontal collision against walls/houses/trees/cars (NO ONE can walk through walls — even when burrowing!).
   */
  function resolveCollisions(pos, radius, isBurrowed) {
    // Clamp inside world bounds
    pos.x = THREE.MathUtils.clamp(pos.x, -WORLD_RADIUS, WORLD_RADIUS);
    pos.z = THREE.MathUtils.clamp(pos.z, -WORLD_RADIUS, WORLD_RADIUS);

    for (const box of colliders) {
      // Flying cleanly over the obstacle!
      if (pos.y > box.height + 0.35) continue;
      // While underground burrowing, you can tunnel beneath fences, furniture, cars, and cacti — NEVER through solid walls or houses!
      if (isBurrowed && (box.tag === 'fence' || box.tag === 'furniture' || box.tag === 'car' || box.tag === 'cactus')) {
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
    setBathActive,
    setFoodBowlFull,
    isFoodBowlFull: () => foodBowlFull,
    setPoundVentBroken,
    isPoundVentBroken: () => poundVentBroken,
    setLabVent1Broken,
    isLabVent1Broken: () => labVent1Broken,
    setLabVent2Broken,
    isLabVent2Broken: () => labVent2Broken,
    setLabVent1Damage,
    setLabVent2Damage,
    updateInteractiveToys,
    labScientists,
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
