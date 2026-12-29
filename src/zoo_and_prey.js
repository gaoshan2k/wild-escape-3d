import * as THREE from 'three';
import { getTerrainHeight, getCoastlineX } from './world.js';
import { createEnvTexture } from './textures.js';

export const ZOO_BOUNDS = {
  minX: 12,
  maxX: 46,
  minZ: 54,
  maxZ: 86,
  enclosureMinX: 22,
  enclosureMaxX: 36,
  enclosureMinZ: 64,
  enclosureMaxZ: 76,
  dropPos: new THREE.Vector3(29, 0.5, 70),
  exitPos: new THREE.Vector3(29, 0.5, 53),
};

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
 * Adds the 3D City Zoo Compound (enclosure, breakable gate, watchtowers, sweeping 3D spotlights),
 * 3D Roaming Wild Prey across every biome, and the dynamic Day/Night Sky (Sun, Moon, Stars).
 */
export function createZooPreyAndSky(scene, world, sunLight, hemiLight, ambientLight, skyScene = scene) {
  const woodTex = createEnvTexture('wood');
  const colliders = world.colliders;

  // =========================================================================
  // 1. 3D CITY ZOO COMPOUND (x: 12..46, z: 54..86)
  // =========================================================================
  const zooGroup = new THREE.Group();
  scene.add(zooGroup);

  const concreteMat = new THREE.MeshStandardMaterial({ color: 0x9b9e9c, roughness: 0.88 });
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x2c3238, roughness: 0.42, metalness: 0.72 });
  const zooWallMat = new THREE.MeshStandardMaterial({ color: 0xd9cbb8, roughness: 0.85 });
  const roofGreenMat = new THREE.MeshStandardMaterial({ color: 0x2c6e49, roughness: 0.78 });

  const zooGroundY = getTerrainHeight(29, 70);

  // Zoo Courtyard Stone Floor
  const courtyard = new THREE.Mesh(new THREE.BoxGeometry(34.5, 0.25, 32.5), concreteMat);
  courtyard.position.set(29, zooGroundY + 0.06, 70);
  courtyard.receiveShadow = true;
  zooGroup.add(courtyard);

  // Inner Enclosure Grassy Pad + Cozy Rock Cave
  const encFloor = new THREE.Mesh(
    new THREE.BoxGeometry(13.6, 0.28, 11.6),
    new THREE.MeshStandardMaterial({ color: 0x629648, roughness: 0.94 })
  );
  encFloor.position.set(29, zooGroundY + 0.09, 70);
  encFloor.receiveShadow = true;
  zooGroup.add(encFloor);

  // "CITY ZOO" Entrance Arch at North Exit (x: 29, z: 54)
  for (const s of [-1, 1]) {
    const col = new THREE.Mesh(new THREE.BoxGeometry(1.4, 5.6, 1.4), zooWallMat);
    col.position.set(29 + s * 4.2, zooGroundY + 2.8, 54);
    col.castShadow = true;
    zooGroup.add(col);
  }
  const archSign = new THREE.Mesh(new THREE.BoxGeometry(10.2, 1.4, 0.9), roofGreenMat);
  archSign.position.set(29, zooGroundY + 5.8, 54);
  archSign.castShadow = true;
  zooGroup.add(archSign);

  // Helper for Zoo Perimeter Walls & Iron Enclosure Bars
  function addZooWall(x1, z1, x2, z2, height = 3.8, isBars = false, tag = 'zoo_wall') {
    const len = Math.hypot(x2 - x1, z2 - z1);
    const cx = (x1 + x2) / 2;
    const cz = (z1 + z2) / 2;
    const rotY = -Math.atan2(z2 - z1, x2 - x1);

    if (isBars) {
      const g = new THREE.Group();
      g.position.set(cx, zooGroundY, cz);
      g.rotation.y = rotY;
      // Top & bottom rail
      const topRail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.16, 0.16), ironMat);
      topRail.position.y = height;
      const botRail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.24, 0.22), concreteMat);
      botRail.position.y = 0.12;
      g.add(topRail, botRail);
      const barCount = Math.max(2, Math.floor(len / 0.85));
      for (let i = 0; i <= barCount; i++) {
        const bx = -len / 2 + (i / barCount) * len;
        const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, height, 6), ironMat);
        bar.position.set(bx, height / 2, 0);
        bar.castShadow = true;
        g.add(bar);
      }
      zooGroup.add(g);
    } else {
      const m = new THREE.Mesh(new THREE.BoxGeometry(len, height, 0.65), zooWallMat);
      m.position.set(cx, zooGroundY + height / 2, cz);
      m.rotation.y = rotY;
      m.castShadow = true;
      m.receiveShadow = true;
      zooGroup.add(m);
    }

    colliders.push({
      minX: Math.min(x1, x2) - 0.38,
      maxX: Math.max(x1, x2) + 0.38,
      minZ: Math.min(z1, z2) - 0.38,
      maxZ: Math.max(z1, z2) + 0.38,
      height,
      tag,
    });
  }

  // Outer Zoo Perimeter Walls (North Gate open from x=25.5..32.5 so you can sprint out once past spotlights!)
  addZooWall(12, 54, 25.2, 54, 4.2, false, 'zoo_wall');
  addZooWall(32.8, 54, 46, 54, 4.2, false, 'zoo_wall');
  addZooWall(12, 86, 46, 86, 4.2, false, 'zoo_wall');
  addZooWall(12, 54, 12, 86, 4.2, false, 'zoo_wall');
  addZooWall(46, 54, 46, 86, 4.2, false, 'zoo_wall');

  // Inner Animal Enclosure Bars (22..36, 64..76) — low enough to jump/fly/vault or burrow right under,
  // PLUS a breakable wooden latch door at North (x=27.5..30.5, z=64) that ANY animal can smash open with Attack!
  addZooWall(22, 64, 27.3, 64, 2.3, true, 'fence');
  addZooWall(30.7, 64, 36, 64, 2.3, true, 'fence');
  addZooWall(22, 76, 36, 76, 2.3, true, 'fence');
  addZooWall(22, 64, 22, 76, 2.3, true, 'fence');
  addZooWall(36, 64, 36, 76, 2.3, true, 'fence');

  // Breakable Enclosure Gate Door (smash with Attack or Burrow under!)
  const gateDoorMesh = new THREE.Mesh(
    new THREE.BoxGeometry(3.2, 2.2, 0.24),
    new THREE.MeshStandardMaterial({ map: woodTex, color: 0xb57b3d, roughness: 0.8 })
  );
  gateDoorMesh.position.set(29, zooGroundY + 1.15, 64);
  gateDoorMesh.castShadow = true;
  zooGroup.add(gateDoorMesh);

  const gateCollider = {
    minX: 27.3,
    maxX: 30.7,
    minZ: 63.7,
    maxZ: 64.3,
    height: 2.2,
    tag: 'fence',
  };
  colliders.push(gateCollider);

  let enclosureGateOpen = false;
  function setEnclosureGateOpen(open) {
    enclosureGateOpen = open;
    gateDoorMesh.visible = !open;
    gateCollider.height = open ? -10 : 2.2;
  }

  // --- 3 ZOO WATCHTOWERS WITH SWEEPING 3D VOLUMETRIC SPOTLIGHTS! ---
  const spotlights = [];
  const towerDefs = [
    { x: 15.5, z: 57.5, sweepCenterX: 24, sweepCenterZ: 60.5, sweepAmpX: 7.5, sweepAmpZ: 3.5, speed: 0.85, phase: 0.0 },
    { x: 42.5, z: 57.5, sweepCenterX: 34, sweepCenterZ: 60.5, sweepAmpX: 7.5, sweepAmpZ: 3.5, speed: 0.78, phase: 2.4 },
    { x: 29.0, z: 82.5, sweepCenterX: 29, sweepCenterZ: 79.5, sweepAmpX: 11.5, sweepAmpZ: 2.6, speed: 0.92, phase: 1.2 },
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

    // 4 steel legs + platform
    for (const lx of [-0.9, 0.9]) {
      for (const lz of [-0.9, 0.9]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 7.6, 6), ironMat);
        leg.position.set(lx, 3.8, lz);
        leg.castShadow = true;
        tower.add(leg);
      }
    }
    const plat = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.3, 2.6), ironMat);
    plat.position.y = 7.6;
    tower.add(plat);

    // Rotating spotlight housing
    const head = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.55, 0.9, 10), lampHeadMat);
    head.position.y = 8.2;
    tower.add(head);
    zooGroup.add(tower);

    // Volumetric light beam cone connecting tower top -> sweeping ground circle
    const beamGeo = new THREE.ConeGeometry(3.8, 1, 18, 1, true);
    // Shift geometry so apex is at origin and opens along +Z
    beamGeo.translate(0, -0.5, 0);
    beamGeo.rotateX(-Math.PI / 2);
    const beamMesh = new THREE.Mesh(beamGeo, coneMat.clone());
    beamMesh.position.set(td.x, zooGroundY + 8.2, td.z);
    scene.add(beamMesh);

    // Bright glowing ground searchlight spot
    const spotDisc = new THREE.Mesh(new THREE.CircleGeometry(3.7, 24), discMat.clone());
    spotDisc.rotation.x = -Math.PI / 2;
    spotDisc.position.set(td.sweepCenterX, zooGroundY + 0.24, td.sweepCenterZ);
    scene.add(spotDisc);

    spotlights.push({
      ...td,
      origin: new THREE.Vector3(td.x, zooGroundY + 8.2, td.z),
      target: new THREE.Vector3(td.sweepCenterX, zooGroundY + 0.24, td.sweepCenterZ),
      radius: 3.65,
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

  function update(dt, elapsed, playerPos, playerBurrowed, playerUnderwater, timeFrozen = false, isWildlands = true) {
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
    setEnclosureGateOpen,
    isEnclosureGateOpen: () => enclosureGateOpen,
    update,
    setDayTime: (t) => { dayTime = t % 1; },
  };
}
