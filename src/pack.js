import * as THREE from 'three';
import { ANIMALS, getAnimalSpec, buildAnimalModel, animateAnimal } from './animals.js';
import { getTerrainHeight, WATER_LEVEL, LAB_BOUNDS } from './world.js';

export const CONQUEST_ZONES = [
  { id: 'house', name: 'Owner\'s House', server: 'wildlands', icon: '🏠' },
  { id: 'neighborhood', name: 'Little Streets', server: 'wildlands', icon: '🛣️' },
  { id: 'forest', name: 'Big Forest', server: 'wildlands', icon: '🌲' },
  { id: 'snow', name: 'Snow Places', server: 'wildlands', icon: '❄️' },
  { id: 'desert', name: 'Golden Desert', server: 'wildlands', icon: '🏜️' },
  { id: 'volcano', name: 'Volcanic Caldera', server: 'wildlands', icon: '🌋' },
  { id: 'jungle', name: 'Tropical Rainforest', server: 'wildlands', icon: '🌴' },
  { id: 'mushroom', name: 'Mushroom Highlands', server: 'wildlands', icon: '🍄' },
  { id: 'savanna', name: 'Golden Savanna', server: 'wildlands', icon: '🦒' },
  { id: 'sakura', name: 'Cherry Blossom Valley', server: 'wildlands', icon: '🌸' },
  { id: 'crystal', name: 'Crystal Cavern Peaks', server: 'wildlands', icon: '🔮' },
  { id: 'ocean', name: 'Ocean Biomes', server: 'wildlands', icon: '🌊' },
  { id: 'city', name: 'Big City Server', server: 'city', icon: '🏙️' },
];

/**
 * Manages Wild Recruitable 3D NPC Animals, Active Pack Members,
 * Friendly-Fire Immunity (0 damage from packmates!), Pack Combat, Lab Captures, and 3D Territory Conquest Flags.
 */
export function createPackManager(scene, wildlandsGroup, cityRoot) {
  let packStarted = false;
  let packName = 'Wild Legends';
  const members = []; // { id, animalId, spec, rig, pos, yaw, attackCd, attackAnim, server, inLab, labStudyTimer, labShotCount, labTagged, labCaptureCd }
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

  function attachLabTagToMember(m) {
    if (!m || !m.rig || m.labTagMesh) return;
    const tagGroup = new THREE.Group();
    const plate = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.14, 0.05),
      new THREE.MeshStandardMaterial({ color: 0x1c7ef2, emissive: 0x0e67d6, emissiveIntensity: 0.85, roughness: 0.3 })
    );
    const led = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 8, 6),
      new THREE.MeshBasicMaterial({ color: 0x56f5ff })
    );
    led.position.set(0.07, 0.04, 0.04);
    tagGroup.add(plate, led);
    tagGroup.position.set(0.28, 0.92, 0.18);
    m.rig.root.add(tagGroup);
    m.labTagMesh = tagGroup;
    m.labTagged = true;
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
      ragdollTimer: 0,
      tranqOnsetTimer: 0,
      tranqWakeupTimer: 0,
      inLab: false,
      labStudyTimer: 0,
      labShotStage: 0,
      labTagged: false,
      labTagMesh: null,
      labCaptureCd: 0,
      serumBoostTimer: 0,
      followMode: 'follow', // Alternates between 'follow' and independent 'roam'!
      modeTimer: 8 + Math.random() * 6,
      roamTarget: pos.clone(),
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
      if (m.ragdollTimer > 0 || m.tranqOnsetTimer > 0 || m.inLab) return; // Leave tranquilized or Lab-contained packmates right where they are!
      const a = (idx / Math.max(1, members.length)) * Math.PI * 2;
      m.pos.set(pos.x + Math.cos(a) * 2.4, pos.y, pos.z + Math.sin(a) * 2.4);
      m.rig.root.position.copy(m.pos);
    });
  }

  function sendMemberToLab(member, slotIdx = 0) {
    if (!member) return false;
    const angle = (slotIdx / 6) * Math.PI * 2 + 0.6;
    const rad = 2.6 + (slotIdx % 2) * 1.4;
    member.inLab = true;
    member.server = 'wildlands';
    member.labStudyTimer = 52.0;
    member.labShotStage = 0;
    member.tranqOnsetTimer = 0;
    member.ragdollTimer = 3.8;
    member.pos.set(
      THREE.MathUtils.clamp(LAB_BOUNDS.dropPos.x + Math.cos(angle) * rad, -34.2, -19.8),
      0.42,
      THREE.MathUtils.clamp(LAB_BOUNDS.dropPos.z + Math.sin(angle) * rad, -121.8, -106.2)
    );
    member.rig.root.position.copy(member.pos);
    member.rig.root.visible = true;
    return true;
  }

  function bringNearbyPackmatesToLab(originPos, maxDist = 18) {
    let brought = 0;
    members.forEach((m, idx) => {
      if (m.inLab) {
        brought++;
        return;
      }
      const d = Math.hypot(m.pos.x - originPos.x, m.pos.z - originPos.z);
      if (d <= maxDist || m.ragdollTimer > 0 || m.tranqOnsetTimer > 0) {
        sendMemberToLab(m, idx);
        brought++;
      }
    });
    return brought;
  }

  function releaseMemberFromLab(m, releasePos) {
    if (!m || !m.inLab) return false;
    const base = releasePos || LAB_BOUNDS.releasePos || new THREE.Vector3(-7, 0.35, -62);
    const a = Math.random() * Math.PI * 2;
    m.inLab = false;
    m.labStudyTimer = 0;
    m.ragdollTimer = 0;
    m.tranqOnsetTimer = 0;
    m.labCaptureCd = 18.0;
    m.serumBoostTimer = 15.0;
    m.pos.set(base.x + Math.cos(a) * 2.4, base.y, base.z + Math.sin(a) * 2.4);
    m.rig.root.position.copy(m.pos);
    return true;
  }

  function releaseAllLabMembers(releasePos) {
    const released = [];
    members.forEach((m, idx) => {
      if (m.inLab) {
        const base = (releasePos || LAB_BOUNDS.releasePos || new THREE.Vector3(-7, 0.35, -62)).clone();
        const a = (idx / Math.max(1, members.length)) * Math.PI * 2;
        base.x += Math.cos(a) * 2.5;
        base.z += Math.sin(a) * 2.5;
        releaseMemberFromLab(m, base);
        released.push(m);
      }
    });
    return released;
  }

  function moveTranquilizedToZoo(dropPos, syncRagdollTimer = 5.0) {
    let moved = 0;
    members.forEach((m, idx) => {
      if ((m.ragdollTimer > 0 || m.tranqOnsetTimer > 0) && !m.inLab) {
        m.tranqOnsetTimer = 0;
        m.ragdollTimer = syncRagdollTimer;
        m.tranqWakeupTimer = syncRagdollTimer <= 0 ? 5.5 : 0;
        const a = (idx / Math.max(1, members.length)) * Math.PI * 2;
        m.pos.set(dropPos.x + Math.cos(a) * 2.6, dropPos.y, dropPos.z + Math.sin(a) * 2.6);
        m.rig.root.position.copy(m.pos);
        moved++;
      }
    });
    return moved;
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
    onPackmateLabShot,
    onPackmateLabReleased,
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

    // 2. Animate Active Pack Members — independent roaming, Lab study/shots/release, dart slowdown -> 60s ragdoll -> slow-to-fast wake-up!
    for (let i = 0; i < members.length; i++) {
      const m = members[i];
      m.packRing.rotation.z = elapsed * 2.5;
      if (m.attackCd > 0) m.attackCd -= dt;
      if (m.attackAnim > 0) m.attackAnim = Math.max(0, m.attackAnim - dt);
      if (m.sparringCd > 0) m.sparringCd -= dt;
      if (m.labCaptureCd > 0) m.labCaptureCd = Math.max(0, m.labCaptureCd - dt);
      if (m.serumBoostTimer > 0) m.serumBoostTimer = Math.max(0, m.serumBoostTimer - dt);

      // Teammate currently inside the White-and-Blue Research Lab (studied, tagged, given shots & injections, then set free!)
      if (m.inLab) {
        m.rig.root.visible = activeServer === 'wildlands';
        m.packRing.material.color.setHex(0x38bdf8);
        if (!timeFrozen) {
          if (m.ragdollTimer > 0) {
            m.ragdollTimer = Math.max(0, m.ragdollTimer - dt);
          } else {
            m.labStudyTimer = Math.max(0, m.labStudyTimer - dt);
            // Stage 1: Slow biometric check -> Tagging at 40s remaining
            if (m.labShotStage === 0 && m.labStudyTimer <= 40.0) {
              m.labShotStage = 1;
              attachLabTagToMember(m);
              if (onPackmateLabShot) onPackmateLabShot(m, 'tag');
            }
            // Stage 2: Slow Shot #1 at 29s remaining
            if (m.labShotStage === 1 && m.labStudyTimer <= 29.0) {
              m.labShotStage = 2;
              if (onPackmateLabShot) onPackmateLabShot(m, 'shot1');
            }
            // Stage 3: Observation pause -> Slow Shot #2 at 17s remaining
            if (m.labShotStage === 2 && m.labStudyTimer <= 17.0) {
              m.labShotStage = 3;
              if (onPackmateLabShot) onPackmateLabShot(m, 'shot2');
            }
            // Stage 4: Final Booster Shot #3 at 6.5s remaining before release
            if (m.labShotStage === 3 && m.labStudyTimer <= 6.5) {
              m.labShotStage = 4;
              if (onPackmateLabShot) onPackmateLabShot(m, 'shot3');
            }
            // Stage 5: Finally set teammate back free outside the Research Lab!
            if (m.labStudyTimer <= 0) {
              releaseMemberFromLab(m, LAB_BOUNDS.releasePos);
              if (onPackmateLabReleased) onPackmateLabReleased(m);
              continue;
            }
          }
        }
        // Pace realistically inside the Glass Bio-Containment Bay while scientists watch!
        if (m.ragdollTimer <= 0) {
          const orbitAng = elapsed * 0.65 + i * 1.9;
          const tx = LAB_BOUNDS.dropPos.x + Math.cos(orbitAng) * (3.1 + (i % 2) * 1.4);
          const tz = LAB_BOUNDS.dropPos.z + Math.sin(orbitAng) * (3.0 + (i % 2) * 1.2);
          const dxL = tx - m.pos.x;
          const dzL = tz - m.pos.z;
          const dL = Math.hypot(dxL, dzL);
          if (dL > 0.25) {
            m.pos.x = THREE.MathUtils.clamp(m.pos.x + (dxL / dL) * 2.2 * dt, -34.4, -19.6);
            m.pos.z = THREE.MathUtils.clamp(m.pos.z + (dzL / dL) * 2.2 * dt, -122.2, -105.8);
            m.yaw = Math.atan2(dxL, dzL);
          }
        }
        m.pos.y = 0.42;
        m.rig.root.position.copy(m.pos);
        m.rig.root.rotation.y = m.yaw;
        m.rig.root.rotation.z = 0;
        animateAnimal(m.rig, {
          time: elapsed + i * 0.9,
          speedRatio: m.ragdollTimer > 0 ? 0 : 0.45,
          isGrounded: true,
          isFlying: false,
          isUnderwater: false,
          isBurrowed: false,
          attackTimer: 0,
          specialTimer: 0,
          ragdollTimer: m.ragdollTimer,
          animalId: m.animalId,
        });
        continue;
      }

      m.rig.root.visible = true;

      // Stage 2: Tranquilized ragdoll for 60s -> wakes up slow & groggy, then speeds back up!
      if (m.ragdollTimer > 0) {
        if (!timeFrozen) {
          m.ragdollTimer = Math.max(0, m.ragdollTimer - dt);
          if (m.ragdollTimer <= 0) {
            m.tranqWakeupTimer = 5.5;
          }
        }
        m.packRing.material.color.setHex(0xff5252);
        const gy = activeWorld.getTerrainHeight(m.pos.x, m.pos.z);
        m.pos.y = Math.max(gy, WATER_LEVEL);
        m.rig.root.position.copy(m.pos);
        m.rig.root.rotation.z = 0;
        animateAnimal(m.rig, {
          time: elapsed + i,
          speedRatio: 0,
          isGrounded: true,
          isFlying: false,
          isUnderwater: false,
          isBurrowed: false,
          attackTimer: 0,
          specialTimer: 0,
          ragdollTimer: m.ragdollTimer,
          animalId: m.animalId,
        });
        continue;
      }

      // Stage 1 (Onset: getting slower & slower) or Stage 3 (Wake-up: starting slow, then getting faster & faster!)
      let tranqSpeedMult = m.serumBoostTimer > 0 ? 1.28 : 1.0;
      let groggySway = 0;
      if (m.tranqOnsetTimer > 0) {
        if (!timeFrozen) {
          m.tranqOnsetTimer = Math.max(0, m.tranqOnsetTimer - dt);
        }
        const prog = 1 - m.tranqOnsetTimer / 4.0;
        tranqSpeedMult = Math.max(0.08, 0.80 * Math.pow(1 - prog, 1.35) + 0.08);
        groggySway = Math.sin(elapsed * 4.5 + i) * 0.28 * prog;
        m.packRing.material.color.setHex(0x2df2d0);
        if (m.tranqOnsetTimer <= 0) {
          m.ragdollTimer = 60.0;
          continue;
        }
      } else if (m.tranqWakeupTimer > 0) {
        if (!timeFrozen) {
          m.tranqWakeupTimer = Math.max(0, m.tranqWakeupTimer - dt);
        }
        const recov = 1 - m.tranqWakeupTimer / 5.5;
        tranqSpeedMult = 0.22 + 0.78 * Math.pow(recov, 0.85);
        groggySway = Math.sin(elapsed * 5.0 + i) * 0.16 * (1 - recov);
        m.packRing.material.color.setHex(0x7ef5e0);
      } else if (m.serumBoostTimer > 0) {
        m.packRing.material.color.setHex(0x4cffb0);
      } else {
        m.packRing.material.color.setHex(0xffdf55);
      }

      // Packmates don't always follow you! Alternate between following and wandering off to explore independently!
      m.modeTimer -= dt;
      if (m.modeTimer <= 0) {
        if (m.followMode === 'follow') {
          m.followMode = 'roam';
          m.modeTimer = 7 + Math.random() * 8;
          const ang = Math.random() * Math.PI * 2;
          const rad = 10 + Math.random() * 18;
          m.roamTarget = new THREE.Vector3(m.pos.x + Math.cos(ang) * rad, m.pos.y, m.pos.z + Math.sin(ang) * rad);
        } else {
          m.followMode = 'follow';
          m.modeTimer = 9 + Math.random() * 8;
        }
      }

      // Find nearest enemy (Owner, Zookeeper, Hunter, Lab Worker, or City Adopter) within 16m of packmate or player to attack together!
      let enemyTarget = null;
      let enemyDist = 16;
      if (!isBurrowed && m.tranqOnsetTimer <= 0) {
        for (const npc of npcs) {
          if (npc.server !== activeServer || npc.stunTimer > 0.4 || npc.iceTimer > 0) continue;
          const d = Math.hypot(npc.pos.x - m.pos.x, npc.pos.z - m.pos.z);
          if (d < enemyDist) {
            enemyDist = d;
            enemyTarget = npc;
          }
        }
        if (activeServer === 'city' && adopters) {
          for (const ad of adopters) {
            if (ad.stunTimer > 0.4 || ad.iceTimer > 0) continue;
            const d = Math.hypot(ad.pos.x - m.pos.x, ad.pos.z - m.pos.z);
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
      } else if (m.followMode === 'roam' && m.roamTarget) {
        // Exploring independently on their own!
        goal = m.roamTarget;
        desiredGap = 1.4;
        if (Math.hypot(goal.x - m.pos.x, goal.z - m.pos.z) < 2.2) {
          const ang = Math.random() * Math.PI * 2;
          m.roamTarget.set(m.pos.x + Math.cos(ang) * 14, m.pos.y, m.pos.z + Math.sin(ang) * 14);
        }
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
        const rawSp = m.followMode === 'roam' && !enemyTarget ? m.spec.speed * 0.55 : m.spec.speed * 1.05 + dist * 0.25;
        const moveSp = Math.min(dist - desiredGap, rawSp * tranqSpeedMult * dt);
        m.pos.x += (dx / dist) * moveSp;
        m.pos.z += (dz / dist) * moveSp;
        activeWorld.resolveCollisions(m.pos, 0.55, false);
        const tYaw = Math.atan2(dx, dz);
        let diff = tYaw - m.yaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        m.yaw += diff * Math.min(1, 10 * tranqSpeedMult * dt);
        speedRatio = (m.followMode === 'roam' && !enemyTarget ? 0.55 : 1.0) * tranqSpeedMult;
      }

      // Pack member attacks enemy!
      if (enemyTarget && dist < 2.8 && m.attackCd <= 0 && m.tranqOnsetTimer <= 0) {
        m.attackCd = 1.8;
        m.attackAnim = 0.45;
        enemyTarget.stunTimer = Math.max(enemyTarget.stunTimer || 0, 4.0);
        if (onPackAttackEnemy) onPackAttackEnemy(m, enemyTarget);
      }

      // Playful pack sparring near player demonstrates 0 friendly-fire damage!
      const dToPlayer = Math.hypot(m.pos.x - playerPos.x, m.pos.z - playerPos.z);
      if (!enemyTarget && dToPlayer < 2.6 && m.sparringCd <= 0 && m.attackCd <= 0 && m.tranqOnsetTimer <= 0) {
        m.sparringCd = 14 + Math.random() * 10;
        m.attackAnim = 0.42;
        if (onFriendlyFireShield) onFriendlyFireShield(m);
      }

      const gy = activeWorld.getTerrainHeight(m.pos.x, m.pos.z);
      const packFlying = (isFlying && m.spec.canFly && m.followMode === 'follow' && m.tranqOnsetTimer <= 0) || (m.spec.canFly && dist > 9 && m.tranqOnsetTimer <= 0);
      const packUnderwater = isUnderwater && m.spec.canDiveUnderwater && m.followMode === 'follow';
      const targetY = packFlying
        ? Math.max(gy + 1.5, playerPos.y + 0.5 + Math.sin(elapsed * 3 + i) * 0.4)
        : packUnderwater
        ? Math.max(gy + 0.5, playerPos.y)
        : Math.max(gy, WATER_LEVEL);
      m.pos.y = THREE.MathUtils.lerp(m.pos.y, targetY, Math.min(1, 8 * dt));

      m.rig.root.position.copy(m.pos);
      m.rig.root.rotation.y = m.yaw;
      m.rig.root.rotation.z = groggySway;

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
    sendMemberToLab,
    bringNearbyPackmatesToLab,
    releaseMemberFromLab,
    releaseAllLabMembers,
    attachLabTagToMember,
    moveTranquilizedToZoo,
    resetAll,
    update,
  };
}
