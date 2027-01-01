import * as THREE from 'three';
import { getTerrainHeight, getCoastlineX, WATER_LEVEL, ZOO_AQUARIUM_BOUNDS, isInsideZooAquarium } from './world.js';
import { createEnvTexture, createSignTexture } from './textures.js';
import { buildAnimalModel, animateAnimal, getAnimalSpec } from './animals.js';
import { buildHumanMesh } from './owners.js';

export const ZOO_BOUNDS = {
  minX: -12,
  maxX: 56,
  minZ: 52,
  maxZ: 152,
  enclosureMinX: 15,
  enclosureMaxX: 29,
  enclosureMinZ: 86,
  enclosureMaxZ: 98,
  dropPos: new THREE.Vector3(22, 0.5, 92),
  exitPos: new THREE.Vector3(22, 0.5, 50),
};

export const ZOO_HABITATS = [
  {
    id: 'lion_savanna',
    name: '🦁 Lion Savanna Kopje',
    subtitle: 'Panthera leo · African Grasslands',
    minX: -10,
    maxX: 12,
    minZ: 58,
    maxZ: 84,
    floorColor: 0xc9a855,
    mapColor: '#d4b35b',
    animals: [
      { animalId: 'lion', x: -3, z: 68 },
      { animalId: 'lion', x: 5, z: 77 },
    ],
  },
  {
    id: 'cougar_canyon',
    name: '🐅 Big Cat Red-Rock Canyon',
    subtitle: 'Cougar & Bengal Tiger Exhibit',
    minX: 32,
    maxX: 54,
    minZ: 58,
    maxZ: 84,
    floorColor: 0xb87654,
    mapColor: '#c27e5a',
    animals: [
      { animalId: 'cougar', x: 40, z: 67 },
      { animalId: 'tiger', x: 46, z: 77 },
    ],
  },
  {
    id: 'python_jungle',
    name: '🐊 Rainforest Reptile Lagoon',
    subtitle: 'Giant Python & Marsh Alligator',
    minX: -10,
    maxX: 12,
    minZ: 90,
    maxZ: 116,
    floorColor: 0x3b7a44,
    mapColor: '#3f8a4b',
    animals: [
      { animalId: 'python', x: -3, z: 100 },
      { animalId: 'alligator', x: 4, z: 110 },
    ],
  },
  {
    id: 'arctic_cove',
    name: '🐧 Polar Bear & Penguin Cove',
    subtitle: 'Glacial Iceberg & Cold-Water Pool',
    minX: 32,
    maxX: 54,
    minZ: 90,
    maxZ: 116,
    floorColor: 0xc2e2f2,
    mapColor: '#a6d6f0',
    animals: [
      { animalId: 'polar_bear', x: 44, z: 101 },
      { animalId: 'penguin', x: 37, z: 109 },
      { animalId: 'penguin', x: 42, z: 112 },
    ],
  },
  {
    id: 'safari_meadow',
    name: '🐘 Elephant & Giraffe Safari',
    subtitle: 'African Savanna Giants Preserve',
    minX: -10,
    maxX: 12,
    minZ: 122,
    maxZ: 148,
    floorColor: 0x99a85c,
    mapColor: '#9eb55e',
    animals: [
      { animalId: 'elephant', x: -2, z: 135 },
      { animalId: 'giraffe', x: 6, z: 142 },
    ],
  },
  {
    id: 'panda_dragon',
    name: '🐼 Bamboo Garden & Mythic Peak',
    subtitle: 'Giant Panda & Crimson Dragon',
    minX: 32,
    maxX: 54,
    minZ: 122,
    maxZ: 148,
    floorColor: 0x6ea858,
    mapColor: '#69b05d',
    animals: [
      { animalId: 'panda', x: 39, z: 132 },
      { animalId: 'dragon', x: 46, z: 141 },
    ],
  },
];

export function isInsideZoo(x, z) {
  if (isInsideZooAquarium(x, z)) return true;
  return x >= ZOO_BOUNDS.minX && x <= ZOO_BOUNDS.maxX && z >= ZOO_BOUNDS.minZ && z <= ZOO_BOUNDS.maxZ;
}

export function isInsideEnclosure(x, z) {
  return (
    x >= ZOO_BOUNDS.enclosureMinX &&
    x <= ZOO_BOUNDS.enclosureMaxX &&
    z >= ZOO_BOUNDS.enclosureMinZ &&
    z <= ZOO_BOUNDS.enclosureMaxZ
  );
}

/**
 * Adds a REALISTIC, VISITABLE 3D City Zoo Park (cobblestone walkways, welcome arch,
 * ticket booth, Safari Snacks café, park benches, glowing Victorian lamps, 6 glass-walled
 * naturalistic habitats with educational plaques, 16 animated 3D Zoo Visitors taking photos,
 * plus 2 outside watchtower spotlights), 3D Wild Prey, and the dynamic Day/Night Sky.
 */
export function createZooPreyAndSky(scene, world, sunLight, hemiLight, ambientLight, skyScene = scene) {
  const woodTex = createEnvTexture('wood');
  const cobbleTex = createEnvTexture('cobblestone').clone();
  cobbleTex.needsUpdate = true;
  cobbleTex.repeat.set(18, 26);
  const stoneTex = createEnvTexture('stone_wall').clone();
  stoneTex.needsUpdate = true;
  stoneTex.repeat.set(8, 2);
  const colliders = world.colliders;

  // =========================================================================
  // 1. REALISTIC VISITABLE 3D CITY ZOO PARK (x: -12..56, z: 52..152)
  // =========================================================================
  const zooGroup = new THREE.Group();
  scene.add(zooGroup);

  const cobbleMat = new THREE.MeshStandardMaterial({ map: cobbleTex, roughness: 0.86 });
  const stoneWallMat = new THREE.MeshStandardMaterial({ map: stoneTex, color: 0xded4c3, roughness: 0.88 });
  const concreteMat = new THREE.MeshStandardMaterial({ color: 0xa6a39b, roughness: 0.86 });
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x252c33, roughness: 0.36, metalness: 0.78 });
  const timberMat = new THREE.MeshStandardMaterial({ map: woodTex, color: 0x7d512d, roughness: 0.78 });
  const roofGreenMat = new THREE.MeshStandardMaterial({ color: 0x1e5c3e, roughness: 0.68 });
  const dangerStripeMat = new THREE.MeshStandardMaterial({ color: 0xe8b52c, roughness: 0.55 });
  const viewingGlassMat = new THREE.MeshStandardMaterial({
    color: 0xdff6ff,
    roughness: 0.08,
    metalness: 0.24,
    transparent: true,
    opacity: 0.34,
  });

  const zooGroundY = getTerrainHeight(22, 102);

  // Realistic Cobblestone Zoo Park Promenade Floor (68.5 x 100.5)
  const courtyard = new THREE.Mesh(new THREE.BoxGeometry(68.5, 0.28, 100.5), cobbleMat);
  courtyard.position.set(22, zooGroundY + 0.06, 102);
  courtyard.receiveShadow = true;
  zooGroup.add(courtyard);

  // Inner Player Holding Enclosure Grassy Pad (15..29, 86..98) with shade tree & water dish
  const encFloor = new THREE.Mesh(
    new THREE.BoxGeometry(13.8, 0.3, 11.8),
    new THREE.MeshStandardMaterial({ color: 0x5d9644, roughness: 0.94 })
  );
  encFloor.position.set(22, zooGroundY + 0.1, 92);
  encFloor.receiveShadow = true;
  zooGroup.add(encFloor);

  // Naturalistic enrichment inside Player Enclosure (rock ledge + water bowl + wooden shelter)
  const encRock = new THREE.Mesh(new THREE.DodecahedronGeometry(1.15, 1), new THREE.MeshStandardMaterial({ color: 0x7d7a72, roughness: 0.92 }));
  encRock.scale.set(1.4, 0.65, 1.1);
  encRock.position.set(18.2, zooGroundY + 0.6, 95.2);
  encRock.castShadow = true;
  const encWaterRim = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.18, 8, 18), concreteMat);
  encWaterRim.rotation.x = Math.PI / 2;
  encWaterRim.position.set(25.8, zooGroundY + 0.35, 95.0);
  const encWaterFill = new THREE.Mesh(new THREE.CircleGeometry(0.85, 16), new THREE.MeshStandardMaterial({ color: 0x2ba4cc, roughness: 0.12, metalness: 0.18 }));
  encWaterFill.rotation.x = -Math.PI / 2;
  encWaterFill.position.set(25.8, zooGroundY + 0.42, 95.0);
  zooGroup.add(encRock, encWaterRim, encWaterFill);

  // --- GRAND "WILDLANDS CITY ZOO" WELCOME ARCH + TICKET BOOTH PLAZA (North Entrance, z = 52) ---
  for (const s of [-1, 1]) {
    const col = new THREE.Mesh(new THREE.BoxGeometry(2.0, 7.6, 2.0), stoneWallMat);
    col.position.set(22 + s * 4.7, zooGroundY + 3.8, 52);
    col.castShadow = true;
    col.receiveShadow = true;
    const cap = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.55, 2.5), roofGreenMat);
    cap.position.set(22 + s * 4.7, zooGroundY + 7.8, 52);
    zooGroup.add(col, cap);
  }
  // Timber Roof Beam & Readable Illuminated Welcome Banner!
  const archBeam = new THREE.Mesh(new THREE.BoxGeometry(12.2, 2.1, 1.3), timberMat);
  archBeam.position.set(22, zooGroundY + 7.9, 52);
  archBeam.castShadow = true;
  const archRoof = new THREE.Mesh(new THREE.ConeGeometry(7.6, 1.8, 4), roofGreenMat);
  archRoof.rotation.y = Math.PI / 4;
  archRoof.scale.set(1.3, 1.0, 0.36);
  archRoof.position.set(22, zooGroundY + 9.6, 52);
  const welcomeTex = createSignTexture('WILDLANDS CITY ZOO', 'OPEN DAILY · WILDLIFE SANCTUARY', '#1b4d34', '#f7d87c');
  const welcomeSignMat = new THREE.MeshStandardMaterial({ map: welcomeTex, roughness: 0.45 });
  const signFront = new THREE.Mesh(new THREE.PlaneGeometry(10.6, 1.85), welcomeSignMat);
  signFront.position.set(22, zooGroundY + 7.9, 51.32);
  signFront.rotation.y = Math.PI;
  const signBack = new THREE.Mesh(new THREE.PlaneGeometry(10.6, 1.85), welcomeSignMat);
  signBack.position.set(22, zooGroundY + 7.9, 52.68);
  zooGroup.add(archBeam, archRoof, signFront, signBack);

  // Ticket Booth Kiosk just inside the North Entrance (x: 15.2, z: 55.6)
  const ticketGroup = new THREE.Group();
  ticketGroup.position.set(15.2, zooGroundY + 0.2, 55.6);
  const boothBase = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.3, 2.6), stoneWallMat);
  boothBase.position.y = 0.65;
  boothBase.castShadow = true;
  const boothGlass = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.3, 2.4), viewingGlassMat);
  boothGlass.position.y = 1.95;
  const boothRoof = new THREE.Mesh(new THREE.ConeGeometry(2.7, 1.1, 4), roofGreenMat);
  boothRoof.rotation.y = Math.PI / 4;
  boothRoof.position.y = 3.15;
  const ticketSign = new THREE.Mesh(
    new THREE.PlaneGeometry(2.8, 0.72),
    new THREE.MeshStandardMaterial({ map: createSignTexture('TICKETS & ZOO MAP', 'ADULTS $12 · KIDS FREE', '#245940', '#ffe38a') })
  );
  ticketSign.position.set(0, 2.68, 1.26);
  ticketGroup.add(boothBase, boothGlass, boothRoof, ticketSign);
  zooGroup.add(ticketGroup);
  colliders.push({ minX: 13.4, maxX: 17.0, minZ: 54.2, maxZ: 57.0, height: 3.5, tag: 'zoo_wall' });

  // Safari Snacks & Ice-Cream Café Kiosk (x: 28.8, z: 109.5) + Picnic Tables!
  const cafeGroup = new THREE.Group();
  cafeGroup.position.set(28.5, zooGroundY + 0.2, 109.5);
  const cafeCounter = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.2, 2.8), timberMat);
  cafeCounter.position.y = 0.6;
  cafeCounter.castShadow = true;
  const cafeCanopy = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.25, 3.4), new THREE.MeshStandardMaterial({ color: 0xc94234, roughness: 0.7 }));
  cafeCanopy.position.y = 2.75;
  for (const px of [-1.7, 1.7]) {
    for (const pz of [-1.2, 1.2]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.7, 8), timberMat);
      post.position.set(px, 1.35, pz);
      cafeGroup.add(post);
    }
  }
  const cafeSign = new THREE.Mesh(
    new THREE.PlaneGeometry(3.6, 0.85),
    new THREE.MeshStandardMaterial({ map: createSignTexture('SAFARI SNACKS', 'ICE CREAM · COFFEE · PRETZELS', '#7a251c', '#ffe38a') })
  );
  cafeSign.position.set(-1.92, 2.75, 0);
  cafeSign.rotation.y = -Math.PI / 2;
  cafeGroup.add(cafeCounter, cafeCanopy, cafeSign);
  zooGroup.add(cafeGroup);
  colliders.push({ minX: 26.5, maxX: 30.5, minZ: 108.0, maxZ: 111.0, height: 3.0, tag: 'zoo_wall' });

  // Wooden Park Benches, Flower Planters, Trash Cans & Victorian Night-Glowing Lamps along Central Promenade!
  const zooLampBulbs = [];
  const benchPositions = [
    [14.2, 68, Math.PI / 2],
    [29.8, 68, -Math.PI / 2],
    [14.2, 102, Math.PI / 2],
    [29.8, 128, -Math.PI / 2],
    [14.2, 134, Math.PI / 2],
    [22.0, 147, Math.PI],
  ];
  for (const [bx, bz, rot] of benchPositions) {
    const bg = new THREE.Group();
    bg.position.set(bx, zooGroundY + 0.2, bz);
    bg.rotation.y = rot;
    const seat = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.12, 0.65), timberMat);
    seat.position.y = 0.52;
    const back = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.52, 0.1), timberMat);
    back.position.set(0, 0.84, -0.28);
    back.rotation.x = -0.15;
    for (const lx of [-0.9, 0.9]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.52, 0.6), ironMat);
      leg.position.set(lx, 0.26, 0);
      bg.add(leg);
    }
    bg.add(seat, back);
    zooGroup.add(bg);
  }

  // 10 Victorian Zoo Park Lamp Posts (warm glowing lanterns at dusk & night!)
  const lampBulbGeo = new THREE.SphereGeometry(0.24, 10, 8);
  const lampPositions = [
    [14.0, 58], [30.0, 58],
    [14.0, 82], [30.0, 82],
    [14.0, 108], [30.0, 108],
    [14.0, 132], [30.0, 132],
    [14.0, 148], [30.0, 148],
  ];
  for (const [lx, lz] of lampPositions) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.13, 4.4, 8), ironMat);
    post.position.set(lx, zooGroundY + 2.35, lz);
    post.castShadow = true;
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.32, 6), ironMat);
    cap.position.set(lx, zooGroundY + 4.82, lz);
    const bulbMat = new THREE.MeshStandardMaterial({ color: 0xfff2c2, emissive: 0xffc852, emissiveIntensity: 0.45 });
    const bulb = new THREE.Mesh(lampBulbGeo, bulbMat);
    bulb.position.set(lx, zooGroundY + 4.55, lz);
    zooLampBulbs.push(bulbMat);
    zooGroup.add(post, cap, bulb);
  }

  // Lush Central Floral Planter Islands & Ornamental Park Trees
  const flowerColors = [0xff6b8a, 0xffd166, 0xa855f7, 0xff8c42];
  for (const [fx, fz] of [[22, 68], [22, 114], [22, 138]]) {
    const curb = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.5, 0.55, 16), stoneWallMat);
    curb.position.set(fx, zooGroundY + 0.4, fz);
    const soil = new THREE.Mesh(new THREE.CylinderGeometry(2.05, 2.05, 0.58, 16), new THREE.MeshStandardMaterial({ color: 0x453121, roughness: 0.96 }));
    soil.position.set(fx, zooGroundY + 0.42, fz);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.28, 3.2, 8), timberMat);
    trunk.position.set(fx, zooGroundY + 2.1, fz);
    const canopy = new THREE.Mesh(new THREE.DodecahedronGeometry(1.85, 1), new THREE.MeshStandardMaterial({ color: 0x3b7d3c, roughness: 0.88 }));
    canopy.position.set(fx, zooGroundY + 4.1, fz);
    canopy.castShadow = true;
    zooGroup.add(curb, soil, trunk, canopy);
    for (let fl = 0; fl < 8; fl++) {
      const a = (fl / 8) * Math.PI * 2;
      const bloom = new THREE.Mesh(
        new THREE.SphereGeometry(0.26, 8, 6),
        new THREE.MeshStandardMaterial({ color: flowerColors[fl % flowerColors.length], roughness: 0.7 })
      );
      bloom.position.set(fx + Math.cos(a) * 1.35, zooGroundY + 0.82, fz + Math.sin(a) * 1.35);
      zooGroup.add(bloom);
    }
    colliders.push({ minX: fx - 2.3, maxX: fx + 2.3, minZ: fz - 2.3, maxZ: fz + 2.3, height: 1.5, tag: 'furniture' });
  }

  // Helper for Zoo Perimeter Walls, Iron Bars & Modern Tempered-Glass Viewing Walls!
  function addZooWall(x1, z1, x2, z2, height = 5.8, mode = 'stone', tag = 'zoo_wall') {
    const len = Math.hypot(x2 - x1, z2 - z1);
    const cx = (x1 + x2) / 2;
    const cz = (z1 + z2) / 2;
    const rotY = -Math.atan2(z2 - z1, x2 - x1);

    if (mode === 'glass') {
      // Realistic Modern Zoo Exhibit Wall: natural stone base + gleaming tempered viewing glass + steel posts!
      const g = new THREE.Group();
      g.position.set(cx, zooGroundY, cz);
      g.rotation.y = rotY;
      const baseH = 0.78;
      const base = new THREE.Mesh(new THREE.BoxGeometry(len, baseH, 0.44), stoneWallMat);
      base.position.y = baseH / 2;
      base.castShadow = true;
      base.receiveShadow = true;
      const glassH = Math.max(0.8, height - baseH);
      const glass = new THREE.Mesh(new THREE.BoxGeometry(len - 0.2, glassH, 0.08), viewingGlassMat);
      glass.position.y = baseH + glassH / 2;
      const topRail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.12, 0.16), ironMat);
      topRail.position.y = height;
      g.add(base, glass, topRail);
      const posts = Math.max(2, Math.floor(len / 4.2));
      for (let i = 0; i <= posts; i++) {
        const px = -len / 2 + (i / posts) * len;
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, height, 0.16), ironMat);
        post.position.set(px, height / 2, 0);
        g.add(post);
      }
      zooGroup.add(g);
    } else if (mode === 'bars' || mode === true) {
      const g = new THREE.Group();
      g.position.set(cx, zooGroundY, cz);
      g.rotation.y = rotY;
      const topRail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.18, 0.18), ironMat);
      topRail.position.y = height;
      const botRail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.34, 0.28), stoneWallMat);
      botRail.position.y = 0.17;
      g.add(topRail, botRail);
      const barCount = Math.max(2, Math.floor(len / 0.95));
      for (let i = 0; i <= barCount; i++) {
        const bx = -len / 2 + (i / barCount) * len;
        const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, height, 6), ironMat);
        bar.position.set(bx, height / 2, 0);
        g.add(bar);
      }
      zooGroup.add(g);
    } else {
      const m = new THREE.Mesh(new THREE.BoxGeometry(len, height, 0.82), stoneWallMat);
      m.position.set(cx, zooGroundY + height / 2, cz);
      m.rotation.y = rotY;
      m.castShadow = true;
      m.receiveShadow = true;
      zooGroup.add(m);
      if (height >= 5.0) {
        const cap = new THREE.Mesh(new THREE.BoxGeometry(len, 0.28, 1.05), concreteMat);
        cap.position.set(cx, zooGroundY + height + 0.14, cz);
        cap.rotation.y = rotY;
        zooGroup.add(cap);
      }
    }

    colliders.push({
      minX: Math.min(x1, x2) - 0.42,
      maxX: Math.max(x1, x2) + 0.42,
      minZ: Math.min(z1, z2) - 0.42,
      maxZ: Math.max(z1, z2) + 0.42,
      height,
      tag,
    });
  }

  // Natural Dressed-Stone Zoo Park Perimeter Walls (Height 6.2 — Grand North Entrance Gate at x: 18.4..25.6, z: 52!)
  addZooWall(-12, 52, 18.4, 52, 6.2, 'stone', 'zoo_wall');
  addZooWall(25.6, 52, 56, 52, 6.2, 'stone', 'zoo_wall');
  addZooWall(-12, 152, 56, 152, 6.2, 'stone', 'zoo_wall');
  addZooWall(-12, 52, -12, 152, 6.2, 'stone', 'zoo_wall');
  addZooWall(56, 52, 56, 152, 6.2, 'stone', 'zoo_wall');

  // Inner Player Holding Habitat (15..29, 86..98) — tall iron-bar & glass enclosure with Metal Bar Gate (HIT THE BARS to break out!)
  addZooWall(15, 86, 20.1, 86, 6.2, 'bars', 'fence');
  addZooWall(23.9, 86, 29, 86, 6.2, 'bars', 'fence');
  addZooWall(15, 98, 29, 98, 6.2, 'bars', 'fence');
  addZooWall(15, 86, 15, 98, 6.2, 'bars', 'fence');
  addZooWall(29, 86, 29, 98, 6.2, 'bars', 'fence');

  // Overhead mesh bar roof on Player Holding Habitat so you must HIT THE BARS to break out!
  const encRoofBars = new THREE.Group();
  for (let rx = 16; rx <= 28; rx += 2) {
    const rBar = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 12.2, 6), ironMat);
    rBar.rotation.x = Math.PI / 2;
    rBar.position.set(rx, zooGroundY + 6.2, 92);
    encRoofBars.add(rBar);
  }
  zooGroup.add(encRoofBars);

  // 1) Breakable Metal Bar Habitat Gate (x: 22, z: 86) — HIT THE BAR (Attack / F) 2 times to smash out!
  const gateDoorMesh = new THREE.Group();
  gateDoorMesh.position.set(22, zooGroundY, 86);
  const brightBarMat = new THREE.MeshStandardMaterial({ color: 0x8a9aa8, metalness: 0.85, roughness: 0.25, emissive: 0x263847, emissiveIntensity: 0.35 });
  for (let bx = -1.6; bx <= 1.61; bx += 0.4) {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 6.0, 8), brightBarMat);
    bar.position.set(bx, 3.0, 0);
    bar.castShadow = true;
    gateDoorMesh.add(bar);
  }
  const crossTop = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.24, 0.22), dangerStripeMat);
  crossTop.position.set(0, 3.2, 0);
  const crossMid = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.22, 0.22), dangerStripeMat);
  crossMid.position.set(0, 1.5, 0);
  const barSign = new THREE.Mesh(
    new THREE.PlaneGeometry(3.5, 0.72),
    new THREE.MeshStandardMaterial({ map: createSignTexture('HIT THE BARS (F)', 'ATTACK TO BREAK OUT!', '#7a1c1c', '#ffe878'), side: THREE.DoubleSide })
  );
  barSign.position.set(0, 4.3, 0.16);
  gateDoorMesh.add(crossTop, crossMid, barSign);
  zooGroup.add(gateDoorMesh);

  const gateCollider = {
    minX: 20.0,
    maxX: 24.0,
    minZ: 85.6,
    maxZ: 86.4,
    height: 6.4,
    tag: 'fence',
  };
  colliders.push(gateCollider);

  // 2) Heavy Outer North Exit Security Gate (x: 22, z: 52) — takes 3 Attack hits to break free (or burrow/fly)!
  const outerGateGroup = new THREE.Group();
  outerGateGroup.position.set(22, zooGroundY, 52);
  const outerDoorBody = new THREE.Mesh(new THREE.BoxGeometry(6.8, 4.4, 0.34), ironMat);
  outerDoorBody.position.y = 2.2;
  const outerStripe = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.42, 0.4), dangerStripeMat);
  outerStripe.position.y = 2.2;
  outerGateGroup.add(outerDoorBody, outerStripe);
  zooGroup.add(outerGateGroup);

  const outerGateCollider = {
    minX: 18.4,
    maxX: 25.6,
    minZ: 51.6,
    maxZ: 52.4,
    height: 4.8,
    tag: 'fence',
  };
  colliders.push(outerGateCollider);

  let enclosureGateOpen = false;
  let innerGateHp = 2;
  let outerGateOpen = false;
  let outerGateHp = 3;

  // =========================================================================
  // 1B. 7TH ZOO HABITAT: ALL-WATER MARINE AQUARIUM TERRARIUM + OCEAN TUNNEL!
  // Tank (x: 56..84, z: 76..118) filled 100% with deep water + 2-Hit Underwater Gate (x: 84, z: 97)
  // leading into the built-for-you 92m Underwater Glass/Concrete Water Tunnel -> Open Ocean (x: 176)!
  // =========================================================================
  const aqFloorY = -4.8;
  const aqSurfaceY = WATER_LEVEL;
  const aqWaterMat = new THREE.MeshStandardMaterial({
    color: 0x169ec4,
    roughness: 0.1,
    metalness: 0.18,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const aqSandMat = new THREE.MeshStandardMaterial({ color: 0xdcc592, roughness: 0.94 });
  const aqConcreteMat = new THREE.MeshStandardMaterial({ color: 0x5c6d7a, roughness: 0.82 });
  const tunnelLampMat = new THREE.MeshStandardMaterial({ color: 0xb8fbff, emissive: 0x3ae8ff, emissiveIntensity: 1.5 });

  // Aquarium Sandy Seabed & Shimmering Water Surface (28 x 42)
  const aqBed = new THREE.Mesh(new THREE.BoxGeometry(28.4, 0.4, 42.4), aqSandMat);
  aqBed.position.set(70, aqFloorY - 0.15, 97);
  aqBed.receiveShadow = true;
  const aqWaterTop = new THREE.Mesh(new THREE.PlaneGeometry(28.2, 42.2), aqWaterMat);
  aqWaterTop.rotation.x = -Math.PI / 2;
  aqWaterTop.position.set(70, aqSurfaceY, 97);
  zooGroup.add(aqBed, aqWaterTop);

  // Aquarium Perimeter Glass & Concrete Retaining Walls (West x=56, North z=76, South z=118, East x=84 w/ tunnel mouth z=92..102)
  function addAqWall(x1, z1, x2, z2, glass = true) {
    const len = Math.hypot(x2 - x1, z2 - z1);
    const wallH = 8.4; // Extends from floor (-4.8) up above water (+3.6)!
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(len, wallH, 0.65), glass ? viewingGlassMat : aqConcreteMat);
    mesh.position.set((x1 + x2) / 2, aqFloorY + wallH / 2, (z1 + z2) / 2);
    mesh.rotation.y = -Math.atan2(z2 - z1, x2 - x1);
    zooGroup.add(mesh);
    // Steel coping rail along top of aquarium wall
    const rail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.25, 0.78), ironMat);
    rail.position.set((x1 + x2) / 2, aqFloorY + wallH, (z1 + z2) / 2);
    rail.rotation.y = mesh.rotation.y;
    zooGroup.add(rail);
    colliders.push({
      minX: Math.min(x1, x2) - 0.45,
      maxX: Math.max(x1, x2) + 0.45,
      minZ: Math.min(z1, z2) - 0.45,
      maxZ: Math.max(z1, z2) + 0.45,
      height: 8.5,
      tag: 'zoo_wall',
    });
  }
  addAqWall(56, 76, 84, 76, true);
  addAqWall(56, 118, 84, 118, true);
  addAqWall(56, 76, 56, 118, true); // Panoramic West glass facing Zoo Promenade!
  addAqWall(84, 76, 84, 92, false);
  addAqWall(84, 102, 84, 118, false);

  // Readable Zoo Aquarium Plaque facing the Zoo & inside the tank
  const aqSign = new THREE.Mesh(
    new THREE.PlaneGeometry(7.2, 1.5),
    new THREE.MeshStandardMaterial({
      map: createSignTexture('MARINE AQUARIUM TERRARIUM', '100% WATER HABITAT · OCEAN TUNNEL EAST →', '#0d4766', '#8cf5ff'),
      side: THREE.DoubleSide,
    })
  );
  aqSign.position.set(55.4, zooGroundY + 3.2, 97);
  aqSign.rotation.y = -Math.PI / 2;
  zooGroup.add(aqSign);

  // Realistic Coral Formations, Underwater Rocks & Swaying Kelp inside the All-Water Aquarium Tank
  const coralColors = [0xff6b8a, 0xff9f43, 0x38d9a9, 0xa855f7, 0xffd166];
  const kelpAqMat = new THREE.MeshStandardMaterial({ color: 0x24824e, roughness: 0.78 });
  for (let i = 0; i < 14; i++) {
    const cx = 59 + (i % 5) * 5.2;
    const cz = 80 + Math.floor(i / 5) * 14 + (i % 2) * 3;
    if (Math.hypot(cx - 70, cz - 97) < 4.5) continue;
    const cMesh = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.65 + (i % 3) * 0.28, 1),
      new THREE.MeshStandardMaterial({ color: coralColors[i % coralColors.length], roughness: 0.72 })
    );
    cMesh.scale.set(1.1, 0.75, 1.0);
    cMesh.position.set(cx, aqFloorY + 0.55, cz);
    zooGroup.add(cMesh);
    if (i % 2 === 0) {
      const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 3.2, 6), kelpAqMat);
      stalk.position.set(cx + 0.9, aqFloorY + 1.6, cz - 0.5);
      zooGroup.add(stalk);
    }
  }

  // 3) 2-HIT BREAKABLE UNDERWATER OCEAN-TUNNEL GATE (x: 84, z: 92..102)
  const aquariumGateGroup = new THREE.Group();
  aquariumGateGroup.position.set(84, aqFloorY, 97);
  const aqBarMat = new THREE.MeshStandardMaterial({ color: 0x90a8ba, metalness: 0.88, roughness: 0.22, emissive: 0x1b465c, emissiveIntensity: 0.45 });
  for (let bz = -4.5; bz <= 4.51; bz += 0.75) {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 5.2, 8), aqBarMat);
    bar.position.set(0, 2.6, bz);
    aquariumGateGroup.add(bar);
  }
  const aqCross1 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 9.8), dangerStripeMat);
  aqCross1.position.set(0, 1.6, 0);
  const aqCross2 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 9.8), dangerStripeMat);
  aqCross2.position.set(0, 3.4, 0);
  const aqGateSign = new THREE.Mesh(
    new THREE.PlaneGeometry(5.6, 1.15),
    new THREE.MeshStandardMaterial({
      map: createSignTexture('BREAK GATE (2 HITS · F)', 'SWIM EAST THROUGH OCEAN TUNNEL →', '#7a1c1c', '#ffe878'),
      side: THREE.DoubleSide,
    })
  );
  aqGateSign.position.set(-0.22, 2.6, 0);
  aqGateSign.rotation.y = -Math.PI / 2;
  aquariumGateGroup.add(aqCross1, aqCross2, aqGateSign);
  zooGroup.add(aquariumGateGroup);

  const aquariumGateCollider = {
    minX: 83.4,
    maxX: 84.6,
    minZ: 91.6,
    maxZ: 102.4,
    height: 8.0,
    tag: 'fence',
  };
  colliders.push(aquariumGateCollider);

  let aquariumGateOpen = false;
  let aquariumGateHp = 2;

  // BUILT-FOR-YOU ARCHED UNDERWATER WATER TUNNEL (x: 84 -> 176, z: 92..102) LEADING STRAIGHT INTO THE OCEAN!
  const tunnelLen = 92;
  const tunnelMidX = 84 + tunnelLen / 2;
  const tunnelBed = new THREE.Mesh(new THREE.BoxGeometry(tunnelLen, 0.4, 10.6), aqSandMat);
  tunnelBed.position.set(tunnelMidX, aqFloorY - 0.15, 97);
  const tunnelWater = new THREE.Mesh(new THREE.PlaneGeometry(tunnelLen + 4, 10.2), aqWaterMat);
  tunnelWater.rotation.x = -Math.PI / 2;
  tunnelWater.position.set(tunnelMidX, aqSurfaceY, 97);
  // Translucent curved glass tunnel roof arching cleanly over the water corridor!
  const tunnelArchGeo = new THREE.CylinderGeometry(5.3, 5.3, tunnelLen, 16, 1, true, 0, Math.PI);
  tunnelArchGeo.rotateZ(Math.PI / 2);
  const tunnelArch = new THREE.Mesh(tunnelArchGeo, viewingGlassMat);
  tunnelArch.position.set(tunnelMidX, aqSurfaceY - 0.2, 97);
  zooGroup.add(tunnelBed, tunnelWater, tunnelArch);

  // Ribbed Steel Structural Arches & Glowing Cyan Underwater Guide Lamps every 10 units all the way to the Ocean!
  const ribGeo = new THREE.TorusGeometry(5.35, 0.2, 8, 20, Math.PI);
  ribGeo.rotateY(Math.PI / 2);
  for (let tx = 86; tx <= 174; tx += 11) {
    const rib = new THREE.Mesh(ribGeo, ironMat);
    rib.position.set(tx, aqSurfaceY - 0.2, 97);
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.18, 0.48), tunnelLampMat);
    lamp.position.set(tx, aqSurfaceY - 0.42, 97);
    zooGroup.add(rib, lamp);
  }
  // Open Ocean Exit Arch Sign at x = 175
  const oceanExitSign = new THREE.Mesh(
    new THREE.PlaneGeometry(6.8, 1.3),
    new THREE.MeshStandardMaterial({
      map: createSignTexture('OPEN OCEAN FREEDOM →', 'SWIM OUT INTO THE CORAL REEF!', '#0b5e66', '#9effd8'),
      side: THREE.DoubleSide,
    })
  );
  oceanExitSign.position.set(175.5, aqSurfaceY + 1.8, 97);
  oceanExitSign.rotation.y = -Math.PI / 2;
  zooGroup.add(oceanExitSign);

  // Tunnel Side Walls (z = 92 & z = 102) keeping swimmers guided straight from Aquarium to Open Ocean!
  for (const tz of [91.8, 102.2]) {
    const sideWall = new THREE.Mesh(new THREE.BoxGeometry(tunnelLen, 5.2, 0.45), aqConcreteMat);
    sideWall.position.set(tunnelMidX, aqFloorY + 2.6, tz);
    zooGroup.add(sideWall);
    colliders.push({
      minX: 84,
      maxX: 175.5,
      minZ: tz - 0.45,
      maxZ: tz + 0.45,
      height: 5.5,
      tag: 'zoo_wall',
    });
  }

  function setEnclosureGateOpen(open) {
    enclosureGateOpen = open;
    innerGateHp = open ? 0 : 2;
    gateDoorMesh.visible = !open;
    gateCollider.height = open ? -10 : 6.4;

    aquariumGateOpen = open;
    aquariumGateHp = open ? 0 : 2;
    aquariumGateGroup.visible = !open;
    aquariumGateCollider.height = open ? -10 : 8.0;

    if (!open) {
      outerGateOpen = false;
      outerGateHp = 3;
      outerGateGroup.visible = true;
      outerGateCollider.height = 4.8;
    }
  }

  function damageGates(pos, radius = 5.5) {
    // 1. Aquarium Ocean-Tunnel Gate (EXACTLY 2 HITS to swim through the water tunnel to the Ocean!)
    if (!aquariumGateOpen && Math.hypot(pos.x - 84, pos.z - 97) < radius + 2.8) {
      aquariumGateHp--;
      if (aquariumGateHp <= 0) {
        aquariumGateOpen = true;
        aquariumGateGroup.visible = false;
        aquariumGateCollider.height = -10;
        return { broken: true, which: 'aquarium', remaining: 0 };
      }
      return { broken: false, which: 'aquarium', remaining: aquariumGateHp };
    }
    const nearHabitatBars =
      Math.hypot(pos.x - 22, pos.z - 86) < radius + 1.5 ||
      (pos.x >= 14.5 && pos.x <= 29.5 && Math.abs(pos.z - 86) < 4.5);
    if (!enclosureGateOpen && nearHabitatBars) {
      innerGateHp--;
      if (innerGateHp <= 0) {
        enclosureGateOpen = true;
        gateDoorMesh.visible = false;
        gateCollider.height = -10;
        return { broken: true, which: 'inner', remaining: 0 };
      }
      return { broken: false, which: 'inner', remaining: innerGateHp };
    }
    if (!outerGateOpen && Math.hypot(pos.x - 22, pos.z - 52) < radius + 1.0) {
      outerGateHp--;
      if (outerGateHp <= 0) {
        outerGateOpen = true;
        outerGateGroup.visible = false;
        outerGateCollider.height = -10;
        return { broken: true, which: 'outer', remaining: 0 };
      }
      return { broken: false, which: 'outer', remaining: outerGateHp };
    }
    return null;
  }

  // --- 6 REALISTIC GLASS-WALLED NATURALISTIC ZOO HABITATS WITH EDUCATIONAL PLAQUES & LIVING ANIMALS! ---
  const zooAnimals = [];
  const rockDecorMat = new THREE.MeshStandardMaterial({ color: 0x7c766b, roughness: 0.92 });
  const iceDecorMat = new THREE.MeshStandardMaterial({ color: 0x9ce2ff, roughness: 0.14, metalness: 0.15 });
  const treeLeafMat = new THREE.MeshStandardMaterial({ color: 0x3b7a38, roughness: 0.88 });
  const bambooMat = new THREE.MeshStandardMaterial({ color: 0x569e42, roughness: 0.65 });
  const trunkDecorMat = new THREE.MeshStandardMaterial({ color: 0x6b4b2e, roughness: 0.92 });
  const exhibitWaterMat = new THREE.MeshStandardMaterial({ color: 0x1d8eb0, roughness: 0.12, metalness: 0.2, transparent: true, opacity: 0.84 });

  for (const hab of ZOO_HABITATS) {
    const w = hab.maxX - hab.minX;
    const d = hab.maxZ - hab.minZ;
    const cx = (hab.minX + hab.maxX) / 2;
    const cz = (hab.minZ + hab.maxZ) / 2;

    // Naturalistic biome ground pad
    const floor = new THREE.Mesh(
      new THREE.BoxGeometry(w, 0.28, d),
      new THREE.MeshStandardMaterial({ color: hab.floorColor, roughness: 0.93 })
    );
    floor.position.set(cx, zooGroundY + 0.1, cz);
    floor.receiveShadow = true;
    zooGroup.add(floor);

    // Modern Tempered Viewing Glass Exhibit Walls with a Keeper Access Opening on the walkway side!
    const isWest = cx < 22;
    const innerEdgeX = isWest ? hab.maxX : hab.minX;
    addZooWall(hab.minX, hab.minZ, hab.maxX, hab.minZ, 2.3, 'glass', 'fence');
    addZooWall(hab.minX, hab.maxZ, hab.maxX, hab.maxZ, 2.3, 'glass', 'fence');
    addZooWall(innerEdgeX, hab.minZ, innerEdgeX, cz - 3.6, 2.3, 'glass', 'fence');
    addZooWall(innerEdgeX, cz + 3.6, innerEdgeX, hab.maxZ, 2.3, 'glass', 'fence');

    // Readable Brass-Framed Educational Zoo Plaque mounted outside each habitat along the walkway!
    const plaqueStand = new THREE.Group();
    const px = isWest ? innerEdgeX + 1.0 : innerEdgeX - 1.0;
    plaqueStand.position.set(px, zooGroundY + 0.2, cz - 5.5);
    plaqueStand.rotation.y = isWest ? Math.PI / 2 : -Math.PI / 2;
    const pLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 1.15, 8), ironMat);
    pLeg.position.y = 0.58;
    const pBoard = new THREE.Mesh(
      new THREE.BoxGeometry(1.9, 0.82, 0.08),
      new THREE.MeshStandardMaterial({ map: createSignTexture(hab.name, hab.subtitle, '#1b3d2b', '#f5d77f'), roughness: 0.4 })
    );
    pBoard.position.set(0, 1.25, 0);
    pBoard.rotation.x = -0.38;
    plaqueStand.add(pLeg, pBoard);
    zooGroup.add(plaqueStand);

    // Rich Naturalistic Habitat Scenery
    if (hab.id === 'lion_savanna') {
      const prideRock = new THREE.Mesh(new THREE.DodecahedronGeometry(3.2, 1), rockDecorMat);
      prideRock.scale.set(1.5, 0.78, 1.2);
      prideRock.position.set(cx - 2.5, zooGroundY + 1.25, cz);
      prideRock.castShadow = true;
      const acaciaTrunk = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.42, 4.8, 8), trunkDecorMat);
      acaciaTrunk.position.set(cx + 3.2, zooGroundY + 2.4, cz - 5.5);
      const acaciaTop = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 2.2, 0.9, 10), treeLeafMat);
      acaciaTop.position.set(cx + 3.2, zooGroundY + 4.9, cz - 5.5);
      const pool = new THREE.Mesh(new THREE.CircleGeometry(3.0, 18), exhibitWaterMat);
      pool.rotation.x = -Math.PI / 2;
      pool.position.set(cx + 2.5, zooGroundY + 0.27, cz + 6);
      zooGroup.add(prideRock, acaciaTrunk, acaciaTop, pool);
    } else if (hab.id === 'cougar_canyon') {
      for (const [rx, rz, rs] of [[cx + 2, cz - 4, 2.4], [cx - 2.5, cz + 5.5, 2.0]]) {
        const mesa = new THREE.Mesh(new THREE.CylinderGeometry(rs * 0.7, rs, 3.6, 8), new THREE.MeshStandardMaterial({ color: 0xb05b3b, roughness: 0.9 }));
        mesa.position.set(rx, zooGroundY + 1.8, rz);
        mesa.castShadow = true;
        zooGroup.add(mesa);
      }
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.42, 5.4, 8), trunkDecorMat);
      log.rotation.z = Math.PI / 2 - 0.15;
      log.position.set(cx, zooGroundY + 1.2, cz);
      zooGroup.add(log);
    } else if (hab.id === 'python_jungle') {
      const swamp = new THREE.Mesh(new THREE.CircleGeometry(5.2, 20), exhibitWaterMat);
      swamp.rotation.x = -Math.PI / 2;
      swamp.position.set(cx, zooGroundY + 0.27, cz);
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 5.8, 8), trunkDecorMat);
      log.rotation.z = Math.PI / 2;
      log.position.set(cx - 2, zooGroundY + 0.55, cz - 6);
      zooGroup.add(swamp, log);
    } else if (hab.id === 'arctic_cove') {
      const icePool = new THREE.Mesh(new THREE.CircleGeometry(5.5, 20), exhibitWaterMat);
      icePool.rotation.x = -Math.PI / 2;
      icePool.position.set(cx, zooGroundY + 0.27, cz);
      zooGroup.add(icePool);
      for (const [ix, iz, ih] of [[cx + 4, cz - 5, 4.2], [cx - 3, cz + 6, 3.4], [cx + 5, cz + 5, 3.8]]) {
        const berg = new THREE.Mesh(new THREE.ConeGeometry(1.7, ih, 6), iceDecorMat);
        berg.position.set(ix, zooGroundY + ih / 2, iz);
        berg.castShadow = true;
        zooGroup.add(berg);
      }
    } else if (hab.id === 'safari_meadow') {
      const feeder = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.4, 1.4), timberMat);
      feeder.position.set(cx + 3, zooGroundY + 0.9, cz - 5);
      const hay = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.6, 1.1), new THREE.MeshStandardMaterial({ color: 0xe0b952, roughness: 0.95 }));
      hay.position.set(cx + 3, zooGroundY + 1.65, cz - 5);
      const treeT = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.48, 5.6, 8), trunkDecorMat);
      treeT.position.set(cx - 3.5, zooGroundY + 2.8, cz + 4);
      const treeC = new THREE.Mesh(new THREE.DodecahedronGeometry(3.0, 1), treeLeafMat);
      treeC.position.set(cx - 3.5, zooGroundY + 6.0, cz + 4);
      zooGroup.add(feeder, hay, treeT, treeC);
    } else if (hab.id === 'panda_dragon') {
      for (let b = 0; b < 14; b++) {
        const bx = cx - 6 + (b % 5) * 2.8;
        const bz = cz - 7 + Math.floor(b / 5) * 5.2;
        const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 4.8 + (b % 3), 6), bambooMat);
        stalk.position.set(bx, zooGroundY + 2.5, bz);
        zooGroup.add(stalk);
      }
      const spire = new THREE.Mesh(new THREE.ConeGeometry(1.6, 5.2, 6), rockDecorMat);
      spire.position.set(cx + 4.5, zooGroundY + 2.6, cz + 5);
      zooGroup.add(spire);
    }

    // Spawn Territorial 3D Zoo Animals inside each habitat!
    for (const aDef of hab.animals) {
      const spec = getAnimalSpec(aDef.animalId);
      const rig = buildAnimalModel(aDef.animalId);
      rig.root.position.set(aDef.x, zooGroundY + 0.22, aDef.z);

      const aggroDot = new THREE.Mesh(
        new THREE.ConeGeometry(0.22, 0.55, 6),
        new THREE.MeshBasicMaterial({ color: 0xff3b3b })
      );
      aggroDot.rotation.x = Math.PI;
      aggroDot.position.y = 2.35;
      aggroDot.visible = false;
      rig.root.add(aggroDot);

      zooGroup.add(rig.root);
      zooAnimals.push({
        habitat: hab,
        animalId: aDef.animalId,
        spec,
        rig,
        aggroDot,
        home: new THREE.Vector3(aDef.x, zooGroundY + 0.22, aDef.z),
        pos: new THREE.Vector3(aDef.x, zooGroundY + 0.22, aDef.z),
        yaw: Math.random() * Math.PI * 2,
        wanderTimer: 1.5,
        attackCooldown: 0,
        attackAnim: 0,
        stunTimer: 0,
        alerted: false,
      });
    }
  }

  // --- 16 LIVING, ANIMATED 3D ZOO VISITORS (Families, Adults & Kids taking Photos!) ---
  const zooVisitors = [];
  const visitorOutfits = [
    { shirt: 0xd94f4f, pants: 0x2d4366, skin: 0xebb995, hair: 0x3b2618, hat: 0xf2d58a, cam: true, pack: true, scale: 1.0 },
    { shirt: 0x3d8bc9, pants: 0x353b42, skin: 0xc98c65, hair: 0x1a1512, hat: null, cam: false, pack: true, scale: 0.96 },
    { shirt: 0xe8a838, pants: 0x455a44, skin: 0xf0c7a8, hair: 0x8f5b2c, hat: 0xd95b43, cam: false, pack: false, scale: 0.72 }, // Kid!
    { shirt: 0x52a36e, pants: 0x3a4961, skin: 0x8c593a, hair: 0x171311, hat: 0xebe4d4, cam: true, pack: false, scale: 1.02 },
    { shirt: 0x8e5ec4, pants: 0x2e3138, skin: 0xe6b492, hair: 0x291d16, hat: null, cam: true, pack: true, scale: 0.95 },
    { shirt: 0xe06b95, pants: 0x3b5882, skin: 0xf2ccb0, hair: 0xd6a656, hat: null, cam: false, pack: false, scale: 0.74 }, // Kid!
    { shirt: 0x2e858c, pants: 0x473d33, skin: 0xd69d76, hair: 0x211914, hat: 0x4a5568, cam: true, pack: true, scale: 1.04 },
    { shirt: 0xc76238, pants: 0x344257, skin: 0xebb995, hair: 0x6b4528, hat: null, cam: false, pack: false, scale: 0.98 },
  ];
  const visitorWalkNodes = [
    new THREE.Vector3(14.5, zooGroundY + 0.2, 62),
    new THREE.Vector3(29.5, zooGroundY + 0.2, 62),
    new THREE.Vector3(14.5, zooGroundY + 0.2, 76),
    new THREE.Vector3(29.5, zooGroundY + 0.2, 76),
    new THREE.Vector3(14.5, zooGroundY + 0.2, 100),
    new THREE.Vector3(29.5, zooGroundY + 0.2, 100),
    new THREE.Vector3(14.5, zooGroundY + 0.2, 118),
    new THREE.Vector3(29.5, zooGroundY + 0.2, 118),
    new THREE.Vector3(14.5, zooGroundY + 0.2, 134),
    new THREE.Vector3(29.5, zooGroundY + 0.2, 134),
    new THREE.Vector3(22.0, zooGroundY + 0.2, 146),
  ];

  for (let i = 0; i < 16; i++) {
    const o = visitorOutfits[i % visitorOutfits.length];
    const rig = buildHumanMesh({
      shirtColor: o.shirt,
      pantsColor: o.pants,
      hatColor: o.hat,
      skinColor: o.skin,
      hairColor: o.hair,
      isVisitor: true,
      hasBackpack: o.pack,
      hasCamera: o.cam,
      scale: o.scale,
    });
    const startNode = visitorWalkNodes[i % visitorWalkNodes.length];
    const pos = startNode.clone().add(new THREE.Vector3((Math.random() - 0.5) * 3.0, 0, (Math.random() - 0.5) * 4.0));
    rig.root.position.copy(pos);
    zooGroup.add(rig.root);

    zooVisitors.push({
      rig,
      pos,
      yaw: Math.random() * Math.PI * 2,
      targetIdx: (i + 2) % visitorWalkNodes.length,
      pauseTimer: Math.random() * 4.0,
      flashTimer: 0,
      nextPhotoTimer: 3 + Math.random() * 6,
      speed: (2.2 + Math.random() * 1.1) * (o.scale < 0.85 ? 0.9 : 1.0),
    });
  }

  function stunZooAnimals(center, radius, duration = 4.5) {
    let count = 0;
    for (const za of zooAnimals) {
      if (Math.hypot(za.pos.x - center.x, za.pos.z - center.z) <= radius) {
        za.stunTimer = Math.max(za.stunTimer, duration);
        za.alerted = false;
        za.aggroDot.visible = false;
        count++;
      }
    }
    return count;
  }

  // --- 2 ZOO WATCHTOWERS OUTSIDE THE ZOO, NEXT TO THE PERIMETER (dodgeable by Crouching!) ---
  const spotlights = [];
  const towerDefs = [
    // Outside North Zoo Gate & Street edge (z < 52)
    { x: 10.0, z: 48.0, sweepCenterX: 16.0, sweepCenterZ: 42.0, sweepAmpX: 11.0, sweepAmpZ: 4.5, speed: 0.72, phase: 0.0 },
    // Outside East Zoo Perimeter Wall (x > 56)
    { x: 60.5, z: 68.0, sweepCenterX: 67.5, sweepCenterZ: 74.0, sweepAmpX: 6.5, sweepAmpZ: 12.0, speed: 0.68, phase: 2.4 },
  ];

  const coneMat = new THREE.MeshBasicMaterial({
    color: 0xfff08a,
    transparent: true,
    opacity: 0.22,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const discMat = new THREE.MeshBasicMaterial({
    color: 0xffe966,
    transparent: true,
    opacity: 0.48,
    depthWrite: false,
  });
  const lampHeadMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xffe670,
    emissiveIntensity: 1.8,
  });

  for (const td of towerDefs) {
    const tower = new THREE.Group();
    tower.position.set(td.x, zooGroundY, td.z);

    for (const lx of [-0.9, 0.9]) {
      for (const lz of [-0.9, 0.9]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 8.6, 6), ironMat);
        leg.position.set(lx, 4.3, lz);
        tower.add(leg);
      }
    }
    const plat = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.3, 2.6), ironMat);
    plat.position.y = 8.6;
    tower.add(plat);

    const head = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.55, 0.9, 10), lampHeadMat);
    head.position.y = 9.2;
    tower.add(head);
    zooGroup.add(tower);

    const beamGeo = new THREE.ConeGeometry(4.3, 1, 16, 1, true);
    beamGeo.translate(0, -0.5, 0);
    beamGeo.rotateX(-Math.PI / 2);
    const beamMesh = new THREE.Mesh(beamGeo, coneMat.clone());
    beamMesh.position.set(td.x, zooGroundY + 9.2, td.z);
    zooGroup.add(beamMesh);

    const spotDisc = new THREE.Mesh(new THREE.CircleGeometry(4.15, 22), discMat.clone());
    spotDisc.rotation.x = -Math.PI / 2;
    spotDisc.position.set(td.sweepCenterX, zooGroundY + 0.25, td.sweepCenterZ);
    zooGroup.add(spotDisc);

    spotlights.push({
      ...td,
      origin: new THREE.Vector3(td.x, zooGroundY + 9.2, td.z),
      target: new THREE.Vector3(td.sweepCenterX, zooGroundY + 0.25, td.sweepCenterZ),
      radius: 4.15,
      beamMesh,
      spotDisc,
      head,
    });
  }

  // =========================================================================
  // 2. 3D ROAMING WILD PREY ACROSS EVERY BIOME!
  // =========================================================================
  const preyList = [];

  function buildPreyMesh(kind) {
    const g = new THREE.Group();
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x111111 });

    if (kind === 'mouse' || kind === 'vole') {
      const furCol = kind === 'vole' ? 0xdde3eb : 0x8f7e6c;
      const bodyMat = new THREE.MeshStandardMaterial({ color: furCol, roughness: 0.92 });
      const pinkMat = new THREE.MeshStandardMaterial({ color: 0xe6a1ab, roughness: 0.7 });
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), bodyMat);
      body.scale.set(0.85, 0.78, 1.35);
      body.position.y = 0.2;
      body.castShadow = true;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), bodyMat);
      head.scale.set(0.9, 0.85, 1.25);
      head.position.set(0, 0.24, 0.26);
      const nose = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), pinkMat);
      nose.position.set(0, 0.23, 0.43);
      for (const s of [-1, 1]) {
        const ear = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), pinkMat);
        ear.scale.set(1, 1, 0.35);
        ear.position.set(s * 0.11, 0.35, 0.2);
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 6), eyeMat);
        eye.position.set(s * 0.075, 0.27, 0.35);
        g.add(ear, eye);
      }
      const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.025, 0.48, 6), pinkMat);
      tail.rotation.x = Math.PI / 2 - 0.15;
      tail.position.set(0, 0.16, -0.45);
      g.add(body, head, nose, tail);
    } else if (kind === 'lizard') {
      const mat = new THREE.MeshStandardMaterial({ color: 0x6ea84f, roughness: 0.6 });
      const stripe = new THREE.MeshStandardMaterial({ color: 0xd9a841, roughness: 0.7 });
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.42, 6, 10), mat);
      body.rotation.x = Math.PI / 2;
      body.position.y = 0.14;
      body.castShadow = true;
      const head = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.26, 8), stripe);
      head.rotation.x = Math.PI / 2;
      head.position.set(0, 0.16, 0.4);
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.65, 7), mat);
      tail.rotation.x = -Math.PI / 2;
      tail.position.set(0, 0.12, -0.55);
      g.add(body, head, tail);
      for (const s of [-1, 1]) {
        for (const lz of [-0.14, 0.14]) {
          const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.16, 4, 6), mat);
          leg.rotation.z = s * 1.1;
          leg.position.set(s * 0.16, 0.09, lz);
          g.add(leg);
        }
      }
    } else if (kind === 'crab') {
      const mat = new THREE.MeshStandardMaterial({ color: 0xd94b34, roughness: 0.45 });
      const shell = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), mat);
      shell.scale.set(1.25, 0.55, 0.95);
      shell.position.y = 0.18;
      shell.castShadow = true;
      g.add(shell);
      for (const s of [-1, 1]) {
        const claw = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), mat);
        claw.scale.set(0.85, 0.7, 1.35);
        claw.position.set(s * 0.28, 0.2, 0.24);
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 6), eyeMat);
        eye.position.set(s * 0.11, 0.34, 0.18);
        g.add(claw, eye);
      }
    } else if (kind === 'wild_bunny') {
      const mat = new THREE.MeshStandardMaterial({ color: 0xb0967b, roughness: 0.92 });
      const white = new THREE.MeshStandardMaterial({ color: 0xf4efe8, roughness: 0.95 });
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), mat);
      body.scale.set(0.85, 0.85, 1.3);
      body.position.y = 0.24;
      body.castShadow = true;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), mat);
      head.position.set(0, 0.36, 0.24);
      const tail = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), white);
      tail.position.set(0, 0.24, -0.32);
      for (const s of [-1, 1]) {
        const ear = new THREE.Mesh(new THREE.CapsuleGeometry(0.032, 0.22, 4, 6), mat);
        ear.position.set(s * 0.07, 0.56, 0.2);
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 6), eyeMat);
        eye.position.set(s * 0.09, 0.4, 0.35);
        g.add(ear, eye);
      }
      g.add(body, head, tail);
    } else if (kind === 'frog') {
      const mat = new THREE.MeshStandardMaterial({ color: 0x3da842, roughness: 0.35 });
      const belly = new THREE.MeshStandardMaterial({ color: 0xb8e878, roughness: 0.5 });
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.19, 10, 8), mat);
      body.scale.set(1.05, 0.72, 1.25);
      body.position.y = 0.16;
      const throat = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8), belly);
      throat.position.set(0, 0.14, 0.16);
      for (const s of [-1, 1]) {
        const eyeBump = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), mat);
        eyeBump.position.set(s * 0.1, 0.28, 0.15);
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 6), eyeMat);
        eye.position.set(s * 0.11, 0.3, 0.19);
        g.add(eyeBump, eye);
      }
      g.add(body, throat);
    } else if (kind === 'pheasant') {
      const mat = new THREE.MeshStandardMaterial({ color: 0x9c4e28, roughness: 0.85 });
      const headMat = new THREE.MeshStandardMaterial({ color: 0x1d6b4b, roughness: 0.55 });
      const beakMat = new THREE.MeshStandardMaterial({ color: 0xe8b938, roughness: 0.5 });
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), mat);
      body.scale.set(0.85, 0.8, 1.35);
      body.position.y = 0.34;
      body.castShadow = true;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), headMat);
      head.position.set(0, 0.56, 0.28);
      const beak = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.12, 6), beakMat);
      beak.rotation.x = Math.PI / 2;
      beak.position.set(0, 0.55, 0.42);
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.72, 6), mat);
      tail.rotation.x = -Math.PI / 2 + 0.18;
      tail.position.set(0, 0.38, -0.58);
      g.add(body, head, beak, tail);
    } else if (kind === 'fawn') {
      const mat = new THREE.MeshStandardMaterial({ color: 0xb87b44, roughness: 0.88 });
      const spotMat = new THREE.MeshStandardMaterial({ color: 0xf7ecd8, roughness: 0.9 });
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.52, 6, 10), mat);
      body.rotation.x = Math.PI / 2;
      body.position.y = 0.62;
      body.castShadow = true;
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 0.42, 8), mat);
      neck.position.set(0, 0.88, 0.32);
      neck.rotation.x = 0.3;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), mat);
      head.scale.set(0.85, 0.85, 1.35);
      head.position.set(0, 1.08, 0.44);
      for (const [lx, lz] of [[-0.14, 0.22], [0.14, 0.22], [-0.14, -0.22], [0.14, -0.22]]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.032, 0.58, 6), mat);
        leg.position.set(lx, 0.29, lz);
        g.add(leg);
      }
      for (const [sx, sz] of [[-0.12, 0.1], [0.12, -0.08], [-0.1, -0.18], [0.1, 0.14]]) {
        const sp = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 6), spotMat);
        sp.position.set(sx, 0.78, sz);
        g.add(sp);
      }
      g.add(body, neck, head);
    } else if (kind === 'scorpion') {
      const mat = new THREE.MeshStandardMaterial({ color: 0x3b2c20, roughness: 0.42, metalness: 0.2 });
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.3, 6, 8), mat);
      body.rotation.x = Math.PI / 2;
      body.position.y = 0.12;
      const tail = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.042, 6, 12, Math.PI * 1.15), mat);
      tail.rotation.y = Math.PI / 2;
      tail.position.set(0, 0.28, -0.22);
      for (const s of [-1, 1]) {
        const pincer = new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 6), mat);
        pincer.scale.set(0.7, 0.55, 1.5);
        pincer.position.set(s * 0.18, 0.14, 0.28);
        g.add(pincer);
      }
      g.add(body, tail);
    } else if (kind === 'reef_fish' || kind === 'salmon') {
      const isSal = kind === 'salmon';
      const bodyCol = isSal ? 0x9ab8c9 : 0xff9b26;
      const finCol = isSal ? 0x627c8f : 0x24b8d9;
      const mat = new THREE.MeshStandardMaterial({ color: bodyCol, roughness: 0.28, metalness: 0.25 });
      const finMat = new THREE.MeshStandardMaterial({ color: finCol, roughness: 0.35 });
      const body = new THREE.Mesh(new THREE.SphereGeometry(isSal ? 0.24 : 0.19, 12, 10), mat);
      body.scale.set(0.55, 0.85, isSal ? 2.1 : 1.55);
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.28, 6), finMat);
      tail.rotation.x = -Math.PI / 2;
      tail.position.z = isSal ? -0.52 : -0.34;
      const dorsal = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.22, 5), finMat);
      dorsal.position.set(0, 0.18, -0.05);
      g.add(body, tail, dorsal);
    } else if (kind === 'jellyfish') {
      const mat = new THREE.MeshStandardMaterial({
        color: 0xe68aff,
        emissive: 0xa638e6,
        emissiveIntensity: 0.55,
        roughness: 0.15,
        transparent: true,
        opacity: 0.78,
      });
      const bell = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.62), mat);
      bell.position.y = 0.2;
      g.add(bell);
      for (let t = 0; t < 4; t++) {
        const a = (t / 4) * Math.PI * 2;
        const tent = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.01, 0.55, 5), mat);
        tent.position.set(Math.cos(a) * 0.12, -0.1, Math.sin(a) * 0.12);
        g.add(tent);
      }
    } else {
      // Forest Squirrel
      const mat = new THREE.MeshStandardMaterial({ color: 0xa66332, roughness: 0.9 });
      const belly = new THREE.MeshStandardMaterial({ color: 0xe6d4bc, roughness: 0.92 });
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.28, 6, 10), mat);
      body.rotation.x = Math.PI / 2;
      body.position.y = 0.25;
      body.castShadow = true;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), mat);
      head.position.set(0, 0.34, 0.28);
      const tail = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), belly);
      tail.scale.set(0.8, 1.85, 0.9);
      tail.position.set(0, 0.48, -0.28);
      tail.rotation.x = -0.35;
      g.add(body, head, tail);
    }
    return g;
  }

  const preySpawns = [
    // Neighborhood & Backyard mice, squirrels, wild bunnies & pheasants
    { kind: 'mouse', x: -24, z: -18 },
    { kind: 'mouse', x: 24, z: 18 },
    { kind: 'squirrel', x: -32, z: -18 },
    { kind: 'wild_bunny', x: 28, z: -14 },
    { kind: 'wild_bunny', x: -36, z: 14 },
    { kind: 'pheasant', x: 48, z: -8 },
    { kind: 'mouse', x: -52, z: 22 },
    { kind: 'squirrel', x: 58, z: 14 },
    // Big Forest (Rich forest ecosystem: squirrels, mice, bunnies, pheasants, fawns, frogs!)
    { kind: 'squirrel', x: -58, z: -48 },
    { kind: 'squirrel', x: -96, z: -60 },
    { kind: 'squirrel', x: -128, z: -92 },
    { kind: 'mouse', x: -72, z: -106 },
    { kind: 'squirrel', x: -45, z: -85 },
    { kind: 'wild_bunny', x: -85, z: -38 },
    { kind: 'wild_bunny', x: -145, z: -45 },
    { kind: 'wild_bunny', x: -195, z: -95 },
    { kind: 'pheasant', x: -110, z: -135 },
    { kind: 'pheasant', x: -175, z: -140 },
    { kind: 'fawn', x: -155, z: -155 },
    { kind: 'fawn', x: -92, z: -175 },
    { kind: 'fawn', x: -210, z: -60 },
    { kind: 'frog', x: -188, z: -112 },
    { kind: 'mouse', x: -185, z: -88 },
    { kind: 'squirrel', x: -192, z: -104 },
    // Tropical Rainforest Jungle & Volcanic Foothills
    { kind: 'frog', x: -265, z: -40 },
    { kind: 'frog', x: -310, z: 25 },
    { kind: 'lizard', x: -285, z: -95 },
    { kind: 'pheasant', x: -340, z: -20 },
    { kind: 'fawn', x: -255, z: 85 },
    { kind: 'scorpion', x: -340, z: -270 },
    { kind: 'lizard', x: -310, z: -310 },
    // Mushroom Highlands & Crystal Peaks
    { kind: 'frog', x: -120, z: -265 },
    { kind: 'wild_bunny', x: -65, z: -295 },
    { kind: 'mouse', x: -155, z: -310 },
    { kind: 'vole', x: 55, z: -295 },
    { kind: 'wild_bunny', x: 95, z: -280 },
    // Snow Places voles & arctic hares
    { kind: 'vole', x: 42, z: -55 },
    { kind: 'vole', x: 75, z: -72 },
    { kind: 'vole', x: 54, z: -115 },
    { kind: 'vole', x: 92, z: -102 },
    { kind: 'wild_bunny', x: 32, z: -145 },
    { kind: 'wild_bunny', x: 88, z: -165 },
    { kind: 'vole', x: 112, z: -130 },
    { kind: 'pheasant', x: 64, z: -185 },
    // Golden Desert, Oasis, Savanna & Sakura Valley
    { kind: 'lizard', x: -55, z: 75 },
    { kind: 'lizard', x: -88, z: 96 },
    { kind: 'lizard', x: -115, z: 122 },
    { kind: 'lizard', x: -65, z: 132 },
    { kind: 'scorpion', x: -45, z: 145 },
    { kind: 'scorpion', x: -135, z: 158 },
    { kind: 'scorpion', x: -95, z: 185 },
    { kind: 'frog', x: -92, z: 108 },
    { kind: 'fawn', x: -275, z: 220 },
    { kind: 'fawn', x: -335, z: 265 },
    { kind: 'pheasant', x: -255, z: 295 },
    { kind: 'wild_bunny', x: -85, z: 345 },
    { kind: 'frog', x: -55, z: 448 },
    { kind: 'pheasant', x: -125, z: 385 },
    // Sandy Coastline crabs & shore birds
    { kind: 'crab', x: getCoastlineX(10) - 5, z: 10 },
    { kind: 'crab', x: getCoastlineX(42) - 5, z: 42 },
    { kind: 'crab', x: getCoastlineX(-14) - 5, z: -14 },
    { kind: 'crab', x: getCoastlineX(68) - 5, z: 68 },
    { kind: 'crab', x: getCoastlineX(-52) - 5, z: -52 },
    { kind: 'crab', x: getCoastlineX(118) - 5, z: 118 },
    { kind: 'crab', x: getCoastlineX(155) - 5, z: 155 },
    // 5 REALISTIC OCEAN ISLANDS PREY (Crabs, Lizards, Bunnies, Frogs, Pheasants, Voles!)
    { kind: 'crab', x: 282, z: -32, isIsland: true },
    { kind: 'lizard', x: 318, z: -22, isIsland: true },
    { kind: 'pheasant', x: 302, z: -48, isIsland: true },
    { kind: 'frog', x: 325, z: -44, isIsland: true },
    { kind: 'crab', x: 342, z: 158, isIsland: true },
    { kind: 'wild_bunny', x: 376, z: 174, isIsland: true },
    { kind: 'pheasant', x: 356, z: 180, isIsland: true },
    { kind: 'crab', x: 488, z: 52, isIsland: true },
    { kind: 'lizard', x: 526, z: 66, isIsland: true },
    { kind: 'pheasant', x: 505, z: 36, isIsland: true },
    { kind: 'scorpion', x: 525, z: 278, isIsland: true },
    { kind: 'lizard', x: 556, z: 308, isIsland: true },
    { kind: 'vole', x: 382, z: -292, isIsland: true },
    { kind: 'wild_bunny', x: 410, z: -316, isIsland: true },
    // UNDERWATER OCEAN PREY (Tropical Reef Fish, Silvery Salmon & Glowing Jellyfish for Aquatic Hunters!)
    { kind: 'reef_fish', x: 220, z: -15, isAquatic: true },
    { kind: 'reef_fish', x: 245, z: 28, isAquatic: true },
    { kind: 'reef_fish', x: 268, z: -55, isAquatic: true },
    { kind: 'reef_fish', x: 235, z: 75, isAquatic: true },
    { kind: 'reef_fish', x: 315, z: 45, isAquatic: true },
    { kind: 'salmon', x: 255, z: -145, isAquatic: true },
    { kind: 'salmon', x: 295, z: -225, isAquatic: true },
    { kind: 'salmon', x: 330, z: -265, isAquatic: true },
    { kind: 'salmon', x: 245, z: 135, isAquatic: true },
    { kind: 'salmon', x: 285, z: 205, isAquatic: true },
    { kind: 'jellyfish', x: 375, z: 25, isAquatic: true },
    { kind: 'jellyfish', x: 420, z: 120, isAquatic: true },
    { kind: 'jellyfish', x: 350, z: 245, isAquatic: true },
    { kind: 'jellyfish', x: 465, z: -85, isAquatic: true },
  ];

  preySpawns.forEach((ps, idx) => {
    const mesh = buildPreyMesh(ps.kind);
    const groundY = getTerrainHeight(ps.x, ps.z);
    const y = ps.isAquatic ? Math.min(WATER_LEVEL - 1.25, Math.max(groundY + 1.1, WATER_LEVEL - 2.6 - (idx % 3) * 0.7)) : groundY;
    mesh.position.set(ps.x, y, ps.z);
    scene.add(mesh);
    preyList.push({
      id: idx,
      kind: ps.kind,
      isAquatic: !!ps.isAquatic,
      isIsland: !!ps.isIsland,
      swimY: y,
      mesh,
      home: new THREE.Vector3(ps.x, y, ps.z),
      pos: new THREE.Vector3(ps.x, y, ps.z),
      angle: idx * 1.4,
      speed:
        ps.kind === 'fawn' ? 7.2 :
        ps.kind === 'wild_bunny' ? 6.4 :
        ps.kind === 'lizard' || ps.kind === 'salmon' ? 5.8 :
        ps.kind === 'squirrel' || ps.kind === 'pheasant' ? 5.2 :
        ps.kind === 'jellyfish' ? 2.4 : 4.2,
      alive: true,
      respawnTimer: 0,
      wanderTimer: 1 + (idx % 3),
    });
  });

  // =========================================================================
  // 3. DAY & NIGHT CYCLE (ORBITING 3D SUN, MOON, TWINKLING STARS & LIGHTING)
  // =========================================================================
  const celestialGroup = new THREE.Group();
  skyScene.add(celestialGroup);

  const sunOrb = new THREE.Mesh(
    new THREE.SphereGeometry(12, 18, 14),
    new THREE.MeshBasicMaterial({ color: 0xfff0a8 })
  );
  const moonOrb = new THREE.Mesh(
    new THREE.SphereGeometry(9.5, 18, 14),
    new THREE.MeshBasicMaterial({ color: 0xe6eeff })
  );
  celestialGroup.add(sunOrb, moonOrb);

  // Twinkling 3D Starfield Dome
  const starCount = 450;
  const starPositions = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(0.15 + Math.random() * 0.85);
    const r = 340;
    starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPositions[i * 3 + 1] = r * Math.cos(phi);
    starPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 2.2, transparent: true, opacity: 0 });
  const stars = new THREE.Points(starGeo, starMat);
  skyScene.add(stars);

  let skyMatRef = null;
  skyScene.traverse((obj) => {
    if (obj.isMesh && obj.material && obj.material.uniforms && obj.material.uniforms.topColor) {
      skyMatRef = obj.material;
    }
  });

  const cDayTop = new THREE.Color(0x2878c9);
  const cDayHor = new THREE.Color(0xcde8f8);
  const cSunsetTop = new THREE.Color(0x3a407a);
  const cSunsetHor = new THREE.Color(0xf28d52);
  const cNightTop = new THREE.Color(0x091024);
  const cNightHor = new THREE.Color(0x1b294a);

  const curTop = new THREE.Color();
  const curHor = new THREE.Color();
  const curFog = new THREE.Color();

  let dayTime = 0.16;
  const CYCLE_DURATION = 95;
  let worldAnimElapsed = 0;

  function update(
    dt,
    elapsed,
    playerPos,
    playerBurrowed,
    playerUnderwater,
    timeFrozen = false,
    isWildlands = true,
    playerCrouching = false,
    onHabitatAttack = null,
    onHabitatWarning = null
  ) {
    if (!timeFrozen) {
      dayTime = (dayTime + dt / CYCLE_DURATION) % 1;
      worldAnimElapsed += dt;
    }
    const sunAngle = dayTime * Math.PI * 2;
    const sunHeight = Math.sin(sunAngle);
    const sunCos = Math.cos(sunAngle);

    sunOrb.position.set(sunCos * 260, sunHeight * 240, -90);
    moonOrb.position.set(-sunCos * 260, -sunHeight * 240, 90);
    sunOrb.visible = sunHeight > -0.15;
    moonOrb.visible = sunHeight < 0.2;

    const daylight = THREE.MathUtils.clamp((sunHeight + 0.18) / 0.55, 0, 1);
    const sunsetFactor = Math.exp(-Math.pow(sunHeight / 0.22, 2));
    const nightFactor = 1 - daylight;

    curTop.copy(cNightTop).lerp(cDayTop, daylight);
    curTop.lerp(cSunsetTop, sunsetFactor * 0.55);
    curHor.copy(cNightHor).lerp(cDayHor, daylight);
    curHor.lerp(cSunsetHor, sunsetFactor * 0.85);

    if (skyMatRef) {
      skyMatRef.uniforms.topColor.value.copy(curTop);
      skyMatRef.uniforms.horizonColor.value.copy(curHor);
      skyMatRef.uniforms.bottomColor.value.copy(curHor).multiplyScalar(0.75);
      if (skyMatRef.uniforms.sunDir) {
        skyMatRef.uniforms.sunDir.value.set(sunCos * 260, sunHeight * 240, -90).normalize();
      }
      if (skyMatRef.uniforms.sunColor) {
        skyMatRef.uniforms.sunColor.value.setHex(0xfff6dc).lerp(new THREE.Color(0xff7e38), sunsetFactor * 0.82);
      }
      if (skyMatRef.uniforms.daylight) {
        skyMatRef.uniforms.daylight.value = daylight;
      }
    }

    starMat.opacity = THREE.MathUtils.clamp((nightFactor - 0.35) * 1.4, 0, 0.95);
    stars.rotation.y = worldAnimElapsed * 0.004;

    if (sunHeight >= -0.05) {
      sunLight.position.set(sunCos * 90, Math.max(18, sunHeight * 110), 40);
      sunLight.color.setHex(0xfff4dd).lerp(new THREE.Color(0xff944c), sunsetFactor * 0.72);
      sunLight.intensity = 0.55 + daylight * 1.65;
    } else {
      sunLight.position.set(-sunCos * 85, Math.max(22, -sunHeight * 100), -35);
      sunLight.color.setHex(0x88aae6);
      sunLight.intensity = 0.62;
    }

    hemiLight.intensity = 0.32 + daylight * 0.55;
    ambientLight.intensity = 0.22 + daylight * 0.16;
    curFog.copy(curHor);

    let phaseLabel = '☀️ Day';
    if (sunHeight < -0.12) phaseLabel = '🌙 Night';
    else if (sunHeight < 0.22 && sunCos > 0) phaseLabel = '🌅 Dawn';
    else if (sunHeight < 0.22 && sunCos <= 0) phaseLabel = '🌇 Sunset';

    let spottedBySpotlight = false;
    if (!isWildlands) {
      return { dayTime, daylight, nightFactor, phaseLabel, fogColor: curFog, spottedBySpotlight: false };
    }

    // --- Sweeping 3D Zoo Spotlights (freeze in place during Hamster Time Stop!) ---
    const spotlightBright = 0.18 + nightFactor * 0.22;
    for (const sp of spotlights) {
      const tx = sp.sweepCenterX + Math.sin(worldAnimElapsed * sp.speed + sp.phase) * sp.sweepAmpX;
      const tz = sp.sweepCenterZ + Math.cos(worldAnimElapsed * sp.speed * 0.75 + sp.phase) * sp.sweepAmpZ;
      sp.target.set(tx, zooGroundY + 0.24, tz);
      sp.spotDisc.position.copy(sp.target);

      const dist = sp.origin.distanceTo(sp.target);
      sp.beamMesh.position.copy(sp.origin);
      sp.beamMesh.lookAt(sp.target);
      sp.beamMesh.scale.set(1, 1, dist);
      sp.beamMesh.material.opacity = spotlightBright;
      sp.spotDisc.material.opacity = 0.35 + nightFactor * 0.35;
      sp.head.lookAt(sp.target);

      if (!timeFrozen && !playerBurrowed && !playerUnderwater && !playerCrouching && !isInsideZoo(playerPos.x, playerPos.z) && playerPos.y < zooGroundY + 9.0) {
        const dPlayer = Math.hypot(playerPos.x - tx, playerPos.z - tz);
        if (dPlayer < sp.radius) {
          spottedBySpotlight = true;
          sp.spotDisc.material.color.setHex(0xff2e2e);
          sp.beamMesh.material.color.setHex(0xff4242);
        } else {
          sp.spotDisc.material.color.setHex(0xffe966);
          sp.beamMesh.material.color.setHex(0xfff08a);
        }
      } else {
        sp.spotDisc.material.color.setHex(0xffe966);
        sp.beamMesh.material.color.setHex(0xfff08a);
      }
    }

    if (timeFrozen) {
      return { dayTime, daylight, nightFactor, phaseLabel, fogColor: curFog, spottedBySpotlight: false };
    }

    // --- 3D Wild Prey AI (ALWAYS sees you even when crouching — only underground burrowing hides you! Solid wall collisions!) ---
    for (const p of preyList) {
      if (!p.alive) {
        p.respawnTimer -= dt;
        if (p.respawnTimer <= 0) {
          p.alive = true;
          p.pos.copy(p.home);
          p.mesh.visible = true;
        }
        continue;
      }

      const dToPlayer = Math.hypot(playerPos.x - p.pos.x, playerPos.z - p.pos.z);
      let moveSpeed = p.speed * 0.45;
      let startled = false;
      // Prey has sharp eyes & ears: it STILL sees you and flees even when you are crouching!
      if (dToPlayer < 10.8 && !playerBurrowed) {
        p.angle = Math.atan2(p.pos.x - playerPos.x, p.pos.z - playerPos.z);
        moveSpeed = p.speed * (playerCrouching ? 1.08 : 1.15);
        startled = true;
      } else {
        p.wanderTimer -= dt;
        if (p.wanderTimer <= 0) {
          p.wanderTimer = 1.4 + Math.random() * 2.5;
          const backHome = Math.hypot(p.pos.x - p.home.x, p.pos.z - p.home.z) > 14;
          p.angle = backHome
            ? Math.atan2(p.home.x - p.pos.x, p.home.z - p.pos.z)
            : p.angle + (Math.random() - 0.5) * 2.2;
        }
      }

      const prevX = p.pos.x;
      const prevZ = p.pos.z;
      const nx = p.pos.x + Math.sin(p.angle) * moveSpeed * dt;
      const nz = p.pos.z + Math.cos(p.angle) * moveSpeed * dt;
      const ngy = getTerrainHeight(nx, nz);
      if (p.isAquatic) {
        if (nx > getCoastlineX(nz) + 8 && ngy < WATER_LEVEL - 0.9) {
          p.pos.x = nx;
          p.pos.z = nz;
        } else {
          p.angle += Math.PI * 0.75;
        }
        const curGy = getTerrainHeight(p.pos.x, p.pos.z);
        const bob = Math.sin(worldAnimElapsed * (p.kind === 'jellyfish' ? 2.6 : 4.2) + p.id) * 0.35;
        p.pos.y = Math.min(WATER_LEVEL - 0.85, Math.max(curGy + 0.75, p.swimY + bob));
        p.mesh.position.set(p.pos.x, p.pos.y, p.pos.z);
        p.mesh.rotation.y = p.angle;
      } else if (p.isIsland) {
        if (ngy > WATER_LEVEL + 0.12) {
          p.pos.x = nx;
          p.pos.z = nz;
          world.resolveCollisions(p.pos, 0.38, false);
          if (Math.hypot(p.pos.x - prevX, p.pos.z - prevZ) < moveSpeed * dt * 0.35) {
            p.angle += Math.PI * 0.72;
          }
        } else {
          p.angle += Math.PI * 0.85;
        }
        const gy = getTerrainHeight(p.pos.x, p.pos.z);
        const hopAmp = (p.kind === 'frog' || p.kind === 'wild_bunny' ? 0.28 : 0.08) + (startled ? 0.14 : 0);
        const hop = Math.abs(Math.sin(worldAnimElapsed * (startled ? 18 : 14) + p.id)) * hopAmp;
        p.pos.y = gy;
        p.mesh.position.set(p.pos.x, gy + hop, p.pos.z);
        p.mesh.rotation.y = p.angle;
      } else {
        if (nx < getCoastlineX(nz) - 1.5) {
          p.pos.x = nx;
          p.pos.z = nz;
          world.resolveCollisions(p.pos, 0.38, false);
          if (Math.hypot(p.pos.x - prevX, p.pos.z - prevZ) < moveSpeed * dt * 0.35) {
            p.angle += Math.PI * 0.72;
          }
        } else {
          p.angle += Math.PI * 0.8;
        }
        const gy = getTerrainHeight(p.pos.x, p.pos.z);
        const hopAmp = (p.kind === 'squirrel' || p.kind === 'vole' || p.kind === 'frog' || p.kind === 'wild_bunny' ? 0.24 : 0.06) + (startled ? 0.14 : 0);
        const hop = Math.abs(Math.sin(worldAnimElapsed * (startled ? 18 : 14) + p.id)) * hopAmp;
        p.pos.y = gy;
        p.mesh.position.set(p.pos.x, gy + hop, p.pos.z);
        p.mesh.rotation.y = p.angle;
      }
    }

    // --- 4 OTHER ZOO HABITATS: TERRITORIAL 3D ZOO ANIMALS THAT ATTACK INTRUDERS! ---
    for (const za of zooAnimals) {
      if (za.attackCooldown > 0) za.attackCooldown -= dt;
      if (za.attackAnim > 0) za.attackAnim = Math.max(0, za.attackAnim - dt);
      if (za.stunTimer > 0) {
        za.stunTimer -= dt;
        za.aggroDot.visible = false;
        animateAnimal(za.rig, {
          time: worldAnimElapsed,
          speedRatio: 0,
          isGrounded: true,
          isFlying: false,
          isUnderwater: false,
          isBurrowed: false,
          attackTimer: 0,
          specialTimer: 0,
          ragdollTimer: 0.6,
          animalId: za.animalId,
        });
        continue;
      }

      const h = za.habitat;
      const playerInHabitat =
        !playerBurrowed &&
        !playerUnderwater &&
        playerPos.y < zooGroundY + 5.5 &&
        playerPos.x >= h.minX - 1.0 &&
        playerPos.x <= h.maxX + 1.0 &&
        playerPos.z >= h.minZ - 1.0 &&
        playerPos.z <= h.maxZ + 1.0;

      const dToPlayer = Math.hypot(playerPos.x - za.pos.x, playerPos.z - za.pos.z);
      const shouldAttack = !playerCrouching && playerInHabitat && dToPlayer < 18.0;

      let speedRatio = 0.45;
      if (shouldAttack) {
        if (!za.alerted && onHabitatWarning) {
          onHabitatWarning(za);
        }
        za.alerted = true;
        za.aggroDot.visible = true;
        za.aggroDot.position.y = 2.35 + Math.sin(worldAnimElapsed * 10) * 0.14;

        const dx = playerPos.x - za.pos.x;
        const dz = playerPos.z - za.pos.z;
        const dist = Math.max(0.01, Math.hypot(dx, dz));
        za.yaw = Math.atan2(dx, dz);

        const chaseSpeed = Math.min(9.4, za.spec.speed * 0.82);
        if (dist > 1.7) {
          za.pos.x = THREE.MathUtils.clamp(za.pos.x + (dx / dist) * chaseSpeed * dt, h.minX + 1.2, h.maxX - 1.2);
          za.pos.z = THREE.MathUtils.clamp(za.pos.z + (dz / dist) * chaseSpeed * dt, h.minZ + 1.2, h.maxZ - 1.2);
          speedRatio = 1.0;
        } else {
          speedRatio = 0.2;
        }

        if (dist < 2.25 && za.attackCooldown <= 0) {
          za.attackCooldown = 2.2;
          za.attackAnim = 0.45;
          if (onHabitatAttack) onHabitatAttack(za);
        }
      } else {
        za.alerted = false;
        za.aggroDot.visible = false;
        za.wanderTimer -= dt;
        if (za.wanderTimer <= 0) {
          za.wanderTimer = 1.8 + Math.random() * 2.5;
          const farHome = Math.hypot(za.pos.x - za.home.x, za.pos.z - za.home.z) > 7;
          za.yaw = farHome
            ? Math.atan2(za.home.x - za.pos.x, za.home.z - za.pos.z)
            : za.yaw + (Math.random() - 0.5) * 2.4;
        }
        za.pos.x = THREE.MathUtils.clamp(za.pos.x + Math.sin(za.yaw) * 3.1 * dt, h.minX + 1.5, h.maxX - 1.5);
        za.pos.z = THREE.MathUtils.clamp(za.pos.z + Math.cos(za.yaw) * 3.1 * dt, h.minZ + 1.5, h.maxZ - 1.5);
        speedRatio = 0.42;
      }

      za.pos.y = zooGroundY + 0.22;
      za.rig.root.position.copy(za.pos);
      za.rig.root.rotation.y = za.yaw;
      animateAnimal(za.rig, {
        time: worldAnimElapsed + za.home.x,
        speedRatio,
        isGrounded: true,
        isFlying: false,
        isUnderwater: false,
        isBurrowed: false,
        attackTimer: za.attackAnim,
        specialTimer: 0,
        ragdollTimer: 0,
        animalId: za.animalId,
      });
    }

    // --- 16 ANIMATED 3D ZOO VISITORS STROLLING & ADMIRING EXHIBITS WITH CAMERA FLASHES! ---
    const lampGlow = 0.28 + nightFactor * 2.1;
    for (const bm of zooLampBulbs) {
      bm.emissiveIntensity = lampGlow;
    }
    for (const v of zooVisitors) {
      if (v.flashTimer > 0) {
        v.flashTimer -= dt;
        if (v.rig.cameraFlash) v.rig.cameraFlash.visible = v.flashTimer > 0;
      }
      if (v.pauseTimer > 0) {
        v.pauseTimer -= dt;
        // Face nearest exhibit glass & occasionally snap a photo flash!
        const targetFaceYaw = v.pos.x < 22 ? -Math.PI / 2 : Math.PI / 2;
        v.yaw = THREE.MathUtils.lerp(v.yaw, targetFaceYaw, Math.min(1, 3.5 * dt));
        v.rig.root.rotation.y = v.yaw;
        v.rig.legs[0].rotation.x *= 0.85;
        v.rig.legs[1].rotation.x *= 0.85;
        v.rig.arms[0].rotation.x = Math.sin(worldAnimElapsed * 2.2) * 0.1;
        v.rig.arms[1].rotation.x = v.rig.cameraFlash ? -0.95 : Math.sin(worldAnimElapsed * 2.4 + 1) * 0.15;
        v.nextPhotoTimer -= dt;
        if (v.rig.cameraFlash && v.nextPhotoTimer <= 0) {
          v.nextPhotoTimer = 5 + Math.random() * 7;
          v.flashTimer = 0.14;
          v.rig.cameraFlash.visible = true;
        }
        continue;
      }

      const goal = visitorWalkNodes[v.targetIdx];
      const dx = goal.x - v.pos.x;
      const dz = goal.z - v.pos.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 1.35) {
        v.targetIdx = (v.targetIdx + 1 + Math.floor(Math.random() * 3)) % visitorWalkNodes.length;
        v.pauseTimer = 2.4 + Math.random() * 4.2;
      } else {
        v.pos.x = THREE.MathUtils.clamp(v.pos.x + (dx / dist) * v.speed * dt, 13.0, 31.0);
        v.pos.z = THREE.MathUtils.clamp(v.pos.z + (dz / dist) * v.speed * dt, 55.0, 149.0);
        // Keep visitors out of the inner player enclosure (15..29, 86..98) & all solid zoo walls!
        if (v.pos.x > 14.3 && v.pos.x < 29.7 && v.pos.z > 85.2 && v.pos.z < 98.8) {
          v.pos.x = v.pos.x < 22 ? 13.8 : 30.2;
        }
        world.resolveCollisions(v.pos, 0.48, false);
        v.yaw = Math.atan2(dx, dz);
        v.rig.root.rotation.y = v.yaw;
        const sw = Math.sin(worldAnimElapsed * 6.5 + v.targetIdx) * 0.48;
        v.rig.legs[0].rotation.x = sw;
        v.rig.legs[1].rotation.x = -sw;
        v.rig.arms[0].rotation.x = -sw * 0.55;
        v.rig.arms[1].rotation.x = sw * 0.55;
      }
      v.rig.root.position.set(v.pos.x, zooGroundY + 0.2, v.pos.z);
    }

    return {
      dayTime,
      daylight,
      nightFactor,
      phaseLabel,
      fogColor: curFog,
      spottedBySpotlight,
    };
  }

  return {
    spotlights,
    preyList,
    habitats: ZOO_HABITATS,
    zooAnimals,
    zooVisitors,
    setEnclosureGateOpen,
    damageGates,
    stunZooAnimals,
    isEnclosureGateOpen: () => enclosureGateOpen,
    update,
    setDayTime: (t) => { dayTime = t % 1; },
  };
}
