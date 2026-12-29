import * as THREE from 'three';
import { createEnvTexture } from './textures.js';

export const CITY_RADIUS = 820;

export const SHELTER_BOUNDS = {
  minX: -16,
  maxX: 16,
  minZ: -14,
  maxZ: 12,
  kennelPos: new THREE.Vector3(-8, 0.35, -6),
  doorX: 0,
  doorZ: 12,
};

export function isInsideShelter(x, z) {
  return (
    x >= SHELTER_BOUNDS.minX &&
    x <= SHELTER_BOUNDS.maxX &&
    z >= SHELTER_BOUNDS.minZ &&
    z <= SHELTER_BOUNDS.maxZ
  );
}

/**
 * Separate 3D "Big City Server" (far away from any forest! Now 10x bigger platform!)
 * Features skyscrapers with glowing night windows, wide downtown avenues,
 * central plaza fountain, parked buses/cars, the 3D Pet Shelter with Adopters,
 * and 3D city prey (pigeons & alley mice).
 */
export function createCityServer(scene) {
  const root = new THREE.Group();
  root.visible = false;
  scene.add(root);

  const colliders = [];
  const shelterRoofGroup = new THREE.Group();
  root.add(shelterRoofGroup);

  const asphaltTex = createEnvTexture('asphalt');
  asphaltTex.repeat.set(180, 180);
  const floorTex = createEnvTexture('floor');
  floorTex.repeat.set(6, 5);
  const brickTex = createEnvTexture('brick');
  brickTex.repeat.set(4, 3);

  // 1. Flat Urban Ground Plaza & Road Grid (zero forest anywhere!)
  const cityGround = new THREE.Mesh(
    new THREE.PlaneGeometry(CITY_RADIUS * 2.4, CITY_RADIUS * 2.4),
    new THREE.MeshStandardMaterial({ map: asphaltTex, color: 0x454a52, roughness: 0.9 })
  );
  cityGround.rotation.x = -Math.PI / 2;
  cityGround.receiveShadow = true;
  root.add(cityGround);

  // Sidewalk blocks & yellow street markings
  const sidewalkMat = new THREE.MeshStandardMaterial({ color: 0xbec2c7, roughness: 0.86 });
  const stripeMat = new THREE.MeshStandardMaterial({ color: 0xf5cc45, roughness: 0.65 });
  const whiteLineMat = new THREE.MeshStandardMaterial({ color: 0xf5f5f2, roughness: 0.7 });

  // Expanded 7-Avenue Metropolis Boulevard Grid across -230..+230!
  for (const rz of [-140, -86, -32, 22, 74, 130, 185]) {
    for (let x = -230; x <= 230; x += 14) {
      const dash = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.04, 0.48), stripeMat);
      dash.position.set(x, 0.03, rz);
      root.add(dash);
    }
  }
  for (const rx of [-165, -108, -52, 52, 108, 165]) {
    for (let z = -230; z <= 230; z += 14) {
      const dash = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.04, 5.5), stripeMat);
      dash.position.set(rx, 0.03, z);
      root.add(dash);
    }
  }

  // Crosswalk in front of the Pet Shelter
  for (let s = -3; s <= 3; s++) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.05, 8.2), whiteLineMat);
    bar.position.set(s * 1.35, 0.04, 22);
    root.add(bar);
  }

  // 2. ENTERABLE 3D PET SHELTER (Center of Big City: x -16..16, z -14..12)
  const shelterPad = new THREE.Mesh(new THREE.BoxGeometry(36, 0.2, 30), sidewalkMat);
  shelterPad.position.set(0, 0.1, -1);
  shelterPad.receiveShadow = true;
  root.add(shelterPad);

  const shelterFloor = new THREE.Mesh(
    new THREE.BoxGeometry(32, 0.24, 26),
    new THREE.MeshStandardMaterial({ map: floorTex, color: 0xe6ddd0, roughness: 0.68 })
  );
  shelterFloor.position.set(0, 0.16, -1);
  shelterFloor.receiveShadow = true;
  root.add(shelterFloor);

  const shelterWallMat = new THREE.MeshStandardMaterial({ color: 0xf0ebe3, roughness: 0.82 });
  const shelterTrimMat = new THREE.MeshStandardMaterial({ color: 0x3686b8, roughness: 0.65 });
  const cageMat = new THREE.MeshStandardMaterial({ color: 0x3b444f, metalness: 0.72, roughness: 0.35 });

  function addShelterWall(x1, z1, x2, z2, height = 5.4, mat = shelterWallMat, tag = 'wall') {
    const len = Math.hypot(x2 - x1, z2 - z1);
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(len, height, 0.55), mat);
    mesh.position.set((x1 + x2) / 2, height / 2 + 0.18, (z1 + z2) / 2);
    mesh.rotation.y = -Math.atan2(z2 - z1, x2 - x1);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    root.add(mesh);
    colliders.push({
      minX: Math.min(x1, x2) - 0.35,
      maxX: Math.max(x1, x2) + 0.35,
      minZ: Math.min(z1, z2) - 0.35,
      maxZ: Math.max(z1, z2) + 0.35,
      height,
      tag,
    });
  }

  // Pet Shelter Exterior Walls (Front Glass Exit Door open at x: -3.2..+3.2, z=12; Back Alley Vent at x: 6..10, z=-14)
  addShelterWall(-16, 12, -3.2, 12);
  addShelterWall(3.2, 12, 16, 12);
  addShelterWall(-16, -14, 6, -14);
  addShelterWall(10, -14, 16, -14);
  addShelterWall(-16, -14, -16, 12);
  addShelterWall(16, -14, 16, 12);

  // Pet Shelter Signboard above front doors
  const signMesh = new THREE.Mesh(new THREE.BoxGeometry(11, 1.8, 0.6), shelterTrimMat);
  signMesh.position.set(0, 6.2, 12.2);
  root.add(signMesh);

  // Shelter Smart Roof (hides when player is inside the Pet Shelter!)
  const sRoof = new THREE.Mesh(
    new THREE.BoxGeometry(33.4, 0.5, 27.4),
    new THREE.MeshStandardMaterial({ color: 0x3b5973, roughness: 0.78 })
  );
  sRoof.position.set(0, 5.75, -1);
  shelterRoofGroup.add(sRoof);

  // Interior Kennels + Breakable Kennel Gate (where Hunter drops you!)
  // Kennel Pen at x: -13..-3, z: -11..-1
  addShelterWall(-13, -11, -3, -11, 2.5, cageMat, 'fence');
  addShelterWall(-13, -11, -13, -1, 2.5, cageMat, 'fence');
  addShelterWall(-3, -11, -3, -1, 2.5, cageMat, 'fence');
  addShelterWall(-13, -1, -9.8, -1, 2.5, cageMat, 'fence');
  addShelterWall(-6.2, -1, -3, -1, 2.5, cageMat, 'fence');

  // Breakable Kennel Latch Door (x: -9.8..-6.2, z: -1)
  const kennelDoorMesh = new THREE.Mesh(
    new THREE.BoxGeometry(3.6, 2.4, 0.25),
    new THREE.MeshStandardMaterial({ color: 0xd99b38, roughness: 0.6 })
  );
  kennelDoorMesh.position.set(-8, 1.38, -1);
  root.add(kennelDoorMesh);

  const kennelCollider = {
    minX: -9.9,
    maxX: -6.1,
    minZ: -1.35,
    maxZ: -0.65,
    height: 2.5,
    tag: 'fence',
  };
  colliders.push(kennelCollider);

  let kennelOpen = false;
  function setKennelOpen(open) {
    kennelOpen = open;
    kennelDoorMesh.visible = !open;
    kennelCollider.height = open ? -10 : 2.5;
  }

  // Reception Desk & Adoption Bench inside Shelter Lobby
  const desk = new THREE.Mesh(
    new THREE.BoxGeometry(6.5, 1.3, 1.6),
    new THREE.MeshStandardMaterial({ color: 0x8a5f3b, roughness: 0.72 })
  );
  desk.position.set(8.5, 0.9, 5.5);
  desk.castShadow = true;
  root.add(desk);
  colliders.push({ minX: 5.1, maxX: 11.9, minZ: 4.5, maxZ: 6.5, height: 1.4, tag: 'furniture' });

  // 3. TOWERING 3D SKYSCRAPERS WITH GLOWING NIGHT WINDOWS!
  const windowGlowMats = [];
  const buildings = [];
  const bPalette = [0x617082, 0x4b5868, 0x7b8896, 0x8c7b6e, 0x52657a, 0x6f7d8c];

  // Arrange 40 towering skyscrapers neatly across the huge 4x bigger Big City metropolis!
  const blockSpots = [
    // Inner Downtown Core
    [-82, -62, 22, 42, 20], [-82, -6, 22, 54, 22], [-82, 48, 24, 38, 22], [-82, 102, 22, 48, 20],
    [-26, -62, 22, 48, 20], [26, -62, 24, 58, 22],
    [82, -62, 24, 52, 22], [82, -6, 22, 46, 20], [82, 48, 22, 62, 24], [82, 102, 24, 40, 20],
    [-26, 102, 24, 44, 20], [26, 102, 22, 52, 22],
    // Mid-Ring Financial Towers
    [-136, -114, 24, 62, 22], [-136, -58, 24, 72, 22], [-136, 0, 24, 58, 22], [-136, 56, 24, 64, 22], [-136, 112, 24, 54, 22],
    [136, -114, 24, 66, 22], [136, -58, 24, 78, 22], [136, 0, 24, 60, 22], [136, 56, 24, 68, 22], [136, 112, 24, 52, 22],
    [-82, -114, 22, 56, 20], [-26, -114, 24, 68, 20], [26, -114, 24, 74, 22], [82, -114, 24, 58, 22],
    [-82, 158, 24, 52, 20], [-26, 158, 24, 60, 22], [26, 158, 24, 64, 22], [82, 158, 24, 48, 20],
    // Far Outer Metropolis Skyline
    [-196, -114, 26, 82, 24], [-196, -28, 26, 74, 24], [-196, 58, 26, 68, 24], [-196, 148, 26, 62, 24],
    [196, -114, 26, 86, 24], [196, -28, 26, 76, 24], [196, 58, 26, 72, 24], [196, 148, 26, 64, 24],
    [-82, -172, 24, 70, 22], [82, -172, 24, 72, 22],
  ];

  blockSpots.forEach(([bx, bz, bw, bh, bd], idx) => {
    const col = bPalette[idx % bPalette.length];
    const tower = new THREE.Mesh(
      new THREE.BoxGeometry(bw, bh, bd),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.55, metalness: 0.25 })
    );
    tower.position.set(bx, bh / 2, bz);
    tower.castShadow = true;
    tower.receiveShadow = true;
    root.add(tower);

    // Sidewalk apron around each skyscraper
    const apron = new THREE.Mesh(new THREE.BoxGeometry(bw + 6, 0.22, bd + 6), sidewalkMat);
    apron.position.set(bx, 0.11, bz);
    apron.receiveShadow = true;
    root.add(apron);

    // Glowing Window Bands
    const winMat = new THREE.MeshStandardMaterial({
      color: 0xaad6f0,
      emissive: 0xffe49e,
      emissiveIntensity: 0.25,
      roughness: 0.2,
      metalness: 0.3,
    });
    windowGlowMats.push(winMat);
    const floors = Math.floor(bh / 6.5);
    for (let fl = 1; fl < floors; fl++) {
      const band = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.25, 2.2, bd + 0.25), winMat);
      band.position.set(bx, fl * 6.2, bz);
      root.add(band);
    }

    buildings.push({ x: bx, z: bz, w: bw, d: bd });
    colliders.push({
      minX: bx - bw / 2,
      maxX: bx + bw / 2,
      minZ: bz - bd / 2,
      maxZ: bz + bd / 2,
      height: bh,
      tag: 'building',
    });
  });

  // 4. CENTRAL CITY PLAZA & WATER FOUNTAIN (at x: 0, z: 48 — land animals can drown if they sit in fountain > 5s!)
  const fountainPos = new THREE.Vector3(0, 0, 48);
  const plaza = new THREE.Mesh(new THREE.CylinderGeometry(16, 16.5, 0.25, 28), sidewalkMat);
  plaza.position.set(0, 0.12, 48);
  plaza.receiveShadow = true;
  root.add(plaza);

  const basinRim = new THREE.Mesh(
    new THREE.TorusGeometry(6.8, 0.65, 10, 28),
    new THREE.MeshStandardMaterial({ color: 0xd8dce0, roughness: 0.65 })
  );
  basinRim.rotation.x = Math.PI / 2;
  basinRim.position.set(0, 0.65, 48);
  root.add(basinRim);

  const fountainWater = new THREE.Mesh(
    new THREE.CylinderGeometry(6.6, 6.6, 0.45, 24),
    new THREE.MeshPhysicalMaterial({ color: 0x26b2d9, roughness: 0.12, transparent: true, opacity: 0.8 })
  );
  fountainWater.position.set(0, 0.55, 48);
  root.add(fountainWater);

  const spire = new THREE.Mesh(
    new THREE.CylinderGeometry(0.65, 1.2, 4.2, 12),
    new THREE.MeshStandardMaterial({ color: 0xd0d6dc, roughness: 0.55 })
  );
  spire.position.set(0, 2.2, 48);
  root.add(spire);

  // City Streetlamps & Parked Buses/Taxis
  const lampPostMat = new THREE.MeshStandardMaterial({ color: 0x242a30, metalness: 0.7, roughness: 0.4 });
  const lampBulbMat = new THREE.MeshStandardMaterial({ color: 0xfff3c4, emissive: 0xffd26a, emissiveIntensity: 1.2 });
  for (const lx of [-42, -20, 20, 42]) {
    for (const lz of [17, 27, -27]) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 7.2, 8), lampPostMat);
      pole.position.set(lx, 3.6, lz);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.45, 8, 8), lampBulbMat);
      bulb.position.set(lx, 7.3, lz);
      root.add(pole, bulb);
    }
  }

  // Yellow City Taxis & Blue City Bus
  const cityVehicles = [
    { x: -24, z: 24.5, w: 4.6, h: 1.6, d: 2.2, color: 0xf2be24 },
    { x: 26, z: 19.5, w: 4.6, h: 1.6, d: 2.2, color: 0xf2be24 },
    { x: -49.5, z: 4, w: 2.6, h: 3.0, d: 9.2, color: 0x2e75b8 }, // City Bus!
    { x: 54.5, z: 42, w: 2.6, h: 3.0, d: 9.2, color: 0xc93b34 }, // Double-Decker Bus!
  ];
  for (const v of cityVehicles) {
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(v.w, v.h, v.d),
      new THREE.MeshStandardMaterial({ color: v.color, roughness: 0.38, metalness: 0.22 })
    );
    body.position.set(v.x, v.h / 2 + 0.45, v.z);
    body.castShadow = true;
    root.add(body);
    colliders.push({
      minX: v.x - v.w / 2,
      maxX: v.x + v.w / 2,
      minZ: v.z - v.d / 2,
      maxZ: v.z + v.d / 2,
      height: v.h + 0.5,
      tag: 'car',
    });
  }

  // 5. 3D ADOPTER NPCs INSIDE & OUTSIDE THE PET SHELTER!
  // They happily walk up to adopt you ("Aww! I'm adopting you!") and bring you back to a House!
  const adopters = [];
  function buildAdopterRig(shirtColor) {
    const g = new THREE.Group();
    const skin = new THREE.MeshStandardMaterial({ color: 0xf0be9c, roughness: 0.72 });
    const shirt = new THREE.MeshStandardMaterial({ color: shirtColor, roughness: 0.8 });
    const pants = new THREE.MeshStandardMaterial({ color: 0x3a4a63, roughness: 0.85 });

    const legs = [];
    for (const s of [-1, 1]) {
      const lp = new THREE.Group();
      lp.position.set(s * 0.18, 0.92, 0);
      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.65, 6, 8), pants);
      leg.position.y = -0.38;
      lp.add(leg);
      g.add(lp);
      legs.push(lp);
    }
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.58, 6, 10), shirt);
    torso.position.y = 1.4;
    torso.castShadow = true;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), skin);
    head.position.y = 2.06;
    // Floating Pink Heart above Adopter's head!
    const heart = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.2, 0),
      new THREE.MeshBasicMaterial({ color: 0xff6eb4 })
    );
    heart.position.y = 2.75;
    g.add(torso, head, heart);
    return { root: g, legs, heart };
  }

  const adopterDefs = [
    { name: 'Pet Adopter (Maya)', shirt: 0xe36b9c, start: new THREE.Vector3(4, 0.2, 6), patrol: [new THREE.Vector3(4, 0.2, 6), new THREE.Vector3(-2, 0.2, 4), new THREE.Vector3(2, 0.2, -6)] },
    { name: 'Pet Adopter (Sam)', shirt: 0x52a878, start: new THREE.Vector3(-4, 0.2, 18), patrol: [new THREE.Vector3(-12, 0.2, 18), new THREE.Vector3(12, 0.2, 18), new THREE.Vector3(0, 0.2, 34)] },
  ];
  for (const ad of adopterDefs) {
    const rig = buildAdopterRig(ad.shirt);
    rig.root.position.copy(ad.start);
    root.add(rig.root);
    adopters.push({
      ...ad,
      rig,
      pos: ad.start.clone(),
      wpIndex: 1,
      stunTimer: 0,
      iceTimer: 0,
      iceMesh: null,
    });
  }

  // 6. 3D CITY PREY (Alley Mice & Plaza Pigeons!)
  const cityPrey = [];
  const preySpots = [
    { kind: 'pigeon', x: 8, z: 42 },
    { kind: 'pigeon', x: -10, z: 54 },
    { kind: 'mouse', x: -34, z: 14 },
    { kind: 'mouse', x: 34, z: -18 },
    { kind: 'pigeon', x: 18, z: 62 },
    { kind: 'mouse', x: -42, z: -42 },
  ];
  preySpots.forEach((ps, idx) => {
    const g = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: ps.kind === 'pigeon' ? 0x8d9aa6 : 0x7a6c5d, roughness: 0.85 });
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), mat);
    body.scale.set(0.85, 0.85, 1.35);
    body.position.y = 0.22;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 8), mat);
    head.position.set(0, 0.34, 0.24);
    g.add(body, head);
    g.position.set(ps.x, 0.1, ps.z);
    root.add(g);
    cityPrey.push({
      id: 100 + idx,
      kind: ps.kind,
      mesh: g,
      home: new THREE.Vector3(ps.x, 0.1, ps.z),
      pos: new THREE.Vector3(ps.x, 0.1, ps.z),
      angle: idx * 1.5,
      speed: 4.8,
      alive: true,
      respawnTimer: 0,
      wanderTimer: 1.5,
    });
  });

  // 7. CITY ESCAPE TOKENS (Bonus Golden Tokens in Downtown!)
  const cityTokenMat = new THREE.MeshStandardMaterial({
    color: 0xffd645,
    emissive: 0xd98200,
    emissiveIntensity: 0.55,
    metalness: 0.78,
    roughness: 0.2,
  });
  const cityTokens = [
    { id: 'city_plaza', label: 'City Plaza Key', x: 0, z: 62 },
    { id: 'city_alley', label: 'Skyscraper Emblem', x: -52, z: -48 },
    { id: 'city_east', label: 'Downtown Badge', x: 52, z: 32 },
  ].map((def) => {
    const g = new THREE.Group();
    g.position.set(def.x, 1.8, def.z);
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.75, 0), cityTokenMat);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.09, 8, 24), cityTokenMat);
    g.add(core, ring);
    root.add(g);
    return { ...def, mesh: g, core, ring, baseY: 1.8, collected: false, underwater: false };
  });

  function getTerrainHeight() {
    return 0.15;
  }

  function getWaterDepthAt(x, z) {
    // Central Plaza Fountain is real water!
    const d = Math.hypot(x - fountainPos.x, z - fountainPos.z);
    if (d < 6.4) return 1.1;
    return 0;
  }

  function resolveCollisions(pos, radius, isBurrowed) {
    pos.x = THREE.MathUtils.clamp(pos.x, -CITY_RADIUS, CITY_RADIUS);
    pos.z = THREE.MathUtils.clamp(pos.z, -CITY_RADIUS, CITY_RADIUS);
    for (const box of colliders) {
      if (pos.y > box.height + 0.35) continue;
      if (isBurrowed && (box.tag === 'fence' || box.tag === 'furniture' || box.tag === 'car')) continue;
      const cx = THREE.MathUtils.clamp(pos.x, box.minX, box.maxX);
      const cz = THREE.MathUtils.clamp(pos.z, box.minZ, box.maxZ);
      const dx = pos.x - cx;
      const dz = pos.z - cz;
      const dSq = dx * dx + dz * dz;
      if (dSq < radius * radius) {
        const dist = Math.sqrt(dSq);
        if (dist > 0.0001) {
          pos.x += (dx / dist) * (radius - dist);
          pos.z += (dz / dist) * (radius - dist);
        } else {
          pos.z = box.maxZ + radius;
        }
      }
    }
  }

  function update(dt, elapsed, playerPos, nightFactor, timeFrozen, hidden, onAdopted, onSpeech) {
    if (!root.visible) return;

    // Smart Pet Shelter roof cutaway when player is inside!
    shelterRoofGroup.visible = !(isInsideShelter(playerPos.x, playerPos.z) && playerPos.y < 5.8);

    // Glowing skyscraper windows at night!
    const winGlow = 0.15 + nightFactor * 1.1;
    for (const wm of windowGlowMats) {
      wm.emissiveIntensity = winGlow;
    }

    // Animate City Tokens
    for (const t of cityTokens) {
      if (t.collected) continue;
      t.mesh.position.y = t.baseY + Math.sin(elapsed * 2.6 + t.x) * 0.28;
      t.core.rotation.y = elapsed * 1.8;
      t.ring.rotation.x = elapsed * 1.2;
    }

    if (timeFrozen) return;

    // Update Adopter NPCs (eager to adopt you and bring you to a new Home!)
    for (const ad of adopters) {
      ad.rig.heart.rotation.y = elapsed * 3.0;
      if (ad.stunTimer > 0) {
        ad.stunTimer -= dt;
        continue;
      }
      if (ad.iceTimer > 0) {
        ad.iceTimer -= dt;
        if (ad.iceTimer <= 0 && ad.iceMesh) {
          ad.rig.root.remove(ad.iceMesh);
          ad.iceMesh = null;
        }
        continue;
      }

      const dPlayer = Math.hypot(playerPos.x - ad.pos.x, playerPos.z - ad.pos.z);
      let goal;
      if (!hidden && dPlayer < 17 && playerPos.y < 5.5) {
        goal = playerPos;
        if (Math.random() < 0.008 && onSpeech) {
          onSpeech(`💖 ${ad.name}: "Aww, what a cute animal! I'm adopting you!"`);
        }
      } else {
        goal = ad.patrol[ad.wpIndex];
        if (Math.hypot(goal.x - ad.pos.x, goal.z - ad.pos.z) < 1.8) {
          ad.wpIndex = (ad.wpIndex + 1) % ad.patrol.length;
          goal = ad.patrol[ad.wpIndex];
        }
      }

      const dx = goal.x - ad.pos.x;
      const dz = goal.z - ad.pos.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 0.6) {
        const sp = goal === playerPos ? 6.0 : 4.2;
        ad.pos.x += (dx / dist) * sp * dt;
        ad.pos.z += (dz / dist) * sp * dt;
        resolveCollisions(ad.pos, 0.6, false);
        ad.rig.root.rotation.y = Math.atan2(dx, dz);
        const sw = Math.sin(elapsed * 8) * 0.55;
        ad.rig.legs[0].rotation.x = sw;
        ad.rig.legs[1].rotation.x = -sw;
      }
      ad.rig.root.position.copy(ad.pos);

      // Caught & Adopted!
      if (!hidden && dPlayer < 1.95 && playerPos.y < 2.2) {
        if (onAdopted) onAdopted(ad);
      }
    }

    // Update 3D City Prey
    for (const p of cityPrey) {
      if (!p.alive) {
        p.respawnTimer -= dt;
        if (p.respawnTimer <= 0) {
          p.alive = true;
          p.pos.copy(p.home);
          p.mesh.visible = true;
        }
        continue;
      }
      const d = Math.hypot(playerPos.x - p.pos.x, playerPos.z - p.pos.z);
      if (d < 9 && !hidden) {
        p.angle = Math.atan2(p.pos.x - playerPos.x, p.pos.z - playerPos.z);
      } else {
        p.wanderTimer -= dt;
        if (p.wanderTimer <= 0) {
          p.wanderTimer = 1.6 + Math.random() * 2;
          p.angle += (Math.random() - 0.5) * 2.4;
        }
      }
      p.pos.x += Math.sin(p.angle) * p.speed * dt;
      p.pos.z += Math.cos(p.angle) * p.speed * dt;
      resolveCollisions(p.pos, 0.4, false);
      p.mesh.position.set(p.pos.x, 0.16 + Math.abs(Math.sin(elapsed * 14 + p.id)) * 0.12, p.pos.z);
      p.mesh.rotation.y = p.angle;
    }
  }

  return {
    root,
    colliders,
    buildings,
    adopters,
    cityPrey,
    cityTokens,
    fountainPos,
    setKennelOpen,
    isKennelOpen: () => kennelOpen,
    getTerrainHeight,
    getWaterDepthAt,
    resolveCollisions,
    update,
  };
}
