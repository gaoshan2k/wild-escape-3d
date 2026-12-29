import * as THREE from 'three';
import { ANIMALS, getAnimalSpec, buildAnimalModel, animateAnimal } from './animals.js';
import { getTerrainHeight, WATER_LEVEL } from './world.js';

export const CONQUEST_ZONES = [
  { id: 'house', name: 'Owner\'s House', server: 'wildlands', icon: '🏠' },
  { id: 'neighborhood', name: 'Little Streets', server: 'wildlands', icon: '🛣️' },
  { id: 'forest', name: 'Big Forest', server: 'wildlands', icon: '🌲' },
  { id: 'snow', name: 'Snow Places', server: 'wildlands', icon: '❄️' },
  { id: 'desert', name: 'Golden Desert', server: 'wildlands', icon: '🏜️' },
  { id: 'ocean', name: 'Ocean Biomes', server: 'wildlands', icon: '🌊' },
  { id: 'city', name: 'Big City Server', server: 'city', icon: '🏙️' },
];

/**
 * Manages Wild Recruitable 3D NPC Animals, Active Pack Members,
 * Friendly-Fire Immunity (0 damage from packmates!), Pack Combat, and 3D Territory Conquest Flags.
 */
export function createPackManager(scene, wildlandsGroup, cityRoot) {
  let packStarted = false;
  let packName = 'Wild Legends';
  const members = []; // { id, animalId, spec, rig, pos, yaw, attackCd, attackAnim, server }
  const wildNpcs = []; // Free-roaming 3D NPC animals you can walk up to and invite!
  const conqueredZones = new Set();
  const flags = []; // 3D planted conquest flags

  // Spawn roaming recruitable 3D Wild NPC Animals across Wildlands, Ocean Coast & Big City!
  const wildSpawns = [
    { animalId: 'fox', server: 'wildlands', x: -18, z: 18 },
    { animalId: 'dog', server: 'wildlands', x: 18, z: 22 },
    { animalId: 'cat', server: 'wildlands', x: -24, z: -12 },
    { animalId: 'red_panda', server: 'wildlands', x: -58, z: -38 },
    { animalId: 'lion', server: 'wildlands', x: -72, z: 72 },
    { animalId: 'cougar', server: 'wildlands', x: 44, z: -56 },
    { animalId: 'falcon', server: 'wildlands', x: -32, z: -48 },
    { animalId: 'hedgehog', server: 'wildlands', x: 26, z: 14 },
    { animalId: 'dragon', server: 'wildlands', x: 56, z: -76 },
    { animalId: 'bat', server: 'city', x: -20, z: 26 },
    { animalId: 'crow', server: 'city', x: 22, z: 36 },
    { animalId: 'otter', server: 'wildlands', x: 64, z: 18 },
    { animalId: 'seal', server: 'wildlands', x: 76, z: -64 },
    { animalId: 'snake', server: 'wildlands', x: 70, z: 76 },
  ];

  const badgeMat = new THREE.MeshBasicMaterial({ color: 0x63f5be });
  wildSpawns.forEach((sp, idx) => {
    const spec = getAnimalSpec(sp.animalId);
    const rig = buildAnimalModel(sp.animalId);
    const y = sp.server === 'wildlands' ? getTerrainHeight(sp.x, sp.z) : 0.15;
    rig.root.position.set(sp.x, y, sp.z);

    // Floating emerald invite beacon above wild NPC animal
    const beacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), badgeMat);
    beacon.position.y = 2.0;
    rig.root.add(beacon);

    const parentGroup = sp.server === 'city' ? cityRoot : wildlandsGroup;
    parentGroup.add(rig.root);

    wildNpcs.push({
      id: `wild_${idx}`,
      animalId: sp.animalId,
      spec,
      rig,
      beacon,
      server: sp.server,
      home: new THREE.Vector3(sp.x, y, sp.z),
      pos: new THREE.Vector3(sp.x, y, sp.z),
      yaw: idx * 1.1,
      wanderTimer: 1.5 + (idx % 3),
      recruited: false,
    });
  });

  function startPack(name) {
    packStarted = true;
    packName = (name && name.trim()) ? name.trim().slice(0, 26) : 'Wild Legends';
    return packName;
  }

  function addPackMember(animalId, spawnPos, activeServer) {
    if (!packStarted) return null;
    if (members.length >= 6) return null;

    const spec = getAnimalSpec(animalId);
    const rig = buildAnimalModel(animalId);
    const offsetAngle = (members.length / 6) * Math.PI * 2;
    const pos = spawnPos.clone().add(new THREE.Vector3(Math.cos(offsetAngle) * 2.4, 0.1, Math.sin(offsetAngle) * 2.4));
    rig.root.position.copy(pos);

    // Golden Pack Collar / Star Halo above packmate so you recognize your allies!
    const packRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.32, 0.045, 6, 16),
      new THREE.MeshBasicMaterial({ color: 0xffdf55 })
    );
    packRing.rotation.x = Math.PI / 2;
    packRing.position.y = 1.9;
    rig.root.add(packRing);

    scene.add(rig.root);
    const member = {
      id: `pack_${Date.now()}_${members.length}`,
      animalId,
      spec,
      rig,
      packRing,
      pos,
      yaw: 0,
      attackCd: 0,
      attackAnim: 0,
      sparringCd: 3.5 + Math.random() * 4,
      server: activeServer,
    };
    members.push(member);
    return member;
  }

  function findNearestRecruitableWildNpc(playerPos, activeServer, maxDist = 16) {
    let best = null;
    let bestD = maxDist;
    for (const w of wildNpcs) {
      if (w.recruited || w.server !== activeServer) continue;
      const d = Math.hypot(w.pos.x - playerPos.x, w.pos.z - playerPos.z);
      if (d < bestD) {
        bestD = d;
        best = w;
      }
    }
    return best;
  }

  function recruitWildNpc(wildNpc, activeServer) {
    if (!packStarted || !wildNpc || wildNpc.recruited || members.length >= 6) return null;
    wildNpc.recruited = true;
    wildNpc.rig.root.visible = false;
    return addPackMember(wildNpc.animalId, wildNpc.pos, activeServer);
  }

  function plantConquestFlag(zoneId, pos, activeServer) {
    if (conqueredZones.has(zoneId)) return false;
    conqueredZones.add(zoneId);

    const flagGroup = new THREE.Group();
    flagGroup.position.copy(pos);
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09, 0.12, 6.2, 8),
      new THREE.MeshStandardMaterial({ color: 0xffe066, metalness: 0.75, roughness: 0.25 })
    );
    pole.position.y = 3.1;
    pole.castShadow = true;

    const banner = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 1.45, 0.12),
      new THREE.MeshStandardMaterial({ color: 0x2ecc8f, emissive: 0x168058, emissiveIntensity: 0.55 })
    );
    banner.position.set(1.3, 5.2, 0);
    const star = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.45, 0),
      new THREE.MeshBasicMaterial({ color: 0xffe252 })
    );
    star.position.set(0, 6.45, 0);
    flagGroup.add(pole, banner, star);

    const parent = activeServer === 'city' ? cityRoot : wildlandsGroup;
    parent.add(flagGroup);
    flags.push(flagGroup);
    return true;
  }

  function teleportPackTo(pos) {
    members.forEach((m, idx) => {
      const a = (idx / Math.max(1, members.length)) * Math.PI * 2;
      m.pos.set(pos.x + Math.cos(a) * 2.4, pos.y, pos.z + Math.sin(a) * 2.4);
      m.rig.root.position.copy(m.pos);
    });
  }

  function resetAll() {
    packStarted = false;
    packName = 'Wild Legends';
    conqueredZones.clear();
    while (members.length > 0) {
      const m = members.pop();
      scene.remove(m.rig.root);
    }
    while (flags.length > 0) {
      const f = flags.pop();
      if (f.parent) f.parent.remove(f);
    }
    for (const w of wildNpcs) {
      w.recruited = false;
      w.rig.root.visible = true;
      w.pos.copy(w.home);
    }
  }

  function update(dt, elapsed, {
    playerPos,
    playerYaw,
    isFlying,
    isUnderwater,
    isBurrowed,
    activeServer,
    activeWorld,
    npcs,
    adopters,
    timeFrozen,
    onPackAttackEnemy,
    onFriendlyFireShield,
  }) {
    // 1. Animate roaming recruitable Wild 3D NPCs
    if (!timeFrozen) {
      for (const w of wildNpcs) {
        if (w.recruited || w.server !== activeServer) continue;
        w.beacon.rotation.y = elapsed * 2.4;
        w.beacon.position.y = 2.0 + Math.sin(elapsed * 3.2 + w.home.x) * 0.22;

        w.wanderTimer -= dt;
        if (w.wanderTimer <= 0) {
          w.wanderTimer = 2.0 + Math.random() * 2.6;
          const far = Math.hypot(w.pos.x - w.home.x, w.pos.z - w.home.z) > 12;
          w.yaw = far
            ? Math.atan2(w.home.x - w.pos.x, w.home.z - w.pos.z)
            : w.yaw + (Math.random() - 0.5) * 2.2;
        }
        w.pos.x += Math.sin(w.yaw) * 3.4 * dt;
        w.pos.z += Math.cos(w.yaw) * 3.4 * dt;
        activeWorld.resolveCollisions(w.pos, 0.6, false);
        const gy = activeWorld.getTerrainHeight(w.pos.x, w.pos.z);
        w.pos.y = Math.max(gy, WATER_LEVEL);
        w.rig.root.position.copy(w.pos);
        w.rig.root.rotation.y = w.yaw;
        animateAnimal(w.rig, {
          time: elapsed + w.home.x,
          speedRatio: 0.55,
          isGrounded: !w.spec.canFly,
          isFlying: w.spec.canFly,
          isUnderwater: false,
          isBurrowed: false,
          attackTimer: 0,
          specialTimer: 0,
          ragdollTimer: 0,
          animalId: w.animalId,
        });
      }
    }

    // 2. Animate Active Pack Members — follow in formation & attack enemies together!
    for (let i = 0; i < members.length; i++) {
      const m = members[i];
      m.packRing.rotation.z = elapsed * 2.5;
      if (m.attackCd > 0) m.attackCd -= dt;
      if (m.attackAnim > 0) m.attackAnim = Math.max(0, m.attackAnim - dt);
      if (m.sparringCd > 0) m.sparringCd -= dt;

      // Find nearest enemy (Owner, Zookeeper, Hunter, or City Adopter) within 16m of player to attack together!
      let enemyTarget = null;
      let enemyDist = 16;
      if (!isBurrowed) {
        for (const npc of npcs) {
          if (npc.server !== activeServer || npc.stunTimer > 0.4 || npc.iceTimer > 0) continue;
          const d = Math.hypot(npc.pos.x - playerPos.x, npc.pos.z - playerPos.z);
          if (d < enemyDist) {
            enemyDist = d;
            enemyTarget = npc;
          }
        }
        if (activeServer === 'city' && adopters) {
          for (const ad of adopters) {
            if (ad.stunTimer > 0.4 || ad.iceTimer > 0) continue;
            const d = Math.hypot(ad.pos.x - playerPos.x, ad.pos.z - playerPos.z);
            if (d < enemyDist) {
              enemyDist = d;
              enemyTarget = ad;
            }
          }
        }
      }

      let goal;
      let desiredGap = 2.6;
      if (enemyTarget) {
        goal = enemyTarget.pos;
        desiredGap = 1.6;
      } else {
        // Loyal flanking pack formation around you!
        const angle = playerYaw + Math.PI + ((i - (members.length - 1) / 2) * 0.75);
        goal = new THREE.Vector3(
          playerPos.x + Math.sin(angle) * (3.2 + (i % 2) * 1.4),
          playerPos.y,
          playerPos.z + Math.cos(angle) * (3.2 + (i % 2) * 1.4)
        );
        desiredGap = 0.8;
      }

      const dx = goal.x - m.pos.x;
      const dz = goal.z - m.pos.z;
      const dist = Math.hypot(dx, dz);
      let speedRatio = 0;

      if (dist > desiredGap) {
        const moveSp = Math.min(dist - desiredGap, (m.spec.speed * 1.05 + dist * 0.35) * dt);
        m.pos.x += (dx / dist) * moveSp;
        m.pos.z += (dz / dist) * moveSp;
        activeWorld.resolveCollisions(m.pos, 0.55, false);
        const tYaw = Math.atan2(dx, dz);
        let diff = tYaw - m.yaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        m.yaw += diff * Math.min(1, 10 * dt);
        speedRatio = 1.0;
      }

      // Pack member attacks enemy!
      if (enemyTarget && dist < 2.8 && m.attackCd <= 0) {
        m.attackCd = 1.8;
        m.attackAnim = 0.45;
        enemyTarget.stunTimer = Math.max(enemyTarget.stunTimer || 0, 4.0);
        if (onPackAttackEnemy) onPackAttackEnemy(m, enemyTarget);
      }

      // Playful pack sparring near player demonstrates 0 friendly-fire damage!
      const dToPlayer = Math.hypot(m.pos.x - playerPos.x, m.pos.z - playerPos.z);
      if (!enemyTarget && dToPlayer < 2.6 && m.sparringCd <= 0 && m.attackCd <= 0) {
        m.sparringCd = 14 + Math.random() * 10;
        m.attackAnim = 0.42;
        // Pack member attack deals ZERO damage to you!
        if (onFriendlyFireShield) onFriendlyFireShield(m);
      }

      const gy = activeWorld.getTerrainHeight(m.pos.x, m.pos.z);
      const packFlying = (isFlying && m.spec.canFly) || (m.spec.canFly && dist > 6);
      const packUnderwater = isUnderwater && m.spec.canDiveUnderwater;
      const targetY = packFlying
        ? Math.max(gy + 1.5, playerPos.y + 0.5 + Math.sin(elapsed * 3 + i) * 0.4)
        : packUnderwater
        ? Math.max(gy + 0.5, playerPos.y)
        : Math.max(gy, WATER_LEVEL);
      m.pos.y = THREE.MathUtils.lerp(m.pos.y, targetY, Math.min(1, 8 * dt));

      m.rig.root.position.copy(m.pos);
      m.rig.root.rotation.y = m.yaw;

      animateAnimal(m.rig, {
        time: elapsed + i * 0.7,
        speedRatio,
        isGrounded: !packFlying,
        isFlying: packFlying,
        isUnderwater: packUnderwater,
        isBurrowed: false,
        attackTimer: m.attackAnim,
        specialTimer: 0,
        ragdollTimer: 0,
        animalId: m.animalId,
      });
    }
  }

  return {
    members,
    wildNpcs,
    conqueredZones,
    isPackStarted: () => packStarted,
    getPackName: () => packName,
    startPack,
    addPackMember,
    findNearestRecruitableWildNpc,
    recruitWildNpc,
    plantConquestFlag,
    teleportPackTo,
    resetAll,
    update,
  };
}
