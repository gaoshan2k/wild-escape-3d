import * as THREE from 'three';
import { getTerrainHeight } from './world.js';

const OWNER_LINES = [
  'Come back inside!',
  'Bath time!!',
  'Hey! Get back here!',
  'Who left the door open?!',
  'Treats are inside!',
];

const ZOOKEEPER_LINES = [
  'Target sighted! Firing dart!',
  'Back to the Zoo you go!',
  'Hold still—tranq dart!',
  'Escaped animal spotted!',
];

function buildHumanMesh({ shirtColor, pantsColor, hatColor, isZookeeper = false, isHunter = false }) {
  const root = new THREE.Group();
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xebb995, roughness: 0.72 });
  const shirtMat = new THREE.MeshStandardMaterial({ color: shirtColor, roughness: 0.8 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: pantsColor, roughness: 0.85 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: 0x2a2420, roughness: 0.78 });
  const hatMat = new THREE.MeshStandardMaterial({ color: hatColor, roughness: 0.82 });

  const body = new THREE.Group();
  root.add(body);

  // Legs
  const legs = [];
  for (const s of [-1, 1]) {
    const legPivot = new THREE.Group();
    legPivot.position.set(s * 0.2, 0.95, 0);
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.125, 0.68, 6, 10), pantsMat);
    leg.position.y = -0.4;
    leg.castShadow = true;
    const shoe = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), shoeMat);
    shoe.scale.set(0.95, 0.55, 1.45);
    shoe.position.set(0, -0.84, 0.08);
    legPivot.add(leg, shoe);
    body.add(legPivot);
    legs.push(legPivot);
  }

  // Torso
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.62, 8, 14), shirtMat);
  torso.position.y = 1.42;
  torso.scale.set(1.05, 1.0, 0.78);
  torso.castShadow = true;
  body.add(torso);

  // Arms
  const arms = [];
  for (const s of [-1, 1]) {
    const armPivot = new THREE.Group();
    armPivot.position.set(s * 0.42, 1.72, 0);
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.55, 6, 10), shirtMat);
    arm.position.y = -0.28;
    arm.castShadow = true;
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.095, 8, 8), skinMat);
    hand.position.y = -0.62;
    armPivot.add(arm, hand);
    body.add(armPivot);
    arms.push(armPivot);
  }

  // Head + Hat
  const head = new THREE.Group();
  head.position.set(0, 2.1, 0);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.26, 14, 12), skinMat);
  skull.castShadow = true;
  head.add(skull);

  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x1a1816 });
  for (const s of [-1, 1]) {
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), eyeMat);
    e.position.set(s * 0.095, 0.03, 0.235);
    head.add(e);
  }

  // Hat (Safari Pith Helmet for Zookeeper, Sun Cap for Owner)
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.39, 0.42, 0.07, 14), hatMat);
  brim.position.y = 0.16;
  const crown = new THREE.Mesh(new THREE.SphereGeometry(0.27, 12, 10, 0, Math.PI * 2, 0, Math.PI / 2), hatMat);
  crown.position.y = 0.17;
  head.add(brim, crown);
  body.add(head);

  // Zookeeper holds a detailed 3D Tranquilizer Dart Gun in right hand!
  let gunTip = null;
  if (isZookeeper) {
    const gunGroup = new THREE.Group();
    gunGroup.position.set(0, -0.58, 0.22);
    const metal = new THREE.MeshStandardMaterial({ color: 0x2a3138, metalness: 0.7, roughness: 0.35 });
    const stock = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.14, 0.42), new THREE.MeshStandardMaterial({ color: 0x6b4423 }));
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 0.72, 8), metal);
    barrel.rotation.x = Math.PI / 2;
    barrel.position.set(0, 0.05, 0.38);
    const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.28, 8), metal);
    scope.rotation.x = Math.PI / 2;
    scope.position.set(0, 0.13, 0.18);
    const canister = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 0.18, 8),
      new THREE.MeshStandardMaterial({ color: 0x39e5c6, emissive: 0x169c84, emissiveIntensity: 0.8 })
    );
    canister.position.set(0, -0.06, 0.28);
    gunGroup.add(stock, barrel, scope, canister);
    arms[1].add(gunGroup);
    gunTip = new THREE.Object3D();
    gunTip.position.set(0, 0.05, 0.78);
    gunGroup.add(gunTip);
  } else {
    // Owner holds a rolled pet leash / net
    // Owner or Brown-Uniform Hunter carries a capture net!
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.032, isHunter ? 1.45 : 1.05, 6),
      new THREE.MeshStandardMaterial({ color: isHunter ? 0x4a2e18 : 0x8a5b32 })
    );
    pole.rotation.x = Math.PI / 3;
    pole.position.set(0, -0.6, 0.42);
    const hoop = new THREE.Mesh(
      new THREE.TorusGeometry(isHunter ? 0.42 : 0.28, 0.032, 8, 16),
      new THREE.MeshStandardMaterial({ color: isHunter ? 0x8f7454 : 0xdbe2e8 })
    );
    hoop.position.set(0, -0.26, isHunter ? 1.12 : 0.92);
    arms[1].add(pole, hoop);
    if (isHunter) {
      const netBag = new THREE.Mesh(
        new THREE.ConeGeometry(0.42, 0.72, 10, 1, true),
        new THREE.MeshStandardMaterial({ color: 0xb8a382, wireframe: true, side: THREE.DoubleSide })
      );
      netBag.rotation.x = -Math.PI / 2;
      netBag.position.set(0, -0.26, 1.45);
      arms[1].add(netBag);
    }
  }

  // Spinning stun stars ring (hidden until stunned)
  const stunGroup = new THREE.Group();
  stunGroup.position.y = 2.65;
  const starMat = new THREE.MeshBasicMaterial({ color: 0xffe042 });
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), starMat);
    star.position.set(Math.cos(a) * 0.45, 0, Math.sin(a) * 0.45);
    stunGroup.add(star);
  }
  stunGroup.visible = false;
  root.add(stunGroup);

  // Translucent 3D Ice Cube (shown when frozen by Cosmic Hamster!)
  const iceBlock = new THREE.Mesh(
    new THREE.BoxGeometry(1.35, 2.55, 1.35),
    new THREE.MeshPhysicalMaterial({
      color: 0x8cf2ff,
      roughness: 0.08,
      metalness: 0.05,
      transparent: true,
      opacity: 0.52,
      clearcoat: 1.0,
    })
  );
  iceBlock.position.y = 1.28;
  iceBlock.visible = false;
  root.add(iceBlock);

  // Alert indicator ring above head
  const alertDot = new THREE.Mesh(
    new THREE.ConeGeometry(0.16, 0.44, 6),
    new THREE.MeshBasicMaterial({ color: isZookeeper ? 0x2df2d0 : isHunter ? 0x9c5a24 : 0xff4c3b })
  );
  alertDot.rotation.x = Math.PI;
  alertDot.position.y = 2.88;
  alertDot.visible = false;
  root.add(alertDot);

  return { root, body, legs, arms, head, stunGroup, iceBlock, alertDot, gunTip };
}

const HUNTER_LINES = [
  'Got my capture net ready!',
  'Into the net—off to the Pet Shelter!',
  'You won\'t outrun my brown uniform!',
  'Caught a wild one—driving to the City!',
];

/**
 * Manages Owners, Zookeepers (dart gun), and Brown-Uniform Hunters (capture net -> Pet Shelter)
 * across both the Wildlands Server and the Big City Server.
 */
export function createNPCManager(scene, world) {
  const npcs = [];
  const darts = []; // Active flying 3D tranquilizer darts

  const definitions = [
    // Owner 1: Inside the House patrolling Living Room / Kitchen / Hallway
    {
      server: 'wildlands',
      role: 'owner',
      name: 'Owner (Mom)',
      shirtColor: 0xc95a4c,
      pantsColor: 0x355070,
      hatColor: 0xe6c78e,
      speed: 6.2,
      visionRange: 14,
      waypoints: [
        new THREE.Vector3(6, 0, 4),
        new THREE.Vector3(6, 0, -5),
        new THREE.Vector3(-4, 0, -5),
        new THREE.Vector3(-4, 0, 2),
      ],
    },
    // Owner 2: Patrolling Front Yard & Little Street right outside House
    {
      server: 'wildlands',
      role: 'owner',
      name: 'Owner (Dad)',
      shirtColor: 0x3c76a8,
      pantsColor: 0x454a52,
      hatColor: 0x2c4b6e,
      speed: 6.8,
      visionRange: 18,
      waypoints: [
        new THREE.Vector3(-14, 0, 18),
        new THREE.Vector3(16, 0, 18),
        new THREE.Vector3(16, 0, 30),
        new THREE.Vector3(-14, 0, 30),
      ],
    },
    // ZOO GUARD 1 (1 of 2 Guarding the Zoo Perimeter & North Exit Gate!)
    {
      server: 'wildlands',
      role: 'zookeeper',
      subRole: 'guard',
      name: 'Zoo Guard (West)',
      shirtColor: 0x9e8c58,
      pantsColor: 0x4f462e,
      hatColor: 0x736339,
      speed: 6.4,
      visionRange: 26,
      waypoints: [
        new THREE.Vector3(-4, 0, 48),
        new THREE.Vector3(20, 0, 48),
        new THREE.Vector3(20, 0, 42),
        new THREE.Vector3(-4, 0, 42),
      ],
    },
    // ZOO GUARD 2 (2 of 2 Guarding the Zoo Perimeter & North Exit Gate!)
    {
      server: 'wildlands',
      role: 'zookeeper',
      subRole: 'guard',
      name: 'Zoo Guard (East)',
      shirtColor: 0xa8945e,
      pantsColor: 0x5c5033,
      hatColor: 0x7d6c3f,
      speed: 6.4,
      visionRange: 26,
      waypoints: [
        new THREE.Vector3(24, 0, 48),
        new THREE.Vector3(52, 0, 48),
        new THREE.Vector3(52, 0, 42),
        new THREE.Vector3(24, 0, 42),
      ],
    },
    // ZOO SEARCHER 1 (1 of 2 Searching Town & Forest for escaped zoo animals!)
    {
      server: 'wildlands',
      role: 'zookeeper',
      subRole: 'searcher',
      name: 'Zoo Animal Searcher 1',
      shirtColor: 0xb8a36c,
      pantsColor: 0x6b5d3b,
      hatColor: 0x8f7c4a,
      speed: 6.6,
      visionRange: 26,
      waypoints: [
        new THREE.Vector3(-75, 0, 26),
        new THREE.Vector3(65, 0, 26),
        new THREE.Vector3(65, 0, -28),
        new THREE.Vector3(-75, 0, -28),
      ],
    },
    // ZOO SEARCHER 2 (2 of 2 Searching Outer Town & Desert for escaped zoo animals!)
    {
      server: 'wildlands',
      role: 'zookeeper',
      subRole: 'searcher',
      name: 'Zoo Animal Searcher 2',
      shirtColor: 0xb09c64,
      pantsColor: 0x615536,
      hatColor: 0x857343,
      speed: 6.8,
      visionRange: 26,
      waypoints: [
        new THREE.Vector3(-90, 0, -55),
        new THREE.Vector3(75, 0, -55),
        new THREE.Vector3(95, 0, 55),
        new THREE.Vector3(-55, 0, 46),
      ],
    },
    // BROWN-UNIFORM HUNTER 1 (ONLY 2 in the whole entire world!)
    {
      server: 'wildlands',
      role: 'hunter',
      name: 'Hunter 1 (Brown Uniform)',
      shirtColor: 0x6b4226,
      pantsColor: 0x472a16,
      hatColor: 0x523118,
      speed: 7.3,
      visionRange: 24,
      waypoints: [
        new THREE.Vector3(-125, 0, -24),
        new THREE.Vector3(-155, 0, -78),
        new THREE.Vector3(-85, 0, -95),
        new THREE.Vector3(-75, 0, -30),
      ],
    },
    // BROWN-UNIFORM HUNTER 2 (2 of 2 — ONLY 2 in the whole entire world!)
    {
      server: 'wildlands',
      role: 'hunter',
      name: 'Hunter 2 (Brown Uniform)',
      shirtColor: 0x6e4528,
      pantsColor: 0x422614,
      hatColor: 0x54331a,
      speed: 7.3,
      visionRange: 24,
      waypoints: [
        new THREE.Vector3(-115, 0, 88),
        new THREE.Vector3(-55, 0, 96),
        new THREE.Vector3(-68, 0, 148),
        new THREE.Vector3(-135, 0, 128),
      ],
    },
  ];

  for (const def of definitions) {
    const rig = buildHumanMesh({
      shirtColor: def.shirtColor,
      pantsColor: def.pantsColor,
      hatColor: def.hatColor,
      isZookeeper: def.role === 'zookeeper',
      isHunter: def.role === 'hunter',
    });
    const start = def.waypoints[0].clone();
    start.y = def.server === 'wildlands' ? getTerrainHeight(start.x, start.z) : 0.15;
    rig.root.position.copy(start);
    rig.root.visible = def.server === 'wildlands';
    scene.add(rig.root);

    npcs.push({
      ...def,
      rig,
      pos: start,
      wpIndex: 1,
      yaw: 0,
      alerted: false,
      stunTimer: 0,
      iceTimer: 0,
      shootCooldown: 0.8,
      grabCooldown: 0,
      lastSpeechTime: -10,
    });
  }

  // Spawn a glowing 3D Tranquilizer Dart projectile!
  const dartTipMat = new THREE.MeshStandardMaterial({ color: 0xcfd6de, metalness: 0.8, roughness: 0.2 });
  const dartBodyMat = new THREE.MeshStandardMaterial({
    color: 0x32f5d4,
    emissive: 0x16a88e,
    emissiveIntensity: 1.1,
  });
  const dartTailMat = new THREE.MeshStandardMaterial({ color: 0xff4c5b, emissive: 0xa81828, emissiveIntensity: 0.5 });

  function fireDart(origin, targetPos, onDartFired) {
    const dg = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.44, 8), dartBodyMat);
    body.rotation.x = Math.PI / 2;
    const needle = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.18, 6), dartTipMat);
    needle.rotation.x = Math.PI / 2;
    needle.position.z = 0.28;
    const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.18, 6), dartTailMat);
    tuft.rotation.x = -Math.PI / 2;
    tuft.position.z = -0.26;
    dg.add(body, needle, tuft);

    dg.position.copy(origin);
    const dir = targetPos.clone().sub(origin);
    if (dir.lengthSq() < 0.01) dir.set(0, 0, 1);
    dir.normalize();
    dg.lookAt(origin.clone().add(dir));
    scene.add(dg);

    darts.push({
      mesh: dg,
      pos: origin.clone(),
      vel: dir.multiplyScalar(28),
      life: 2.2,
    });
    if (onDartFired) onDartFired();
  }

  let activeServer = 'wildlands';
  let spotlightAlertTimer = 0;
  let spotlightAlertPos = null;

  function triggerSpotlightAlert(pos) {
    spotlightAlertTimer = 11.0;
    spotlightAlertPos = pos.clone();
  }

  function clearSpotlightAlert() {
    spotlightAlertTimer = 0;
    spotlightAlertPos = null;
  }

  function setActiveServer(server) {
    activeServer = server;
    clearDarts();
    clearSpotlightAlert();
    for (const npc of npcs) {
      npc.rig.root.visible = npc.server === server;
      npc.alerted = false;
      npc.rig.alertDot.visible = false;
    }
  }

  function stunNearby(center, radius, duration = 4.2) {
    let count = 0;
    for (const npc of npcs) {
      if (npc.server !== activeServer) continue;
      const d = Math.hypot(npc.pos.x - center.x, npc.pos.z - center.z);
      if (d <= radius) {
        npc.stunTimer = Math.max(npc.stunTimer, duration);
        const dx = npc.pos.x - center.x;
        const dz = npc.pos.z - center.z;
        const len = Math.max(0.01, Math.hypot(dx, dz));
        npc.pos.x += (dx / len) * 2.5;
        npc.pos.z += (dz / len) * 2.5;
        count++;
      }
    }
    return count;
  }

  function freezeNearby(center, radius, duration = 8.0) {
    let count = 0;
    for (const npc of npcs) {
      if (npc.server !== activeServer) continue;
      const d = Math.hypot(npc.pos.x - center.x, npc.pos.z - center.z);
      if (d <= radius) {
        npc.iceTimer = Math.max(npc.iceTimer, duration);
        npc.rig.iceBlock.visible = true;
        count++;
      }
    }
    return count;
  }

  function clearDarts() {
    while (darts.length > 0) {
      const d = darts.pop();
      scene.remove(d.mesh);
    }
  }

  function update(dt, elapsed, {
    playerPos,
    playerBurrowed,
    playerUnderwater,
    playerCrouching = false,
    playerInZoo = false,
    hasEscapedZoo = false,
    momHoldingPlayer = false,
    packMembers = [],
    babies = [],
    stealthFactor,
    owlSlowFactor,
    decoyPos,
    ragdollActive,
    timeFrozen = false,
    activeWorld = world,
    onOwnerCatch,
    onHunterCatch,
    onGuardCatch,
    onDartHit,
    onPackmateDartHit,
    onBabyDartHit,
    onDartFired,
    onSpeech,
  }) {
    if (timeFrozen) return;

    if (spotlightAlertTimer > 0) {
      spotlightAlertTimer = Math.max(0, spotlightAlertTimer - dt);
      if (playerInZoo) {
        spotlightAlertTimer = 0;
      } else if (!playerCrouching && !playerBurrowed && !playerUnderwater && spotlightAlertPos) {
        spotlightAlertPos.copy(playerPos);
      }
    }

    for (const npc of npcs) {
      if (npc.server !== activeServer) continue;
      if (npc.grabCooldown > 0) npc.grabCooldown -= dt;
      if (npc.shootCooldown > 0) npc.shootCooldown -= dt;

      // Frozen inside a solid 3D Ice Cube by the Cosmic Hamster!
      if (npc.iceTimer > 0) {
        npc.iceTimer -= dt;
        npc.rig.iceBlock.visible = true;
        npc.rig.alertDot.visible = false;
        if (npc.iceTimer <= 0) npc.rig.iceBlock.visible = false;
        continue;
      } else {
        npc.rig.iceBlock.visible = false;
      }

      if (npc.stunTimer > 0) {
        npc.stunTimer -= dt;
        npc.rig.stunGroup.visible = true;
        npc.rig.stunGroup.rotation.y = elapsed * 5.2;
        npc.rig.alertDot.visible = false;
        npc.rig.body.rotation.x = 0.22;
        npc.rig.body.rotation.z = Math.sin(elapsed * 12) * 0.14;
        continue;
      }

      npc.rig.stunGroup.visible = false;
      npc.rig.body.rotation.x = 0;
      npc.rig.body.rotation.z = 0;

      // If Owner (Mom) is currently holding the player tightly, she stands firm holding you so you cannot get out!
      if (npc.name === 'Owner (Mom)' && momHoldingPlayer) {
        npc.rig.arms[0].rotation.x = -1.15;
        npc.rig.arms[1].rotation.x = -1.15;
        npc.rig.legs[0].rotation.x = 0;
        npc.rig.legs[1].rotation.x = 0;
        npc.rig.alertDot.visible = true;
        continue;
      }

      // Spotlight Guard Dispatch: When spotted by a spotlight outside the zoo, the 2 Zoo Guards come out to catch you & put you back in the zoo!
      const isGuardSpotlightRush =
        npc.role === 'zookeeper' &&
        npc.subRole === 'guard' &&
        spotlightAlertTimer > 0 &&
        !playerInZoo &&
        !playerCrouching &&
        !playerBurrowed &&
        !playerUnderwater &&
        !ragdollActive &&
        !momHoldingPlayer;

      // While crouching, burrowed, underwater, or ragdolling, guards won't notice you!
      // Inside the zoo nobody shoots you; outside the zoo, the 2 Zoo Guards shoot whenever they see you (and rush out on spotlight alerts), while Searchers shoot once you escape!
      const zooSafeFromZookeeper = npc.role === 'zookeeper' && !isGuardSpotlightRush && (playerInZoo || (npc.subRole !== 'guard' && !hasEscapedZoo));
      const hidden = playerBurrowed || playerUnderwater || playerCrouching || ragdollActive || zooSafeFromZookeeper || momHoldingPlayer;
      const distPlayer = Math.hypot(playerPos.x - npc.pos.x, playerPos.z - npc.pos.z);
      const effectiveVision = npc.visionRange * stealthFactor;
      const tooHigh = playerPos.y > npc.pos.y + 13;

      let targetPos = null;
      let companionTarget = null;
      if (decoyPos && Math.hypot(decoyPos.x - npc.pos.x, decoyPos.z - npc.pos.z) < 28) {
        targetPos = decoyPos;
        npc.alerted = true;
      } else if (isGuardSpotlightRush && !tooHigh) {
        targetPos = playerPos;
        npc.alerted = true;
      } else if (!hidden && !tooHigh && distPlayer < effectiveVision) {
        targetPos = playerPos;
        if (!npc.alerted && elapsed - npc.lastSpeechTime > 6.5) {
          npc.lastSpeechTime = elapsed;
          const pool = npc.role === 'zookeeper' ? ZOOKEEPER_LINES : npc.role === 'hunter' ? HUNTER_LINES : OWNER_LINES;
          const line = pool[Math.floor(Math.random() * pool.length)];
          if (onSpeech) onSpeech(npc.name, line, npc.role);
        }
        npc.alerted = true;
      } else if (npc.role === 'zookeeper' && hasEscapedZoo) {
        // Zookeepers searching for escaped zoo animals can also tranquilize roaming Packmates or Babies!
        let bestD = npc.visionRange * 0.9;
        for (const m of packMembers) {
          if (m.ragdollTimer > 0) continue;
          const d = Math.hypot(m.pos.x - npc.pos.x, m.pos.z - npc.pos.z);
          if (d < bestD) {
            bestD = d;
            companionTarget = m.pos;
          }
        }
        for (const b of babies) {
          if (b.ragdollTimer > 0) continue;
          const d = Math.hypot(b.pos.x - npc.pos.x, b.pos.z - npc.pos.z);
          if (d < bestD) {
            bestD = d;
            companionTarget = b.pos;
          }
        }
        if (companionTarget) {
          targetPos = companionTarget;
          npc.alerted = true;
        } else {
          npc.alerted = false;
        }
      } else {
        npc.alerted = false;
      }

      npc.rig.alertDot.visible = npc.alerted;
      if (npc.alerted) {
        npc.rig.alertDot.position.y = 2.88 + Math.sin(elapsed * 9) * 0.12;
      }

      let moveSpeed = npc.speed * (isGuardSpotlightRush ? 1.48 : npc.alerted ? 1.08 : 0.62) * owlSlowFactor;
      let goal = targetPos;
      if (!goal) {
        goal = npc.waypoints[npc.wpIndex];
        if (Math.hypot(goal.x - npc.pos.x, goal.z - npc.pos.z) < 1.8) {
          npc.wpIndex = (npc.wpIndex + 1) % npc.waypoints.length;
          goal = npc.waypoints[npc.wpIndex];
        }
      }

      const dx = goal.x - npc.pos.x;
      const dz = goal.z - npc.pos.z;
      const distGoal = Math.hypot(dx, dz);

      if (distGoal > 0.2) {
        npc.yaw = Math.atan2(dx, dz);
        npc.rig.root.rotation.y = npc.yaw;
      }

      let aiming = false;
      const canShootPlayer =
        targetPos === playerPos &&
        (npc.subRole === 'guard' || hasEscapedZoo) &&
        !playerInZoo &&
        !playerCrouching &&
        distPlayer < npc.visionRange;
      const canShootCompanion = !!companionTarget && targetPos === companionTarget && hasEscapedZoo && distGoal < npc.visionRange;
      if (npc.role === 'zookeeper' && npc.alerted && (canShootPlayer || canShootCompanion)) {
        aiming = true;
        npc.rig.arms[1].rotation.x = -Math.PI / 2 + 0.12;
        if (distGoal < 12 && !isGuardSpotlightRush) moveSpeed *= 0.35;

        if (npc.shootCooldown <= 0) {
          npc.shootCooldown = 2.35;
          const muzzlePos = new THREE.Vector3();
          if (npc.rig.gunTip) {
            npc.rig.gunTip.getWorldPosition(muzzlePos);
          } else {
            muzzlePos.set(npc.pos.x, npc.pos.y + 1.65, npc.pos.z);
          }
          const aimAt = targetPos.clone().add(new THREE.Vector3(0, 0.55, 0));
          fireDart(muzzlePos, aimAt, onDartFired);
        }
      } else {
        npc.rig.arms[1].rotation.x *= 0.85;
      }

      if (distGoal > 1.2) {
        npc.pos.x += (dx / distGoal) * moveSpeed * dt;
        npc.pos.z += (dz / distGoal) * moveSpeed * dt;
        activeWorld.resolveCollisions(npc.pos, 0.65, false);
        if (activeServer === 'wildlands') {
          const coastX = world.getCoastlineX(npc.pos.z);
          if (npc.pos.x > coastX - 2.5) npc.pos.x = coastX - 2.5;
        }
      }

      npc.pos.y = activeServer === 'wildlands' ? getTerrainHeight(npc.pos.x, npc.pos.z) : 0.15;
      npc.rig.root.position.copy(npc.pos);

      const swing = Math.sin(elapsed * (npc.alerted ? 10 : 6.2)) * (distGoal > 1.2 ? 0.6 : 0);
      npc.rig.legs[0].rotation.x = swing;
      npc.rig.legs[1].rotation.x = -swing;
      npc.rig.arms[0].rotation.x = -swing * 0.7;
      if (!aiming) npc.rig.arms[1].rotation.x = swing * 0.7;

      // Spotlight-dispatched Zoo Guard physical catch -> puts you right back into the Zoo!
      if (isGuardSpotlightRush && npc.grabCooldown <= 0 && distPlayer < 2.55 && Math.abs(playerPos.y - npc.pos.y) < 2.2) {
        npc.grabCooldown = 5.0;
        clearSpotlightAlert();
        if (onGuardCatch) onGuardCatch(npc);
      }

      // Owner melee catch (owners can NEVER kill you!)
      if (npc.role === 'owner' && !hidden && npc.grabCooldown <= 0 && distPlayer < 2.05 && Math.abs(playerPos.y - npc.pos.y) < 1.8) {
        npc.grabCooldown = 2.6;
        if (onOwnerCatch) onOwnerCatch(npc);
      }

      // Brown-Uniform Hunter Net Capture -> Brings you to the Connected Town Pet Adoption Center!
      if (npc.role === 'hunter' && !hidden && npc.grabCooldown <= 0 && distPlayer < 2.35 && Math.abs(playerPos.y - npc.pos.y) < 2.0) {
        npc.grabCooldown = 5.0;
        if (onHunterCatch) onHunterCatch(npc);
      }
    }

    // Update flying 3D Tranquilizer Darts (hits Player, Packmates, OR Babies!)
    for (let i = darts.length - 1; i >= 0; i--) {
      const d = darts[i];
      d.life -= dt;
      d.pos.addScaledVector(d.vel, dt);
      d.mesh.position.copy(d.pos);

      const gy = activeServer === 'wildlands' ? getTerrainHeight(d.pos.x, d.pos.z) : 0.15;
      if (d.life <= 0 || d.pos.y < gy) {
        scene.remove(d.mesh);
        darts.splice(i, 1);
        continue;
      }

      let consumed = false;
      if (!playerBurrowed && !playerUnderwater && !playerCrouching && !ragdollActive && !momHoldingPlayer) {
        const hitDist = Math.hypot(d.pos.x - playerPos.x, d.pos.z - playerPos.z);
        const dy = Math.abs(d.pos.y - (playerPos.y + 0.6));
        if (hitDist < 1.05 && dy < 1.05) {
          consumed = true;
          if (onDartHit) onDartHit();
        }
      }

      // Check Packmate dart hit -> 60s Ragdoll right where shot!
      if (!consumed) {
        for (const m of packMembers) {
          if (m.ragdollTimer > 0) continue;
          const hd = Math.hypot(d.pos.x - m.pos.x, d.pos.z - m.pos.z);
          if (hd < 1.15 && Math.abs(d.pos.y - (m.pos.y + 0.6)) < 1.2) {
            m.ragdollTimer = 60.0;
            consumed = true;
            if (onPackmateDartHit) onPackmateDartHit(m);
            break;
          }
        }
      }

      // Check Baby dart hit -> 60s Ragdoll right where shot!
      if (!consumed) {
        for (const b of babies) {
          if (b.ragdollTimer > 0) continue;
          const hd = Math.hypot(d.pos.x - b.pos.x, d.pos.z - b.pos.z);
          if (hd < 1.05 && Math.abs(d.pos.y - (b.pos.y + 0.45)) < 1.15) {
            b.ragdollTimer = 60.0;
            consumed = true;
            if (onBabyDartHit) onBabyDartHit(b);
            break;
          }
        }
      }

      if (consumed) {
        scene.remove(d.mesh);
        darts.splice(i, 1);
      }
    }
  }

  return {
    npcs,
    darts,
    setActiveServer,
    triggerSpotlightAlert,
    clearSpotlightAlert,
    stunNearby,
    freezeNearby,
    clearDarts,
    update,
  };
}
