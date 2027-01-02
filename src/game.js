import * as THREE from 'three';
import { ANIMALS, getAnimalSpec, buildAnimalModel, animateAnimal } from './animals.js';
import {
  createWorld,
  WATER_LEVEL,
  getBiomeLabel,
  isOceanBiome,
  ADOPTION_BOUNDS,
  isInsideMainAdoption,
  ZOO_AQUARIUM_BOUNDS,
  isInsideZooAquarium,
  HOUSE_BOUNDS,
  isInsideHouse,
  HOUSE_PET_BED_POS,
  HOUSE_BATHTUB_POS,
  HOUSE_FOOD_BOWL_POS,
  POUND_BOUNDS,
  isInsidePound,
  LAB_BOUNDS,
  isInsideLab,
  isInsideLabTunnel,
} from './world.js';
import { createZooPreyAndSky, ZOO_BOUNDS, isInsideZoo, isInsideEnclosure } from './zoo_and_prey.js';
import { createCityServer, SHELTER_BOUNDS, isInsideShelter } from './city_server.js';
import { createNPCManager } from './owners.js';
import { createPackManager, CONQUEST_ZONES } from './pack.js';
import { renderMapCanvas } from './map.js';
import { sound } from './audio.js';
import { createSkyEnvTexture } from './textures.js';

export class WildEscapeGame {
  constructor(canvas, uiCallbacks) {
    this.canvas = canvas;
    this.ui = uiCallbacks;

    this.mode = 'select'; // 'select' | 'playing' | 'won' | 'lost'
    this.activeServer = 'wildlands'; // 'wildlands' | 'city'
    this.selectedAnimalId = 'otter';
    this.spec = getAnimalSpec(this.selectedAnimalId);

    // Core Three.js renderer with photorealistic filmic tonemapping, crisp shadows & PBR sky reflections
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.85));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0xcde8f8, 0.00105);

    // Generate procedural real-life Sky+Sun+Meadow PBR Environment Map (IBL) for lifelike water, glass, eye & coat reflections!
    try {
      const pmrem = new THREE.PMREMGenerator(this.renderer);
      const envTex = createSkyEnvTexture();
      this.scene.environment = pmrem.fromEquirectangular(envTex).texture;
      pmrem.dispose();
    } catch (_e) {
      // Safe fallback in minimal WebGL environments
    }

    this.camera = new THREE.PerspectiveCamera(56, window.innerWidth / window.innerHeight, 0.35, 3200);

    // Photorealistic 3-point outdoor lighting rig with 2048x2048 crisp player-following shadows
    this.hemiLight = new THREE.HemisphereLight(0xd9f2ff, 0x566a3e, 0.96);
    this.scene.add(this.hemiLight);

    this.ambientLight = new THREE.AmbientLight(0xffffff, 0.28);
    this.scene.add(this.ambientLight);

    this.sunLight = new THREE.DirectionalLight(0xfff4dd, 2.15);
    this.sunLight.position.set(55, 85, 45);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    this.sunLight.shadow.camera.near = 8;
    this.sunLight.shadow.camera.far = 260;
    const d = 58;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.00028;
    this.sunLight.shadow.normalBias = 0.024;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);
    this.lastNightFactor = 0;
    this.stepTimer = 0;
    this.rippleTimer = 0;
    this.natureTimer = 3.5;

    // Build Wildlands Server (House, Little Streets, Forest, Snow, Desert, Ocean, Zoo)
    // separately from the Big City Server (far from any forest!)
    this.wildlandsGroup = new THREE.Group();
    this.scene.add(this.wildlandsGroup);

    this.world = createWorld(this.wildlandsGroup, this.scene);
    this.zoo = createZooPreyAndSky(this.wildlandsGroup, this.world, this.sunLight, this.hemiLight, this.ambientLight, this.scene);
    this.cityServer = createCityServer(this.scene);
    this.npcManager = createNPCManager(this.scene, this.world);
    this.packManager = createPackManager(this.scene, this.wildlandsGroup, this.cityServer.root);
    this.packOpen = false;

    // Showcase pedestal (visible during Animal Selection turntable!)
    this.pedestal = new THREE.Group();
    const pedRock = new THREE.Mesh(
      new THREE.CylinderGeometry(1.75, 2.05, 0.45, 24),
      new THREE.MeshStandardMaterial({ color: 0x5f9448, roughness: 0.9 })
    );
    pedRock.position.y = -0.22;
    pedRock.receiveShadow = true;
    this.pedestal.add(pedRock);
    this.pedestal.position.set(-5.8, 0.25, 6.2);
    this.scene.add(this.pedestal);

    // 3D Capture Net mesh (wraps player when caught by a Brown-Uniform Hunter!)
    this.captureNetMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1.25, 10, 8),
      new THREE.MeshStandardMaterial({ color: 0xc2ab88, wireframe: true })
    );
    this.captureNetMesh.visible = false;
    this.scene.add(this.captureNetMesh);

    // Soft grounded Ambient Occlusion contact shadow directly beneath your animal's paws for real-life grounding!
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 128;
    shadowCanvas.height = 128;
    const sCtx = shadowCanvas.getContext('2d');
    const sGrad = sCtx.createRadialGradient(64, 64, 8, 64, 64, 60);
    sGrad.addColorStop(0, 'rgba(0,0,0,0.44)');
    sGrad.addColorStop(0.55, 'rgba(0,0,0,0.18)');
    sGrad.addColorStop(1, 'rgba(0,0,0,0)');
    sCtx.fillStyle = sGrad;
    sCtx.fillRect(0, 0, 128, 128);
    const contactShadowTex = new THREE.CanvasTexture(shadowCanvas);
    this.contactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.9, 1.9),
      new THREE.MeshBasicMaterial({ map: contactShadowTex, transparent: true, depthWrite: false, opacity: 0.85 })
    );
    this.contactShadow.rotation.x = -Math.PI / 2;
    this.contactShadow.renderOrder = 0;
    this.scene.add(this.contactShadow);

    // Player physical state (starts inside the Owner's House Living Room by the Pet Bed!)
    this.playerPos = new THREE.Vector3(-5.8, 0.25, 6.2);
    this.playerVel = new THREE.Vector3();
    this.playerYaw = Math.PI;
    this.isGrounded = true;
    this.isFlying = false;
    this.isUnderwater = false;
    this.isBurrowed = false;
    this.isCrouching = false;

    this.hearts = 3;
    this.maxHearts = 3;
    this.tokensCollected = 0;
    this.tokensNeeded = 3;
    this.preyCaught = 0;
    this.stunnedCount = 0;
    this.escapedZooCount = 0;
    this.wasInZoo = false;
    this.hasEscapedZoo = false;
    this.wasInShelter = false;
    this.wasInMainAdoption = false;
    this.wasInPound = false;
    this.wasInLab = false;
    this.momGrabbed = false;
    this.momRef = null;
    this.momBathMode = null; // null | 'carrying' | 'washing'
    this.isSleepingInBed = false;
    this.bedExitCooldown = 0;
    this.sleepZzzTimer = 0;
    this.foodEatCooldown = 0;
    this.policeCaptureStage = null; // null | 'carrying' | 'driving' | 'escorting'
    this.labGrabActive = false;
    this.labGrabCount = 0;
    this.labGrabTimer = 0;
    this.labStruggle = 0;
    this.labStabPhase = false;
    this.playerLabTagged = false;
    this.labTagTimer = 0;
    this.labTagMesh = null;
    this.labStudyActive = false;
    this.labStudyElapsed = 0;
    this.labStudyDuration = 58.0;
    this.labStudyStageText = '';
    this.labShotsReceived = 0;
    this.labInjectAnimTimer = 0;
    this.labInjectProgress = 0;
    this.labInjectDripTimer = 0;
    this.labVent1Hits = 0;
    this.labVent2Hits = 0;
    this.labSerumColor = 0x38bdf8;
    this.labReleaseCooldown = 0;
    this.freeRoamAfterWin = false;

    // Fun Wild Combo Streak, Camera Micro-Shake & Dynamic Live Mini-Challenges!
    this.comboCount = 0;
    this.comboTimer = 0;
    this.camShake = 0;
    this.visitedBiomes = new Set();
    this.challengeIdx = 0;
    this.challenges = [
      { id: 'trampoline', text: '🎯 Bounce on a Backyard or Park Trampoline!' },
      { id: 'berries', text: '🎯 Forage Wild Berries in the Forest or Park!' },
      { id: 'ball', text: '🎯 Kick a 3D Soccer or Beach Ball!' },
      { id: 'pounce', text: '🎯 Charge a Pounce past 60% & Leap!' },
      { id: 'prey', text: '🎯 Catch a Wild 3D Prey Animal!' },
      { id: 'biomes', text: '🎯 Explore 3 Different Biomes!' },
      { id: 'lab', text: '🎯 Visit or Escape the White & Blue Research Lab!' },
    ];

    // Timers & Abilities
    this.attackCooldown = 0;
    this.attackAnimTimer = 0;
    this.pounceCooldown = 0;
    this.pounceTimer = 0;
    this.pounceCharging = false;
    this.pounceCharge = 0;
    this.pounceMaxCharge = 0.95;
    this.specialCooldown = 0;
    this.specialActiveTimer = 0;
    this.invulnTimer = 0;
    this.speedBoostTimer = 0;
    this.ragdollTimer = 0;
    this.tranqOnsetTimer = 0;
    this.tranqOnsetMax = 4.0;
    this.tranqWakeupTimer = 0;
    this.tranqWakeupMax = 5.5;
    this.zooRagdollCompleted = false;
    this.blackoutTimer = 0;
    this.blackoutAction = null; // 'zoo' | 'shelter' | 'adopted' | 'drown' | 'lab'
    this.spotlightLockout = 0;
    this.spotlightAlarmCooldown = 0;
    this.drownTimer = 0; // Land animals drown if in water > 5.0 seconds!
    this.beachedTimer = 0; // Water animals (except otter/seal/hamster/dragon) die if stranded on land!
    this.timeStopTimer = 0;
    this.hamsterPowerCooldown = 0;

    // 3D Hold-to-Charge Pounce Trajectory Preview (14 glowing arc dots + exact landing ring + beacon pin!)
    this.pouncePreviewGroup = new THREE.Group();
    this.pouncePreviewGroup.visible = false;
    this.pounceArcMat = new THREE.MeshBasicMaterial({ color: 0xffe066, transparent: true, opacity: 0.9 });
    this.pounceArcDots = [];
    const dotGeo = new THREE.SphereGeometry(0.16, 8, 8);
    for (let i = 0; i < 14; i++) {
      const dot = new THREE.Mesh(dotGeo, this.pounceArcMat);
      this.pouncePreviewGroup.add(dot);
      this.pounceArcDots.push(dot);
    }
    this.pounceRingMat = new THREE.MeshBasicMaterial({ color: 0xffd245, transparent: true, opacity: 0.95 });
    this.pounceLandingRing = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.095, 10, 28), this.pounceRingMat);
    this.pounceLandingRing.rotation.x = Math.PI / 2;
    this.pounceDiscMat = new THREE.MeshBasicMaterial({ color: 0xffe678, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false });
    this.pounceLandingDisc = new THREE.Mesh(new THREE.CircleGeometry(0.88, 24), this.pounceDiscMat);
    this.pounceLandingDisc.rotation.x = -Math.PI / 2;
    this.pounceLandingPin = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.62, 8), this.pounceRingMat);
    this.pounceLandingPin.rotation.x = Math.PI;
    this.pouncePreviewGroup.add(this.pounceLandingRing, this.pounceLandingDisc, this.pounceLandingPin);
    this.scene.add(this.pouncePreviewGroup);

    // Fox decoy + Dog scent beam + 3D projectiles/particles
    this.decoyMesh = null;
    this.decoyPos = null;
    this.decoyTimer = 0;
    this.scentLine = null;
    this.projectiles = [];
    this.particles = [];
    this.shockwaves = [];

    // 3D Nest & Baby Animals state
    this.nestPos = null;
    this.nestMesh = null;
    this.nestServer = 'wildlands';
    this.babies = [];

    // Camera orbit angles & touch tracking
    this.camYaw = Math.PI;
    this.camPitch = 0.34;
    this.camDist = 7.4;
    this.isDraggingCam = false;
    this.lastMouseX = 0;
    this.lastMouseY = 0;
    this.touchCamId = null;

    // Input state (keyboard + touchscreen virtual joystick!)
    this.keys = {};
    this.joyX = 0;
    this.joyY = 0;
    this.holdFlyUp = false;
    this.holdFlyDown = false;
    this.flyPadOpen = false;
    this.divePadOpen = false;
    this.mapOpen = false;
    this.mapMode = 'world';

    // Load initial 3D animal rig
    this.playerRig = null;
    this.setAnimal(this.selectedAnimalId);

    this.clock = new THREE.Clock();
    this.elapsed = 0;
    this.hudTick = 0;

    this.bindEvents();
    this.animate = this.animate.bind(this);
    setTimeout(() => requestAnimationFrame(this.animate), 40);
  }

  attachLabTagToRig() {
    if (!this.playerRig || !this.playerRig.root) return;
    if (this.labTagMesh && this.labTagMesh.parent) {
      this.labTagMesh.parent.remove(this.labTagMesh);
    }
    const tagGroup = new THREE.Group();
    const s = this.spec?.scale || 1.0;
    tagGroup.position.set(0.18 * s, 0.72 * s, 0.22 * s);
    const clip = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.22, 0.06),
      new THREE.MeshStandardMaterial({ color: 0xeaf4ff, metalness: 0.65, roughness: 0.22 })
    );
    const led = new THREE.Mesh(
      new THREE.SphereGeometry(0.065, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0x26d4ff })
    );
    led.position.set(0, 0.05, 0.045);
    tagGroup.add(clip, led);
    this.playerRig.root.add(tagGroup);
    this.labTagMesh = tagGroup;
  }

  addCombo(label, bonus = 1) {
    this.comboCount = Math.min(25, this.comboCount + bonus);
    this.comboTimer = 7.5;
    if (this.comboCount >= 2) {
      sound.playCombo(this.comboCount);
      this.speedBoostTimer = Math.max(this.speedBoostTimer, 2.2);
      if (label) {
        this.ui.onToast(`🔥 x${this.comboCount} COMBO! ${label}`, 'success');
      }
    }
  }

  completeChallenge(id) {
    const cur = this.challenges[this.challengeIdx % this.challenges.length];
    if (!cur || cur.id !== id) return;
    this.challengeIdx = (this.challengeIdx + 1) % this.challenges.length;
    sound.playToken();
    this.spawnParticles(this.playerPos.clone().add(new THREE.Vector3(0, 0.9, 0)), 0xffe066, 22, 6.0);
    this.addCombo(`Challenge Complete!`, 2);
    const next = this.challenges[this.challengeIdx];
    this.ui.onToast(`🏆 MINI-CHALLENGE DONE! Next: ${next.text}`, 'success');
  }

  setAnimal(animalId) {
    this.selectedAnimalId = animalId;
    this.spec = getAnimalSpec(animalId);

    if (this.playerRig) {
      this.scene.remove(this.playerRig.root);
    }
    this.playerRig = buildAnimalModel(animalId);
    this.playerRig.root.position.copy(this.playerPos);
    this.scene.add(this.playerRig.root);
    if (this.playerLabTagged) this.attachLabTagToRig();

    // Enforce new animal's ecological rules if switching mid-game
    if (!this.spec.canDiveUnderwater && this.isUnderwater) {
      this.exitUnderwater();
    }
    if (!this.spec.canDiveUnderwater) {
      this.divePadOpen = false;
    }
    if (!this.spec.canBurrow && this.isBurrowed) {
      this.toggleBurrow(true);
    }
    if (!this.spec.canFly && this.isFlying) {
      this.isFlying = false;
    }
    if (!this.spec.canFly) {
      this.flyPadOpen = false;
      this.holdFlyUp = false;
      this.holdFlyDown = false;
    }
    this.beachedTimer = 0;
    if (this.mode === 'playing' && this.spec.spawnsInOcean) {
      const curDepth = this.getActiveWorld().getWaterDepthAt(this.playerPos.x, this.playerPos.z);
      if (this.activeServer !== 'wildlands' || curDepth < 0.25) {
        this.switchServer('wildlands', new THREE.Vector3(215, WATER_LEVEL - 1.2, 12), true);
        this.isUnderwater = true;
        this.ui.onToast(
          this.spec.diesOnLand
            ? `🌊 Spawned in the Ocean as ${this.spec.name}! Stay in water — going on land will kill you!`
            : `🌊 Spawned in the Ocean as ${this.spec.name}! Swim deep or slide onto land safely!`,
          'info'
        );
      }
    }

    if (this.ui.onAnimalChanged) this.ui.onAnimalChanged(this.spec);
  }

  startGame() {
    this.mode = 'playing';
    this.pedestal.visible = false;
    this.hearts = this.maxHearts;
    this.tokensCollected = 0;
    this.preyCaught = 0;
    this.stunnedCount = 0;
    this.freeRoamAfterWin = false;
    this.isBurrowed = false;
    this.isUnderwater = false;
    this.isFlying = false;
    this.flyPadOpen = false;
    this.divePadOpen = false;
    this.holdFlyUp = false;
    this.holdFlyDown = false;
    this.ragdollTimer = 0;
    this.tranqOnsetTimer = 0;
    this.tranqWakeupTimer = 0;
    this.blackoutTimer = 0;
    this.blackoutAction = null;
    this.drownTimer = 0;
    this.beachedTimer = 0;
    this.timeStopTimer = 0;
    this.hamsterPowerCooldown = 0;
    this.captureNetMesh.visible = false;
    this.attackCooldown = 0;
    this.specialCooldown = 0;
    this.specialActiveTimer = 0;
    this.invulnTimer = 1.5;
    this.comboCount = 0;
    this.comboTimer = 0;
    this.camShake = 0;
    this.visitedBiomes.clear();
    this.labGrabActive = false;
    this.labGrabCount = 0;
    this.labGrabTimer = 0;
    this.labStruggle = 0;
    this.labStabPhase = false;
    this.playerLabTagged = false;
    this.labTagTimer = 0;
    this.labStudyActive = false;
    this.labStudyElapsed = 0;
    this.labStudyStageText = '';
    this.labShotsReceived = 0;
    this.labInjectAnimTimer = 0;
    this.labInjectProgress = 0;
    this.labInjectDripTimer = 0;
    this.labVent1Hits = 0;
    this.labVent2Hits = 0;
    this.labReleaseCooldown = 0;
    if (this.labTagMesh && this.labTagMesh.parent) {
      this.labTagMesh.parent.remove(this.labTagMesh);
      this.labTagMesh = null;
    }

    // Reset Wildlands & City tokens
    for (const t of this.world.tokens) {
      t.collected = false;
      t.mesh.visible = true;
    }
    for (const t of this.cityServer.cityTokens) {
      t.collected = false;
      t.mesh.visible = true;
    }
    this.zoo.setEnclosureGateOpen(false);
    this.cityServer.setKennelOpen(false);
    this.world.setPoundVentBroken(false);
    this.world.setLabVent1Broken(false);
    this.world.setLabVent2Broken(false);
    this.world.setBathActive(false);
    this.world.setFoodBowlFull(true);
    this.npcManager.clearDarts();
    this.npcManager.cancelMomBath();
    this.npcManager.resetPoliceState();
    this.npcManager.releaseLabGrab(0);
    if (this.nestMesh) {
      this.scene.remove(this.nestMesh);
      this.nestMesh = null;
      this.nestPos = null;
    }
    while (this.babies.length > 0) {
      const b = this.babies.pop();
      this.scene.remove(b.rig.root);
    }
    this.packManager.resetAll();

    // Water animals spawn directly in the Ocean! Land/amphibious house heroes start inside Owner's House!
    if (this.spec.spawnsInOcean) {
      this.switchServer('wildlands', new THREE.Vector3(215, WATER_LEVEL - 1.2, 12), true);
      this.isUnderwater = true;
    } else {
      this.switchServer('wildlands', new THREE.Vector3(-5.8, 0.3, 5.2), true);
    }
    this.playerVel.set(0, 0, 0);
    this.playerYaw = 0;
    this.camYaw = 0.25;
    this.camPitch = 0.34;
    this.wasInZoo = false;
    this.hasEscapedZoo = false;
    this.wasInShelter = false;
    this.wasInMainAdoption = false;
    this.wasInPound = false;
    this.wasInLab = false;
    this.momGrabbed = false;
    this.momRef = null;
    this.momBathMode = null;
    this.isSleepingInBed = false;
    this.bedExitCooldown = 0;
    this.foodEatCooldown = 0;
    this.policeCaptureStage = null;
    this.pounceCooldown = 0;
    this.pounceTimer = 0;
    this.cancelPounceCharge();
    this.isCrouching = false;
    this.zooRagdollCompleted = false;

    if (this.spec.spawnsInOcean) {
      this.ui.onToast(
        this.spec.diesOnLand
          ? `🌊 Spawned in the Ocean as ${this.spec.name}! Use Down/Up buttons to swim deeper, rise, or breach-jump!`
          : `🌊 Spawned in the Ocean as ${this.spec.name}! Use Down/Up buttons in water, or explore the 5 Ocean Islands!`,
        'info'
      );
    } else {
      this.ui.onToast(`🏠 Home in your Owner's House! Bounce on the backyard trampoline, kick balls, watch out for White-Uniform Lab Workers North of Town!`, 'info');
    }
    this.ui.onModeChanged('playing');
  }

  getActiveWorld() {
    return this.activeServer === 'city' ? this.cityServer : this.world;
  }

  /**
   * Switches between the Wildlands Server (House, Expanded Town, Connected Pet Adoption, Research Lab, 17 Biomes, Max-Sec Zoo)
   * and the completely separate Massive Photorealistic Big City Server!
   */
  switchServer(targetServer, customPos = null, silent = false) {
    this.activeServer = targetServer;
    this.wildlandsGroup.visible = targetServer === 'wildlands';
    this.cityServer.root.visible = targetServer === 'city';
    this.npcManager.setActiveServer(targetServer);

    this.isBurrowed = false;
    this.isUnderwater = false;
    this.isFlying = false;
    this.flyPadOpen = false;
    this.divePadOpen = false;
    this.holdFlyUp = false;
    this.holdFlyDown = false;
    this.isCrouching = false;
    this.cancelPounceCharge();
    this.momGrabbed = false;
    this.momRef = null;
    this.momBathMode = null;
    this.labGrabActive = false;
    this.labStabPhase = false;
    this.npcManager.releaseLabGrab(0);
    this.isSleepingInBed = false;
    this.policeCaptureStage = null;
    this.drownTimer = 0;
    this.beachedTimer = 0;

    if (this.nestMesh) {
      this.nestMesh.visible = this.nestServer === targetServer;
    }

    if (customPos) {
      this.playerPos.copy(customPos);
    } else if (targetServer === 'city') {
      this.playerPos.set(-14, 0.2, 22);
      this.invulnTimer = Math.max(this.invulnTimer, 4.0);
    } else {
      this.playerPos.set(0, 0.2, 26);
      this.invulnTimer = Math.max(this.invulnTimer, 2.5);
    }
    this.playerVel.set(0, 0, 0);

    // Bring babies & Pack Members along when traveling between servers!
    this.babies.forEach((b, idx) => {
      b.pos.copy(this.playerPos).add(new THREE.Vector3((idx + 1) * 1.1, 0, 1.2));
      b.rig.root.position.copy(b.pos);
    });
    this.packManager.teleportPackTo(this.playerPos);

    if (!silent) {
      if (targetServer === 'city') {
        this.ui.onToast('🏙️ Connected to BIG CITY SERVER! Far from the forest — explore skyscrapers, Plaza Fountain & Pet Shelter!', 'info');
      } else {
        this.ui.onToast('🌲 Connected to WILDLANDS SERVER! House, Little Streets, Big Forest, Snow, Desert, Ocean & City Zoo!', 'info');
      }
    }
  }

  returnToSelect() {
    this.mode = 'select';
    this.switchServer('wildlands', new THREE.Vector3(-5.8, 0.25, 6.2), true);
    this.pedestal.visible = true;
    this.isBurrowed = false;
    this.isUnderwater = false;
    this.isFlying = false;
    this.cancelPounceCharge();
    this.ragdollTimer = 0;
    this.tranqOnsetTimer = 0;
    this.tranqWakeupTimer = 0;
    this.captureNetMesh.visible = false;
    this.playerRig.root.position.copy(this.playerPos);
    this.playerRig.root.rotation.z = 0;
    this.ui.onModeChanged('select');
  }

  continueFreeRoam() {
    this.freeRoamAfterWin = true;
    this.mode = 'playing';
    this.ui.onModeChanged('playing');
    this.ui.onToast('🌍 Free Roam active! Keep exploring Wildlands & Big City Server, or switch animals anytime.', 'success');
  }

  // =========================================================================
  // CORE ACTIONS: ATTACK, SPECIAL, HAMSTER COSMIC POWERS, BURROW, DIVE
  // =========================================================================
  triggerAttack() {
    if (this.mode !== 'playing' || this.attackCooldown > 0 || this.ragdollTimer > 0 || this.blackoutTimer > 0 || this.momGrabbed) return;

    this.attackCooldown = this.spec.attackCooldown;
    this.attackAnimTimer = 0.45;
    sound.playAttack();

    const forward = new THREE.Vector3(Math.sin(this.playerYaw), 0, Math.cos(this.playerYaw));
    const strikePos = this.playerPos.clone().addScaledVector(forward, 1.8);

    const radius =
      this.spec.id === 'lion' ? 11.0 :
      this.spec.id === 'dog' || this.spec.id === 'owl' || this.spec.id === 'rabbit' || this.spec.id === 'bat' || this.spec.id === 'crow' || this.spec.id === 'hedgehog' ? 8.8 :
      this.spec.id === 'dragon' ? 7.5 :
      4.8;
    const fxColor =
      this.spec.id === 'dragon' ? 0xff5a1f :
      this.spec.id === 'bat' ? 0xa56bff :
      this.spec.id === 'lion' ? 0xffcf3d :
      this.spec.id === 'hedgehog' ? 0xd9b382 :
      this.spec.id === 'hummingbird' ? 0x2df5a8 :
      this.spec.id === 'crow' ? 0x5c6f82 :
      this.spec.id === 'snake' || this.spec.id === 'python' ? 0x45f278 :
      this.spec.id === 'otter' ? 0x4de2ff :
      this.spec.id === 'owl' ? 0xc2b0ff :
      0xffb845;
    this.spawnShockwave(this.playerPos, radius, fxColor);
    this.spawnParticles(strikePos, fxColor, 14, 4.8);

    // Hamster spits seeds; Dragon breathes fireballs; Hedgehog shoots 360° 3D Quills!
    if (this.spec.id === 'hamster') {
      for (let i = -1; i <= 1; i++) {
        const spread = this.playerYaw + i * 0.14;
        const dir = new THREE.Vector3(Math.sin(spread), 0.08, Math.cos(spread)).normalize();
        const seed = new THREE.Mesh(
          new THREE.ConeGeometry(0.11, 0.28, 6),
          new THREE.MeshStandardMaterial({ color: 0x3b352e })
        );
        seed.position.copy(this.playerPos).add(new THREE.Vector3(0, 0.5, 0));
        this.scene.add(seed);
        this.projectiles.push({ mesh: seed, pos: seed.position.clone(), vel: dir.multiplyScalar(24), life: 1.4, kind: 'stun' });
      }
    } else if (this.spec.id === 'dragon') {
      for (let i = -1; i <= 1; i++) {
        const spread = this.playerYaw + i * 0.12;
        const dir = new THREE.Vector3(Math.sin(spread), -0.04, Math.cos(spread)).normalize();
        const fireball = new THREE.Mesh(
          new THREE.SphereGeometry(0.32, 10, 8),
          new THREE.MeshBasicMaterial({ color: i === 0 ? 0xffdd42 : 0xff5a1f })
        );
        fireball.position.copy(this.playerPos).add(new THREE.Vector3(0, 1.0, 0));
        this.scene.add(fireball);
        this.projectiles.push({ mesh: fireball, pos: fireball.position.clone(), vel: dir.multiplyScalar(28), life: 1.8, kind: 'fire' });
      }
    } else if (this.spec.id === 'hedgehog') {
      for (let q = 0; q < 10; q++) {
        const a = (q / 10) * Math.PI * 2;
        const dir = new THREE.Vector3(Math.sin(a), 0.06, Math.cos(a)).normalize();
        const quill = new THREE.Mesh(
          new THREE.ConeGeometry(0.065, 0.45, 5),
          new THREE.MeshStandardMaterial({ color: q % 2 === 0 ? 0x5c3e26 : 0xe8dac6 })
        );
        quill.rotation.x = Math.PI / 2;
        quill.position.copy(this.playerPos).add(new THREE.Vector3(0, 0.45, 0));
        this.scene.add(quill);
        this.projectiles.push({ mesh: quill, pos: quill.position.clone(), vel: dir.multiplyScalar(22), life: 0.9, kind: 'stun' });
      }
    }

    if (
      this.spec.id === 'cat' || this.spec.id === 'fox' || this.spec.id === 'snake' ||
      this.spec.id === 'python' || this.spec.id === 'falcon' || this.spec.id === 'cougar' ||
      this.spec.id === 'hummingbird' || this.spec.id === 'crow' || this.spec.id === 'wolf' ||
      this.spec.id === 'tiger' || this.spec.id === 'cheetah' || this.spec.id === 'shark' ||
      this.spec.id === 'eagle' || this.spec.id === 'alligator' || this.spec.id === 'deer'
    ) {
      const lunge =
        this.spec.id === 'cheetah' ? 19 :
        this.spec.id === 'cougar' || this.spec.id === 'hummingbird' || this.spec.id === 'tiger' || this.spec.id === 'shark' ? 15 :
        11;
      this.playerVel.x += forward.x * lunge;
      this.playerVel.z += forward.z * lunge;
    }

    const stunDur =
      this.spec.id === 'lion' || this.spec.id === 'python' || this.spec.id === 'dragon' || this.spec.id === 'elephant' || this.spec.id === 'bear' || this.spec.id === 'polar_bear' || this.spec.id === 'alligator' ? 6.0 :
      this.spec.id === 'snake' || this.spec.id === 'owl' || this.spec.id === 'bat' || this.spec.id === 'hedgehog' || this.spec.id === 'shark' || this.spec.id === 'wolf' || this.spec.id === 'dolphin' || this.spec.id === 'parrot' ? 5.5 :
      4.2;
    const hitCount = this.npcManager.stunNearby(strikePos, radius, stunDur);
    // Also stun Pet Shelter / Main Adoption Adopters!
    let adopterHits = 0;
    const activeAdopters = this.activeServer === 'city' ? this.cityServer.adopters : this.world.mainAdoptionAdopters;
    for (const ad of activeAdopters) {
      if (Math.hypot(ad.pos.x - strikePos.x, ad.pos.z - strikePos.z) <= radius) {
        ad.stunTimer = Math.max(ad.stunTimer, stunDur);
        adopterHits++;
      }
    }
    const zooAnimalHits = this.activeServer === 'wildlands' ? this.zoo.stunZooAnimals(strikePos, radius, stunDur) : 0;
    if (hitCount + adopterHits + zooAnimalHits > 0) {
      this.stunnedCount += hitCount + adopterHits + zooAnimalHits;
      this.ui.onToast(
        `💥 ${this.spec.attackName}! Stunned ${hitCount + adopterHits + zooAnimalHits} enemy${hitCount + adopterHits + zooAnimalHits > 1 ? ' enemies' : ''}!`,
        'success'
      );
    }

    // Smash open the Reinforced Zoo Inner Gate (2 hits) & Heavy Outer Exit Gate (3 hits),
    // Connected Main-World Pet Adoption Kennel, OR Big City Pet Shelter Kennel!
    if (this.activeServer === 'wildlands') {
      const gateRes = this.zoo.damageGates(this.playerPos, 5.5);
      if (gateRes) {
        const gx = gateRes.which === 'aquarium' ? 84 : 22;
        const gy = gateRes.which === 'aquarium' ? -2.0 : 1.8;
        const gz = gateRes.which === 'aquarium' ? 97 : gateRes.which === 'inner' ? 86 : 52;
        this.spawnParticles(new THREE.Vector3(gx, gy, gz), gateRes.which === 'aquarium' ? 0x6ef7ff : gateRes.which === 'inner' ? 0xb57b3d : 0xffe066, 22, 6);
        if (gateRes.broken) {
          if (gateRes.which === 'aquarium') {
            this.ui.onToast('🔓 BROKE THE OCEAN TUNNEL GATE (2/2 HITS)!! Swim East through the Underwater Water Tunnel straight back to the Ocean!', 'success');
          } else if (gateRes.which === 'inner') {
            this.ui.onToast('🔓 SMASHED THE ZOO HABITAT BARS!! You broke out of your habitat! Avoid other Zoo exhibits & reach the North Exit!', 'success');
          } else {
            this.ui.onToast('🔓 BROKE THE HEAVY OUTER ZOO GATE!! Press Hide (C) above Jump/Fly before walking out past spotlights & guards!', 'success');
          }
        } else {
          const gateLabel =
            gateRes.which === 'aquarium' ? 'Aquarium Ocean-Tunnel Gate' :
            gateRes.which === 'inner' ? 'Zoo habitat bars' :
            'Heavy Outer Security Gate';
          this.ui.onToast(
            `🔨 Hit the ${gateLabel}! (${gateRes.remaining} more hit${gateRes.remaining > 1 ? 's' : ''} to break out!)`,
            'info'
          );
        }
      }
      if (
        !this.world.isMainAdoptionKennelOpen() &&
        Math.hypot(this.playerPos.x - ADOPTION_BOUNDS.kennelGateX, this.playerPos.z - ADOPTION_BOUNDS.kennelGateZ) < 6.5
      ) {
        this.world.setMainAdoptionKennelOpen(true);
        this.spawnParticles(new THREE.Vector3(ADOPTION_BOUNDS.kennelGateX, 1.4, ADOPTION_BOUNDS.kennelGateZ), 0xd99b38, 24, 6);
        this.ui.onToast('🔓 Smashed open the Pet Adoption Kennel! Sprint out the North Main Doors or South Play Park Exit into the Main World!', 'success');
      }
      // 1-HIT BREAKABLE ANIMAL POUND METAL AIR VENT (The ONLY way to escape the Pound -> crawls straight back to the Big Forest!)
      if (
        !this.world.isPoundVentBroken() &&
        Math.hypot(this.playerPos.x - POUND_BOUNDS.ventX, this.playerPos.z - POUND_BOUNDS.ventZ) < 5.6
      ) {
        this.world.setPoundVentBroken(true);
        this.camShake = Math.max(this.camShake, 0.35);
        this.spawnParticles(new THREE.Vector3(POUND_BOUNDS.ventX, 1.35, POUND_BOUNDS.ventZ), 0x8ef5ff, 26, 6.5);
        this.spawnShockwave(new THREE.Vector3(POUND_BOUNDS.ventX, 0.4, POUND_BOUNDS.ventZ), 4.5, 0x6bff9e);
        sound.playVentBreak();
        this.addCombo('Smashed Pound Air Vent!', 1);
        this.ui.onToast('🔓 BROKE THE POUND AIR VENT (1 HIT)!! Crawl West through the metal vent tunnel straight back to the Big Forest!', 'success');
      }
      // REINFORCED 3-HIT RESEARCH LAB AIR VENT #1 (Inside Your Glass Bay -> Opens into the Internal Lab Ventilation Tunnel!)
      if (
        !this.world.isLabVent1Broken() &&
        Math.hypot(this.playerPos.x - LAB_BOUNDS.vent1X, this.playerPos.z - LAB_BOUNDS.vent1Z) < 5.6
      ) {
        this.labVent1Hits++;
        if (this.world.setLabVent1Damage) this.world.setLabVent1Damage(this.labVent1Hits);
        if (this.labVent1Hits < 3) {
          this.camShake = Math.max(this.camShake, 0.22);
          this.spawnParticles(new THREE.Vector3(LAB_BOUNDS.vent1X, 1.4, LAB_BOUNDS.vent1Z), 0x8ef5ff, 14, 4.8);
          sound.playKick();
          this.ui.onToast(
            `🔨 Struck Reinforced Steel Lab Air Vent! (${this.labVent1Hits}/3 hits — ${3 - this.labVent1Hits} more hit${3 - this.labVent1Hits > 1 ? 's' : ''} to pry it open!)`,
            'info'
          );
        } else {
          this.world.setLabVent1Broken(true);
          this.camShake = Math.max(this.camShake, 0.4);
          this.spawnParticles(new THREE.Vector3(LAB_BOUNDS.vent1X, 1.4, LAB_BOUNDS.vent1Z), 0x5ceeff, 28, 6.5);
          this.spawnShockwave(new THREE.Vector3(LAB_BOUNDS.vent1X, 0.45, LAB_BOUNDS.vent1Z), 5.0, 0x26b8ff);
          sound.playVentBreak();
          this.addCombo('Smashed Reinforced Lab Air Vent!', 2);
          this.ui.onToast('🔓 SMASHED OPEN THE LAB AIR VENT (3/3 HITS)!! Crawl East through the Lab Ventilation Tunnel to reach the Exit Vent!', 'success');
        }
      }
      // REINFORCED 2-HIT RESEARCH LAB EXIT VENT #2 (East End of Lab Vent Tunnel -> Blasts Open Straight Outside!)
      if (
        !this.world.isLabVent2Broken() &&
        Math.hypot(this.playerPos.x - LAB_BOUNDS.vent2X, this.playerPos.z - LAB_BOUNDS.vent2Z) < 5.8
      ) {
        this.labVent2Hits++;
        if (this.world.setLabVent2Damage) this.world.setLabVent2Damage(this.labVent2Hits);
        if (this.labVent2Hits < 2) {
          this.camShake = Math.max(this.camShake, 0.24);
          this.spawnParticles(new THREE.Vector3(LAB_BOUNDS.vent2X, 1.4, LAB_BOUNDS.vent2Z), 0xffe066, 16, 5.0);
          sound.playKick();
          this.ui.onToast('🔨 Bent the heavy Lab Exit Grate! (1/2 hits — 1 more hit to blast outside!)', 'info');
        } else {
          this.world.setLabVent2Broken(true);
          this.camShake = Math.max(this.camShake, 0.44);
          this.spawnParticles(new THREE.Vector3(LAB_BOUNDS.vent2X, 1.4, LAB_BOUNDS.vent2Z), 0xffe066, 30, 7.0);
          this.spawnShockwave(new THREE.Vector3(LAB_BOUNDS.vent2X, 0.45, LAB_BOUNDS.vent2Z), 5.5, 0xffe066);
          sound.playVentBreak();
          this.addCombo('Smashed Lab Exit Vent!', 2);
          this.ui.onToast('🔓 SMASHED THE LAB EXIT VENT (2/2 HITS)!! Dash East out of the Research Lab to freedom!', 'success');
        }
      }
    }
    if (this.activeServer === 'city' && !this.cityServer.isKennelOpen() && Math.hypot(this.playerPos.x + 8, this.playerPos.z + 1) < 5.5) {
      this.cityServer.setKennelOpen(true);
      this.spawnParticles(new THREE.Vector3(-8, 1.4, -1), 0xd99b38, 20, 6);
      this.ui.onToast('🔓 Broke open the Pet Shelter Kennel! Sprint past the Adopters out into the Big City!', 'success');
    }

    this.tryCatchPrey(strikePos, radius * 0.72);
  }

  // === HOLD-TO-CHARGE POUNCE WITH 3D LANDING SPOT PREVIEW (Everything EXCEPT water creatures; Hamsters & Otters CAN pounce!) ===
  getPounceParams(chargeRatio = 0) {
    const t = THREE.MathUtils.clamp(chargeRatio, 0, 1);
    const fwd = THREE.MathUtils.lerp(
      Math.max(15.5, this.spec.speed * 1.25),
      Math.max(30.5, this.spec.speed * 2.45),
      t
    );
    const up = THREE.MathUtils.lerp(
      Math.max(7.6, this.spec.jumpForce * 0.78),
      Math.max(12.6, this.spec.jumpForce * 1.18),
      t
    );
    const duration = THREE.MathUtils.lerp(0.52, 0.92, t);
    return { fwd, up, duration, t };
  }

  cancelPounceCharge() {
    if (this.pounceCharging) {
      this.isCrouching = false;
    }
    this.pounceCharging = false;
    this.pounceCharge = 0;
    if (this.pouncePreviewGroup) this.pouncePreviewGroup.visible = false;
  }

  startPounceCharge() {
    if (
      this.mode !== 'playing' ||
      this.pounceCooldown > 0 ||
      this.ragdollTimer > 0 ||
      this.blackoutTimer > 0 ||
      this.momGrabbed ||
      this.labGrabActive ||
      this.momBathMode ||
      this.policeCaptureStage ||
      this.isSleepingInBed
    ) return;
    if (!this.spec.canPounce) {
      this.ui.onToast(`🚫 Water creatures can't pounce! (${this.spec.name} swims instead — land animals, Hamsters & Otters can pounce!)`, 'warn');
      return;
    }
    if (this.isBurrowed || this.isUnderwater) {
      this.ui.onToast('🐾 Surface first before pouncing!', 'info');
      return;
    }
    if (this.pounceCharging) return;
    this.pounceCharging = true;
    this.pounceCharge = 0;
    this.isCrouching = true;
    this.updatePouncePreview(this.getActiveWorld());
  }

  releasePounceCharge() {
    if (!this.pounceCharging) return;
    const ratio = THREE.MathUtils.clamp(this.pounceCharge / this.pounceMaxCharge, 0, 1);
    this.cancelPounceCharge();
    this.triggerPounce(ratio);
  }

  updatePouncePreview(activeWorld) {
    if (!this.pouncePreviewGroup) return;
    if (!this.pounceCharging || this.mode !== 'playing') {
      this.pouncePreviewGroup.visible = false;
      return;
    }
    this.pouncePreviewGroup.visible = true;
    const ratio = THREE.MathUtils.clamp(this.pounceCharge / this.pounceMaxCharge, 0, 1);
    const { fwd, up } = this.getPounceParams(ratio);
    const waterSurface = this.activeServer === 'city' ? 0.55 : WATER_LEVEL;

    // Simulate exact parabolic pounce physics (gravity -28 m/s² + wall collisions!) so you see EXACTLY where you'll land!
    const simPos = new THREE.Vector3(this.playerPos.x, this.playerPos.y + 0.14, this.playerPos.z);
    let vx = Math.sin(this.playerYaw) * fwd;
    let vz = Math.cos(this.playerYaw) * fwd;
    let vy = up;
    const simDt = 0.03;
    const path = [simPos.clone()];
    for (let s = 0; s < 64; s++) {
      vy -= 28 * simDt;
      const preX = simPos.x + vx * simDt;
      const preZ = simPos.z + vz * simDt;
      simPos.set(preX, simPos.y + vy * simDt, preZ);
      activeWorld.resolveCollisions(simPos, 0.58, false);
      // If a solid wall blocked forward motion, damp horizontal flight just like real collision!
      if (Math.hypot(simPos.x - preX, simPos.z - preZ) > 0.08) {
        vx *= 0.15;
        vz *= 0.15;
      }
      const gy = activeWorld.getTerrainHeight(simPos.x, simPos.z);
      const wd = activeWorld.getWaterDepthAt(simPos.x, simPos.z);
      const floorY = wd > 0.15 ? waterSurface - 0.15 : gy;
      if (simPos.y <= floorY && s > 1) {
        simPos.y = floorY;
        path.push(simPos.clone());
        break;
      }
      path.push(simPos.clone());
    }

    // Color shifts smoothly from bright gold -> blazing orange-red as charge reaches 100%!
    const previewColor = new THREE.Color(0xffe066).lerp(new THREE.Color(0xff5226), ratio);
    this.pounceArcMat.color.copy(previewColor);
    this.pounceRingMat.color.copy(previewColor);
    this.pounceDiscMat.color.copy(previewColor);

    const lastIdx = path.length - 1;
    for (let i = 0; i < this.pounceArcDots.length; i++) {
      const f = (i + 1) / (this.pounceArcDots.length + 1);
      const pIdx = Math.min(lastIdx, Math.round(f * lastIdx));
      const pt = path[pIdx];
      this.pounceArcDots[i].position.set(pt.x, pt.y + 0.18, pt.z);
      const dotScale = 0.72 + Math.sin(f * Math.PI) * 0.55 + ratio * 0.25;
      this.pounceArcDots[i].scale.setScalar(dotScale);
    }

    const land = path[lastIdx];
    const pulse = 1 + Math.sin(this.elapsed * 9.5) * 0.1;
    const ringScale = (0.85 + ratio * 0.45) * pulse;
    this.pounceLandingRing.position.set(land.x, land.y + 0.1, land.z);
    this.pounceLandingRing.scale.setScalar(ringScale);
    this.pounceLandingDisc.position.set(land.x, land.y + 0.08, land.z);
    this.pounceLandingDisc.scale.setScalar(ringScale);
    this.pounceLandingPin.position.set(land.x, land.y + 0.95 + Math.sin(this.elapsed * 8.5) * 0.18, land.z);
    this.pounceLandingPin.rotation.y = this.elapsed * 3.5;
  }

  triggerPounce(chargeRatio = 0) {
    if (
      this.mode !== 'playing' ||
      this.pounceCooldown > 0 ||
      this.ragdollTimer > 0 ||
      this.blackoutTimer > 0 ||
      this.momGrabbed ||
      this.labGrabActive ||
      this.momBathMode ||
      this.policeCaptureStage ||
      this.isSleepingInBed
    ) return;
    if (!this.spec.canPounce) {
      this.ui.onToast(`🚫 Water creatures can't pounce! (${this.spec.name} swims instead — land animals, Hamsters & Otters can pounce!)`, 'warn');
      return;
    }
    if (this.isBurrowed || this.isUnderwater) {
      this.ui.onToast('🐾 Surface first before pouncing!', 'info');
      return;
    }
    const { fwd, up, duration, t } = this.getPounceParams(chargeRatio);
    this.pounceCooldown = 1.65;
    this.pounceTimer = duration;
    this.attackAnimTimer = 0.45;
    this.isCrouching = false;
    this.isGrounded = false;
    const forward = new THREE.Vector3(Math.sin(this.playerYaw), 0, Math.cos(this.playerYaw));
    this.playerVel.x = forward.x * fwd;
    this.playerVel.z = forward.z * fwd;
    this.playerVel.y = up;
    this.camShake = Math.max(this.camShake, 0.15 + t * 0.2);
    sound.playAttack();
    this.spawnParticles(this.playerPos, t > 0.65 ? 0xff7838 : 0xffd266, Math.round(16 + t * 14), 5.2 + t * 2.5);
    this.spawnShockwave(this.playerPos, 4.2 + t * 3.2, t > 0.65 ? 0xff6229 : 0xffc845);
    if (t >= 0.6) {
      this.addCombo('Power Charged Pounce!', 1);
      this.completeChallenge('pounce');
    }
  }

  // === WHITE-UNIFORM LAB WORKER GRAB -> HARD STRUGGLE -> DART STAB -> RESEARCH LAB! ===
  startLabGrab(workerCount) {
    if (this.labGrabActive || this.blackoutTimer > 0 || this.ragdollTimer > 0) return;
    this.labGrabActive = true;
    this.labGrabCount = workerCount;
    this.labGrabTimer = 4.6;
    this.labStruggle = 0;
    this.labStabPhase = false;
    this.isCrouching = false;
    this.isFlying = false;
    this.isBurrowed = false;
    this.cancelPounceCharge();
    this.playerVel.set(0, 0, 0);
    this.camShake = Math.max(this.camShake, 0.34);
    sound.playAlarm();
    this.spawnParticles(this.playerPos.clone().add(new THREE.Vector3(0, 0.7, 0)), 0x38bdf8, 18, 4.2);
    this.ui.onToast(
      `🧪 LOCKED IN ${workerCount} LAB WORKER${workerCount > 1 ? 'S\'' : '\'S'} GRASP (NO NETS)! Their hold is SUPER TIGHT — mash JUMP / ATTACK / STRUGGLE furiously to break out!`,
      'warn'
    );
  }

  struggleLabGrab() {
    if (!this.labGrabActive || this.blackoutTimer > 0) return;
    // Really tough to wrench out of their clinical hold! (4 workers = 7%, 2 workers = 9%, 1 worker = 11%, even tighter right before the stab!)
    const baseGain = this.labGrabCount >= 4 ? 7 : this.labGrabCount === 2 ? 9 : 11;
    const gain = this.labStabPhase ? baseGain * 0.82 : baseGain;
    this.labStruggle = Math.min(100, this.labStruggle + gain);
    this.camShake = Math.max(this.camShake, 0.18);
    sound.playKick();
    this.spawnParticles(this.playerPos.clone().add(new THREE.Vector3(0, 0.65, 0)), 0x7ef2ff, 8, 3.8);
    if (this.labStruggle >= 100) {
      this.labGrabActive = false;
      this.labStabPhase = false;
      this.labGrabTimer = 0;
      this.labStruggle = 0;
      this.npcManager.releaseLabGrab(5.5, this.playerPos);
      this.invulnTimer = 2.0;
      this.camShake = Math.max(this.camShake, 0.38);
      this.playerVel.y = 8.5;
      this.isGrounded = false;
      this.spawnShockwave(this.playerPos, 7.5, 0x38bdf8);
      this.spawnParticles(this.playerPos, 0x6bffa8, 22, 5.5);
      sound.playSpecial();
      this.addCombo('Wrenched Free from Lab Grasp!', 3);
      this.ui.onToast('💥 WRENCHED FREE FROM THE LAB SCIENTISTS\' IRON GRIP!! Sprint away before they recover!', 'success');
    }
  }

  triggerLabDartStab() {
    if (this.blackoutTimer > 0) return;
    this.labGrabActive = false;
    this.labStabPhase = false;
    this.npcManager.releaseLabGrab(0);
    this.isBurrowed = false;
    this.isUnderwater = false;
    this.isFlying = false;
    this.isCrouching = false;
    this.cancelPounceCharge();
    this.playerVel.set(0, 0, 0);
    this.camShake = Math.max(this.camShake, 0.42);
    this.ragdollTimer = 3.6;
    this.blackoutTimer = 3.6;
    this.blackoutAction = 'lab';
    sound.playDartStab();
    this.spawnParticles(this.playerPos.clone().add(new THREE.Vector3(0, 0.6, 0)), 0x2df2ff, 26, 5.2);
    this.ui.onBlackout(
      true,
      '💉 STABBED WITH A LAB TRANQUILIZER DART!',
      'The white-uniform lab workers sedated you... Waking up inside the Big White & Blue Bio-Research Lab...',
      true
    );
  }

  // === TIME FREEZE (ONLY the Syrian Hamster can Freeze Time!) ===
  triggerTimeStop() {
    if (this.mode !== 'playing' || this.ragdollTimer > 0 || this.blackoutTimer > 0) return;
    if (!this.spec.canFreezeTime) {
      this.ui.onToast(`🚫 Only the Syrian Hamster can Freeze Time! (${this.spec.name} cannot freeze time)`, 'warn');
      return;
    }
    if (this.hamsterPowerCooldown > 0) return;

    this.timeStopTimer = 7.0;
    this.hamsterPowerCooldown = 2.5;
    sound.playSpecial();
    this.spawnShockwave(this.playerPos, 30, 0x6ef7ff);
    this.ui.onToast(`⏱️ TIME FROZEN (7s)!! Cosmic Syrian Hamster stopped the whole world!`, 'success');
  }

  triggerHamsterFire() {
    if (this.mode !== 'playing' || !this.spec.isCosmicHamster || this.hamsterPowerCooldown > 0 || this.ragdollTimer > 0 || this.blackoutTimer > 0 || this.momGrabbed) return;
    this.hamsterPowerCooldown = 0.8;
    this.attackAnimTimer = 0.45;
    sound.playAttack();
    for (let i = -2; i <= 2; i++) {
      const spread = this.playerYaw + i * 0.1;
      const dir = new THREE.Vector3(Math.sin(spread), 0.02, Math.cos(spread)).normalize();
      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.32, 10, 8),
        new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xff4c1a : 0xffd23f })
      );
      orb.position.copy(this.playerPos).add(new THREE.Vector3(0, 0.55, 0));
      this.scene.add(orb);
      this.projectiles.push({ mesh: orb, pos: orb.position.clone(), vel: dir.multiplyScalar(28), life: 1.7, kind: 'fire' });
    }
    if (this.activeServer === 'city' && !this.cityServer.isKennelOpen() && Math.hypot(this.playerPos.x + 8, this.playerPos.z + 1) < 8) {
      this.cityServer.setKennelOpen(true);
    }
    if (this.activeServer === 'wildlands' && !this.zoo.isEnclosureGateOpen() && Math.hypot(this.playerPos.x - 29, this.playerPos.z - 64) < 8) {
      this.zoo.setEnclosureGateOpen(true);
    }
    this.spawnParticles(this.playerPos, 0xff621f, 18, 5);
    this.ui.onToast('🔥 HAMSTER FIRE BREATH! Scorching blazing fireballs!', 'success');
  }

  triggerHamsterWater() {
    if (this.mode !== 'playing' || !this.spec.isCosmicHamster || this.hamsterPowerCooldown > 0) return;
    this.hamsterPowerCooldown = 0.8;
    this.attackAnimTimer = 0.45;
    sound.playSplash();
    for (let i = -2; i <= 2; i++) {
      const spread = this.playerYaw + i * 0.09;
      const dir = new THREE.Vector3(Math.sin(spread), 0.03, Math.cos(spread)).normalize();
      const jet = new THREE.Mesh(
        new THREE.SphereGeometry(0.3, 10, 8),
        new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0x26b8eb : 0x8ef5ff })
      );
      jet.position.copy(this.playerPos).add(new THREE.Vector3(0, 0.55, 0));
      this.scene.add(jet);
      this.projectiles.push({ mesh: jet, pos: jet.position.clone(), vel: dir.multiplyScalar(30), life: 1.5, kind: 'water' });
    }
    this.spawnShockwave(this.playerPos, 9.5, 0x45e2ff);
    this.npcManager.stunNearby(this.playerPos, 9.5, 5.0);
    this.ui.onToast('💧 HAMSTER WATER BREATH! High-pressure hydro torrent!', 'info');
  }

  triggerHamsterFreeze() {
    if (this.mode !== 'playing' || !this.spec.isCosmicHamster || this.hamsterPowerCooldown > 0) return;
    this.hamsterPowerCooldown = 1.2;
    this.attackAnimTimer = 0.45;
    sound.playSpecial();
    this.spawnShockwave(this.playerPos, 16, 0x9cf6ff);
    this.spawnParticles(this.playerPos, 0xb8f9ff, 26, 6);
    const frozenCount = this.npcManager.freezeNearby(this.playerPos, 16, 8.5);
    let frozenAdopters = 0;
    if (this.activeServer === 'city') {
      for (const ad of this.cityServer.adopters) {
        if (Math.hypot(ad.pos.x - this.playerPos.x, ad.pos.z - this.playerPos.z) <= 16) {
          ad.iceTimer = 8.5;
          if (!ad.iceMesh) {
            const cube = new THREE.Mesh(
              new THREE.BoxGeometry(1.3, 2.5, 1.3),
              new THREE.MeshPhysicalMaterial({ color: 0x8cf2ff, transparent: true, opacity: 0.55, roughness: 0.1 })
            );
            cube.position.y = 1.25;
            ad.rig.root.add(cube);
            ad.iceMesh = cube;
          }
          frozenAdopters++;
        }
      }
    }
    // Also shoot ice crystals forward!
    for (let i = -1; i <= 1; i++) {
      const spread = this.playerYaw + i * 0.14;
      const dir = new THREE.Vector3(Math.sin(spread), 0.02, Math.cos(spread)).normalize();
      const shard = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.32, 0),
        new THREE.MeshBasicMaterial({ color: 0x9ef8ff })
      );
      shard.position.copy(this.playerPos).add(new THREE.Vector3(0, 0.55, 0));
      this.scene.add(shard);
      this.projectiles.push({ mesh: shard, pos: shard.position.clone(), vel: dir.multiplyScalar(28), life: 1.6, kind: 'ice' });
    }
    this.ui.onToast(`❄️ HAMSTER ICE FREEZE! Froze ${frozenCount + frozenAdopters} target${frozenCount + frozenAdopters === 1 ? '' : 's'} in solid 3D ice!`, 'success');
  }

  tryCatchPrey(center, radius) {
    const list = this.activeServer === 'city' ? this.cityServer.cityPrey : this.zoo.preyList;
    for (const p of list) {
      if (!p.alive) continue;
      if (Math.hypot(p.pos.x - center.x, p.pos.z - center.z) < radius) {
        p.alive = false;
        p.mesh.visible = false;
        p.respawnTimer = 22;
        this.preyCaught++;
        this.speedBoostTimer = Math.max(this.speedBoostTimer, 3.5);
        if (this.hearts < this.maxHearts) {
          this.hearts++;
        }
        sound.playPreyCatch();
        this.spawnParticles(p.pos, 0x9bff75, 14, 4);
        this.addCombo('Caught 3D Prey!', 1);
        this.completeChallenge('prey');
        this.ui.onToast(`🍖 Caught a 3D ${p.kind}! +Speed Boost & Heart restored!`, 'success');
        break;
      }
    }
  }

  triggerSpecial() {
    if (this.mode !== 'playing' || this.specialCooldown > 0 || this.ragdollTimer > 0 || this.blackoutTimer > 0) return;
    if (this.momGrabbed) {
      this.ui.onToast(this.spec.canFreezeTime ? '👩 Mom has you tight! Only Freeze Time (T) can break free!' : '👩 Mom grabbed you! You cannot get out!', 'warn');
      return;
    }

    if (this.spec.id === 'otter') {
      const depth = this.getActiveWorld().getWaterDepthAt(this.playerPos.x, this.playerPos.z);
      if (depth > 0.25 || this.isUnderwater) {
        this.toggleUnderwaterDive();
        this.specialCooldown = this.spec.specialCooldown;
        return;
      }
      this.specialCooldown = 3.2;
      this.specialActiveTimer = 2.5;
      this.speedBoostTimer = 2.5;
      sound.playSpecial();
      this.spawnParticles(this.playerPos, 0x5be4ff, 14, 4);
      this.ui.onToast('🦦 Otter Aqua-Dash! Head East to the Ocean or SW Oasis to Dive Underwater!', 'info');
      return;
    }

    this.specialCooldown = this.spec.specialCooldown;
    sound.playSpecial();

    const forward = new THREE.Vector3(Math.sin(this.playerYaw), 0, Math.cos(this.playerYaw));

    switch (this.spec.id) {
      case 'seal':
        this.specialActiveTimer = 3.4;
        this.speedBoostTimer = 3.4;
        this.playerVel.x = forward.x * 22;
        this.playerVel.z = forward.z * 22;
        this.spawnParticles(this.playerPos, 0xc7ecff, 18, 5);
        this.ui.onToast('🦭 Belly Hydro-Slide! Blasting forward!', 'info');
        break;
      case 'snake':
      case 'python':
        this.specialActiveTimer = 3.8;
        this.speedBoostTimer = 3.8;
        this.playerVel.x = forward.x * 22;
        this.playerVel.z = forward.z * 22;
        this.spawnParticles(this.playerPos, this.spec.id === 'python' ? 0xd9a845 : 0x45f278, 16, 4.5);
        this.ui.onToast(`🐍 ${this.spec.specialName}! Blazing slither speed on land & underwater!`, 'info');
        break;
      case 'red_panda':
        this.isGrounded = false;
        this.playerVel.y = 16.8;
        this.playerVel.x += forward.x * 11;
        this.playerVel.z += forward.z * 11;
        this.spawnParticles(this.playerPos, 0xf27d3b, 16, 5);
        this.ui.onToast('🦝 Canopy Vault! Soaring right over fences & guards!', 'info');
        break;
      case 'cat':
        this.specialActiveTimer = 6.0;
        this.spawnParticles(this.playerPos, 0x99f26b, 12, 3);
        this.ui.onToast('🐈 Shadow Prowl active (6s)! Owners, Zookeepers & Hunters barely notice you.', 'info');
        break;
      case 'dog':
        this.specialActiveTimer = 5.5;
        this.speedBoostTimer = 5.5;
        this.updateDogScentTrail();
        this.spawnParticles(this.playerPos, 0xffd24a, 18, 5);
        this.ui.onToast('🐕 Scent Sprint! Follow the golden trail toward the nearest Escape Token!', 'info');
        break;
      case 'hamster':
        this.specialActiveTimer = 4.5;
        this.speedBoostTimer = 4.5;
        this.spawnParticles(this.playerPos, 0xf5c87a, 16, 4.5);
        this.ui.onToast('🐹 Cosmic Turbo Fur-Ball! Try Space to FLY, V to Swim Underwater, or T/1/2/3 Super-Powers!', 'info');
        break;
      case 'hedgehog':
        this.specialActiveTimer = 4.2;
        this.speedBoostTimer = 4.2;
        this.playerVel.x = forward.x * 26;
        this.playerVel.z = forward.z * 26;
        this.spawnShockwave(this.playerPos, 6.5, 0xd9b382);
        this.spawnParticles(this.playerPos, 0xe8dac6, 20, 6);
        this.npcManager.stunNearby(this.playerPos, 6.5, 4.5);
        this.ui.onToast('🦔 SUPERSONIC SPIN-DASH! Blazing spiny hedgehog roll!', 'success');
        break;
      case 'falcon':
        this.isFlying = true;
        this.isGrounded = false;
        this.playerVel.y = Math.max(this.playerVel.y, 12.5);
        this.playerVel.x += forward.x * 22;
        this.playerVel.z += forward.z * 22;
        this.speedBoostTimer = 3.0;
        this.spawnParticles(this.playerPos, 0xa8dcff, 18, 6);
        this.ui.onToast('🦅 Skyward Jet-Gust! Hold Space to fly even higher!', 'info');
        break;
      case 'owl':
        this.specialActiveTimer = 6.0;
        this.isFlying = true;
        this.isGrounded = false;
        this.playerVel.y = Math.max(this.playerVel.y, 9.5);
        this.spawnParticles(this.playerPos, 0xe8e0ff, 16, 4);
        this.ui.onToast('🦉 Silent Night Glide (6s)! Pursuers slowed & stealth boosted!', 'info');
        break;
      case 'dragon':
        this.isFlying = true;
        this.isGrounded = false;
        this.specialActiveTimer = 4.0;
        this.speedBoostTimer = 4.0;
        this.playerVel.y = Math.max(this.playerVel.y, 14.5);
        this.playerVel.x += forward.x * 24;
        this.playerVel.z += forward.z * 24;
        this.spawnShockwave(this.playerPos, 10, 0xff5a1f);
        this.spawnParticles(this.playerPos, 0xffb830, 26, 7);
        this.npcManager.stunNearby(this.playerPos, 10, 5.0);
        this.ui.onToast('🐉 Inferno Sky Roar! Soaring skyward in a blazing firestorm!', 'success');
        break;
      case 'bat':
        this.isFlying = true;
        this.isGrounded = false;
        this.specialActiveTimer = 6.0;
        this.speedBoostTimer = 4.0;
        this.playerVel.y = Math.max(this.playerVel.y, 10.5);
        this.playerVel.x += forward.x * 16;
        this.playerVel.z += forward.z * 16;
        this.spawnParticles(this.playerPos, 0x9b6bff, 18, 5);
        this.ui.onToast('🦇 Midnight Swoop (6s)! Silent night stealth flight active!', 'info');
        break;
      case 'hummingbird':
        this.isFlying = true;
        this.isGrounded = false;
        this.speedBoostTimer = 3.0;
        this.playerVel.y = Math.max(this.playerVel.y, 9.0);
        this.playerVel.x = forward.x * 28;
        this.playerVel.z = forward.z * 28;
        this.spawnParticles(this.playerPos, 0x2df5a8, 18, 6);
        this.ui.onToast('🐦 Hyper-Hover Zip! Blur-speed aerial dash!', 'info');
        break;
      case 'crow':
        this.isFlying = true;
        this.isGrounded = false;
        this.speedBoostTimer = 3.5;
        this.playerVel.y = Math.max(this.playerVel.y, 11.5);
        this.playerVel.x += forward.x * 22;
        this.playerVel.z += forward.z * 22;
        this.spawnShockwave(this.playerPos, 8, 0x5c6f82);
        this.spawnParticles(this.playerPos, 0x2d3748, 18, 5.5);
        this.npcManager.stunNearby(this.playerPos, 8, 3.5);
        this.ui.onToast('🐦‍⬛ Shadow Flock Dive! Confused nearby guards & rocketed skyward!', 'info');
        break;
      case 'cougar':
        this.isGrounded = false;
        this.playerVel.y = 18.2;
        this.playerVel.x += forward.x * 18;
        this.playerVel.z += forward.z * 18;
        this.speedBoostTimer = 3.2;
        this.spawnParticles(this.playerPos, 0xd9a166, 18, 5.5);
        this.ui.onToast('🐆 Mountain Ambush Leap! Clearing fences & zoo walls in one bound!', 'info');
        break;
      case 'lion':
        this.specialActiveTimer = 4.5;
        this.speedBoostTimer = 4.5;
        this.playerVel.x = forward.x * 24;
        this.playerVel.z = forward.z * 24;
        this.spawnShockwave(this.playerPos, 9, 0xffcf3d);
        this.spawnParticles(this.playerPos, 0xffcf3d, 22, 6);
        this.npcManager.stunNearby(this.playerPos, 9, 4.5);
        this.ui.onToast('🦁 Savanna Charge! Unstoppable royal stampede!', 'success');
        break;
      case 'fox':
        this.specialActiveTimer = 5.5;
        this.speedBoostTimer = 4.0;
        this.spawnFoxDecoy();
        this.ui.onToast('🦊 Phantom Decoy deployed! Pursuers are lured to your illusion!', 'info');
        break;
      case 'rabbit':
        this.isGrounded = false;
        this.playerVel.y = 18.5;
        this.playerVel.x += forward.x * 14;
        this.playerVel.z += forward.z * 14;
        this.speedBoostTimer = 3.2;
        this.spawnParticles(this.playerPos, 0xffffff, 18, 5);
        this.ui.onToast('🐇 Super Zig-Zag Hop! Massive vertical bound!', 'info');
        break;
      case 'wolf':
        this.specialActiveTimer = 4.5;
        this.speedBoostTimer = 4.5;
        this.spawnShockwave(this.playerPos, 11, 0x9ec5ff);
        this.spawnParticles(this.playerPos, 0xc7e0ff, 22, 5.5);
        this.npcManager.stunNearby(this.playerPos, 11, 5.0);
        this.ui.onToast('🐺 Moonlight Pack Howl! Nearby enemies frozen & wolf speed surged!', 'success');
        break;
      case 'tiger':
        this.specialActiveTimer = 4.2;
        this.speedBoostTimer = 4.2;
        this.isGrounded = false;
        this.playerVel.y = 15.5;
        this.playerVel.x = forward.x * 26;
        this.playerVel.z = forward.z * 26;
        this.spawnParticles(this.playerPos, 0xff8c24, 22, 6);
        this.ui.onToast('🐅 Jungle Ambush Dash! Blazing tiger strike!', 'success');
        break;
      case 'cheetah':
        this.specialActiveTimer = 5.0;
        this.speedBoostTimer = 5.0;
        this.playerVel.x = forward.x * 36;
        this.playerVel.z = forward.z * 36;
        this.spawnParticles(this.playerPos, 0xffe066, 24, 7);
        this.ui.onToast('🐆 MACH-SPEED SPRINT! Fastest animal on the 10x platform!', 'success');
        break;
      case 'bear':
      case 'polar_bear':
        this.specialActiveTimer = 4.5;
        this.speedBoostTimer = 4.5;
        this.playerVel.x = forward.x * 24;
        this.playerVel.z = forward.z * 24;
        this.spawnShockwave(this.playerPos, 10.5, this.spec.id === 'polar_bear' ? 0x9ef8ff : 0x9c6538);
        this.spawnParticles(this.playerPos, this.spec.id === 'polar_bear' ? 0xdcf7ff : 0x80502c, 24, 6);
        this.npcManager.stunNearby(this.playerPos, 10.5, 5.5);
        this.ui.onToast(`${this.spec.icon} ${this.spec.specialName}! Unstoppable heavy charge!`, 'success');
        break;
      case 'panda':
        this.specialActiveTimer = 4.2;
        this.speedBoostTimer = 4.2;
        this.playerVel.x = forward.x * 26;
        this.playerVel.z = forward.z * 26;
        this.spawnShockwave(this.playerPos, 7.5, 0xffffff);
        this.spawnParticles(this.playerPos, 0x63f5be, 20, 6);
        this.npcManager.stunNearby(this.playerPos, 7.5, 4.8);
        this.ui.onToast('🐼 ROLLING PANDA TUMBLE! Bouncing through danger!', 'success');
        break;
      case 'elephant':
        this.specialActiveTimer = 4.8;
        this.speedBoostTimer = 4.8;
        this.playerVel.x = forward.x * 22;
        this.playerVel.z = forward.z * 22;
        this.spawnShockwave(this.playerPos, 14, 0xd9e0e8);
        this.spawnParticles(this.playerPos, 0xf5f0e0, 28, 7);
        this.npcManager.stunNearby(this.playerPos, 14, 6.0);
        this.ui.onToast('🐘 IVORY STAMPEDE! Massive earthquake shockwave stunned every guard!', 'success');
        break;
      case 'giraffe':
      case 'zebra':
      case 'deer':
        this.specialActiveTimer = 4.5;
        this.speedBoostTimer = 4.5;
        this.isGrounded = false;
        this.playerVel.y = this.spec.id === 'deer' ? 17.5 : 14.2;
        this.playerVel.x = forward.x * 29;
        this.playerVel.z = forward.z * 29;
        this.spawnParticles(this.playerPos, 0xffe49e, 20, 6);
        this.ui.onToast(`${this.spec.icon} ${this.spec.specialName}! Blazing savanna stride!`, 'success');
        break;
      case 'kangaroo':
        this.isGrounded = false;
        this.playerVel.y = 22.0;
        this.playerVel.x += forward.x * 20;
        this.playerVel.z += forward.z * 20;
        this.speedBoostTimer = 3.5;
        this.spawnParticles(this.playerPos, 0xe88b55, 22, 6);
        this.ui.onToast('🦘 MEGA OUTBACK BOUND! Soaring straight over houses & Zoo walls!', 'success');
        break;
      case 'alligator':
      case 'dolphin':
      case 'shark':
      case 'penguin':
      case 'turtle':
        this.specialActiveTimer = 4.2;
        this.speedBoostTimer = 4.2;
        if (this.spec.id === 'dolphin') {
          this.isGrounded = false;
          this.playerVel.y = 15.5;
        }
        this.playerVel.x = forward.x * 27;
        this.playerVel.z = forward.z * 27;
        this.spawnShockwave(this.playerPos, 8.5, 0x4ae6ff);
        this.spawnParticles(this.playerPos, 0x8ef5ff, 22, 6);
        this.npcManager.stunNearby(this.playerPos, 8.5, 4.5);
        this.ui.onToast(`${this.spec.icon} ${this.spec.specialName}! Blasting across land & all 5 Ocean Biomes!`, 'success');
        break;
      case 'eagle':
      case 'parrot':
        this.isFlying = true;
        this.isGrounded = false;
        this.specialActiveTimer = 4.2;
        this.speedBoostTimer = 4.2;
        this.playerVel.y = Math.max(this.playerVel.y, 14.5);
        this.playerVel.x += forward.x * 26;
        this.playerVel.z += forward.z * 26;
        this.spawnShockwave(this.playerPos, 9, this.spec.id === 'eagle' ? 0xffd24a : 0xff4c5b);
        this.spawnParticles(this.playerPos, this.spec.id === 'eagle' ? 0xffe680 : 0x42b4ff, 22, 6);
        this.npcManager.stunNearby(this.playerPos, 9, 4.8);
        this.ui.onToast(`${this.spec.icon} ${this.spec.specialName}! Soaring high above the 10x platform!`, 'success');
        break;
      default: {
        // Universal species-tuned Special for all 50 expanded animals!
        const fxCol = new THREE.Color(this.spec.accent || '#63f5be').getHex();
        this.specialActiveTimer = 4.2;
        this.speedBoostTimer = 4.2;
        if (this.spec.canFly) {
          this.isFlying = true;
          this.isGrounded = false;
          this.playerVel.y = Math.max(this.playerVel.y, 14.0);
          this.playerVel.x += forward.x * 25;
          this.playerVel.z += forward.z * 25;
        } else if (this.spec.canDiveUnderwater) {
          this.playerVel.x = forward.x * 28;
          this.playerVel.z = forward.z * 28;
          if (!this.isUnderwater) {
            this.isGrounded = false;
            this.playerVel.y = 11.5;
          }
        } else {
          this.isGrounded = false;
          this.playerVel.y = Math.max(12.5, this.spec.jumpForce * 1.15);
          this.playerVel.x = forward.x * 25;
          this.playerVel.z = forward.z * 25;
        }
        this.spawnShockwave(this.playerPos, 9.0, fxCol);
        this.spawnParticles(this.playerPos, fxCol, 22, 6);
        this.npcManager.stunNearby(this.playerPos, 9.0, 4.8);
        this.ui.onToast(`${this.spec.icon} ${this.spec.specialName}! Unstoppable ${this.spec.name} power!`, 'success');
        break;
      }
    }
  }

  /**
   * Stealth Crouch — press C or the Crouch button to duck low so Zookeepers, Owners & Hunters won't notice you!
   */
  toggleCrouch(forceOff = false) {
    if (this.mode !== 'playing' || this.ragdollTimer > 0 || this.blackoutTimer > 0 || this.momGrabbed) return;
    if (this.isCrouching || forceOff) {
      if (!this.isCrouching) return;
      this.isCrouching = false;
      if (!forceOff) this.ui.onToast('🐾 Stood back up! Spotlights & guards can see you again.', 'info');
      return;
    }
    if (this.isBurrowed || this.isUnderwater || this.isFlying) {
      this.ui.onToast('⬇️ Crouch works on the ground — land or surface first!', 'info');
      return;
    }
    this.isCrouching = true;
    this.ui.onToast('🤫 Crouching low! Spotlights, Zookeepers, Owners & Hunters won\'t see or capture you!', 'success');
  }

  /**
   * Burrow underground — ONLY land animals can burrow! Stay underground as long as you want!
   */
  toggleBurrow(forceSurface = false) {
    if (this.mode !== 'playing' || this.ragdollTimer > 0 || this.blackoutTimer > 0 || this.momGrabbed) return;

    const activeWorld = this.getActiveWorld();

    if (this.isBurrowed || forceSurface) {
      if (!this.isBurrowed) return;
      this.isBurrowed = false;
      const gy = activeWorld.getTerrainHeight(this.playerPos.x, this.playerPos.z);
      this.playerPos.y = Math.max(gy, WATER_LEVEL + 0.1) + 0.2;
      this.playerVel.y = 7.5;
      if (this.activeServer === 'wildlands') this.world.spawnBurrowMound(this.playerPos.x, this.playerPos.z);
      this.spawnParticles(this.playerPos, 0x6e4b30, 22, 5.5);
      sound.playBurrow(false);
      const startled = this.npcManager.stunNearby(this.playerPos, 4.2, 3.0);
      if (startled > 0) {
        this.ui.onToast('🐾 Popped out of the earth & startled a nearby guard!', 'success');
      } else {
        this.ui.onToast('🌿 Surfaced back above ground!', 'info');
      }
      return;
    }

    if (!this.spec.canBurrow) {
      this.ui.onToast(`🚫 Only land animals can burrow underground! (${this.spec.name} cannot burrow)`, 'warn');
      return;
    }

    if (this.activeServer === 'wildlands' && isInsideLab(this.playerPos.x, this.playerPos.z)) {
      this.ui.onToast('🧬 Reinforced steel Lab floor! Break the North Air Vent (Attack / F) and crawl through the Lab Tunnel to escape!', 'warn');
      return;
    }

    if (this.activeServer === 'wildlands' && isInsideEnclosure(this.playerPos.x, this.playerPos.z) && !this.zoo.isEnclosureGateOpen()) {
      this.ui.onToast('🔒 Solid Zoo habitat floor! Hit the metal BARS (Attack / F) to break out of your habitat!', 'warn');
      return;
    }

    if (this.isUnderwater || activeWorld.getWaterDepthAt(this.playerPos.x, this.playerPos.z) > 0.2) {
      this.ui.onToast('🌊 You need solid ground (soil/grass/sand/snow) to burrow!', 'warn');
      return;
    }

    if (!this.isGrounded && this.playerPos.y > activeWorld.getTerrainHeight(this.playerPos.x, this.playerPos.z) + 1.5) {
      this.ui.onToast('⬇️ Land on the ground first to burrow underground!', 'warn');
      return;
    }

    this.isBurrowed = true;
    this.isFlying = false;
    this.isCrouching = false;
    if (this.activeServer === 'wildlands') this.world.spawnBurrowMound(this.playerPos.x, this.playerPos.z);
    this.spawnParticles(this.playerPos, 0x5c3d24, 24, 5.5);
    this.playerPos.y = activeWorld.getTerrainHeight(this.playerPos.x, this.playerPos.z) - 2.6;
    sound.playBurrow(true);
    this.ui.onToast('🕳️ Burrowed underground! Stay under as long as you want — invisible to owners, hunters, darts & spotlights!', 'success');
  }

  /**
   * Underwater Diving — ONLY aquatic animals + Cosmic Hamster + Dragon!
   */
  toggleUnderwaterDive() {
    if (this.mode !== 'playing' || this.ragdollTimer > 0 || this.blackoutTimer > 0 || this.momGrabbed) return;

    if (!this.spec.canDiveUnderwater) {
      this.ui.onToast(`🚫 Only aquatic animals, Dragon & Cosmic Hamster can go underwater!`, 'warn');
      return;
    }

    if (this.isBurrowed) {
      this.ui.onToast('🕳️ Surface from your burrow first before swimming!', 'warn');
      return;
    }

    const activeWorld = this.getActiveWorld();
    const depth = activeWorld.getWaterDepthAt(this.playerPos.x, this.playerPos.z);
    if (this.isUnderwater) {
      if (!this.divePadOpen) {
        this.divePadOpen = true;
        this.ui.onToast('🌊 Dive controls active! Press Down to dive deeper and Up to swim up in the water!', 'info');
        return;
      }
      if (this.spec.diesOnLand) {
        // Pure sea animals toggle the dive depth pad cleanly without launching out onto dry land
        this.divePadOpen = false;
        this.holdFlyUp = false;
        this.holdFlyDown = false;
        return;
      }
      this.exitUnderwater();
      return;
    }

    if (depth < 0.25) {
      this.ui.onToast('🌊 Wade into the Ocean (East), Desert Oasis (SW), or City Fountain first to dive underwater!', 'info');
      return;
    }

    this.isUnderwater = true;
    this.divePadOpen = true;
    this.isCrouching = false;
    this.beachedTimer = 0;
    this.playerPos.y = Math.max(activeWorld.getTerrainHeight(this.playerPos.x, this.playerPos.z) + 0.4, WATER_LEVEL - 2.2);
    this.spawnParticles(this.playerPos, 0x7af4ff, 22, 5);
    sound.playSplash();
    this.ui.onToast(`🌊 Diving underwater as ${this.spec.name}! Use the Down & Up buttons to swim deeper or rise up in the water!`, 'success');
  }

  exitUnderwater() {
    this.isUnderwater = false;
    this.divePadOpen = false;
    this.holdFlyUp = false;
    this.holdFlyDown = false;
    this.playerPos.y = (this.activeServer === 'city' ? 0.6 : WATER_LEVEL) + 0.35;
    this.playerVel.y = 6.5;
    sound.playSplash();
    this.spawnParticles(this.playerPos, 0xb8f8ff, 18, 5);
  }

  breakOutOfMomGrab() {
    if (!this.momGrabbed) return;
    if (this.momRef) this.momRef.grabCooldown = 3.5;
    this.momGrabbed = false;
    this.momRef = null;
    this.invulnTimer = 2.6;
    this.isGrounded = false;
    const forward = new THREE.Vector3(Math.sin(this.playerYaw), 0, Math.cos(this.playerYaw));
    this.playerVel.set(forward.x * 11, Math.max(12.5, this.spec.jumpForce * 1.15), forward.z * 11);
    sound.playSpecial();
    this.spawnParticles(this.playerPos, 0x63f5be, 18, 5);
    this.ui.onToast('🦘 JUMPED OUT OF MOM\'S GRAB! Run free!', 'success');
  }

  toggleFlyControls() {
    if (this.mode !== 'playing' || this.ragdollTimer > 0 || this.blackoutTimer > 0 || this.policeCaptureStage) return;
    if (this.isSleepingInBed || this.momBathMode || this.momGrabbed) {
      this.triggerJump();
      return;
    }
    if (!this.spec.canFly) {
      this.triggerJump();
      return;
    }
    if (!this.flyPadOpen) {
      this.flyPadOpen = true;
      this.isFlying = true;
      this.isGrounded = false;
      this.isCrouching = false;
      this.playerVel.y = Math.max(this.playerVel.y, 9.5);
      this.ui.onToast('🪽 Flight active! Press Up to fly up and Down to fly down!', 'info');
    } else {
      this.flyPadOpen = false;
      this.holdFlyUp = false;
      this.holdFlyDown = false;
    }
  }

  flyUpStep() {
    if (this.mode !== 'playing' || this.ragdollTimer > 0 || this.blackoutTimer > 0 || this.policeCaptureStage) return;
    const activeWorld = this.getActiveWorld();
    const depth = activeWorld.getWaterDepthAt(this.playerPos.x, this.playerPos.z);
    if (this.isUnderwater || (this.spec.canDiveUnderwater && depth > 0.25)) {
      const gy = activeWorld.getTerrainHeight(this.playerPos.x, this.playerPos.z);
      // If already near/at the water surface and pressing Up -> JUMP right out of the water!
      if (!this.isUnderwater || this.playerPos.y >= WATER_LEVEL - 0.62) {
        this.isUnderwater = false;
        this.isGrounded = false;
        this.playerPos.y = Math.max(this.playerPos.y, WATER_LEVEL + 0.12);
        this.playerVel.y = Math.max(9.6, this.spec.jumpForce * 0.96);
        sound.playSplash();
        this.spawnParticles(this.playerPos, 0x7ef2ff, 14, 4.8);
      } else {
        this.playerPos.y = THREE.MathUtils.clamp(this.playerPos.y + 0.72, gy + 0.55, WATER_LEVEL - 0.45);
      }
      return;
    }
    if (!this.spec.canFly) return;
    this.flyPadOpen = true;
    this.isFlying = true;
    this.isGrounded = false;
    this.isCrouching = false;
    this.playerVel.y = Math.max(this.playerVel.y, 10.5);
  }

  flyDownStep() {
    if (this.mode !== 'playing' || this.ragdollTimer > 0 || this.blackoutTimer > 0 || this.policeCaptureStage) return;
    const activeWorld = this.getActiveWorld();
    const depth = activeWorld.getWaterDepthAt(this.playerPos.x, this.playerPos.z);
    // Pressing Down while touching water dives underwater! Pressing Down underwater swims deeper!
    if (this.spec.canDiveUnderwater && (this.isUnderwater || depth > 0.25)) {
      const gy = activeWorld.getTerrainHeight(this.playerPos.x, this.playerPos.z);
      if (!this.isUnderwater) {
        this.isUnderwater = true;
        this.isFlying = false;
        this.isBurrowed = false;
        this.isCrouching = false;
        this.playerVel.set(0, 0, 0);
        this.playerPos.y = Math.max(gy + 0.55, WATER_LEVEL - 1.15);
        sound.playSplash();
        this.spawnParticles(this.playerPos, 0x62e8ff, 14, 4.2);
      } else {
        this.playerPos.y = THREE.MathUtils.clamp(this.playerPos.y - 0.72, gy + 0.55, WATER_LEVEL - 0.45);
      }
      return;
    }
    if (!this.spec.canFly) return;
    this.isFlying = true;
    this.playerVel.y = Math.min(this.playerVel.y, -10.5);
  }

  triggerJump() {
    if (this.mode !== 'playing' || this.ragdollTimer > 0 || this.blackoutTimer > 0 || this.policeCaptureStage) return;
    // The ONLY way to get out of your Pet Bed is to JUMP!
    if (this.isSleepingInBed) {
      this.isSleepingInBed = false;
      this.bedExitCooldown = 3.8;
      this.isGrounded = false;
      this.playerVel.set(Math.sin(this.playerYaw) * 5.5, Math.max(8.8, this.spec.jumpForce * 0.9), Math.cos(this.playerYaw) * 5.5);
      sound.playSpecial();
      this.spawnParticles(this.playerPos, 0xfff0a8, 14, 4.0);
      this.ui.onToast('☀️ Jumped right out of your bed! Feeling rested!', 'success');
      return;
    }
    // Hop right out of Mom's Bath anytime you press Jump!
    if (this.momBathMode) {
      this.momBathMode = null;
      this.momGrabbed = false;
      this.momRef = null;
      this.npcManager.cancelMomBath();
      this.playerPos.set(HOUSE_BATHTUB_POS.x, 0.55, HOUSE_BATHTUB_POS.z + 2.5);
      this.isGrounded = false;
      this.playerVel.set(0, Math.max(9.2, this.spec.jumpForce * 0.92), 6.5);
      sound.playSplash();
      this.spawnParticles(this.playerPos, 0x8ef7ff, 18, 5.2);
      this.ui.onToast('💦 Hopped right out of the bath in a shower of soap bubbles!', 'info');
      return;
    }
    if (this.momGrabbed) {
      this.breakOutOfMomGrab();
      return;
    }
    if (this.spec.canFly) {
      this.isFlying = true;
      this.flyPadOpen = true;
      this.isGrounded = false;
      this.playerVel.y = Math.max(this.playerVel.y, 9.5);
      return;
    }
    if (this.isGrounded && !this.isBurrowed && !this.isUnderwater) {
      this.playerVel.y = this.spec.jumpForce * (this.spec.id === 'cat' && this.specialActiveTimer > 0 ? 1.25 : 1.0);
      this.isGrounded = false;
    }
  }

  buildOrHatchNest() {
    if (this.mode !== 'playing' || this.ragdollTimer > 0 || this.blackoutTimer > 0 || this.momGrabbed) return;

    if (this.isBurrowed || this.isUnderwater) {
      this.ui.onToast('🌿 Return to dry ground above surface to build a Nest or hatch Babies!', 'warn');
      return;
    }
    if (this.activeServer === 'wildlands' && isInsideZoo(this.playerPos.x, this.playerPos.z)) {
      this.ui.onToast('🦁 Escape the City Zoo first before building your Nest!', 'warn');
      return;
    }
    if (this.activeServer === 'city' && isInsideShelter(this.playerPos.x, this.playerPos.z)) {
      this.ui.onToast('🏥 Escape the Pet Shelter first before building your Nest!', 'warn');
      return;
    }

    const activeWorld = this.getActiveWorld();
    const nearExistingNest =
      this.nestPos &&
      this.nestServer === this.activeServer &&
      Math.hypot(this.playerPos.x - this.nestPos.x, this.playerPos.z - this.nestPos.z) < 7.0;

    if (!this.nestPos || (!nearExistingNest && this.babies.length === 0)) {
      if (this.nestMesh) this.scene.remove(this.nestMesh);
      const gy = activeWorld.getTerrainHeight(this.playerPos.x, this.playerPos.z);
      this.nestPos = new THREE.Vector3(this.playerPos.x, gy, this.playerPos.z);
      this.nestServer = this.activeServer;

      const nest = new THREE.Group();
      nest.position.copy(this.nestPos);

      const twigMat = new THREE.MeshStandardMaterial({ color: 0x6b472a, roughness: 0.94 });
      const mossMat = new THREE.MeshStandardMaterial({ color: 0x5c9646, roughness: 0.92 });
      const eggMat = new THREE.MeshStandardMaterial({ color: 0xf7efe0, roughness: 0.35 });

      const outerRing = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.34, 10, 22), twigMat);
      outerRing.rotation.x = Math.PI / 2;
      outerRing.position.y = 0.24;
      outerRing.castShadow = true;
      outerRing.receiveShadow = true;
      nest.add(outerRing);

      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const twig = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.95, 5), twigMat);
        twig.position.set(Math.cos(a) * 1.15, 0.28, Math.sin(a) * 1.15);
        twig.rotation.z = Math.PI / 2 - 0.15;
        twig.rotation.y = a + 0.5;
        nest.add(twig);
      }

      const cushion = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.05, 0.18, 18), mossMat);
      cushion.position.y = 0.12;
      cushion.receiveShadow = true;
      nest.add(cushion);

      for (const [ex, ez] of [[-0.28, 0.18], [0.28, 0.12], [0.0, -0.26]]) {
        const egg = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), eggMat);
        egg.scale.set(0.85, 1.18, 0.85);
        egg.position.set(ex, 0.32, ez);
        nest.add(egg);
      }

      this.scene.add(nest);
      this.nestMesh = nest;
      sound.playToken();
      this.spawnParticles(this.nestPos, 0xffb3e6, 20, 4.5);
      this.ui.onToast('🪺 Built a cozy 3D Nest! Press "Have Baby" (N) right here to hatch adorable 3D babies!', 'success');
      return;
    }

    if (!nearExistingNest) {
      const gy = activeWorld.getTerrainHeight(this.playerPos.x, this.playerPos.z);
      this.nestPos.set(this.playerPos.x, gy, this.playerPos.z);
      this.nestServer = this.activeServer;
      this.nestMesh.visible = true;
      this.nestMesh.position.copy(this.nestPos);
      this.spawnParticles(this.nestPos, 0xffb3e6, 16, 4);
      sound.playToken();
      this.ui.onToast('🪺 Moved your 3D Nest here! Press (N) again to hatch another baby!', 'info');
      return;
    }

    if (this.babies.length >= 5) {
      this.ui.onToast(`💖 Your family is full (5 adorable 3D babies)! Bring them 3D prey to make them cheer!`, 'info');
      this.spawnParticles(this.nestPos, 0xff7ab8, 18, 5);
      return;
    }

    const babyRig = buildAnimalModel(this.spec.id);
    babyRig.root.scale.multiplyScalar(0.5);
    const angle = (this.babies.length / 5) * Math.PI * 2;
    const spawnPos = this.nestPos.clone().add(new THREE.Vector3(Math.cos(angle) * 1.1, 0.1, Math.sin(angle) * 1.1));
    babyRig.root.position.copy(spawnPos);
    this.scene.add(babyRig.root);

    this.babies.push({
      rig: babyRig,
      animalId: this.spec.id,
      spec: this.spec,
      pos: spawnPos,
      yaw: this.playerYaw,
      ragdollTimer: 0,
      tranqOnsetTimer: 0,
      tranqWakeupTimer: 0,
      followMode: 'follow', // Babies don't always follow you — they also explore independently!
      modeTimer: 7 + Math.random() * 8,
      roamTarget: spawnPos.clone(),
    });

    sound.playVictory();
    this.spawnParticles(spawnPos, 0xff85c8, 24, 5.5);
    this.ui.onToast(`🐣 A baby ${this.spec.name} was born! (${this.babies.length}/5) They'll explore with you — and wander on their own too!`, 'success');
  }

  updateBabies(dt, timeFrozen = false) {
    const activeWorld = this.getActiveWorld();
    for (let i = 0; i < this.babies.length; i++) {
      const b = this.babies[i];

      // Stage 2: Ragdolled for 60s (or synced with you in the Zoo Cage!) -> wakes up slow & groggy, then speeds back up!
      if (b.ragdollTimer > 0) {
        if (!timeFrozen) {
          b.ragdollTimer = Math.max(0, b.ragdollTimer - dt);
          if (b.ragdollTimer <= 0) {
            b.tranqWakeupTimer = 5.5;
          }
        }
        const gy = activeWorld.getTerrainHeight(b.pos.x, b.pos.z);
        b.pos.y = Math.max(gy, WATER_LEVEL);
        b.rig.root.position.copy(b.pos);
        b.rig.root.rotation.z = 0;
        animateAnimal(b.rig, {
          time: this.elapsed + i,
          speedRatio: 0,
          isGrounded: true,
          isFlying: false,
          isUnderwater: false,
          isBurrowed: false,
          attackTimer: 0,
          specialTimer: 0,
          ragdollTimer: b.ragdollTimer,
          animalId: b.animalId,
        });
        continue;
      }

      if (timeFrozen) continue;

      // Stage 1 (Onset: getting slower & slower over 4s -> ragdoll) or Stage 3 (Wake-up: slow at first -> faster & faster!)
      let babyTranqMult = 1.0;
      let babySway = 0;
      if (b.tranqOnsetTimer > 0) {
        b.tranqOnsetTimer = Math.max(0, b.tranqOnsetTimer - dt);
        const prog = 1 - b.tranqOnsetTimer / 4.0;
        babyTranqMult = Math.max(0.08, 0.80 * Math.pow(1 - prog, 1.35) + 0.08);
        babySway = Math.sin(this.elapsed * 4.5 + i) * 0.28 * prog;
        if (b.tranqOnsetTimer <= 0) {
          b.ragdollTimer = 60.0;
          continue;
        }
      } else if (b.tranqWakeupTimer > 0) {
        b.tranqWakeupTimer = Math.max(0, b.tranqWakeupTimer - dt);
        const recov = 1 - b.tranqWakeupTimer / 5.5;
        babyTranqMult = 0.22 + 0.78 * Math.pow(recov, 0.85);
        babySway = Math.sin(this.elapsed * 5.0 + i) * 0.16 * (1 - recov);
      }

      // Babies don't always follow you! Alternate between following and wandering off independently!
      b.modeTimer -= dt;
      if (b.modeTimer <= 0) {
        if (b.followMode === 'follow') {
          b.followMode = 'roam';
          b.modeTimer = 6 + Math.random() * 8;
          const ang = Math.random() * Math.PI * 2;
          const rad = 8 + Math.random() * 14;
          b.roamTarget = new THREE.Vector3(b.pos.x + Math.cos(ang) * rad, b.pos.y, b.pos.z + Math.sin(ang) * rad);
        } else {
          b.followMode = 'follow';
          b.modeTimer = 8 + Math.random() * 8;
        }
      }

      let targetPos;
      if (b.followMode === 'roam' && b.roamTarget) {
        targetPos = b.roamTarget;
        if (Math.hypot(targetPos.x - b.pos.x, targetPos.z - b.pos.z) < 2.0) {
          const ang = Math.random() * Math.PI * 2;
          b.roamTarget.set(b.pos.x + Math.cos(ang) * 10, b.pos.y, b.pos.z + Math.sin(ang) * 10);
        }
      } else if ((this.isBurrowed || (this.activeServer === 'wildlands' && isInsideZoo(this.playerPos.x, this.playerPos.z))) && this.nestPos && this.nestServer === this.activeServer) {
        const a = (i / Math.max(1, this.babies.length)) * Math.PI * 2;
        targetPos = this.nestPos.clone().add(new THREE.Vector3(Math.cos(a) * 0.9, 0.1, Math.sin(a) * 0.9));
      } else if (i === 0) {
        targetPos = this.playerPos.clone();
      } else {
        targetPos = this.babies[i - 1].pos.clone();
      }

      const dx = targetPos.x - b.pos.x;
      const dz = targetPos.z - b.pos.z;
      const dist = Math.hypot(dx, dz);
      const followGap = b.followMode === 'roam' ? 1.2 : i === 0 ? 2.1 : 1.5;
      let speedRatio = 0;

      if (dist > followGap) {
        const spd = (b.followMode === 'roam' ? b.spec.speed * 0.52 : b.spec.speed * 1.05 + dist * 0.25) * babyTranqMult;
        const step = Math.min(dist - followGap, spd * dt);
        b.pos.x += (dx / dist) * step;
        b.pos.z += (dz / dist) * step;
        activeWorld.resolveCollisions(b.pos, 0.42, false);
        const targetYaw = Math.atan2(dx, dz);
        let diff = targetYaw - b.yaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        b.yaw += diff * Math.min(1, 10 * babyTranqMult * dt);
        speedRatio = (b.followMode === 'roam' ? 0.55 : 0.95) * babyTranqMult;
      }

      const gy = activeWorld.getTerrainHeight(b.pos.x, b.pos.z);
      const babyUnderwater = this.isUnderwater && b.spec.canDiveUnderwater && b.followMode === 'follow';
      const babyFlying = this.isFlying && b.spec.canFly && b.followMode === 'follow' && b.tranqOnsetTimer <= 0;
      const targetY = babyFlying
        ? Math.max(gy + 0.5, this.playerPos.y - 0.3 + Math.sin(this.elapsed * 3 + i) * 0.35)
        : babyUnderwater
        ? Math.max(gy + 0.4, this.playerPos.y)
        : Math.max(gy, WATER_LEVEL);
      b.pos.y = THREE.MathUtils.lerp(b.pos.y, targetY, Math.min(1, 8 * dt));

      b.rig.root.position.copy(b.pos);
      b.rig.root.rotation.y = b.yaw;
      b.rig.root.rotation.z = babySway;

      animateAnimal(b.rig, {
        time: this.elapsed * 1.35 + i * 0.8,
        speedRatio,
        isGrounded: !babyFlying,
        isFlying: babyFlying,
        isUnderwater: babyUnderwater,
        isBurrowed: false,
        attackTimer: 0,
        specialTimer: 0,
        ragdollTimer: 0,
        animalId: b.animalId,
      });
    }
  }

  // =========================================================================
  // CAPTURE, DROWNING, HUNTER NET -> CONNECTED PET ADOPTION & ZOO RAGDOLL!
  // =========================================================================
  triggerDartSedation() {
    if (this.tranqOnsetTimer > 0 || this.ragdollTimer > 0 || this.blackoutTimer > 0) return;
    this.tranqOnsetTimer = this.tranqOnsetMax;
    this.tranqWakeupTimer = 0;
    this.tranqHitInHouse = this.activeServer === 'wildlands' && isInsideHouse(this.playerPos.x, this.playerPos.z);
    this.isFlying = false;
    this.flyPadOpen = false;
    this.speedBoostTimer = 0;
    sound.playTranquilized();
    this.spawnParticles(this.playerPos.clone().add(new THREE.Vector3(0, 0.6, 0)), 0x2df2d0, 18, 4.2);
    this.ui.onToast('💉 HIT BY A TRANQUILIZER DART! You feel yourself getting slower... and slower...', 'warn');
  }

  triggerTranquilizedToZoo(reason = 'dart') {
    if (this.blackoutTimer > 0) return;
    const inHouseTranq =
      reason === 'dart' &&
      !this.spec.diesOnLand &&
      (this.tranqHitInHouse || (this.activeServer === 'wildlands' && isInsideHouse(this.playerPos.x, this.playerPos.z)));
    this.tranqOnsetTimer = 0;
    this.tranqWakeupTimer = 0;
    this.tranqHitInHouse = false;
    this.isBurrowed = false;
    this.isUnderwater = false;
    this.isFlying = false;
    this.isCrouching = false;
    this.momGrabbed = false;
    this.momRef = null;
    this.drownTimer = 0;
    this.playerVel.set(0, 0, 0);
    this.blackoutAction = inHouseTranq ? 'house_bed' : 'zoo';
    this.blackoutReason = reason;
    this.spotlightLockout = 5.5;
    this.npcManager.clearDarts();

    if (inHouseTranq) {
      this.ragdollTimer = 3.8;
      this.blackoutTimer = 3.8;
      sound.playTranquilized();
      this.ui.onBlackout(
        true,
        '💉 TRANQUILIZED INSIDE YOUR HOUSE!',
        'Your vision slowly fades to black... Waking up tucked inside your own cozy Pet Bed...',
        true
      );
    } else if (reason === 'guard_capture' || reason === 'spotlight') {
      this.ragdollTimer = this.zooRagdollCompleted ? 0 : 2.6;
      this.blackoutTimer = 2.6;
      sound.playAlarm();
      this.ui.onBlackout(true, '🚨 CAUGHT BY ZOO GUARDS!', 'The guards came out after the spotlight spotted you and put you right back inside the Zoo Enclosure...', false);
    } else {
      // Tranquilizer dart: collapse limp while vision SLOWLY fades to pitch black (2.5s fade + 1.3s black)!
      this.ragdollTimer = 3.8;
      this.blackoutTimer = 3.8;
      sound.playTranquilized();
      this.ui.onBlackout(
        true,
        '💉 HIT BY TRANQUILIZER DART!',
        'Your vision slowly fades to black... Waking up in the Zoo unable to move for 5 seconds...',
        true
      );
    }
  }

  triggerHunterCapture(hunter) {
    if (this.blackoutTimer > 0) return;
    this.isBurrowed = false;
    this.isUnderwater = false;
    this.isFlying = false;
    this.isCrouching = false;
    this.momGrabbed = false;
    this.momRef = null;
    this.drownTimer = 0;
    this.ragdollTimer = 3.2;
    this.blackoutTimer = 2.9;
    this.blackoutAction = 'shelter';
    this.npcManager.clearDarts();
    this.captureNetMesh.visible = true;
    this.captureNetMesh.position.copy(this.playerPos).add(new THREE.Vector3(0, 0.5, 0));
    sound.playAlarm();
    this.ui.onBlackout(
      true,
      '🕸️ CAUGHT IN THE HUNTER\'S NET!',
      `${hunter.name} trapped you in a net and brought you to the Town Pet Adoption Center (connected to the Main World)...`
    );
  }

  triggerAdoptedByHuman(adopter) {
    if (this.blackoutTimer > 0) return;
    this.isBurrowed = false;
    this.isUnderwater = false;
    this.isFlying = false;
    this.isCrouching = false;
    this.momGrabbed = false;
    this.momRef = null;
    this.drownTimer = 0;
    this.blackoutTimer = 2.5;
    this.blackoutAction = 'adopted';
    sound.playToken();
    this.ui.onBlackout(
      true,
      `💖 ADOPTED BY ${adopter.name.toUpperCase()}!`,
      'Someone adopted you from the Pet Adoption Center and brought you to a house... Try to escape all over again!'
    );
  }

  triggerDrown() {
    if (this.blackoutTimer > 0) return;
    this.isBurrowed = false;
    this.isUnderwater = false;
    this.isFlying = false;
    this.isCrouching = false;
    this.momGrabbed = false;
    this.momRef = null;
    this.drownTimer = 0;
    this.beachedTimer = 0;
    this.blackoutTimer = 2.2;
    this.blackoutAction = 'drown';
    sound.playSplash();
    sound.playHurt();
    this.ui.onBlackout(
      true,
      '🌊 YOU DROWNED IN WATER!',
      `${this.spec.name} is a land animal and stayed in water for over 5 seconds! Respawning safely on dry land...`
    );
  }

  triggerBeachedDeath() {
    if (this.blackoutTimer > 0) return;
    this.isBurrowed = false;
    this.isUnderwater = false;
    this.isFlying = false;
    this.isCrouching = false;
    this.momGrabbed = false;
    this.momRef = null;
    this.drownTimer = 0;
    this.beachedTimer = 0;
    this.blackoutTimer = 2.3;
    this.blackoutAction = 'beached';
    sound.playHurt();
    this.ui.onBlackout(
      true,
      '💀 YOU DIED ON LAND!',
      `${this.spec.name} is a water animal and cannot survive on dry land! Respawning safely back in the Ocean...`
    );
  }

  triggerFisherCaptureToAquarium(fisher) {
    if (this.blackoutTimer > 0) return;
    this.isBurrowed = false;
    this.isUnderwater = false;
    this.isFlying = false;
    this.isCrouching = false;
    this.momGrabbed = false;
    this.momRef = null;
    this.drownTimer = 0;
    this.beachedTimer = 0;
    this.playerVel.set(0, 0, 0);
    this.ragdollTimer = 3.8;
    this.blackoutTimer = 3.8;
    this.blackoutAction = 'aquarium';
    this.blackoutReason = 'fisher';
    this.npcManager.clearDarts();
    sound.playTranquilized();
    this.ui.onBlackout(
      true,
      '🎣 CAPTURED BY OCEAN FISHERS!',
      `${fisher?.name || 'Ocean Fishers'} darted you underwater and transported you to the City Zoo's All-Water Aquarium Tank...`,
      true
    );
  }

  completeBlackoutAction() {
    const act = this.blackoutAction;
    const reason = this.blackoutReason;
    this.blackoutAction = null;
    this.blackoutReason = null;
    this.captureNetMesh.visible = false;
    this.ui.onBlackout(false, '', '', false);

    if (act === 'aquarium' || (act === 'zoo' && this.spec.diesOnLand)) {
      if (this.activeServer !== 'wildlands') this.switchServer('wildlands', null, true);
      this.playerPos.copy(ZOO_AQUARIUM_BOUNDS.dropPos);
      this.playerVel.set(0, 0, 0);
      this.isUnderwater = true;
      this.beachedTimer = 0;
      this.zoo.setEnclosureGateOpen(false);
      this.wasInZoo = true;
      this.ragdollTimer = 5.0;
      this.ui.onToast(
        '🦈 Woke up inside the CITY ZOO ALL-WATER AQUARIUM TANK! Wait 5s, then hit the East Ocean-Tunnel Gate 2 times (Attack / F) to swim straight back to the Ocean!',
        'warn'
      );
    } else if (act === 'zoo') {
      if (this.activeServer !== 'wildlands') this.switchServer('wildlands', null, true);
      const gy = this.world.getTerrainHeight(ZOO_BOUNDS.dropPos.x, ZOO_BOUNDS.dropPos.z);
      this.playerPos.set(ZOO_BOUNDS.dropPos.x, gy + 0.35, ZOO_BOUNDS.dropPos.z);
      this.playerVel.set(0, 0, 0);
      this.zoo.setEnclosureGateOpen(false);
      this.wasInZoo = true;

      const zooRagdollDuration = (reason === 'dart' || !this.zooRagdollCompleted) ? 5.0 : 0;

      // Any tranquilized Teammates (Packmates) or Babies in the Zoo Cage wake up at the EXACT SAME TIME as you do!
      const movedPack = this.packManager.moveTranquilizedToZoo(ZOO_BOUNDS.dropPos, zooRagdollDuration);
      let movedBabies = 0;
      this.babies.forEach((b, idx) => {
        if (b.ragdollTimer > 0 || b.tranqOnsetTimer > 0) {
          b.tranqOnsetTimer = 0;
          b.ragdollTimer = zooRagdollDuration;
          b.tranqWakeupTimer = zooRagdollDuration <= 0 ? 5.5 : 0;
          b.pos.set(ZOO_BOUNDS.dropPos.x + (idx - 1) * 1.4, gy + 0.3, ZOO_BOUNDS.dropPos.z + 2.2);
          b.rig.root.position.copy(b.pos);
          movedBabies++;
        }
      });
      const compNote = movedPack + movedBabies > 0 ? ` (${movedPack + movedBabies} teammate/baby companion${movedPack + movedBabies > 1 ? 's' : ''} in the Zoo Cage will wake up at the exact same time as you!)` : '';

      if (zooRagdollDuration > 0) {
        this.ragdollTimer = zooRagdollDuration;
        this.ui.onToast(`💫 Woke up in the CITY ZOO as a ragdoll — you can't move for 5s, then you'll wake up slow & groggy before speeding back up!${compNote}`, 'warn');
      } else {
        this.ragdollTimer = 0;
        this.tranqWakeupTimer = reason === 'dart' ? this.tranqWakeupMax : 0;
        this.ui.onToast(`🦁 Woke up on your feet in the CITY ZOO! Zookeepers won't shoot inside — Crouch (C) when you walk out!${compNote}`, 'info');
      }
    } else if (act === 'house_bed') {
      // Tranquilized inside your own house -> wake up tucked safely inside your own Pet Bed!
      if (this.activeServer !== 'wildlands') this.switchServer('wildlands', null, true);
      this.playerPos.copy(HOUSE_PET_BED_POS);
      this.playerVel.set(0, 0, 0);
      this.isSleepingInBed = true;
      this.isCrouching = false;
      this.hearts = this.maxHearts;
      this.ragdollTimer = 5.0;
      this.invulnTimer = 2.0;
      this.ui.onToast('🛏️ You got tranquilized in your house and woke up tucked inside your own Pet Bed! Wait 5s, then press JUMP (Space / Jump) to get out!', 'info');
    } else if (act === 'lab') {
      // Wake up inside your Glass Containment Bay in the Big White-and-Blue Research Lab!
      const captureOrigin = this.playerPos.clone();
      if (this.activeServer !== 'wildlands') this.switchServer('wildlands', null, true);
      this.playerPos.copy(LAB_BOUNDS.dropPos);
      this.playerVel.set(0, 0, 0);
      this.world.setLabVent1Broken(false);
      this.world.setLabVent2Broken(false);
      if (this.world.setLabVent1Damage) this.world.setLabVent1Damage(0);
      if (this.world.setLabVent2Damage) this.world.setLabVent2Damage(0);
      this.labVent1Hits = 0;
      this.labVent2Hits = 0;
      this.wasInLab = true;
      this.ragdollTimer = 4.2;
      this.labStudyActive = true;
      this.labStudyElapsed = 0;
      this.labShotsReceived = 0;
      this.labInjectAnimTimer = 0;
      this.labInjectProgress = 0;
      this.labInjectDripTimer = 0;
      this.labSerumColor = 0x38bdf8;
      this.labStudyStageText = '🔬 Scientists Examining You Through Glass...';
      this.invulnTimer = 2.0;

      // Nearby Pack Teammates are ALSO brought into the Research Lab with you (and any already in the Lab are right here!)
      const teammatesInLab = this.packManager.bringNearbyPackmatesToLab(captureOrigin, 24);
      const teamNote = teammatesInLab > 0
        ? ` (${teammatesInLab} Pack Teammate${teammatesInLab > 1 ? 's are' : ' is'} inside the Lab bay with you!)`
        : '';
      this.ui.onToast(
        `🧬 WOKE UP INSIDE THE WHITE & BLUE RESEARCH LAB!${teamNote} Scientists take their time with slow observations, tagging & slow injections — or smash the Reinforced North Air Vent (3 hits) to escape early!`,
        'warn'
      );
      this.ui.onSpeech('🧬 Dr. Vance: "Specimen waking up. Take it slow — observe vitals first, then tag and begin gradual serum infusions."');
    } else if (act === 'shelter') {
      // Drop into the Connected Main-World Pet Adoption Center so you can escape right back into the Main World!
      if (this.activeServer !== 'wildlands') this.switchServer('wildlands', null, true);
      this.playerPos.copy(ADOPTION_BOUNDS.kennelPos);
      this.playerVel.set(0, 0, 0);
      this.world.setMainAdoptionKennelOpen(false);
      this.wasInMainAdoption = true;
      this.ragdollTimer = 0.8;
      this.ui.onToast('🏥 You are in the Town PET ADOPTION CENTER (connected to the Main World)! Break the kennel & escape out the North door!', 'warn');
    } else if (act === 'adopted') {
      this.switchServer('wildlands', new THREE.Vector3(-5.8, 0.24, 5.2), true);
      this.hearts = this.maxHearts;
      this.invulnTimer = 2.5;
      this.ui.onToast('🏠 You got adopted and brought back to the House! Make another daring escape!', 'info');
    } else if (act === 'beached') {
      this.switchServer('wildlands', new THREE.Vector3(215, WATER_LEVEL - 1.2, 12), true);
      this.isUnderwater = true;
      this.playerVel.set(0, 0, 0);
      this.invulnTimer = 2.5;
      this.ui.onToast(`🌊 Respawned back in the Ocean as ${this.spec.name}! Stay in water — going on land will kill you!`, 'info');
    } else if (act === 'drown') {
      if (this.activeServer === 'city') {
        this.playerPos.set(0, 0.24, 30);
      } else if (this.nestPos && this.nestServer === 'wildlands') {
        this.playerPos.copy(this.nestPos).add(new THREE.Vector3(0, 0.4, 0));
      } else {
        this.playerPos.set(-5.8, 0.24, 5.2);
      }
      this.playerVel.set(0, 0, 0);
      this.invulnTimer = 2.2;
      this.ui.onToast('💨 Respawned safely on dry land! Stay out of deep water (or pick an aquatic animal / Cosmic Hamster)!', 'info');
    }
  }

  releaseFromLabByScientists() {
    this.labStudyActive = false;
    this.labStudyElapsed = 0;
    this.labInjectAnimTimer = 0;
    this.labStudyStageText = '';
    this.wasInLab = false;
    this.ragdollTimer = 0;
    this.labReleaseCooldown = 18.0;
    this.invulnTimer = 3.0;
    this.hearts = this.maxHearts;
    this.speedBoostTimer = Math.max(this.speedBoostTimer, 12.0);

    const rel = LAB_BOUNDS.releasePos || new THREE.Vector3(-7, 0.35, -62);
    this.playerPos.copy(rel);
    this.playerVel.set(0, 0, 0);

    const releasedPack = this.packManager.releaseAllLabMembers(rel);
    sound.playLabRelease();
    this.spawnShockwave(this.playerPos, 8.5, 0x4cffb0);
    this.spawnParticles(this.playerPos, 0x56f5ff, 28, 6.2);
    this.addCombo('Lab Study Complete & Released!', 2);
    this.completeChallenge('lab');

    const packNote = releasedPack.length > 0
      ? ` & freed ${releasedPack.length} Pack Teammate${releasedPack.length > 1 ? 's' : ''} with you!`
      : '!';
    this.ui.onToast(
      `🧬 LAB SCIENTISTS FINISHED ALL SHOTS & SET YOU BACK FREE${packNote} (+Full Hearts & Bio-Serum Speed Boost!)`,
      'success'
    );
    this.ui.onSpeech('🧬 Dr. Vance: "Study complete! Tag active, all shots administered — releasing specimen safely back to the wild!"');
  }

  spawnFoxDecoy() {
    if (this.decoyMesh) this.scene.remove(this.decoyMesh);
    const cloneRig = buildAnimalModel('fox');
    cloneRig.root.traverse((o) => {
      if (o.isMesh && o.material) {
        o.material = o.material.clone();
        o.material.transparent = true;
        o.material.opacity = 0.65;
      }
    });
    cloneRig.root.position.copy(this.playerPos);
    cloneRig.root.rotation.y = this.playerYaw;
    this.scene.add(cloneRig.root);
    this.decoyMesh = cloneRig.root;
    this.decoyPos = this.playerPos.clone();
    this.decoyTimer = 6.0;
  }

  updateDogScentTrail() {
    if (this.scentLine) {
      this.scene.remove(this.scentLine);
      this.scentLine = null;
    }
    const tokenList = this.activeServer === 'city' ? this.cityServer.cityTokens : this.world.tokens;
    let nearest = null;
    let bestD = Infinity;
    for (const t of tokenList) {
      if (t.collected || (t.underwater && !this.spec.canDiveUnderwater)) continue;
      const d = Math.hypot(t.x - this.playerPos.x, t.z - this.playerPos.z);
      if (d < bestD) {
        bestD = d;
        nearest = new THREE.Vector3(t.x, t.baseY, t.z);
      }
    }
    if (!nearest) nearest = this.activeServer === 'city' ? new THREE.Vector3(0, 2, 48) : this.world.sanctuaryPos.clone().add(new THREE.Vector3(0, 2, 0));

    const activeWorld = this.getActiveWorld();
    const pts = [];
    for (let i = 0; i <= 16; i++) {
      const p = this.playerPos.clone().lerp(nearest, i / 16);
      p.y = Math.max(activeWorld.getTerrainHeight(p.x, p.z) + 1.1, p.y);
      pts.push(p);
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const mat = new THREE.LineBasicMaterial({ color: 0xffe042, transparent: true, opacity: 0.9 });
    this.scentLine = new THREE.Line(geo, mat);
    this.scene.add(this.scentLine);
  }

  spawnParticles(origin, colorHex, count = 12, speed = 4) {
    const geo = new THREE.SphereGeometry(0.11, 6, 5);
    const mat = new THREE.MeshBasicMaterial({ color: colorHex });
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(geo, mat);
      m.position.copy(origin).add(new THREE.Vector3(0, 0.4, 0));
      const a = Math.random() * Math.PI * 2;
      const v = new THREE.Vector3(Math.cos(a) * speed * (0.4 + Math.random()), speed * (0.4 + Math.random() * 0.8), Math.sin(a) * speed * (0.4 + Math.random()));
      this.scene.add(m);
      this.particles.push({ mesh: m, vel: v, life: 0.55 + Math.random() * 0.35 });
    }
  }

  spawnShockwave(origin, maxRadius, colorHex) {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.35, 0.65, 28),
      new THREE.MeshBasicMaterial({ color: colorHex, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(origin.x, origin.y + 0.35, origin.z);
    this.scene.add(ring);
    this.shockwaves.push({ mesh: ring, maxRadius, life: 0.42, maxLife: 0.42 });
  }

  // =========================================================================
  // MAIN GAME LOOP
  // =========================================================================
  handleZooHabitatAttack(za) {
    if (this.mode !== 'playing' || this.invulnTimer > 0 || this.ragdollTimer > 0 || this.blackoutTimer > 0) return;
    this.invulnTimer = 2.0;
    this.hearts = Math.max(0, this.hearts - 1);
    sound.playHurt();
    this.spawnParticles(this.playerPos, 0xff4d4d, 16, 5);
    const dx = this.playerPos.x - za.pos.x;
    const dz = this.playerPos.z - za.pos.z;
    const len = Math.max(0.01, Math.hypot(dx, dz));
    this.playerVel.x = (dx / len) * 15;
    this.playerVel.z = (dz / len) * 15;
    this.playerVel.y = 6.2;

    if (this.hearts <= 0) {
      this.mode = 'lost';
      this.ui.onModeChanged('lost');
    } else {
      this.ui.onToast(
        `💢 Territorial Zoo ${za.spec.name} attacked you inside ${za.habitat.name}! (${this.hearts} hearts left — Attack back or run!)`,
        'warn'
      );
    }
  }

  animate() {
    requestAnimationFrame(this.animate);
    const dt = Math.min(this.clock.getDelta(), 0.05);
    this.elapsed += dt;

    if (this.timeStopTimer > 0) this.timeStopTimer = Math.max(0, this.timeStopTimer - dt);
    if (this.hamsterPowerCooldown > 0) this.hamsterPowerCooldown = Math.max(0, this.hamsterPowerCooldown - dt);
    const timeFrozen = this.timeStopTimer > 0;

    const unlocked = this.tokensCollected >= this.tokensNeeded;
    const isWildlands = this.activeServer === 'wildlands';

    if (isWildlands) {
      this.world.update(
        timeFrozen ? 0 : dt,
        this.elapsed,
        this.playerPos,
        this.isBurrowed,
        unlocked,
        this.lastNightFactor,
        () => sound.playCarHorn(),
        {
          active: this.labStudyActive,
          injecting: this.labInjectAnimTimer > 0,
          injectProgress: this.labInjectProgress,
          serumColor: this.labSerumColor,
        }
      );
    } else {
      // Keep subterranean burrow chamber synced even when burrowing in Big City Server!
      this.world.update(0, this.elapsed, this.playerPos, this.isBurrowed, unlocked, this.lastNightFactor);
    }
    const envState = this.zoo.update(
      dt,
      this.elapsed,
      this.playerPos,
      this.isBurrowed,
      this.isUnderwater,
      timeFrozen,
      isWildlands,
      this.isCrouching,
      (za) => this.handleZooHabitatAttack(za),
      (za) => this.ui.onSpeech(`⚠️ Territorial Zoo ${za.spec.name} spotted you in ${za.habitat.name}!`)
    );
    this.lastNightFactor = envState.nightFactor;

    // Gentle real-life outdoor birdsong by day & cricket trills at dusk/night!
    if (this.mode === 'playing' && !this.isUnderwater && !this.isBurrowed && !isInsideHouse(this.playerPos.x, this.playerPos.z)) {
      this.natureTimer -= dt;
      if (this.natureTimer <= 0) {
        this.natureTimer = 5.5 + Math.random() * 7.5;
        sound.playNatureChirp(envState.nightFactor > 0.45);
      }
    }

    const playerHiddenFromAdopters = this.isBurrowed || this.isUnderwater || this.isCrouching || this.ragdollTimer > 0 || this.blackoutTimer > 0 || this.momGrabbed || this.labGrabActive;
    if (isWildlands && this.mode === 'playing') {
      this.world.updateMainAdoptionAdopters(
        dt,
        this.elapsed,
        this.playerPos,
        playerHiddenFromAdopters,
        timeFrozen,
        (adopter) => this.triggerAdoptedByHuman(adopter)
      );
    }

    if (!isWildlands && this.mode === 'playing') {
      this.cityServer.update(
        dt,
        this.elapsed,
        this.playerPos,
        envState.nightFactor,
        timeFrozen,
        playerHiddenFromAdopters,
        (adopter) => this.triggerAdoptedByHuman(adopter),
        (msg) => this.ui.onSpeech(msg),
        this.isBurrowed
      );
    }

    // Fog & Atmosphere transitions (Per-Ocean-Biome Underwater / Burrow / Time Stop / Day-Night)
    if (this.isUnderwater) {
      const ob = this.activeServer === 'wildlands' ? this.world.getBiomeAt(this.playerPos.x, this.playerPos.z) : 'ocean_reef';
      if (ob === 'ocean_arctic') {
        this.scene.fog.color.setHex(0x1f6b85);
        this.scene.fog.density = 0.028;
      } else if (ob === 'ocean_kelp') {
        this.scene.fog.color.setHex(0x146958);
        this.scene.fog.density = 0.032;
      } else if (ob === 'ocean_shipwreck') {
        this.scene.fog.color.setHex(0x1a7278);
        this.scene.fog.density = 0.030;
      } else if (ob === 'ocean_abyss') {
        this.scene.fog.color.setHex(0x091d3b);
        this.scene.fog.density = 0.038;
      } else {
        this.scene.fog.color.setHex(0x158ca8);
        this.scene.fog.density = 0.026;
      }
    } else if (this.isBurrowed) {
      // Clear x-ray underground tint so you can see where you're going through the translucent ground!
      this.scene.fog.color.setHex(0x8a7558);
      this.scene.fog.density = 0.0022;
    } else if (timeFrozen) {
      this.scene.fog.color.setHex(0x4a7ea8);
      this.scene.fog.density = 0.0055;
    } else {
      this.scene.fog.color.copy(envState.fogColor);
      this.scene.fog.density = 0.00105;
    }

    if (this.mode === 'select') {
      this.playerRig.root.position.set(-5.8, 0.25, 6.2);
      this.playerRig.root.rotation.y = this.elapsed * 0.72;
      if (this.contactShadow) {
        this.contactShadow.visible = true;
        this.contactShadow.position.set(-5.8, 0.27, 6.2);
        this.contactShadow.scale.set(0.85, 0.85, 1);
        this.contactShadow.material.opacity = 0.72;
      }
      animateAnimal(this.playerRig, {
        time: this.elapsed,
        speedRatio: 0.35,
        isGrounded: !this.spec.canFly,
        isFlying: this.spec.canFly,
        isUnderwater: false,
        isBurrowed: false,
        attackTimer: 0,
        specialTimer: 0,
        ragdollTimer: 0,
        animalId: this.spec.id,
      });

      const camAngle = 0.45;
      this.camera.position.set(-5.8 + Math.sin(camAngle) * 3.7, 1.85, 6.2 + Math.cos(camAngle) * 3.7);
      this.camera.lookAt(-5.8, 0.92, 6.2);
      this.renderer.render(this.scene, this.camera);
      return;
    }

    if (this.blackoutTimer > 0) {
      this.blackoutTimer -= dt;
      if (this.blackoutTimer <= 0 && this.blackoutAction) {
        this.completeBlackoutAction();
      }
    }

    if (this.mode === 'playing') {
      this.updatePlaying(dt, envState, unlocked, timeFrozen);
    }

    this.updateFX(dt);
    // Keep directional sun shadow frustum tightly centered on the player across all 4,200m for razor-sharp shadows!
    this.sunLight.position.x += this.playerPos.x;
    this.sunLight.position.z += this.playerPos.z;
    this.sunLight.target.position.set(this.playerPos.x, Math.max(0, this.playerPos.y), this.playerPos.z);
    this.sunLight.target.updateMatrixWorld();
    this.renderer.render(this.scene, this.camera);

    // Update HUD & Minimap ~15x/sec
    this.hudTick += dt;
    if (this.hudTick >= 0.065) {
      this.hudTick = 0;
      const activeWorld = this.getActiveWorld();
      const depth = activeWorld.getWaterDepthAt(this.playerPos.x, this.playerPos.z);
      let biomeLabel = '';
      if (this.activeServer === 'city') {
        biomeLabel = isInsideShelter(this.playerPos.x, this.playerPos.z)
          ? '🏥 Big City · Pet Shelter'
          : '🏙️ Big City Server';
      } else {
        const biome = this.world.getBiomeAt(this.playerPos.x, this.playerPos.z);
        this.visitedBiomes.add(biome);
        if (this.visitedBiomes.size >= 3) this.completeChallenge('biomes');
        const inTunnel = this.playerPos.x >= 84 && this.playerPos.x <= 176 && this.playerPos.z >= 92 && this.playerPos.z <= 102;
        const inPoundVent = this.playerPos.x <= -165 && this.playerPos.x >= -184 && this.playerPos.z >= -100.5 && this.playerPos.z <= -95.5;
        const inLabTunnel = isInsideLabTunnel(this.playerPos.x, this.playerPos.z);
        biomeLabel = isInsideZooAquarium(this.playerPos.x, this.playerPos.z)
          ? '🦈 City Zoo · All-Water Aquarium'
          : inTunnel
          ? '🌊 Zoo Underwater Ocean Tunnel →'
          : inLabTunnel
          ? '🔧 Research Lab Air Vent Tunnel →'
          : isInsideLab(this.playerPos.x, this.playerPos.z)
          ? '🧬 Apex Bio-Research Lab'
          : inPoundVent
          ? '🔧 Pound Air Vent Duct → Big Forest'
          : isInsidePound(this.playerPos.x, this.playerPos.z)
          ? '🏢 City Animal Pound'
          : isInsideZoo(this.playerPos.x, this.playerPos.z)
          ? '🦁 City Zoo Park'
          : isInsideMainAdoption(this.playerPos.x, this.playerPos.z)
          ? '🏥 Grand Pet Adoption Center'
          : getBiomeLabel(biome);
      }

      const activeChal = this.challenges[this.challengeIdx % this.challenges.length];
      const hudState = {
        spec: this.spec,
        activeServer: this.activeServer,
        hearts: this.hearts,
        maxHearts: this.maxHearts,
        tokensCollected: this.tokensCollected,
        tokensNeeded: this.tokensNeeded,
        preyCaught: this.preyCaught,
        babyCount: this.babies.length,
        packStarted: this.packManager.isPackStarted(),
        packName: this.packManager.getPackName(),
        packCount: this.packManager.members.length,
        conquestCount: this.packManager.conqueredZones.size,
        conquestTotal: CONQUEST_ZONES.length,
        hasNest: !!this.nestPos,
        nearNest: !!this.nestPos && this.nestServer === this.activeServer && Math.hypot(this.playerPos.x - this.nestPos.x, this.playerPos.z - this.nestPos.z) < 7.0,
        nestPos: this.nestServer === this.activeServer ? this.nestPos : null,
        biomeLabel,
        dayPhase: envState.phaseLabel,
        isBurrowed: this.isBurrowed,
        isUnderwater: this.isUnderwater,
        divePadOpen: this.divePadOpen,
        isFlying: this.isFlying,
        flyPadOpen: this.flyPadOpen,
        isCrouching: this.isCrouching,
        isSleepingInBed: this.isSleepingInBed,
        momBathMode: this.momBathMode,
        policeCaptureStage: this.policeCaptureStage,
        momGrabbed: this.momGrabbed,
        labGrabActive: this.labGrabActive,
        labGrabCount: this.labGrabCount,
        labGrabTimer: this.labGrabTimer,
        labStruggle: this.labStruggle,
        labStudyActive: this.labStudyActive && this.activeServer === 'wildlands' && isInsideLab(this.playerPos.x, this.playerPos.z),
        labStudyStageText: this.labStudyStageText,
        labStudyRemaining: Math.max(0, this.labStudyDuration - this.labStudyElapsed),
        labStudyPct: Math.min(100, Math.round((this.labStudyElapsed / this.labStudyDuration) * 100)),
        labPackCount: this.packManager.members.filter((m) => m.inLab).length,
        playerLabTagged: this.playerLabTagged,
        comboCount: this.comboCount,
        activeChallengeText: activeChal ? activeChal.text : '',
        canFreezeTime: !!this.spec.canFreezeTime,
        timeFreezeCd: this.hamsterPowerCooldown,
        isRagdoll: this.ragdollTimer > 0,
        ragdollTimer: this.ragdollTimer,
        tranqOnsetTimer: this.tranqOnsetTimer,
        tranqWakeupTimer: this.tranqWakeupTimer,
        tranqSpeedPct: this.tranqOnsetTimer > 0
          ? Math.round(Math.max(0.08, 0.80 * Math.pow(this.tranqOnsetTimer / this.tranqOnsetMax, 1.35) + 0.08) * 100)
          : this.tranqWakeupTimer > 0
          ? Math.round((0.22 + 0.78 * Math.pow(1 - this.tranqWakeupTimer / this.tranqWakeupMax, 0.85)) * 100)
          : 100,
        drowsyLevel: this.tranqOnsetTimer > 0
          ? (1 - this.tranqOnsetTimer / this.tranqOnsetMax) * 0.85
          : this.tranqWakeupTimer > 0
          ? (this.tranqWakeupTimer / this.tranqWakeupMax) * 0.55
          : 0,
        drownTimer: this.drownTimer,
        beachedTimer: this.beachedTimer,
        timeStopTimer: this.timeStopTimer,
        nearWater: depth > 0.15,
        attackCd: this.attackCooldown,
        pounceCd: this.pounceCooldown,
        pounceCharging: this.pounceCharging,
        pounceChargePct: Math.round(THREE.MathUtils.clamp(this.pounceCharge / this.pounceMaxCharge, 0, 1) * 100),
        specialCd: this.specialCooldown,
        sanctuaryUnlocked: unlocked,
        playerPos: this.playerPos,
        playerYaw: this.playerYaw,
        world: this.world,
        zoo: this.zoo,
        cityServer: this.cityServer,
        npcs: this.npcManager.npcs,
      };
      if (this.ui.onHudUpdate) this.ui.onHudUpdate(hudState);
      if (this.ui.miniMapCanvas) {
        renderMapCanvas(this.ui.miniMapCanvas, hudState, 'mini');
      }
      if (this.mapOpen && this.ui.fullMapCanvas) {
        renderMapCanvas(this.ui.fullMapCanvas, hudState, this.mapMode);
      }
    }
  }

  // =========================================================================
  // ANIMAL PACK & WORLD CONQUEST ACTIONS
  // =========================================================================
  togglePackModal(open) {
    this.packOpen = open !== undefined ? open : !this.packOpen;
    if (this.ui.onPackToggle) this.ui.onPackToggle(this.packOpen);
    if (this.packOpen && this.ui.onPackRefresh) this.ui.onPackRefresh(this.getPackSummary());
  }

  getPackSummary() {
    const nearby = this.packManager.findNearestRecruitableWildNpc(this.playerPos, this.activeServer, 18);
    return {
      started: this.packManager.isPackStarted(),
      name: this.packManager.getPackName(),
      members: this.packManager.members.map((m) => ({
        name: m.spec.name,
        icon: m.spec.icon,
        inLab: !!m.inLab,
        labTagged: !!m.labTagged,
      })),
      conquered: Array.from(this.packManager.conqueredZones),
      zones: CONQUEST_ZONES,
      nearbyWild: nearby ? { name: nearby.spec.name, icon: nearby.spec.icon } : null,
    };
  }

  startPack(name) {
    const packName = this.packManager.startPack(name);
    sound.playVictory();
    this.spawnShockwave(this.playerPos, 10, 0x63f5be);
    this.ui.onToast(`🐺 Pack "${packName}" started! Invite NPC animals & conquer all 13 territories together!`, 'success');
    if (this.ui.onPackRefresh) this.ui.onPackRefresh(this.getPackSummary());
  }

  inviteNearbyToPack() {
    if (!this.packManager.isPackStarted()) {
      this.ui.onToast('🐺 Start a Pack first before inviting animals!', 'warn');
      return;
    }
    const nearby = this.packManager.findNearestRecruitableWildNpc(this.playerPos, this.activeServer, 20);
    if (!nearby) {
      this.ui.onToast('🐾 No roaming wild NPC right next to you — pick any animal below to invite right now!', 'info');
      return;
    }
    const added = this.packManager.recruitWildNpc(nearby, this.activeServer);
    if (!added) {
      this.ui.onToast('🐺 Your Pack is already at full strength (6/6 members)!', 'info');
      return;
    }
    sound.playToken();
    this.spawnParticles(added.pos, 0x63f5be, 20, 5);
    this.ui.onToast(`🐺 ${added.spec.icon} ${added.spec.name} joined "${this.packManager.getPackName()}"! (0 friendly-fire damage!)`, 'success');
    if (this.ui.onPackRefresh) this.ui.onPackRefresh(this.getPackSummary());
  }

  inviteSpeciesToPack(animalId) {
    if (!this.packManager.isPackStarted()) {
      this.ui.onToast('🐺 Start a Pack first!', 'warn');
      return;
    }
    const added = this.packManager.addPackMember(animalId, this.playerPos, this.activeServer);
    if (!added) {
      this.ui.onToast('🐺 Your Pack is already full (6/6 allies)!', 'info');
      return;
    }
    sound.playToken();
    this.spawnParticles(added.pos, 0xffe066, 20, 5);
    this.ui.onToast(`🐺 Invited ${added.spec.icon} ${added.spec.name} to your Pack! Ready to conquer together!`, 'success');
    if (this.ui.onPackRefresh) this.ui.onPackRefresh(this.getPackSummary());
  }

  conquerCurrentZone() {
    if (!this.packManager.isPackStarted()) {
      this.ui.onToast('🐺 Start a Pack first to conquer territories!', 'warn');
      return;
    }
    if (this.packManager.members.length === 0) {
      this.ui.onToast('🐾 Invite at least 1 animal into your Pack to conquer territories together!', 'warn');
      return;
    }
    let zoneId = 'neighborhood';
    if (this.activeServer === 'city') {
      zoneId = 'city';
    } else {
      const b = this.world.getBiomeAt(this.playerPos.x, this.playerPos.z);
      if (isOceanBiome(b) || b === 'beach') {
        zoneId = 'ocean';
      } else if (CONQUEST_ZONES.some((z) => z.id === b)) {
        zoneId = b;
      } else {
        zoneId = 'neighborhood';
      }
    }
    const zoneDef = CONQUEST_ZONES.find((z) => z.id === zoneId) || CONQUEST_ZONES[0];
    const activeWorld = this.getActiveWorld();
    const flagPos = new THREE.Vector3(this.playerPos.x, Math.max(WATER_LEVEL, activeWorld.getTerrainHeight(this.playerPos.x, this.playerPos.z)), this.playerPos.z);
    const planted = this.packManager.plantConquestFlag(zoneId, flagPos, this.activeServer);
    if (!planted) {
      this.ui.onToast(`🚩 Your Pack already conquered ${zoneDef.name}! Travel to another biome or Big City Server!`, 'info');
      return;
    }
    // Pack cheers & blasts back nearby guards!
    this.npcManager.stunNearby(this.playerPos, 14, 5.5);
    this.spawnShockwave(this.playerPos, 16, 0xffe066);
    this.spawnParticles(flagPos, 0x63f5be, 30, 7);
    sound.playVictory();
    const total = this.packManager.conqueredZones.size;
    if (total >= CONQUEST_ZONES.length) {
      this.ui.onToast(`👑 WORLD CONQUERED!! "${this.packManager.getPackName()}" rules ALL ${CONQUEST_ZONES.length} territories!`, 'success');
    } else {
      this.ui.onToast(`🚩 CONQUERED ${zoneDef.name}! (${total}/${CONQUEST_ZONES.length} Territories ruled by "${this.packManager.getPackName()}")`, 'success');
    }
    if (this.ui.onPackRefresh) this.ui.onPackRefresh(this.getPackSummary());
  }

  updatePlaying(dt, envState, unlocked, timeFrozen) {
    const activeWorld = this.getActiveWorld();

    if (this.comboTimer > 0) {
      this.comboTimer = Math.max(0, this.comboTimer - dt);
      if (this.comboTimer <= 0) this.comboCount = 0;
    }
    if (this.camShake > 0) {
      this.camShake = Math.max(0, this.camShake - dt * 2.2);
    }
    if (this.labReleaseCooldown > 0) {
      this.labReleaseCooldown = Math.max(0, this.labReleaseCooldown - dt);
    }
    if (this.labInjectAnimTimer > 0) {
      this.labInjectAnimTimer = Math.max(0, this.labInjectAnimTimer - dt);
    }
    if (this.labGrabActive && this.blackoutTimer <= 0) {
      this.labGrabTimer = Math.max(0, this.labGrabTimer - dt);
      // Scientists keep an IRON grip — if you pause even briefly, their hold tightens right back down!
      const gripDecay = this.labGrabCount >= 4 ? 15 : this.labGrabCount === 2 ? 13 : 11;
      this.labStruggle = Math.max(0, this.labStruggle - dt * gripDecay);
      this.labStabPhase = this.labGrabTimer <= 0.95;
      this.playerVel.set(0, 0, 0);
      if (this.labGrabTimer <= 0) {
        this.triggerLabDartStab();
      }
    }
    if (this.labStudyActive && this.activeServer === 'wildlands' && isInsideLab(this.playerPos.x, this.playerPos.z) && this.blackoutTimer <= 0) {
      this.labStudyElapsed += dt;
      const t = this.labStudyElapsed;

      // Helper for slow progressive syringe infusions (scientists infuse serum gradually over 4.5-4.8s, NOT instant!)
      const activeInfusion =
        t >= 15.0 && t < 19.6 ? { idx: 1, start: 15.0, end: 19.6, color: 0x38bdf8, label: '💉 Slowly Infusing Shot 1/4: Bio-Vitals Sample' } :
        t >= 26.0 && t < 30.8 ? { idx: 2, start: 26.0, end: 30.8, color: 0x2df5a8, label: '💉 Slowly Infusing Shot 2/4: Antibody Serum' } :
        t >= 38.0 && t < 42.8 ? { idx: 3, start: 38.0, end: 42.8, color: 0x9c6bff, label: '💉 Slowly Implanting Shot 3/4: Micro-Tracker Serum' } :
        t >= 49.0 && t < 53.5 ? { idx: 4, start: 49.0, end: 53.5, color: 0xffe066, label: '💉 Slowly Administering Shot 4/4: Vitality Booster' } :
        null;

      if (activeInfusion) {
        const prog = THREE.MathUtils.clamp((t - activeInfusion.start) / (activeInfusion.end - activeInfusion.start), 0, 1);
        this.labInjectAnimTimer = 0.25;
        this.labInjectProgress = prog;
        this.labSerumColor = activeInfusion.color;
        this.labStudyStageText = `${activeInfusion.label} (${Math.round(prog * 100)}%)`;
        this.labInjectDripTimer -= dt;
        if (this.labInjectDripTimer <= 0) {
          this.labInjectDripTimer = 0.36;
          this.spawnParticles(this.playerPos.clone().add(new THREE.Vector3(0, 0.72, 0)), activeInfusion.color, 5, 2.2);
        }
      } else {
        this.labInjectProgress = 0;
      }

      // Milestone 1 (5.0s): Quiet biometric scan & ECG monitoring (NO immediate shots!)
      if (this.labShotsReceived === 0 && t >= 5.0) {
        this.labShotsReceived = 1;
        this.labStudyStageText = '📊 Scanning Biometrics & Checking ECG Monitor...';
        this.ui.onSpeech('🔬 Dr. Patel: "Heart rate steady at 84 BPM. Let\'s record baseline vitals before tagging."');
      }
      // Milestone 2 (10.5s): Carefully clip glowing 3D Bio-Lab Tracking Tag -> then pause to verify signal
      if (this.labShotsReceived === 1 && t >= 10.5) {
        this.labShotsReceived = 2;
        this.labStudyStageText = '🏷️ Slowly Clipping Bio-Tracking Tag...';
        this.ui.onSpeech('🧬 Dr. Vance: "Hold still — carefully attaching the bio-tracking tag now..."');
      }
      if (this.labShotsReceived === 2 && t >= 12.6) {
        this.labShotsReceived = 3;
        this.playerLabTagged = true;
        this.attachLabTagToRig();
        this.labStudyStageText = '📋 Verifying Tag Signal & Preparing First Syringe...';
        sound.playLabTag();
        this.spawnParticles(this.playerPos.clone().add(new THREE.Vector3(0, 0.75, 0)), 0x38bdf8, 18, 4.0);
        this.ui.onToast('🏷️ LAB SCIENTISTS TAGGED YOU! They are checking your vitals before starting slow shots...', 'warn');
      }
      // Milestone 3 (15.0s): Begin Slow Shot 1/4 (4.6s gradual infusion)
      if (this.labShotsReceived === 3 && t >= 15.0) {
        this.labShotsReceived = 4;
        this.camShake = Math.max(this.camShake, 0.16);
        sound.playLabInject();
        this.spawnShockwave(this.playerPos, 3.2, 0x38bdf8);
        this.ui.onToast('💉 SHOT 1/4 STARTED: Scientists are slowly drawing vitals & infusing cyan serum...', 'info');
        this.ui.onSpeech('💉 Dr. Chen: "Depressing syringe plunger slowly — steady dose, don\'t rush it..."');
      }
      // Milestone 4 (19.6s): Step back for Lab Bench Microscope Analysis & Observation Pause!
      if (this.labShotsReceived === 4 && t >= 19.6) {
        this.labShotsReceived = 5;
        this.labStudyStageText = '📋 Analyzing Blood Panel at Lab Microscope...';
        this.ui.onSpeech('🔬 Dr. Vance: "Shot #1 complete. Stepping back to analyze the blood panel on the microscope first."');
      }
      // Milestone 5 (26.0s): Begin Slow Injection 2/4 — Antibody & Immunization Serum (4.8s gradual infusion)
      if (this.labShotsReceived === 5 && t >= 26.0) {
        this.labShotsReceived = 6;
        this.camShake = Math.max(this.camShake, 0.16);
        sound.playLabInject();
        this.spawnShockwave(this.playerPos, 3.6, 0x2df5a8);
        this.ui.onToast('💉 INJECTION 2/4 STARTED: Slowly infusing emerald immunization serum...', 'info');
        this.ui.onSpeech('💉 Dr. Vance: "Beginning slow antibody infusion — watch the fluid drain gradually..."');
      }
      // Milestone 6 (30.8s): Step back for Mid-Study Reflex Observation Pause!
      if (this.labShotsReceived === 6 && t >= 30.8) {
        this.labShotsReceived = 7;
        this.hearts = Math.min(this.maxHearts, this.hearts + 1);
        this.labStudyStageText = '🔬 Observing Specimen Reflexes Through Glass...';
        this.ui.onToast('💚 Shot 2/4 finished (+1 Heart). Scientists stepped back to observe your reflexes...', 'info');
        this.ui.onSpeech('📋 Dr. Brooks: "Logging reflex response on clipboard. Waiting a few seconds before next implant."');
      }
      // Milestone 7 (38.0s): Begin Slow Injection 3/4 — Cellular Micro-Tracker Implant (4.8s gradual infusion)
      if (this.labShotsReceived === 7 && t >= 38.0) {
        this.labShotsReceived = 8;
        this.camShake = Math.max(this.camShake, 0.18);
        sound.playLabInject();
        this.spawnShockwave(this.playerPos, 3.8, 0x9c6bff);
        this.ui.onToast('💉 INJECTION 3/4 STARTED: Slowly implanting cellular tracker serum...', 'warn');
        this.ui.onSpeech('💉 Dr. Chen: "Carefully infusing micro-tracker serum — keep the syringe steady..."');
      }
      // Milestone 8 (42.8s): Post-Implant Vitals Wait & Sync Check
      if (this.labShotsReceived === 8 && t >= 42.8) {
        this.labShotsReceived = 9;
        this.labStudyStageText = '📊 Waiting for Tracker Sync & Heartbeat Check...';
        this.ui.onSpeech('🔬 Dr. Patel: "Signal locked! Watching ECG monitor to make sure specimen is calm before final booster."');
      }
      // Milestone 9 (49.0s): Begin Slow Final Shot 4/4 — Golden Vitality Booster (4.5s gradual infusion)
      if (this.labShotsReceived === 9 && t >= 49.0) {
        this.labShotsReceived = 10;
        this.camShake = Math.max(this.camShake, 0.16);
        sound.playLabInject();
        this.spawnShockwave(this.playerPos, 4.2, 0xffe066);
        this.ui.onToast('💉 FINAL SHOT 4/4 STARTED: Slowly administering golden vitality booster...', 'success');
        this.ui.onSpeech('💉 Dr. Vance: "Final vitality booster going in slowly... almost ready for wild release."');
      }
      // Milestone 10 (53.5s): Final Clearance & Slow Airlock Decompression
      if (this.labShotsReceived === 10 && t >= 53.5) {
        this.labShotsReceived = 11;
        this.hearts = this.maxHearts;
        this.labStudyStageText = '🚪 All Tests Cleared — Decompressing Release Airlock...';
        this.ui.onSpeech('🧬 Dr. Chen: "All 4 slow shots & studies complete! Cycling the South release airlock now..."');
      }
      // Milestone 11 (58.0s): Finally set you & all teammates in the Lab back FREE outside!
      if (t >= this.labStudyDuration) {
        this.releaseFromLabByScientists();
      }
    }

    if (this.attackCooldown > 0) this.attackCooldown = Math.max(0, this.attackCooldown - dt);
    if (this.attackAnimTimer > 0) this.attackAnimTimer = Math.max(0, this.attackAnimTimer - dt);
    if (this.pounceCooldown > 0) this.pounceCooldown = Math.max(0, this.pounceCooldown - dt);
    if (this.pounceCharging) {
      if (
        this.ragdollTimer > 0 ||
        this.blackoutTimer > 0 ||
        this.momGrabbed ||
        this.momBathMode ||
        this.labGrabActive ||
        this.policeCaptureStage ||
        this.isSleepingInBed ||
        this.isBurrowed ||
        this.isUnderwater
      ) {
        this.cancelPounceCharge();
      } else {
        this.pounceCharge = Math.min(this.pounceMaxCharge, this.pounceCharge + dt);
      }
    }
    if (this.pounceTimer > 0) {
      this.pounceTimer = Math.max(0, this.pounceTimer - dt);
      this.tryCatchPrey(this.playerPos, 2.75);
      this.npcManager.stunNearby(this.playerPos, 2.4, 3.2);
    }
    if (this.bedExitCooldown > 0) this.bedExitCooldown = Math.max(0, this.bedExitCooldown - dt);
    if (this.foodEatCooldown > 0) this.foodEatCooldown = Math.max(0, this.foodEatCooldown - dt);
    if (this.specialCooldown > 0) this.specialCooldown = Math.max(0, this.specialCooldown - dt);
    if (this.specialActiveTimer > 0) {
      this.specialActiveTimer = Math.max(0, this.specialActiveTimer - dt);
      if (this.specialActiveTimer <= 0 && this.scentLine) {
        this.scene.remove(this.scentLine);
        this.scentLine = null;
      }
    }
    if (this.invulnTimer > 0) this.invulnTimer -= dt;
    if (this.speedBoostTimer > 0) this.speedBoostTimer -= dt;
    if (this.spotlightLockout > 0) this.spotlightLockout -= dt;
    if (this.ragdollTimer > 0) {
      this.ragdollTimer = Math.max(0, this.ragdollTimer - dt);
      this.playerVel.x = 0;
      this.playerVel.z = 0;
      if (this.ragdollTimer <= 0 && this.wasInZoo && this.blackoutTimer <= 0) {
        this.zooRagdollCompleted = true;
        this.tranqWakeupTimer = this.tranqWakeupMax;
        this.ui.onToast('😵 Waking up from the tranquilizer! You feel slow & groggy at first, then gradually speed back up!', 'info');
      } else if (this.ragdollTimer <= 0 && this.isSleepingInBed && this.blackoutTimer <= 0) {
        this.tranqWakeupTimer = this.tranqWakeupMax;
        this.ui.onToast('🛏️ You woke up in your bed! Press JUMP (Space / Jump) to get out — you\'ll start slow & groggy before speeding back up!', 'success');
      }
    }

    let tranqSpeedMult = 1.0;
    this.playerGroggySway = 0;
    if (this.tranqOnsetTimer > 0 && this.blackoutTimer <= 0) {
      this.tranqOnsetTimer = Math.max(0, this.tranqOnsetTimer - dt);
      const onsetProg = 1 - this.tranqOnsetTimer / this.tranqOnsetMax;
      tranqSpeedMult = Math.max(0.08, 0.80 * Math.pow(1 - onsetProg, 1.35) + 0.08);
      this.playerGroggySway = Math.sin(this.elapsed * 4.5) * 0.28 * onsetProg;
      if (Math.random() < 0.16) {
        this.spawnParticles(this.playerPos.clone().add(new THREE.Vector3(0, 0.65, 0)), 0x2df2d0, 1, 1.8);
      }
      if (this.tranqOnsetTimer <= 0) {
        this.triggerTranquilizedToZoo('dart');
      }
    } else if (this.tranqWakeupTimer > 0 && this.ragdollTimer <= 0 && this.blackoutTimer <= 0) {
      this.tranqWakeupTimer = Math.max(0, this.tranqWakeupTimer - dt);
      const recov = 1 - this.tranqWakeupTimer / this.tranqWakeupMax;
      tranqSpeedMult = 0.22 + 0.78 * Math.pow(recov, 0.85);
      this.playerGroggySway = Math.sin(this.elapsed * 5.2) * 0.16 * (1 - recov);
      if (this.tranqWakeupTimer <= 0) {
        this.ui.onToast('⚡ The tranquilizer completely wore off — you are back at full speed!', 'success');
      }
    }

    if (this.decoyTimer > 0) {
      this.decoyTimer -= dt;
      if (this.decoyTimer <= 0 && this.decoyMesh) {
        this.scene.remove(this.decoyMesh);
        this.decoyMesh = null;
        this.decoyPos = null;
      }
    }

    if (this.keys['KeyR']) this.camYaw -= 2.1 * dt;

    const movementLocked =
      this.ragdollTimer > 0 ||
      this.blackoutTimer > 0 ||
      this.packOpen ||
      this.momGrabbed ||
      this.labGrabActive ||
      !!this.momBathMode ||
      this.isSleepingInBed ||
      !!this.policeCaptureStage;

    let moveX = 0;
    let moveZ = 0;
    if (!movementLocked) {
      if (this.keys['KeyW'] || this.keys['ArrowUp']) moveZ -= 1;
      if (this.keys['KeyS'] || this.keys['ArrowDown']) moveZ += 1;
      if (this.keys['KeyA'] || this.keys['ArrowLeft']) moveX -= 1;
      if (this.keys['KeyD'] || this.keys['ArrowRight']) moveX += 1;
      if (Math.abs(this.joyX) > 0.08 || Math.abs(this.joyY) > 0.08) {
        moveX += this.joyX;
        moveZ += this.joyY;
      }
    }

    const rawLen = Math.hypot(moveX, moveZ);
    const inputLen = Math.min(1, rawLen);
    let speedRatio = 0;
    if (this.isFlying || this.isBurrowed || this.isUnderwater) {
      this.isCrouching = false;
    }
    const baseSpeed =
      this.spec.speed *
      tranqSpeedMult *
      (this.speedBoostTimer > 0 ? 1.55 : 1.0) *
      (this.isBurrowed ? 0.92 : 1.0) *
      (this.isUnderwater ? 1.2 : 1.0) *
      (this.isFlying ? 1.38 : 1.0) *
      (this.pounceCharging ? 0.22 : this.isCrouching ? 0.58 : 1.0);

    if (rawLen > 0.05) {
      const sinC = Math.sin(this.camYaw);
      const cosC = Math.cos(this.camYaw);
      const worldDirX = (moveX * cosC + moveZ * sinC) / rawLen;
      const worldDirZ = (-moveX * sinC + moveZ * cosC) / rawLen;

      this.playerVel.x = THREE.MathUtils.lerp(this.playerVel.x, worldDirX * baseSpeed * inputLen, 10 * dt);
      this.playerVel.z = THREE.MathUtils.lerp(this.playerVel.z, worldDirZ * baseSpeed * inputLen, 10 * dt);

      const targetYaw = Math.atan2(worldDirX, worldDirZ);
      let diff = targetYaw - this.playerYaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.playerYaw += diff * Math.min(1, 12 * dt);
      speedRatio = Math.hypot(this.playerVel.x, this.playerVel.z) / this.spec.speed;
    } else if (this.pounceTimer <= 0) {
      const drag = this.ragdollTimer > 0 ? 3.2 : 8.5;
      this.playerVel.x *= Math.max(0, 1 - drag * dt);
      this.playerVel.z *= Math.max(0, 1 - drag * dt);
      speedRatio = Math.hypot(this.playerVel.x, this.playerVel.z) / this.spec.speed;
    }

    if (this.policeCaptureStage) {
      // Position driven live by Police Officer carry / Police Van cage drive!
      this.playerVel.set(0, 0, 0);
    } else if (this.isSleepingInBed) {
      this.playerPos.copy(HOUSE_PET_BED_POS);
      this.playerVel.set(0, 0, 0);
      this.sleepZzzTimer += dt;
      if (this.sleepZzzTimer >= 1.1) {
        this.sleepZzzTimer = 0;
        this.spawnParticles(this.playerPos.clone().add(new THREE.Vector3(0, 0.85, 0)), 0xd6e8ff, 3, 2.0);
        if (this.hearts < this.maxHearts) {
          this.hearts = Math.min(this.maxHearts, this.hearts + 1);
        }
      }
    } else if (this.momBathMode === 'washing') {
      // Sitting right inside the warm soapy bathtub while Mom washes you!
      this.playerPos.set(
        HOUSE_BATHTUB_POS.x,
        0.74 + Math.sin(this.elapsed * 5.5) * 0.05,
        HOUSE_BATHTUB_POS.z
      );
      this.playerVel.set(0, 0, 0);
      if (Math.random() < 0.25) {
        this.spawnParticles(this.playerPos.clone().add(new THREE.Vector3(0, 0.6, 0)), 0xb8f6ff, 2, 2.4);
      }
    } else if (this.isBurrowed) {
      this.drownTimer = 0;
      const bSubSteps = Math.max(1, Math.min(4, Math.ceil(Math.hypot(this.playerVel.x, this.playerVel.z) * dt / 0.35)));
      const bDt = dt / bSubSteps;
      for (let s = 0; s < bSubSteps; s++) {
        this.playerPos.x += this.playerVel.x * bDt;
        this.playerPos.z += this.playerVel.z * bDt;
        activeWorld.resolveCollisions(this.playerPos, 0.55, true);
      }
      if (this.activeServer === 'wildlands') {
        const coastX = this.world.getCoastlineX(this.playerPos.z);
        if (this.playerPos.x > coastX - 3) this.playerPos.x = coastX - 3;
      }
      this.playerPos.y = activeWorld.getTerrainHeight(this.playerPos.x, this.playerPos.z) - 2.6;
      if (rawLen > 0.1 && Math.random() < 0.25) {
        this.spawnParticles(this.playerPos, 0x69472b, 1, 2.2);
      }
    } else if (this.isUnderwater) {
      this.drownTimer = 0;
      let vy = 0;
      if (this.keys['Space'] || this.holdFlyUp) vy += 6.8;
      if (this.keys['ShiftLeft'] || this.keys['ShiftRight'] || this.keys['KeyC'] || this.holdFlyDown) vy -= 6.8;

      const uSubSteps = Math.max(1, Math.min(4, Math.ceil(Math.hypot(this.playerVel.x, this.playerVel.z) * dt / 0.35)));
      const uDt = dt / uSubSteps;
      for (let s = 0; s < uSubSteps; s++) {
        this.playerPos.x += this.playerVel.x * uDt;
        this.playerPos.z += this.playerVel.z * uDt;
        this.playerPos.y += vy * uDt;
        activeWorld.resolveCollisions(this.playerPos, 0.55, false);
      }

      const newGroundY = activeWorld.getTerrainHeight(this.playerPos.x, this.playerPos.z);
      const newDepth = activeWorld.getWaterDepthAt(this.playerPos.x, this.playerPos.z);
      if (newDepth < 0.2) {
        this.exitUnderwater();
      } else if (vy > 0 && this.playerPos.y >= WATER_LEVEL - 0.56) {
        // Keep pressing Up at the water surface -> JUMP right out of the water!
        this.isUnderwater = false;
        this.isGrounded = false;
        this.playerPos.y = WATER_LEVEL + 0.12;
        this.playerVel.y = Math.max(9.6, this.spec.jumpForce * 0.96);
        sound.playSplash();
        this.spawnParticles(this.playerPos, 0x7ef2ff, 14, 4.8);
      } else {
        this.playerPos.y = THREE.MathUtils.clamp(this.playerPos.y, newGroundY + 0.55, WATER_LEVEL - 0.55);
      }
      if (Math.random() < 0.22) {
        this.spawnParticles(this.playerPos, 0x9cf7ff, 1, 1.8);
      }
    } else {
      const preDepth = activeWorld.getWaterDepthAt(this.playerPos.x, this.playerPos.z);
      // Pressing Down while touching water dives straight underwater!
      if (this.spec.canDiveUnderwater && preDepth > 0.25 && this.holdFlyDown && !this.isFlying) {
        this.isUnderwater = true;
        this.isCrouching = false;
        this.playerPos.y = Math.max(activeWorld.getTerrainHeight(this.playerPos.x, this.playerPos.z) + 0.55, WATER_LEVEL - 1.15);
        this.playerVel.y = 0;
        sound.playSplash();
      } else if (this.spec.canDiveUnderwater && preDepth > 0.25 && this.holdFlyUp && this.isGrounded && !this.spec.canFly) {
        // Pressing Up while already up on water -> JUMP!
        this.isGrounded = false;
        this.playerVel.y = Math.max(9.6, this.spec.jumpForce * 0.96);
        sound.playSplash();
      }

      if (this.spec.canFly && (this.keys['Space'] || this.holdFlyUp) && this.ragdollTimer <= 0 && !this.packOpen) {
        this.isFlying = true;
        this.flyPadOpen = true;
        this.isGrounded = false;
        this.playerVel.y = THREE.MathUtils.lerp(this.playerVel.y, 10.2, 8 * dt);
      } else if (this.isFlying && this.spec.canFly) {
        if (this.keys['ShiftLeft'] || this.keys['ShiftRight'] || this.keys['KeyC'] || this.holdFlyDown) {
          this.playerVel.y = THREE.MathUtils.lerp(this.playerVel.y, -10.2, 8 * dt);
        } else {
          const targetGlideY = this.flyPadOpen ? 0.0 : -1.6;
          this.playerVel.y = THREE.MathUtils.lerp(this.playerVel.y, targetGlideY, 6 * dt);
        }
      } else {
        this.playerVel.y -= 28 * dt;
      }

      // Substep movement against solid colliders so fast sprints, flight & full-charge pounces NEVER clip through walls!
      const moveDist = Math.hypot(this.playerVel.x, this.playerVel.z) * dt;
      const subSteps = Math.max(1, Math.min(6, Math.ceil(moveDist / 0.32)));
      const subDt = dt / subSteps;
      for (let s = 0; s < subSteps; s++) {
        const preX = this.playerPos.x + this.playerVel.x * subDt;
        const preZ = this.playerPos.z + this.playerVel.z * subDt;
        this.playerPos.x = preX;
        this.playerPos.y += this.playerVel.y * subDt;
        this.playerPos.z = preZ;
        activeWorld.resolveCollisions(this.playerPos, 0.58, false);
        if (Math.abs(this.playerPos.x - preX) > 0.02) this.playerVel.x *= 0.25;
        if (Math.abs(this.playerPos.z - preZ) > 0.02) this.playerVel.z *= 0.25;
      }

      // Update glowing 3D Pounce Trajectory Arc & Ground Landing Ring while holding Pounce!
      this.updatePouncePreview(activeWorld);

      const nextGroundY = activeWorld.getTerrainHeight(this.playerPos.x, this.playerPos.z);
      const nextDepth = activeWorld.getWaterDepthAt(this.playerPos.x, this.playerPos.z);

      // Overhead steel roof bars inside the closed Zoo Holding Habitat keep you inside until you HIT THE BARS!
      if (this.activeServer === 'wildlands' && isInsideEnclosure(this.playerPos.x, this.playerPos.z) && !this.zoo.isEnclosureGateOpen()) {
        if (this.playerPos.y > nextGroundY + 5.2) {
          this.playerPos.y = nextGroundY + 5.2;
          if (this.playerVel.y > 0) this.playerVel.y = 0;
        }
      }

      const waterSurface = this.activeServer === 'city' ? 0.55 : WATER_LEVEL;
      const floorY = nextDepth > 0.15 ? waterSurface - 0.15 : nextGroundY;

      if (this.playerPos.y <= floorY) {
        this.playerPos.y = floorY;
        this.playerVel.y = 0;
        this.isGrounded = true;
        this.isFlying = false;
        this.flyPadOpen = false;
        this.holdFlyDown = false;
      } else {
        this.isGrounded = false;
      }

      if (this.playerPos.y > 46) this.playerPos.y = 46;

      // 5-SECOND LAND ANIMAL WATER DROWNING RULE!
      const touchingWater = nextDepth > 0.12 && this.playerPos.y <= waterSurface + 0.45 && !this.isFlying;
      if (touchingWater && !this.spec.canDiveUnderwater) {
        this.drownTimer += dt;
        if (Math.random() < 0.28) {
          this.spawnParticles(this.playerPos, 0xa8f6ff, 1, 2.5);
        }
        if (this.drownTimer >= 5.0) {
          this.triggerDrown();
        }
      } else {
        this.drownTimer = Math.max(0, this.drownTimer - dt * 2.5);
      }

      // WATER ANIMAL ON-LAND DEATH RULE (Pure sea animals die if stranded on land!)
      const onDryLand = nextDepth < 0.15;
      if (this.spec.diesOnLand && onDryLand && !this.isUnderwater && this.blackoutTimer <= 0) {
        this.beachedTimer += dt;
        if (Math.random() < 0.25) {
          this.spawnParticles(this.playerPos, 0xff6b6b, 1, 2.2);
        }
        if (this.beachedTimer >= 3.5) {
          this.triggerBeachedDeath();
        }
      } else {
        this.beachedTimer = Math.max(0, this.beachedTimer - dt * 3.5);
      }

      if (this.speedBoostTimer > 0 || this.specialActiveTimer > 0) {
        this.tryCatchPrey(this.playerPos, 1.8);
      }

      // === COZY HOUSE INTERACTIONS: EAT FROM YOUR FOOD BOWL & SLEEP IN YOUR OWN PET BED! ===
      if (this.activeServer === 'wildlands' && !this.isFlying && !this.momGrabbed && !this.momBathMode) {
        if (this.world.isFoodBowlFull() && this.foodEatCooldown <= 0 && Math.hypot(this.playerPos.x - HOUSE_FOOD_BOWL_POS.x, this.playerPos.z - HOUSE_FOOD_BOWL_POS.z) < 2.2) {
          this.world.setFoodBowlFull(false);
          this.foodEatCooldown = 4.0;
          this.hearts = Math.min(this.maxHearts, this.hearts + 2);
          sound.playToken();
          this.spawnParticles(HOUSE_FOOD_BOWL_POS.clone().add(new THREE.Vector3(0, 0.4, 0)), 0xffd24d, 18, 4.5);
          this.ui.onToast('🍽️ Yummy! You ate the fresh food your owners put in your bowl! (+2 Hearts)', 'success');
        }
        if (this.bedExitCooldown <= 0 && Math.hypot(this.playerPos.x - HOUSE_PET_BED_POS.x, this.playerPos.z - HOUSE_PET_BED_POS.z) < 1.55) {
          this.isSleepingInBed = true;
          this.isCrouching = false;
          this.playerPos.copy(HOUSE_PET_BED_POS);
          this.playerVel.set(0, 0, 0);
          sound.playSpecial();
          this.ui.onToast('😴 You curled up inside your own cozy bed! Press JUMP (Space / Jump) to get out!', 'info');
        }
      }
    }
    if (this.isUnderwater) {
      this.beachedTimer = 0;
    }

    // If Owner (Mom) is carrying you (outside grab OR inside bath time!), hold you visibly right in front of her!
    if ((this.momGrabbed || this.momBathMode === 'carrying') && this.momRef) {
      const mYaw = this.momRef.yaw || 0;
      this.playerPos.set(
        this.momRef.pos.x + Math.sin(mYaw) * 0.95,
        this.momRef.pos.y + 1.18,
        this.momRef.pos.z + Math.cos(mYaw) * 0.95
      );
      this.playerVel.set(0, 0, 0);
    }

    // Animate adorable 3D Baby Animals & Loyal 3D Animal Pack (0 friendly-fire damage!)
    this.updateBabies(dt, timeFrozen);
    this.packManager.update(dt, this.elapsed, {
      playerPos: this.playerPos,
      playerYaw: this.playerYaw,
      isFlying: this.isFlying,
      isUnderwater: this.isUnderwater,
      isBurrowed: this.isBurrowed,
      activeServer: this.activeServer,
      activeWorld,
      npcs: this.npcManager.npcs,
      adopters: this.activeServer === 'city' ? this.cityServer.adopters : this.world.mainAdoptionAdopters,
      timeFrozen,
      onPackAttackEnemy: (member, enemy) => {
        this.spawnParticles(enemy.pos, 0xffe066, 12, 4.5);
        this.spawnShockwave(enemy.pos, 4.5, 0x63f5be);
        sound.playAttack();
        this.ui.onSpeech(`🐺 Packmate ${member.spec.name} stunned ${enemy.name || 'guard'}!`);
      },
      onFriendlyFireShield: (member) => {
        this.spawnParticles(this.playerPos, 0x63f5be, 8, 3.2);
        this.ui.onSpeech(`🛡️ ${member.spec.name} (Pack Member) swiped nearby — 0 damage taken!`);
      },
      onPackmateLabShot: (member, stage) => {
        if (this.activeServer === 'wildlands' && Math.hypot(this.playerPos.x - member.pos.x, this.playerPos.z - member.pos.z) < 42) {
          this.spawnParticles(member.pos.clone().add(new THREE.Vector3(0, 0.7, 0)), stage === 'shot2' ? 0x2df5a8 : 0x38bdf8, 16, 4.2);
          if (stage === 'tag') {
            sound.playLabTag();
            this.ui.onSpeech(`🏷️ Lab Scientists attached a tracking tag to teammate ${member.spec.name}!`);
          } else {
            sound.playLabInject();
            this.ui.onSpeech(`💉 Lab Scientists gave teammate ${member.spec.name} a bio-research shot inside the Lab!`);
          }
        }
      },
      onPackmateLabReleased: (member) => {
        sound.playLabRelease();
        this.spawnParticles(member.pos, 0x4cffb0, 18, 4.8);
        this.ui.onToast(`🧬 Lab Scientists finished studying & giving shots to teammate ${member.spec.name} and set them back FREE!`, 'success');
        if (this.packOpen && this.ui.onPackRefresh) this.ui.onPackRefresh(this.getPackSummary());
      },
    });

    // Interactive Fun 3D Physics Toys: 3 Bouncy Trampolines & 6 Kickable Soccer/Beach Balls!
    if (this.activeServer === 'wildlands' && !this.momGrabbed && !this.momBathMode && !this.policeCaptureStage && !this.labGrabActive && !this.isSleepingInBed) {
      this.world.updateInteractiveToys(
        dt,
        this.elapsed,
        this.playerPos,
        this.playerVel,
        this.isBurrowed,
        this.isUnderwater,
        (tr) => {
          this.playerVel.y = tr.power;
          this.isGrounded = false;
          this.camShake = Math.max(this.camShake, 0.25);
          sound.playBounce();
          this.spawnShockwave(this.playerPos, 5.2, 0x38bdf8);
          this.spawnParticles(this.playerPos, 0x7ef7ff, 18, 5.5);
          this.addCombo('Super Trampoline Launch!', 1);
          this.completeChallenge('trampoline');
        },
        (ball) => {
          sound.playKick();
          this.spawnParticles(ball.pos, 0xffe066, 10, 4.0);
          this.addCombo(ball.kind === 'beach' ? 'Beach Ball Spike!' : 'Soccer Goal Kick!', 1);
          this.completeChallenge('ball');
        },
        (bush) => {
          if (this.hearts < this.maxHearts) this.hearts++;
          this.speedBoostTimer = Math.max(this.speedBoostTimer, 2.8);
          sound.playToken();
          this.spawnParticles(bush.pos.clone().add(new THREE.Vector3(0, 0.7, 0)), bush.berryColor, 16, 4.2);
          this.addCombo(`Foraged ${bush.kind}!`, 1);
          this.completeChallenge('berries');
          this.ui.onToast(`🫐 Foraged Wild ${bush.kind}! (+Heart & Speed Burst!)`, 'success');
        }
      );
    }

    // Track entering & escaping the City Zoo, Research Lab, Grand Pet Adoption Center, City Animal Pound, or Big City Pet Shelter!
    const playerInZoo = this.activeServer === 'wildlands' && isInsideZoo(this.playerPos.x, this.playerPos.z);
    const playerInHouse = this.activeServer === 'wildlands' && isInsideHouse(this.playerPos.x, this.playerPos.z);
    const playerInPound = this.activeServer === 'wildlands' && isInsidePound(this.playerPos.x, this.playerPos.z);
    const playerInLab = this.activeServer === 'wildlands' && isInsideLab(this.playerPos.x, this.playerPos.z);
    if (playerInLab) {
      this.wasInLab = true;
    } else if (this.activeServer === 'wildlands' && this.wasInLab && !isInsideLab(this.playerPos.x, this.playerPos.z)) {
      this.wasInLab = false;
      this.labStudyActive = false;
      this.labInjectAnimTimer = 0;
      const freedPack = this.packManager.releaseAllLabMembers(this.playerPos);
      sound.playVictory();
      this.addCombo('Escaped the Research Lab!', 3);
      this.completeChallenge('lab');
      const teamEscNote = freedPack.length > 0 ? ` (${freedPack.length} Pack Teammate${freedPack.length > 1 ? 's' : ''} crawled out with you!)` : '';
      this.ui.onToast(`🎉 YOU ESCAPED THE WHITE & BLUE RESEARCH LAB THROUGH THE VENT TUNNEL!!${teamEscNote}`, 'success');
    }
    if (playerInPound) {
      this.wasInPound = true;
    } else if (this.activeServer === 'wildlands' && this.wasInPound && this.playerPos.x < -178) {
      this.wasInPound = false;
      this.ui.onToast('🎉 YOU CRAWLED THROUGH THE POUND AIR VENT STRAIGHT BACK TO THE BIG FOREST!!', 'success');
      sound.playToken();
    }
    if (playerInZoo) {
      this.wasInZoo = true;
    } else if (this.activeServer === 'wildlands' && this.wasInZoo) {
      this.wasInZoo = false;
      this.hasEscapedZoo = true;
      this.escapedZooCount++;
      this.ui.onToast('🎉 YOU ESCAPED THE CITY ZOO!! Watch out — the 2 Zoo Guards & 2 Searchers will now shoot darts unless you Crouch (C)!', 'success');
      sound.playToken();
    }
    if (this.activeServer === 'wildlands' && this.wasInMainAdoption && !isInsideMainAdoption(this.playerPos.x, this.playerPos.z)) {
      this.wasInMainAdoption = false;
      this.ui.onToast('🎉 YOU ESCAPED THE GRAND PET ADOPTION CENTER RIGHT INTO THE MAIN WORLD!!', 'success');
      sound.playToken();
    }
    if (this.activeServer === 'city' && this.wasInShelter && !isInsideShelter(this.playerPos.x, this.playerPos.z)) {
      this.wasInShelter = false;
      this.ui.onToast('🎉 YOU ESCAPED THE BIG CITY PET SHELTER!! Explore the Big City or switch back to Wildlands!', 'success');
      sound.playToken();
    }

    // Outside-the-Zoo Spotlight Alert -> Guards physically rush out to shoot & catch you and put you back in the zoo! (Never triggers while crouching!)
    if (this.spotlightAlarmCooldown > 0) this.spotlightAlarmCooldown -= dt;
    if (this.activeServer === 'wildlands' && envState.spottedBySpotlight && !this.isCrouching && this.spotlightLockout <= 0 && this.blackoutTimer <= 0) {
      this.npcManager.triggerSpotlightAlert(this.playerPos);
      if (this.spotlightAlarmCooldown <= 0) {
        this.spotlightAlarmCooldown = 5.0;
        sound.playAlarm();
        this.ui.onToast('🚨 SPOTTED BY ZOO SPOTLIGHT! Guards are coming out to catch you & put you back in the zoo! (Run or Crouch!)', 'warn');
        this.ui.onSpeech('🚨 Zoo Guard: "Spotlight caught an escaped animal! Moving out to recapture it!"');
      }
    }

    // Update Caring Owners, 1 Beach Shore Fisher, Police Officer + Van, 4 Zookeepers, 4 White-Uniform Lab Workers & 2 Brown-Uniform Hunters!
    const stealthFactor =
      this.spec.id === 'cat' && this.specialActiveTimer > 0 ? 0.24 :
      (this.spec.id === 'owl' || this.spec.id === 'bat') && this.specialActiveTimer > 0 ? 0.3 :
      1.0;
    const owlSlowFactor = this.spec.id === 'owl' && this.specialActiveTimer > 0 ? 0.45 : 1.0;

    this.npcManager.update(dt, this.elapsed, {
      playerPos: this.playerPos,
      playerBurrowed: this.isBurrowed,
      playerUnderwater: this.isUnderwater,
      playerCrouching: this.isCrouching,
      playerSleeping: this.isSleepingInBed,
      playerInZoo,
      playerInHouse,
      hasEscapedZoo: this.hasEscapedZoo,
      momHoldingPlayer: this.momGrabbed,
      momBathActive: !!this.momBathMode,
      playerLabGrabbersNeeded: this.spec.labGrabbersNeeded || 2,
      labGrabActive: this.labGrabActive,
      labStabPhase: this.labStabPhase,
      labReleaseCooldown: this.labReleaseCooldown,
      packMembers: this.packManager.members,
      babies: this.babies,
      stealthFactor,
      owlSlowFactor,
      decoyPos: this.decoyPos,
      ragdollActive: this.ragdollTimer > 0 || this.blackoutTimer > 0 || this.tranqOnsetTimer > 0,
      timeFrozen,
      activeWorld,
      onLabGrabStart: (cnt) => {
        if (this.invulnTimer > 0) return;
        this.startLabGrab(cnt);
      },
      onPackmateLabCapture: (member) => {
        sound.playDartStab();
        this.spawnParticles(member.pos, 0x38bdf8, 18, 4.8);
        const idx = this.packManager.members.indexOf(member);
        this.packManager.sendMemberToLab(member, Math.max(0, idx));
        this.ui.onToast(
          `🧪 LAB WORKERS TOOK TEAMMATE ${member.spec.name} TO THE RESEARCH LAB! Scientists are studying & giving them shots before setting them free!`,
          'warn'
        );
        this.ui.onSpeech(`🧪 Lab Worker: "Got teammate ${member.spec.name}! Transported to the White & Blue Research Lab!"`);
        if (this.packOpen && this.ui.onPackRefresh) this.ui.onPackRefresh(this.getPackSummary());
      },
      onDartFired: () => sound.playDartShoot(),
      onDartHit: () => {
        if (this.invulnTimer > 0) return;
        this.triggerDartSedation();
      },
      onGuardCatch: () => {
        if (this.invulnTimer > 0) return;
        this.triggerTranquilizedToZoo('guard_capture');
      },
      onPackmateDartHit: (member) => {
        sound.playTranquilized();
        this.spawnParticles(member.pos, 0x2df2d0, 14, 4);
        this.ui.onToast(`💉 Teammate ${member.spec.name} got hit by a tranquilizer dart! Getting slower & slower before collapsing...`, 'warn');
      },
      onBabyDartHit: (baby) => {
        sound.playTranquilized();
        this.spawnParticles(baby.pos, 0x2df2d0, 12, 3.5);
        this.ui.onToast(`💉 Baby ${baby.spec.name} got hit by a tranquilizer dart! Getting slower & slower before collapsing...`, 'warn');
      },
      onHunterCatch: (hunter) => {
        if (this.invulnTimer > 0) return;
        this.triggerHunterCapture(hunter);
      },
      onPoliceCalled: () => {
        sound.playAlarm();
        this.ui.onToast('🎣📞 THE BEACH FISHER SPOTTED YOU ON THE SURFACE & CALLED THE POLICE!! Dive underwater or run before the Police Van catches you!', 'warn');
      },
      onPoliceCarryUpdate: (pos, yaw, stage) => {
        if (!this.policeCaptureStage) {
          sound.playAlarm();
          this.ui.onToast('🚓 POLICE CAUGHT YOU! Putting you in the Police Van cage & driving you live to the City Animal Pound!', 'warn');
        }
        this.policeCaptureStage = stage;
        this.isUnderwater = false;
        this.isFlying = false;
        this.isBurrowed = false;
        this.isCrouching = false;
        this.momGrabbed = false;
        this.momBathMode = null;
        this.isSleepingInBed = false;
        this.playerPos.copy(pos);
        this.playerYaw = yaw;
        this.playerVel.set(0, 0, 0);
      },
      onPoliceDeliveredToPound: () => {
        this.policeCaptureStage = null;
        this.wasInPound = true;
        this.playerPos.copy(POUND_BOUNDS.dropPos);
        this.playerVel.set(0, 0, 0);
        this.invulnTimer = 2.0;
        sound.playAlarm();
        this.ui.onToast(
          '🏢 YOU ARE IN THE CITY ANIMAL POUND! Meet the other animals, then BREAK THE BACK AIR VENT (1 Hit — Attack / F) and crawl through to escape to the Big Forest!',
          'warn'
        );
      },
      onMomStartBathCarry: (mom) => {
        this.momBathMode = 'carrying';
        this.momRef = mom;
        this.isCrouching = false;
        this.isFlying = false;
        this.isBurrowed = false;
        sound.playSpecial();
        this.ui.onToast('🛁 BATH TIME! Mom gently picked you up to wash you in the Bathroom Bathtub! (Press Jump anytime to hop out!)', 'info');
      },
      onMomStartBathWash: () => {
        this.momBathMode = 'washing';
        sound.playSplash();
        this.spawnParticles(HOUSE_BATHTUB_POS.clone().add(new THREE.Vector3(0, 0.5, 0)), 0x8ef7ff, 22, 4.5);
        this.ui.onToast('🧼 Mom turned on the warm bathwater & is washing you with soap bubbles! (Press Jump to hop out!)', 'info');
      },
      onMomFinishBath: () => {
        this.momBathMode = null;
        this.momRef = null;
        this.hearts = this.maxHearts;
        this.playerPos.set(HOUSE_BATHTUB_POS.x, 0.32, HOUSE_BATHTUB_POS.z + 2.3);
        sound.playToken();
        this.spawnParticles(this.playerPos.clone().add(new THREE.Vector3(0, 0.5, 0)), 0x8ef7ff, 24, 5.0);
        this.ui.onToast('✨ All clean & fluffy! Mom finished your warm bath! (Full Hearts restored!)', 'success');
      },
      onOwnerFedYou: () => {
        sound.playToken();
        this.spawnParticles(HOUSE_FOOD_BOWL_POS.clone().add(new THREE.Vector3(0, 0.5, 0)), 0xffd24d, 16, 4.0);
        this.ui.onToast('🍽️ Dad filled your kitchen food bowl with fresh yummy food! Walk over to eat & heal!', 'info');
      },
      onMomPutInHouse: () => {
        this.momGrabbed = false;
        this.momRef = null;
        this.playerPos.set(-5.8, 0.3, 5.2);
        this.playerVel.set(0, 0, 0);
        this.invulnTimer = 2.0;
        this.ui.onToast('🏠 Mom brought you safely back inside the house! Next time she grabs you outside, press JUMP (Space) to break out!', 'info');
      },
      onOwnerCatch: (owner) => {
        if (this.invulnTimer > 0 || this.momGrabbed || this.momBathMode || playerInHouse) return;
        if (owner.name === 'Owner (Mom)') {
          // Mom ONLY grabs you and puts you back in the house if you go OUT of the house!
          this.momGrabbed = true;
          this.momRef = owner;
          this.isCrouching = false;
          this.isFlying = false;
          this.isBurrowed = false;
          sound.playAlarm();
          this.spawnParticles(this.playerPos, 0xff6b8a, 18, 4.5);
          this.ui.onToast(
            '👩 MOM GRABBED YOU OUTSIDE THE HOUSE! She\'s carrying you back inside — press JUMP (Space / Jump) to break out!',
            'warn'
          );
          return;
        }
        // Dad ONLY shoos you back if he sees you OUTSIDE the house! (Never harms or kills you!)
        this.invulnTimer = 2.4;
        sound.playAttack();
        this.spawnParticles(this.playerPos, 0xffd266, 14, 4.5);
        const dx = this.playerPos.x - owner.pos.x;
        const dz = this.playerPos.z - owner.pos.z;
        const len = Math.max(0.01, Math.hypot(dx, dz));
        this.playerVel.x = (dx / len) * 14;
        this.playerVel.z = (dz / len) * 14;
        this.playerVel.y = 6.0;
        this.ui.onToast(`🏠 Dad saw you outside and shooed you back toward the house!`, 'info');
      },
      onSpeech: (name, line, role) => {
        const icon = role === 'lab' ? '🧪' : role === 'police' ? '🚓' : role === 'fisher' ? '🎣' : role === 'zookeeper' ? '🔫' : role === 'hunter' ? '🕸️' : '🏠';
        this.ui.onSpeech(`${icon} ${name}: "${line}"`);
      },
    });

    // Check Escape Token Collection (works in both Wildlands & Big City Server!)
    const activeTokens = this.activeServer === 'city' ? this.cityServer.cityTokens : this.world.tokens;
    for (const t of activeTokens) {
      if (t.collected) continue;
      if (t.underwater && !this.isUnderwater) continue;
      const d = Math.hypot(this.playerPos.x - t.x, this.playerPos.z - t.z);
      const dy = Math.abs(this.playerPos.y - t.baseY);
      if (d < 2.8 && dy < 3.4) {
        t.collected = true;
        t.mesh.visible = false;
        this.tokensCollected++;
        sound.playToken();
        this.spawnParticles(new THREE.Vector3(t.x, t.baseY, t.z), 0xffe045, 24, 6);
        if (this.tokensCollected === this.tokensNeeded) {
          this.ui.onToast(`✨ Collected ${t.label}! Wild Freedom Sanctuary is UNLOCKED in the Big Forest (Wildlands NW)!`, 'success');
        } else {
          this.ui.onToast(`⭐ Collected ${t.label}! (${this.tokensCollected}/${this.tokensNeeded} needed for Freedom)`, 'success');
        }
      }
    }

    // Check Victory at Wild Freedom Sanctuary Arch!
    if (this.activeServer === 'wildlands' && unlocked && !this.freeRoamAfterWin) {
      const distSanctuary = Math.hypot(
        this.playerPos.x - this.world.sanctuaryPos.x,
        this.playerPos.z - this.world.sanctuaryPos.z
      );
      if (distSanctuary < 5.5) {
        this.mode = 'won';
        sound.playVictory();
        this.ui.onModeChanged('won');
      }
    }

    this.playerRig.root.position.copy(this.playerPos);
    this.playerRig.root.rotation.y = this.playerYaw;
    this.playerRig.root.rotation.z = this.ragdollTimer > 0 ? 0 : (this.playerGroggySway || 0);
    if (this.contactShadow) {
      const groundAtPlayer = playerInHouse ? 0.28 : activeWorld.getTerrainHeight(this.playerPos.x, this.playerPos.z);
      const lift = Math.max(0, this.playerPos.y - groundAtPlayer);
      const showShadow = !this.isBurrowed && !this.isUnderwater && lift < 9.0 && !this.policeCaptureStage;
      this.contactShadow.visible = showShadow;
      if (showShadow) {
        this.contactShadow.position.set(this.playerPos.x, groundAtPlayer + 0.03, this.playerPos.z);
        const s = (0.78 + lift * 0.14);
        this.contactShadow.scale.set(s, s, 1);
        this.contactShadow.material.opacity = Math.max(0.06, 0.78 * (1 - lift / 9.0));
      }
    }
    animateAnimal(this.playerRig, {
      time: this.elapsed,
      speedRatio,
      isGrounded: this.isGrounded,
      isFlying: this.isFlying,
      isUnderwater: this.isUnderwater,
      isBurrowed: this.isBurrowed,
      isCrouching: this.isCrouching,
      attackTimer: this.attackAnimTimer,
      specialTimer: this.specialActiveTimer,
      ragdollTimer: this.ragdollTimer,
      animalId: this.spec.id,
    });

    // Real-life Environmental Feedback: Surface-aware pawsteps, dust/snow/sand puffs & concentric water ripples!
    const curWaterDepth = activeWorld.getWaterDepthAt(this.playerPos.x, this.playerPos.z);
    const inOrOnWater = curWaterDepth > 0.12 && this.playerPos.y <= WATER_LEVEL + 0.55 && !this.isFlying && !this.isBurrowed;
    if (inOrOnWater && speedRatio > 0.08) {
      this.rippleTimer -= dt;
      if (this.rippleTimer <= 0) {
        this.rippleTimer = 0.28;
        this.spawnShockwave(new THREE.Vector3(this.playerPos.x, WATER_LEVEL + 0.04, this.playerPos.z), 2.4, 0xcff6ff);
        if (!this.isUnderwater) sound.playStep('water');
      }
    } else if (this.isGrounded && !this.isFlying && !this.isBurrowed && !this.isSleepingInBed && speedRatio > 0.18 && !this.momGrabbed && !this.policeCaptureStage) {
      this.stepTimer -= dt;
      if (this.stepTimer <= 0) {
        this.stepTimer = Math.max(0.18, 0.34 - speedRatio * 0.14);
        const curB = this.activeServer === 'wildlands' ? this.world.getBiomeAt(this.playerPos.x, this.playerPos.z) : 'city';
        if (playerInHouse) {
          sound.playStep('wood');
        } else if (curB === 'snow' || curB === 'crystal') {
          sound.playStep('snow');
          this.spawnParticles(new THREE.Vector3(this.playerPos.x, this.playerPos.y + 0.08, this.playerPos.z), 0xf0f8ff, 2, 1.5);
        } else if (curB === 'desert' || curB === 'beach') {
          sound.playStep('grass');
          this.spawnParticles(new THREE.Vector3(this.playerPos.x, this.playerPos.y + 0.08, this.playerPos.z), 0xe6c88a, 2, 1.4);
        } else {
          sound.playStep('grass');
          if (speedRatio > 0.65) {
            this.spawnParticles(new THREE.Vector3(this.playerPos.x, this.playerPos.y + 0.06, this.playerPos.z), 0x8b7355, 1, 1.2);
          }
        }
      }
    }

    // Subtle real-life wildlife camera FOV shift during sprint, pounce, or fast flight!
    const targetFov = this.pounceTimer > 0 ? 64 : (speedRatio > 0.75 || this.isFlying ? 60 : 56);
    if (Math.abs(this.camera.fov - targetFov) > 0.05) {
      this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, targetFov, Math.min(1, 5 * dt));
      this.camera.updateProjectionMatrix();
    }

    const targetDist = (this.isBurrowed ? 9.6 : this.isUnderwater ? 6.2 : this.camDist) + (this.pounceCharging ? 1.4 : 0);
    const targetPitch = this.isBurrowed ? 0.56 : this.camPitch;
    const camX = this.playerPos.x + Math.sin(this.camYaw) * Math.cos(targetPitch) * targetDist;
    const camY = this.playerPos.y + (this.isBurrowed ? 2.45 : 1.15) + Math.sin(targetPitch) * targetDist;
    const camZ = this.playerPos.z + Math.cos(this.camYaw) * Math.cos(targetPitch) * targetDist;

    let finalCamY = camY;
    if (!this.isBurrowed && !this.isUnderwater) {
      const camGround = activeWorld.getTerrainHeight(camX, camZ);
      finalCamY = Math.max(camY, camGround + 0.9);
    }

    const shakeMag = this.camShake > 0.01 ? this.camShake * 0.24 : 0;
    const shakeX = shakeMag ? Math.sin(this.elapsed * 58) * shakeMag : 0;
    const shakeY = shakeMag ? Math.cos(this.elapsed * 49) * shakeMag * 0.7 : 0;
    this.camera.position.lerp(new THREE.Vector3(camX + shakeX, finalCamY + shakeY, camZ), Math.min(1, 10 * dt));
    this.camera.lookAt(this.playerPos.x, this.playerPos.y + (this.isBurrowed ? 1.35 : 0.72), this.playerPos.z);
  }

  updateFX(dt) {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const pr = this.projectiles[i];
      pr.life -= dt;
      pr.pos.addScaledVector(pr.vel, dt);
      pr.mesh.position.copy(pr.pos);
      const hit =
        pr.kind === 'ice'
          ? this.npcManager.freezeNearby(pr.pos, 2.5, 8.5)
          : this.npcManager.stunNearby(pr.pos, 2.2, pr.kind === 'fire' ? 5.5 : 4.4);
      if (hit > 0 || pr.life <= 0) {
        if (hit > 0) this.spawnParticles(pr.pos, pr.kind === 'ice' ? 0x9cf7ff : pr.kind === 'water' ? 0x45d9ff : 0xffae30, 12, 4.5);
        this.scene.remove(pr.mesh);
        this.projectiles.splice(i, 1);
      }
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      p.vel.y -= 11 * dt;
      p.mesh.position.addScaledVector(p.vel, dt);
      p.mesh.scale.setScalar(Math.max(0.01, p.life * 1.4));
      if (p.life <= 0) {
        this.scene.remove(p.mesh);
        this.particles.splice(i, 1);
      }
    }

    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const s = this.shockwaves[i];
      s.life -= dt;
      const prog = 1 - s.life / s.maxLife;
      const sc = 0.5 + prog * s.maxRadius;
      s.mesh.scale.setScalar(sc);
      s.mesh.material.opacity = (1 - prog) * 0.85;
      if (s.life <= 0) {
        this.scene.remove(s.mesh);
        this.shockwaves.splice(i, 1);
      }
    }
  }

  toggleTimeOfDay() {
    this.zoo.setDayTime(this.lastNightToggle ? 0.22 : 0.74);
    this.lastNightToggle = !this.lastNightToggle;
  }

  toggleMap(open, mode) {
    this.mapOpen = open !== undefined ? open : !this.mapOpen;
    if (mode) this.mapMode = mode;
    if (this.ui.onMapToggle) this.ui.onMapToggle(this.mapOpen, this.mapMode);
  }

  bindEvents() {
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });

    window.addEventListener('keydown', (e) => {
      if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
      this.keys[e.code] = true;
      if (this.mode !== 'playing') return;

      if (e.code === 'KeyP') {
        this.togglePackModal();
        return;
      }
      if (this.packOpen) return;

      if (this.labGrabActive && (e.code === 'Space' || e.code === 'KeyF')) {
        if (!e.repeat) this.struggleLabGrab();
        return;
      }
      if (e.code === 'Space' && (this.isSleepingInBed || this.momBathMode || this.momGrabbed || !this.spec.canFly)) this.triggerJump();
      if (e.code === 'KeyQ' && !e.repeat) this.startPounceCharge();
      if (e.code === 'KeyF') this.triggerAttack();
      if (e.code === 'KeyE') this.triggerSpecial();
      if (e.code === 'KeyB') this.toggleBurrow();
      if (e.code === 'KeyC' && !this.isFlying && !this.isUnderwater) this.toggleCrouch();
      if (e.code === 'KeyN') this.buildOrHatchNest();
      if (e.code === 'KeyM') this.toggleMap();
      if (e.code === 'KeyT') this.triggerTimeStop();
      if (e.code === 'Digit1') this.triggerHamsterFire();
      if (e.code === 'Digit2') this.triggerHamsterWater();
      if (e.code === 'Digit3') this.triggerHamsterFreeze();
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.code] = false;
      if (e.code === 'KeyQ') this.releasePounceCharge();
    });

    const canvasTouches = new Map();
    let lastPinchDist = null;

    this.canvas.addEventListener('pointerdown', (e) => {
      if (this.mode !== 'playing') return;
      if (e.target !== this.canvas) return;
      if (e.button === 2) {
        this.triggerSpecial();
        return;
      }
      if (e.pointerType !== 'mouse') {
        e.preventDefault();
      }
      canvasTouches.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (canvasTouches.size === 1) {
        this.touchCamId = e.pointerId;
        this.isDraggingCam = true;
        this.lastMouseX = e.clientX;
        this.lastMouseY = e.clientY;
        lastPinchDist = null;
      } else if (canvasTouches.size === 2) {
        const pts = Array.from(canvasTouches.values());
        lastPinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      }
    });

    window.addEventListener('pointermove', (e) => {
      if (!canvasTouches.has(e.pointerId)) return;
      canvasTouches.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (canvasTouches.size >= 2) {
        const pts = Array.from(canvasTouches.values());
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        if (lastPinchDist !== null) {
          this.camDist = THREE.MathUtils.clamp(this.camDist - (dist - lastPinchDist) * 0.025, 3.8, 14);
        }
        lastPinchDist = dist;
        return;
      }
      if (!this.isDraggingCam || e.pointerId !== this.touchCamId) return;
      const dx = e.clientX - this.lastMouseX;
      const dy = e.clientY - this.lastMouseY;
      this.lastMouseX = e.clientX;
      this.lastMouseY = e.clientY;
      this.camYaw -= dx * 0.0068;
      this.camPitch = THREE.MathUtils.clamp(this.camPitch + dy * 0.0052, 0.08, 1.15);
    });

    const endCamDrag = (e) => {
      canvasTouches.delete(e.pointerId);
      if (canvasTouches.size < 2) lastPinchDist = null;
      if (e.pointerId === this.touchCamId) {
        if (canvasTouches.size === 1) {
          const [[nextId, pt]] = canvasTouches.entries();
          this.touchCamId = nextId;
          this.isDraggingCam = true;
          this.lastMouseX = pt.x;
          this.lastMouseY = pt.y;
        } else {
          this.touchCamId = null;
          this.isDraggingCam = false;
        }
      }
    };
    window.addEventListener('pointerup', endCamDrag);
    window.addEventListener('pointercancel', endCamDrag);
    window.addEventListener('blur', () => {
      canvasTouches.clear();
      lastPinchDist = null;
      this.touchCamId = null;
      this.isDraggingCam = false;
      this.holdFlyUp = false;
      this.holdFlyDown = false;
      this.cancelPounceCharge();
    });

    this.canvas.addEventListener('wheel', (e) => {
      this.camDist = THREE.MathUtils.clamp(this.camDist + e.deltaY * 0.005, 3.8, 14);
    });

    this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  }
}
