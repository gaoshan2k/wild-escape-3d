import * as THREE from 'three';
import { getTerrainHeight, getCoastlineX } from './world.js';
import { createEnvTexture } from './textures.js';
import { buildAnimalModel, animateAnimal, getAnimalSpec } from './animals.js';

export const ZOO_BOUNDS = {
  minX: -12,
  maxX: 56,
  minZ: 52,
  maxZ: 124,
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
    name: '🦁 Lion Savanna Habitat',
    minX: -10,
    maxX: 12,
    minZ: 56,
    maxZ: 84,
    floorColor: 0xc9a855,
    mapColor: '#d4b35b',
    animals: [
      { animalId: 'lion', x: -3, z: 66 },
      { animalId: 'lion', x: 5, z: 76 },
    ],
  },
  {
    id: 'cougar_canyon',
    name: '🐆 Cougar Canyon Habitat',
    minX: 32,
    maxX: 54,
    minZ: 56,
    maxZ: 84,
    floorColor: 0xb87654,
    mapColor: '#c27e5a',
    animals: [
      { animalId: 'cougar', x: 40, z: 66 },
      { animalId: 'cougar', x: 46, z: 77 },
    ],
  },
  {
    id: 'python_jungle',
    name: '🐍 Giant Python Jungle Pit',
    minX: -10,
    maxX: 12,
    minZ: 92,
    maxZ: 120,
    floorColor: 0x3b7a44,
    mapColor: '#3f8a4b',
    animals: [
      { animalId: 'python', x: -3, z: 102 },
      { animalId: 'python', x: 5, z: 112 },
    ],
  },
  {
    id: 'dragon_ice',
    name: '🐉 Dragon & Arctic Sanctuary',
    minX: 32,
    maxX: 54,
    minZ: 92,
    maxZ: 120,
    floorColor: 0xb5d9eb,
    mapColor: '#a6d6f0',
    animals: [
      { animalId: 'dragon', x: 43, z: 106 },
      { animalId: 'fox', x: 38, z: 114 },
    ],
  },
];

export function isInsideZoo(x, z) {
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
 * Adds the MASSIVE High-Security 3D City Zoo Compound (double breakable security gates,
 * security baffles, 6 sweeping watchtower spotlights, and 4 Hostile 3D Animal Habitats),
 * 3D Roaming Wild Prey across every biome, and the dynamic Day/Night Sky (Sun, Moon, Stars).
 */
export function createZooPreyAndSky(scene, world, sunLight, hemiLight, ambientLight, skyScene = scene) {
  const woodTex = createEnvTexture('wood');
  const colliders = world.colliders;

  // =========================================================================
  // 1. EXPANDED HIGH-SECURITY 3D CITY ZOO COMPOUND (x: -12..56, z: 52..124)
  // =========================================================================
  const zooGroup = new THREE.Group();
  scene.add(zooGroup);

  const concreteMat = new THREE.MeshStandardMaterial({ color: 0x9b9e9c, roughness: 0.88 });
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x2c3238, roughness: 0.42, metalness: 0.72 });
  const zooWallMat = new THREE.MeshStandardMaterial({ color: 0xd9cbb8, roughness: 0.85 });
  const roofGreenMat = new THREE.MeshStandardMaterial({ color: 0x2c6e49, roughness: 0.78 });
  const dangerStripeMat = new THREE.MeshStandardMaterial({ color: 0xe8b52c, roughness: 0.6 });

  const zooGroundY = getTerrainHeight(22, 88);

  // Massive Zoo Courtyard Stone Floor (68 x 72)
  const courtyard = new THREE.Mesh(new THREE.BoxGeometry(68.5, 0.28, 72.5), concreteMat);
  courtyard.position.set(22, zooGroundY + 0.06, 88);
  courtyard.receiveShadow = true;
  zooGroup.add(courtyard);

  // Inner Player Holding Enclosure Grassy Pad (15..29, 86..98)
  const encFloor = new THREE.Mesh(
    new THREE.BoxGeometry(13.8, 0.3, 11.8),
    new THREE.MeshStandardMaterial({ color: 0x629648, roughness: 0.94 })
  );
  encFloor.position.set(22, zooGroundY + 0.1, 92);
  encFloor.receiveShadow = true;
  zooGroup.add(encFloor);

  // Grand "CITY ZOO" High-Security Entrance Arch at North Exit (x: 22, z: 52)
  for (const s of [-1, 1]) {
    const col = new THREE.Mesh(new THREE.BoxGeometry(1.7, 7.2, 1.7), zooWallMat);
    col.position.set(22 + s * 4.4, zooGroundY + 3.6, 52);
    col.castShadow = true;
    zooGroup.add(col);
  }
  const archSign = new THREE.Mesh(new THREE.BoxGeometry(11.4, 1.6, 1.1), roofGreenMat);
  archSign.position.set(22, zooGroundY + 7.4, 52);
  archSign.castShadow = true;
  zooGroup.add(archSign);

  // Helper for Zoo Perimeter Walls & Iron Enclosure Bars
  function addZooWall(x1, z1, x2, z2, height = 5.8, isBars = false, tag = 'zoo_wall') {
    const len = Math.hypot(x2 - x1, z2 - z1);
    const cx = (x1 + x2) / 2;
    const cz = (z1 + z2) / 2;
    const rotY = -Math.atan2(z2 - z1, x2 - x1);

    if (isBars) {
      const g = new THREE.Group();
      g.position.set(cx, zooGroundY, cz);
      g.rotation.y = rotY;
      const topRail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.18, 0.18), ironMat);
      topRail.position.y = height;
      const botRail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.28, 0.24), concreteMat);
      botRail.position.y = 0.14;
      g.add(topRail, botRail);
      const barCount = Math.max(2, Math.floor(len / 0.95));
      for (let i = 0; i <= barCount; i++) {
        const bx = -len / 2 + (i / barCount) * len;
        const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, height, 6), ironMat);
        bar.position.set(bx, height / 2, 0);
        g.add(bar);
      }
      zooGroup.add(g);
    } else {
      const m = new THREE.Mesh(new THREE.BoxGeometry(len, height, 0.78), zooWallMat);
      m.position.set(cx, zooGroundY + height / 2, cz);
      m.rotation.y = rotY;
      m.castShadow = true;
      m.receiveShadow = true;
      zooGroup.add(m);
      // Security barbed iron top bar along high outer walls
      if (height >= 5.0) {
        const topWire = new THREE.Mesh(new THREE.BoxGeometry(len, 0.22, 0.22), ironMat);
        topWire.position.set(cx, zooGroundY + height + 0.35, cz);
        topWire.rotation.y = rotY;
        zooGroup.add(topWire);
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

  // Tall High-Security Outer Perimeter Walls (Height 6.2 — only ONE narrow North Exit Gate at x: 18.6..25.4, z: 52!)
  addZooWall(-12, 52, 18.4, 52, 6.2, false, 'zoo_wall');
  addZooWall(25.6, 52, 56, 52, 6.2, false, 'zoo_wall');
  addZooWall(-12, 124, 56, 124, 6.2, false, 'zoo_wall');
  addZooWall(-12, 52, -12, 124, 6.2, false, 'zoo_wall');
  addZooWall(56, 52, 56, 124, 6.2, false, 'zoo_wall');

  // Inner Security Baffle Walls creating a tense escape gauntlet corridor!
  addZooWall(13.5, 74, 24.5, 74, 3.8, false, 'zoo_wall');
  addZooWall(19.5, 63, 30.5, 63, 3.8, false, 'zoo_wall');

  // Inner Player Holding Enclosure Bars (15..29, 86..98) — taller bars (3.4) + breakable inner gate (2 hits!)
  addZooWall(15, 86, 20.1, 86, 3.4, true, 'fence');
  addZooWall(23.9, 86, 29, 86, 3.4, true, 'fence');
  addZooWall(15, 98, 29, 98, 3.4, true, 'fence');
  addZooWall(15, 86, 15, 98, 3.4, true, 'fence');
  addZooWall(29, 86, 29, 98, 3.4, true, 'fence');

  // 1) Reinforced Inner Holding Gate (x: 22, z: 86) — takes 2 Attack hits to smash open!
  const gateDoorMesh = new THREE.Mesh(
    new THREE.BoxGeometry(3.6, 3.1, 0.28),
    new THREE.MeshStandardMaterial({ map: woodTex, color: 0xb57b3d, roughness: 0.8 })
  );
  gateDoorMesh.position.set(22, zooGroundY + 1.55, 86);
  gateDoorMesh.castShadow = true;
  zooGroup.add(gateDoorMesh);

  const gateCollider = {
    minX: 20.1,
    maxX: 23.9,
    minZ: 85.7,
    maxZ: 86.3,
    height: 3.3,
    tag: 'fence',
  };
  colliders.push(gateCollider);

  // 2) Heavy Outer North Exit Security Gate (x: 22, z: 52) — takes 3 Attack hits to break free (or burrow/fly)!
  const outerGateGroup = new THREE.Group();
  outerGateGroup.position.set(22, zooGroundY, 52);
  const outerDoorBody = new THREE.Mesh(new THREE.BoxGeometry(6.8, 4.6, 0.36), ironMat);
  outerDoorBody.position.y = 2.3;
  const outerStripe = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.45, 0.42), dangerStripeMat);
  outerStripe.position.y = 2.3;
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

  function setEnclosureGateOpen(open) {
    enclosureGateOpen = open;
    innerGateHp = open ? 0 : 2;
    gateDoorMesh.visible = !open;
    gateCollider.height = open ? -10 : 3.3;

    // Also re-lock the heavy Outer North Exit Gate whenever the player is put back in the Zoo!
    if (!open) {
      outerGateOpen = false;
      outerGateHp = 3;
      outerGateGroup.visible = true;
      outerGateCollider.height = 4.8;
    }
  }

  function damageGates(pos, radius = 4.2) {
    // Check Inner Holding Gate (22, 86)
    if (!enclosureGateOpen && Math.hypot(pos.x - 22, pos.z - 86) < radius) {
      innerGateHp--;
      if (innerGateHp <= 0) {
        enclosureGateOpen = true;
        gateDoorMesh.visible = false;
        gateCollider.height = -10;
        return { broken: true, which: 'inner', remaining: 0 };
      }
      return { broken: false, which: 'inner', remaining: innerGateHp };
    }
    // Check Heavy Outer Exit Security Gate (22, 52)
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

  // --- 4 OTHER 3D ZOO HABITATS WITH TERRITORIAL 3D ZOO ANIMALS THAT ATTACK YOU! ---
  const zooAnimals = [];
  const rockDecorMat = new THREE.MeshStandardMaterial({ color: 0x7a766d, roughness: 0.92 });
  const iceDecorMat = new THREE.MeshPhysicalMaterial({ color: 0x9ce2ff, roughness: 0.16, clearcoat: 0.9 });
  const treeLeafMat = new THREE.MeshStandardMaterial({ color: 0x3b7a38, roughness: 0.88 });
  const trunkDecorMat = new THREE.MeshStandardMaterial({ color: 0x6b4b2e, roughness: 0.92 });

  for (const hab of ZOO_HABITATS) {
    const w = hab.maxX - hab.minX;
    const d = hab.maxZ - hab.minZ;
    const cx = (hab.minX + hab.maxX) / 2;
    const cz = (hab.minZ + hab.maxZ) / 2;

    // Habitat biome floor pad
    const floor = new THREE.Mesh(
      new THREE.BoxGeometry(w, 0.28, d),
      new THREE.MeshStandardMaterial({ color: hab.floorColor, roughness: 0.93 })
    );
    floor.position.set(cx, zooGroundY + 0.1, cz);
    floor.receiveShadow = true;
    zooGroup.add(floor);

    // Low habitat viewing fence with WIDE open entrance facing the central zoo walkway (x = 22)
    // so you can walk right into other zoo habitats (and trigger territorial animals!)
    const isWest = cx < 22;
    const innerEdgeX = isWest ? hab.maxX : hab.minX;
    addZooWall(hab.minX, hab.minZ, hab.maxX, hab.minZ, 1.5, true, 'fence');
    addZooWall(hab.minX, hab.maxZ, hab.maxX, hab.maxZ, 1.5, true, 'fence');
    // Leave an 8-unit open archway on the central walkway side!
    addZooWall(innerEdgeX, hab.minZ, innerEdgeX, cz - 4.2, 1.5, true, 'fence');
    addZooWall(innerEdgeX, cz + 4.2, innerEdgeX, hab.maxZ, 1.5, true, 'fence');

    // Habitat-themed 3D Scenery
    if (hab.id === 'lion_savanna') {
      const prideRock = new THREE.Mesh(new THREE.DodecahedronGeometry(2.8, 0), rockDecorMat);
      prideRock.scale.set(1.5, 0.75, 1.2);
      prideRock.position.set(cx - 2.5, zooGroundY + 1.2, cz);
      const acaciaTrunk = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.42, 4.4, 7), trunkDecorMat);
      acaciaTrunk.position.set(cx + 3.2, zooGroundY + 2.2, cz - 5.5);
      const acaciaTop = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 2.2, 0.9, 9), treeLeafMat);
      acaciaTop.position.set(cx + 3.2, zooGroundY + 4.5, cz - 5.5);
      zooGroup.add(prideRock, acaciaTrunk, acaciaTop);
    } else if (hab.id === 'cougar_canyon') {
      for (const [rx, rz, rs] of [[cx + 2, cz - 4, 2.2], [cx - 2, cz + 5, 1.9]]) {
        const mesa = new THREE.Mesh(new THREE.CylinderGeometry(rs * 0.7, rs, 3.2, 7), new THREE.MeshStandardMaterial({ color: 0xb05b3b, roughness: 0.9 }));
        mesa.position.set(rx, zooGroundY + 1.6, rz);
        zooGroup.add(mesa);
      }
    } else if (hab.id === 'python_jungle') {
      const swamp = new THREE.Mesh(new THREE.CircleGeometry(4.2, 18), new THREE.MeshStandardMaterial({ color: 0x226952, roughness: 0.25 }));
      swamp.rotation.x = -Math.PI / 2;
      swamp.position.set(cx, zooGroundY + 0.26, cz);
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 5.2, 8), trunkDecorMat);
      log.rotation.z = Math.PI / 2;
      log.position.set(cx - 2, zooGroundY + 0.55, cz - 6);
      zooGroup.add(swamp, log);
    } else if (hab.id === 'dragon_ice') {
      for (const [ix, iz] of [[cx + 3, cz - 5], [cx - 2, cz + 6], [cx + 4, cz + 4]]) {
        const spire = new THREE.Mesh(new THREE.ConeGeometry(1.5, 4.6, 6), iceDecorMat);
        spire.position.set(ix, zooGroundY + 2.3, iz);
        zooGroup.add(spire);
      }
    }

    // Spawn Territorial 3D Zoo Animals inside each habitat!
    for (const aDef of hab.animals) {
      const spec = getAnimalSpec(aDef.animalId);
      const rig = buildAnimalModel(aDef.animalId);
      rig.root.position.set(aDef.x, zooGroundY + 0.22, aDef.z);

      // Red Danger Marker above territorial habitat animal when provoked!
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

  // --- 6 HIGH-SECURITY ZOO WATCHTOWERS WITH SWEEPING 3D VOLUMETRIC SPOTLIGHTS! ---
  const spotlights = [];
  const towerDefs = [
    { x: 12.5, z: 55.5, sweepCenterX: 22, sweepCenterZ: 57.5, sweepAmpX: 8.5, sweepAmpZ: 3.2, speed: 0.95, phase: 0.0 },
    { x: 31.5, z: 55.5, sweepCenterX: 22, sweepCenterZ: 60.5, sweepAmpX: 8.5, sweepAmpZ: 3.2, speed: 0.88, phase: 2.6 },
    { x: 13.5, z: 72.0, sweepCenterX: 22, sweepCenterZ: 68.5, sweepAmpX: 9.5, sweepAmpZ: 4.0, speed: 0.92, phase: 1.1 },
    { x: 30.5, z: 78.0, sweepCenterX: 22, sweepCenterZ: 80.5, sweepAmpX: 9.0, sweepAmpZ: 3.6, speed: 0.86, phase: 3.7 },
    { x: 13.0, z: 104.0, sweepCenterX: 22, sweepCenterZ: 106.0, sweepAmpX: 11.0, sweepAmpZ: 5.0, speed: 0.82, phase: 4.5 },
    { x: 31.0, z: 118.0, sweepCenterX: 22, sweepCenterZ: 116.0, sweepAmpX: 11.0, sweepAmpZ: 4.5, speed: 0.9, phase: 1.8 },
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

    const beamGeo = new THREE.ConeGeometry(4.0, 1, 16, 1, true);
    beamGeo.translate(0, -0.5, 0);
    beamGeo.rotateX(-Math.PI / 2);
    const beamMesh = new THREE.Mesh(beamGeo, coneMat.clone());
    beamMesh.position.set(td.x, zooGroundY + 9.2, td.z);
    scene.add(beamMesh);

    const spotDisc = new THREE.Mesh(new THREE.CircleGeometry(3.85, 22), discMat.clone());
    spotDisc.rotation.x = -Math.PI / 2;
    spotDisc.position.set(td.sweepCenterX, zooGroundY + 0.25, td.sweepCenterZ);
    scene.add(spotDisc);

    spotlights.push({
      ...td,
      origin: new THREE.Vector3(td.x, zooGroundY + 9.2, td.z),
      target: new THREE.Vector3(td.sweepCenterX, zooGroundY + 0.25, td.sweepCenterZ),
      radius: 3.8,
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
    // Neighborhood & Backyard mice/squirrels
    { kind: 'mouse', x: -16, z: -14 },
    { kind: 'mouse', x: 16, z: 16 },
    { kind: 'squirrel', x: -28, z: -16 },
    // Big Forest squirrels & mice
    { kind: 'squirrel', x: -58, z: -48 },
    { kind: 'squirrel', x: -96, z: -60 },
    { kind: 'squirrel', x: -128, z: -92 },
    { kind: 'mouse', x: -72, z: -106 },
    { kind: 'squirrel', x: -45, z: -85 },
    // Snow Places voles
    { kind: 'vole', x: 42, z: -55 },
    { kind: 'vole', x: 75, z: -72 },
    { kind: 'vole', x: 54, z: -115 },
    { kind: 'vole', x: 92, z: -102 },
    // Golden Desert lizards
    { kind: 'lizard', x: -55, z: 75 },
    { kind: 'lizard', x: -88, z: 96 },
    { kind: 'lizard', x: -115, z: 122 },
    { kind: 'lizard', x: -65, z: 132 },
    // Sandy Coast crabs
    { kind: 'crab', x: getCoastlineX(10) - 5, z: 10 },
    { kind: 'crab', x: getCoastlineX(42) - 5, z: 42 },
    { kind: 'crab', x: getCoastlineX(-14) - 5, z: -14 },
    { kind: 'crab', x: getCoastlineX(68) - 5, z: 68 },
  ];

  preySpawns.forEach((ps, idx) => {
    const mesh = buildPreyMesh(ps.kind);
    const y = getTerrainHeight(ps.x, ps.z);
    mesh.position.set(ps.x, y, ps.z);
    scene.add(mesh);
    preyList.push({
      id: idx,
      kind: ps.kind,
      mesh,
      home: new THREE.Vector3(ps.x, y, ps.z),
      pos: new THREE.Vector3(ps.x, y, ps.z),
      angle: idx * 1.4,
      speed: ps.kind === 'lizard' ? 5.8 : ps.kind === 'squirrel' ? 5.2 : 4.2,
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
    }

    starMat.opacity = THREE.MathUtils.clamp((nightFactor - 0.35) * 1.4, 0, 0.95);
    stars.rotation.y = worldAnimElapsed * 0.004;

    if (sunHeight >= -0.05) {
      sunLight.position.set(sunCos * 90, Math.max(18, sunHeight * 110), 40);
      sunLight.color.setHex(0xfff4dd).lerp(new THREE.Color(0xff9c59), sunsetFactor * 0.7);
      sunLight.intensity = 0.5 + daylight * 1.45;
    } else {
      sunLight.position.set(-sunCos * 85, Math.max(22, -sunHeight * 100), -35);
      sunLight.color.setHex(0x88aae6);
      sunLight.intensity = 0.55;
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

      if (!timeFrozen && !playerBurrowed && !playerUnderwater && isInsideZoo(playerPos.x, playerPos.z) && playerPos.y < zooGroundY + 7.5) {
        const dPlayer = Math.hypot(playerPos.x - tx, playerPos.z - tz);
        if (dPlayer < sp.radius) {
          spottedBySpotlight = true;
          sp.spotDisc.material.color.setHex(0xff3838);
          sp.beamMesh.material.color.setHex(0xff5252);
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

    // --- 3D Wild Prey AI ---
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
      if (dToPlayer < 9.5 && !playerBurrowed) {
        p.angle = Math.atan2(p.pos.x - playerPos.x, p.pos.z - playerPos.z);
        moveSpeed = p.speed;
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

      const nx = p.pos.x + Math.sin(p.angle) * moveSpeed * dt;
      const nz = p.pos.z + Math.cos(p.angle) * moveSpeed * dt;
      if (nx < getCoastlineX(nz) - 1.5) {
        p.pos.x = nx;
        p.pos.z = nz;
      } else {
        p.angle += Math.PI * 0.8;
      }

      const gy = getTerrainHeight(p.pos.x, p.pos.z);
      const hop = Math.abs(Math.sin(worldAnimElapsed * 14 + p.id)) * (p.kind === 'squirrel' || p.kind === 'vole' ? 0.2 : 0.06);
      p.pos.y = gy;
      p.mesh.position.set(p.pos.x, gy + hop, p.pos.z);
      p.mesh.rotation.y = p.angle;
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
      const aggroDist = playerCrouching ? 6.5 : 18.0;
      const shouldAttack = playerInHabitat && dToPlayer < aggroDist;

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
    setEnclosureGateOpen,
    damageGates,
    stunZooAnimals,
    isEnclosureGateOpen: () => enclosureGateOpen,
    update,
    setDayTime: (t) => { dayTime = t % 1; },
  };
}
