import * as THREE from 'three';
import { createEnvTexture, createSignTexture } from './textures.js';
import { buildHumanMesh } from './owners.js';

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
 * Separate 3D "Big City Server" — Massive Photorealistic Metropolis!
 * Features 100+ reflective glass skyscrapers & brick towers, 11-avenue boulevard grid,
 * working 3D traffic lights, animated 3D cars/taxis/buses, sidewalk trees, central plaza fountain,
 * 3D Pet Shelter with lifelike Adopters, and 3D city prey.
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
  const glassTex = createEnvTexture('glass_tower').clone();
  glassTex.needsUpdate = true;
  glassTex.repeat.set(2, 4);

  // 1. Flat Urban Ground Plaza & Road Grid (zero forest anywhere!)
  const cityGroundMat = new THREE.MeshStandardMaterial({ map: asphaltTex, color: 0x3b4048, roughness: 0.88 });
  const cityGround = new THREE.Mesh(
    new THREE.PlaneGeometry(CITY_RADIUS * 2.4, CITY_RADIUS * 2.4),
    cityGroundMat
  );
  cityGround.rotation.x = -Math.PI / 2;
  cityGround.receiveShadow = true;
  root.add(cityGround);

  // Sidewalk blocks & yellow street markings
  const sidewalkMat = new THREE.MeshStandardMaterial({ color: 0xbec2c7, roughness: 0.84 });
  const stripeMat = new THREE.MeshStandardMaterial({ color: 0xf5cc45, roughness: 0.62 });
  const whiteLineMat = new THREE.MeshStandardMaterial({ color: 0xf5f5f2, roughness: 0.68 });

  // Massive Expanded 11-Avenue Metropolis Boulevard Grid across -440..+440 (InstancedMesh = 2 draw calls instead of 1,056!)
  const aveZ = [-380, -310, -240, -170, -100, -32, 22, 88, 158, 228, 298, 368];
  const aveX = [-380, -310, -240, -170, -100, -48, 48, 100, 170, 240, 310, 380];
  const dashGeoX = new THREE.BoxGeometry(6.5, 0.04, 0.45);
  const dashGeoZ = new THREE.BoxGeometry(0.45, 0.04, 6.5);
  const dummyM = new THREE.Object3D();
  const countX = aveZ.length * 44;
  const instDashX = new THREE.InstancedMesh(dashGeoX, stripeMat, countX);
  let idxX = 0;
  for (const rz of aveZ) {
    for (let x = -430; x <= 430; x += 20) {
      dummyM.position.set(x, 0.03, rz);
      dummyM.updateMatrix();
      instDashX.setMatrixAt(idxX++, dummyM.matrix);
    }
  }
  instDashX.count = idxX;
  root.add(instDashX);

  const countZ = aveX.length * 44;
  const instDashZ = new THREE.InstancedMesh(dashGeoZ, stripeMat, countZ);
  let idxZ = 0;
  for (const rx of aveX) {
    for (let z = -430; z <= 430; z += 20) {
      dummyM.position.set(rx, 0.03, z);
      dummyM.updateMatrix();
      instDashZ.setMatrixAt(idxZ++, dummyM.matrix);
    }
  }
  instDashZ.count = idxZ;
  root.add(instDashZ);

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

  // Pet Shelter Signboard above front doors (readable textured banner!)
  const cityShelterSignTex = createSignTexture(
    'BIG CITY PET ADOPTION CENTER',
    'ADOPT A PET · SHELTER & VET CLINIC',
    '#1b587d',
    '#ffe885'
  );
  const signMesh = new THREE.Mesh(
    new THREE.BoxGeometry(12.5, 2.2, 0.55),
    new THREE.MeshStandardMaterial({ map: cityShelterSignTex, roughness: 0.42 })
  );
  signMesh.position.set(0, 6.2, 12.25);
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

  // Cozy Pet Bed & Steel Bowls inside the Big City Shelter Kennel
  const shelterBed = new THREE.Mesh(
    new THREE.CylinderGeometry(1.15, 1.3, 0.24, 16),
    new THREE.MeshStandardMaterial({ color: 0xc9624c, roughness: 0.9 })
  );
  shelterBed.position.set(-10.8, 0.34, -8.5);
  root.add(shelterBed);
  const shelterBowl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.38, 0.16, 12),
    new THREE.MeshStandardMaterial({ color: 0xc8d2db, metalness: 0.7, roughness: 0.25 })
  );
  shelterBowl.position.set(-5.2, 0.3, -8.6);
  root.add(shelterBowl);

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

  // Reception Desk, Dual Monitors & Adoption Bench inside Shelter Lobby
  const desk = new THREE.Mesh(
    new THREE.BoxGeometry(6.5, 1.3, 1.6),
    new THREE.MeshStandardMaterial({ color: 0x8a5f3b, roughness: 0.72 })
  );
  desk.position.set(8.5, 0.9, 5.5);
  desk.castShadow = true;
  root.add(desk);
  const deskScreen = new THREE.Mesh(
    new THREE.BoxGeometry(1.1, 0.65, 0.1),
    new THREE.MeshStandardMaterial({ color: 0x1e2c3a, emissive: 0x4db8ff, emissiveIntensity: 0.45, roughness: 0.2 })
  );
  deskScreen.position.set(8.5, 1.9, 5.3);
  root.add(deskScreen);
  colliders.push({ minX: 5.1, maxX: 11.9, minZ: 4.5, maxZ: 6.5, height: 1.4, tag: 'furniture' });

  // 3. MASSIVE 110+ PHOTOREALISTIC SKYSCRAPERS & DOWNTOWN TOWERS ACROSS ±420 METROPOLIS!
  const windowGlowMats = [];
  const buildings = [];
  const glassTowerMat = new THREE.MeshStandardMaterial({
    map: glassTex,
    color: 0xaad4f0,
    emissive: 0xffe49e,
    emissiveMap: glassTex,
    emissiveIntensity: 0.22,
    roughness: 0.16,
    metalness: 0.42,
  });
  windowGlowMats.push(glassTowerMat);

  const brickBuildingMat = new THREE.MeshStandardMaterial({ map: brickTex, color: 0xbf745a, roughness: 0.82 });
  const limestoneMat = new THREE.MeshStandardMaterial({ color: 0xc2bcb0, roughness: 0.72, metalness: 0.08 });
  const steelFrameMat = new THREE.MeshStandardMaterial({ color: 0x2d3742, roughness: 0.38, metalness: 0.68 });
  const awningColors = [0xc93b34, 0x286e4a, 0x2b5d99, 0xd48b28];
  const treeLeafMat = new THREE.MeshStandardMaterial({ color: 0x3b7d3c, roughness: 0.86 });
  const treeTrunkMat = new THREE.MeshStandardMaterial({ color: 0x5c3e26, roughness: 0.9 });

  // Deterministic pseudo-random helper for huge varied skyline
  let bSeed = 1337;
  const bRand = () => {
    bSeed = (bSeed * 16807) % 2147483647;
    return (bSeed - 1) / 2147483646;
  };

  // Fill every city block between avenues across -415..+415 (keeping central Pet Shelter & Plaza open!)
  const blockCentersX = [-415, -345, -275, -205, -135, -74, 0, 74, 135, 205, 275, 345, 415];
  const blockCentersZ = [-415, -345, -275, -205, -135, -66, -5, 55, 123, 193, 263, 333, 403];

  for (let ix = 0; ix < blockCentersX.length; ix++) {
    for (let iz = 0; iz < blockCentersZ.length; iz++) {
      const bx = blockCentersX[ix];
      const bz = blockCentersZ[iz];
      // Reserve Central Pet Shelter (-16..16, -14..12) and Central Plaza Fountain (0, 48)
      if (Math.abs(bx) < 42 && bz > -30 && bz < 86) continue;
      // Leave a few open city park squares for realism
      if ((Math.abs(bx) === 205 && bz === 123) || (Math.abs(bx) === 135 && bz === -135)) {
        const parkGrass = new THREE.Mesh(new THREE.BoxGeometry(44, 0.24, 44), new THREE.MeshStandardMaterial({ color: 0x4c8c42, roughness: 0.92 }));
        parkGrass.position.set(bx, 0.12, bz);
        parkGrass.receiveShadow = true;
        root.add(parkGrass);
        for (const [tx, tz] of [[-12, -12], [12, -10], [-10, 12], [11, 11]]) {
          const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.44, 4.4, 7), treeTrunkMat);
          tr.position.set(bx + tx, 2.3, bz + tz);
          const lf = new THREE.Mesh(new THREE.DodecahedronGeometry(2.6, 1), treeLeafMat);
          lf.position.set(bx + tx, 5.2, bz + tz);
          lf.castShadow = true;
          root.add(tr, lf);
        }
        continue;
      }

      const distCore = Math.hypot(bx, bz);
      const isGlassTower = bRand() > 0.32;
      const bw = 24 + Math.floor(bRand() * 14);
      const bd = 22 + Math.floor(bRand() * 14);
      // Taller skyscrapers in downtown/financial districts (36..118 units tall!)
      const bh = Math.round((distCore < 220 ? 48 : 30) + bRand() * (distCore < 260 ? 68 : 44));

      // Sidewalk block base
      const apron = new THREE.Mesh(new THREE.BoxGeometry(bw + 7, 0.24, bd + 7), sidewalkMat);
      apron.position.set(bx, 0.12, bz);
      apron.receiveShadow = true;
      root.add(apron);

      // Main Tower Mass
      const mainMat = isGlassTower ? glassTowerMat : (ix + iz) % 2 === 0 ? brickBuildingMat : limestoneMat;
      const tower = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), mainMat);
      tower.position.set(bx, bh / 2, bz);
      tower.castShadow = distCore < 260;
      tower.receiveShadow = true;
      root.add(tower);

      // Architectural Ground-Floor Storefront Lobby & Awning on inner city blocks
      if (distCore < 250) {
        const lobby = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.5, 4.5, bd + 0.5), steelFrameMat);
        lobby.position.set(bx, 2.25, bz);
        root.add(lobby);
        const awning = new THREE.Mesh(
          new THREE.BoxGeometry(bw * 0.6, 0.45, 2.6),
          new THREE.MeshStandardMaterial({ color: awningColors[(ix + iz) % awningColors.length], roughness: 0.72 })
        );
        awning.position.set(bx, 4.4, bz + bd / 2 + 1.1);
        root.add(awning);
      }

      // Rooftop Mechanical Penthouse / Helipad / Spire for iconic silhouette!
      const roofTop = new THREE.Mesh(new THREE.BoxGeometry(bw * 0.56, 3.8, bd * 0.56), steelFrameMat);
      roofTop.position.set(bx, bh + 1.9, bz);
      root.add(roofTop);
      if (bh > 74) {
        const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.85, 18, 8), steelFrameMat);
        spire.position.set(bx, bh + 12, bz);
        const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.45, 8, 8), new THREE.MeshBasicMaterial({ color: 0xff3030 }));
        beacon.position.set(bx, bh + 21.2, bz);
        root.add(spire, beacon);
      }

      // Sidewalk Street Tree on corner of downtown blocks
      if (distCore < 230 && (ix + iz) % 2 === 0) {
        const stx = bx + bw / 2 + 2.6;
        const stz = bz + bd / 2 + 2.6;
        const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 3.2, 6), treeTrunkMat);
        tr.position.set(stx, 1.7, stz);
        const lf = new THREE.Mesh(new THREE.DodecahedronGeometry(1.75, 1), treeLeafMat);
        lf.position.set(stx, 3.8, stz);
        root.add(tr, lf);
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
    }
  }

  // 4. CENTRAL CITY PLAZA & REFLECTING WATER FOUNTAIN (at x: 0, z: 48)
  const fountainPos = new THREE.Vector3(0, 0, 48);
  const plaza = new THREE.Mesh(new THREE.CylinderGeometry(18, 18.6, 0.25, 32), sidewalkMat);
  plaza.position.set(0, 0.12, 48);
  plaza.receiveShadow = true;
  root.add(plaza);

  const basinRim = new THREE.Mesh(
    new THREE.TorusGeometry(6.8, 0.65, 10, 28),
    new THREE.MeshStandardMaterial({ color: 0xd8dce0, roughness: 0.55 })
  );
  basinRim.rotation.x = Math.PI / 2;
  basinRim.position.set(0, 0.65, 48);
  root.add(basinRim);

  const fountainWater = new THREE.Mesh(
    new THREE.CylinderGeometry(6.6, 6.6, 0.45, 24),
    new THREE.MeshPhysicalMaterial({ color: 0x22b5dc, roughness: 0.08, clearcoat: 1.0, transparent: true, opacity: 0.84 })
  );
  fountainWater.position.set(0, 0.55, 48);
  root.add(fountainWater);

  const spire = new THREE.Mesh(
    new THREE.CylinderGeometry(0.65, 1.2, 4.4, 12),
    new THREE.MeshStandardMaterial({ color: 0xd0d6dc, roughness: 0.48 })
  );
  spire.position.set(0, 2.2, 48);
  root.add(spire);

  // Realistic Streetlamps & Working 3D Traffic Lights at Major Downtown Intersections!
  const lampPostMat = new THREE.MeshStandardMaterial({ color: 0x242a30, metalness: 0.72, roughness: 0.36 });
  const lampBulbMat = new THREE.MeshStandardMaterial({ color: 0xfff3c4, emissive: 0xffd26a, emissiveIntensity: 0.9 });
  const trafficLights = [];
  for (const lx of [-100, -48, 48, 100]) {
    for (const lz of [-32, 22, 88]) {
      // Traffic Light Pole + Overhang Arm + Red/Green Lenses
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.2, 7.6, 8), lampPostMat);
      pole.position.set(lx + 7.5, 3.8, lz + 7.5);
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 5.2, 8), lampPostMat);
      arm.rotation.z = Math.PI / 2;
      arm.position.set(lx + 5.0, 7.2, lz + 7.5);
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.65, 0.55), lampPostMat);
      box.position.set(lx + 3.2, 6.8, lz + 7.5);
      const redMat = new THREE.MeshStandardMaterial({ color: 0xff2b2b, emissive: 0xff1e1e, emissiveIntensity: 1.5 });
      const greenMat = new THREE.MeshStandardMaterial({ color: 0x2bff6e, emissive: 0x1ee65b, emissiveIntensity: 0.2 });
      const redBulb = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), redMat);
      redBulb.position.set(lx + 3.2, 7.2, lz + 7.22);
      const greenBulb = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), greenMat);
      greenBulb.position.set(lx + 3.2, 6.4, lz + 7.22);
      trafficLights.push({ redMat, greenMat, phase: (lx + lz) * 0.01 });
      root.add(pole, arm, box, redBulb, greenBulb);

      // Streetlamp opposite corner
      const lPole = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.18, 7.2, 8), lampPostMat);
      lPole.position.set(lx - 7.5, 3.6, lz - 7.5);
      const lBulb = new THREE.Mesh(new THREE.SphereGeometry(0.42, 8, 8), lampBulbMat);
      lBulb.position.set(lx - 7.5, 7.3, lz - 7.5);
      root.add(lPole, lBulb);
    }
  }

  // 16 ANIMATED 3D DRIVING CITY VEHICLES (Yellow Taxis, Sleek Sedans & City Buses with Headlights & Wheels!)
  const movingVehicles = [];
  const wheelGeo = new THREE.CylinderGeometry(0.44, 0.44, 0.34, 12);
  wheelGeo.rotateZ(Math.PI / 2);
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x1c1e22, roughness: 0.85 });
  const headlightMat = new THREE.MeshBasicMaterial({ color: 0xfff8d6 });
  const taillightMat = new THREE.MeshBasicMaterial({ color: 0xff2b2b });
  const windshieldMat = new THREE.MeshPhysicalMaterial({ color: 0x1e3246, roughness: 0.1, clearcoat: 1.0 });

  function buildCityVehicle(isBus, colorHex) {
    const g = new THREE.Group();
    const w = isBus ? 2.6 : 2.15;
    const h = isBus ? 2.9 : 1.05;
    const d = isBus ? 9.4 : 4.6;
    const paint = new THREE.MeshPhysicalMaterial({ color: colorHex, roughness: 0.25, metalness: 0.28, clearcoat: 0.85 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), paint);
    body.position.y = h / 2 + 0.45;
    body.castShadow = true;
    g.add(body);
    if (!isBus) {
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(w * 0.86, 0.82, d * 0.54), windshieldMat);
      cabin.position.set(0, h + 0.78, -0.15);
      g.add(cabin);
    } else {
      const winStrip = new THREE.Mesh(new THREE.BoxGeometry(w + 0.06, 0.95, d * 0.84), windshieldMat);
      winStrip.position.set(0, 2.25, 0.1);
      g.add(winStrip);
    }
    for (const sx of [-1, 1]) {
      for (const sz of [d * 0.32, -d * 0.32]) {
        const wh = new THREE.Mesh(wheelGeo, tireMat);
        wh.position.set(sx * (w / 2 - 0.05), 0.44, sz);
        g.add(wh);
      }
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.22, 0.1), headlightMat);
      hl.position.set(sx * (w * 0.32), 0.92, d / 2 + 0.04);
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.22, 0.1), taillightMat);
      tl.position.set(sx * (w * 0.32), 0.92, -d / 2 - 0.04);
      g.add(hl, tl);
    }
    return g;
  }

  const carColors = [0xf2be24, 0xf2be24, 0x2e75b8, 0xc93b34, 0xe8edf2, 0x2d343d, 0x3b8c5c, 0x8f4ec4];
  const trafficLanes = [
    { axis: 'x', fixed: 25.5, dir: 1, speed: 14, isBus: false },
    { axis: 'x', fixed: 25.5, dir: 1, speed: 13.5, isBus: false },
    { axis: 'x', fixed: 18.5, dir: -1, speed: 16, isBus: false },
    { axis: 'x', fixed: 18.5, dir: -1, speed: 15, isBus: false },
    { axis: 'x', fixed: -28.5, dir: 1, speed: 13, isBus: true },
    { axis: 'x', fixed: -35.5, dir: -1, speed: 15, isBus: false },
    { axis: 'x', fixed: -35.5, dir: -1, speed: 14, isBus: false },
    { axis: 'x', fixed: 91.5, dir: 1, speed: 15, isBus: false },
    { axis: 'x', fixed: 84.5, dir: -1, speed: 12, isBus: true },
    { axis: 'x', fixed: 161.5, dir: 1, speed: 17, isBus: false },
    { axis: 'x', fixed: -96.5, dir: -1, speed: 16, isBus: false },
    { axis: 'x', fixed: -103.5, dir: 1, speed: 14.5, isBus: false },
    { axis: 'z', fixed: -44.5, dir: 1, speed: 13, isBus: true },
    { axis: 'z', fixed: -44.5, dir: 1, speed: 15, isBus: false },
    { axis: 'z', fixed: -51.5, dir: -1, speed: 16, isBus: false },
    { axis: 'z', fixed: -51.5, dir: -1, speed: 14.5, isBus: false },
    { axis: 'z', fixed: 51.5, dir: 1, speed: 15, isBus: false },
    { axis: 'z', fixed: 51.5, dir: 1, speed: 14, isBus: false },
    { axis: 'z', fixed: 44.5, dir: -1, speed: 14, isBus: true },
    { axis: 'z', fixed: 44.5, dir: -1, speed: 15.5, isBus: false },
    { axis: 'z', fixed: 103.5, dir: 1, speed: 17, isBus: false },
    { axis: 'z', fixed: -103.5, dir: -1, speed: 15, isBus: false },
    { axis: 'z', fixed: 173.5, dir: 1, speed: 16, isBus: false },
    { axis: 'z', fixed: -173.5, dir: -1, speed: 16, isBus: false },
  ];
  trafficLanes.forEach((lane, i) => {
    const mesh = buildCityVehicle(lane.isBus, carColors[i % carColors.length]);
    const offset = -380 + ((i * 73) % 760);
    const halfLen = lane.isBus ? 4.8 : 2.4;
    const halfWid = lane.isBus ? 1.4 : 1.15;
    let cx = 0;
    let cz = 0;
    if (lane.axis === 'x') {
      cx = offset;
      cz = lane.fixed;
      mesh.position.set(cx, 0.05, cz);
      mesh.rotation.y = lane.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
    } else {
      cx = lane.fixed;
      cz = offset;
      mesh.position.set(cx, 0.05, cz);
      mesh.rotation.y = lane.dir > 0 ? 0 : Math.PI;
    }
    const hx = lane.axis === 'x' ? halfLen : halfWid;
    const hz = lane.axis === 'x' ? halfWid : halfLen;
    const collider = { minX: cx - hx, maxX: cx + hx, minZ: cz - hz, maxZ: cz + hz, height: lane.isBus ? 3.4 : 2.2, tag: 'car' };
    colliders.push(collider);
    root.add(mesh);
    movingVehicles.push({ ...lane, mesh, posCoord: offset, curSpeed: lane.speed, halfLen, halfWid, collider });
  });

  // 5. LIFELIKE 3D ADOPTER NPCs INSIDE & OUTSIDE THE PET SHELTER!
  const adopters = [];
  function buildAdopterRig(shirtColor, skinColor, hairColor) {
    const rig = buildHumanMesh({
      shirtColor,
      pantsColor: 0x35465e,
      skinColor,
      hairColor,
      isVisitor: true,
    });
    const heart = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.2, 0),
      new THREE.MeshBasicMaterial({ color: 0xff6eb4 })
    );
    heart.position.y = 2.78;
    rig.root.add(heart);
    return { ...rig, heart };
  }

  const adopterDefs = [
    { name: 'Pet Adopter (Maya)', shirt: 0xe36b9c, skin: 0xebb995, hair: 0x382418, start: new THREE.Vector3(4, 0.2, 6), patrol: [new THREE.Vector3(4, 0.2, 6), new THREE.Vector3(-2, 0.2, 4), new THREE.Vector3(2, 0.2, -6)] },
    { name: 'Pet Adopter (Sam)', shirt: 0x52a878, skin: 0xc98c65, hair: 0x1a1512, start: new THREE.Vector3(-4, 0.2, 18), patrol: [new THREE.Vector3(-12, 0.2, 18), new THREE.Vector3(12, 0.2, 18), new THREE.Vector3(0, 0.2, 34)] },
  ];
  for (const ad of adopterDefs) {
    const rig = buildAdopterRig(ad.shirt, ad.skin, ad.hair);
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
    { kind: 'pigeon', x: -105, z: 34 },
    { kind: 'mouse', x: 112, z: -44 },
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

  function update(dt, elapsed, playerPos, nightFactor, timeFrozen, hidden, onAdopted, onSpeech, isBurrowed = false) {
    if (!root.visible) return;

    if (cityGroundMat.transparent !== isBurrowed) {
      cityGroundMat.transparent = isBurrowed;
      cityGroundMat.opacity = isBurrowed ? 0.34 : 1.0;
      cityGroundMat.needsUpdate = true;
    }

    shelterRoofGroup.visible = !(isInsideShelter(playerPos.x, playerPos.z) && playerPos.y < 5.8);

    // Glowing skyscraper curtain walls & streetlamps at night!
    const winGlow = 0.18 + nightFactor * 1.15;
    for (const wm of windowGlowMats) {
      wm.emissiveIntensity = winGlow;
    }
    lampBulbMat.emissiveIntensity = 0.35 + nightFactor * 1.8;

    // Cycle working 3D traffic lights!
    for (const tl of trafficLights) {
      const green = Math.sin(elapsed * 0.45 + tl.phase) > 0;
      tl.greenMat.emissiveIntensity = green ? 1.8 : 0.1;
      tl.redMat.emissiveIntensity = green ? 0.1 : 1.8;
    }

    // Animate City Tokens
    for (const t of cityTokens) {
      if (t.collected) continue;
      t.mesh.position.y = t.baseY + Math.sin(elapsed * 2.6 + t.x) * 0.28;
      t.core.rotation.y = elapsed * 1.8;
      t.ring.rotation.x = elapsed * 1.2;
    }

    if (timeFrozen) return;

    // Animate 24 Driving Cars, Yellow Taxis & City Buses along the Boulevards with solid colliders & polite braking!
    for (const mv of movingVehicles) {
      const vx = mv.axis === 'x' ? mv.posCoord : mv.fixed;
      const vz = mv.axis === 'x' ? mv.fixed : mv.posCoord;
      const fx = mv.axis === 'x' ? mv.dir : 0;
      const fz = mv.axis === 'z' ? mv.dir : 0;
      let blocked = false;
      if (!isBurrowed && playerPos.y < 2.8) {
        const pdx = playerPos.x - vx;
        const pdz = playerPos.z - vz;
        const fwd = pdx * fx + pdz * fz;
        const lat = Math.abs(pdx * (-fz) + pdz * fx);
        if (fwd > mv.halfLen * 0.4 && fwd < mv.halfLen + 5.8 && lat < mv.halfWid + 1.1) blocked = true;
      }
      mv.curSpeed = THREE.MathUtils.lerp(mv.curSpeed, blocked ? 0 : mv.speed, Math.min(1, (blocked ? 7 : 3) * dt));
      mv.posCoord += mv.dir * mv.curSpeed * dt;
      if (mv.posCoord > 420) mv.posCoord = -420;
      if (mv.posCoord < -420) mv.posCoord = 420;
      const nx = mv.axis === 'x' ? mv.posCoord : mv.fixed;
      const nz = mv.axis === 'x' ? mv.fixed : mv.posCoord;
      mv.mesh.position.x = nx;
      mv.mesh.position.z = nz;
      const hx = mv.axis === 'x' ? mv.halfLen : mv.halfWid;
      const hz = mv.axis === 'x' ? mv.halfWid : mv.halfLen;
      mv.collider.minX = nx - hx;
      mv.collider.maxX = nx + hx;
      mv.collider.minZ = nz - hz;
      mv.collider.maxZ = nz + hz;
    }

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

      if (!hidden && dPlayer < 1.95 && playerPos.y < 2.2) {
        if (onAdopted) onAdopted(ad);
      }
    }

    // Update 3D City Prey (ALWAYS sees you even when crouching — only underground burrowing hides you!)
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
      let spd = p.speed * 0.55;
      if (d < 10.5 && !isBurrowed) {
        p.angle = Math.atan2(p.pos.x - playerPos.x, p.pos.z - playerPos.z);
        spd = p.speed * 1.15;
      } else {
        p.wanderTimer -= dt;
        if (p.wanderTimer <= 0) {
          p.wanderTimer = 1.6 + Math.random() * 2;
          p.angle += (Math.random() - 0.5) * 2.4;
        }
      }
      const prevX = p.pos.x;
      const prevZ = p.pos.z;
      p.pos.x += Math.sin(p.angle) * spd * dt;
      p.pos.z += Math.cos(p.angle) * spd * dt;
      resolveCollisions(p.pos, 0.4, false);
      if (Math.hypot(p.pos.x - prevX, p.pos.z - prevZ) < spd * dt * 0.35) {
        p.angle += Math.PI * 0.72;
      }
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
