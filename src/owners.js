import * as THREE from 'three';
import { getTerrainHeight, WATER_LEVEL } from './world.js';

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

const FISHER_LINES = [
  'Sonar locked! Firing marine tranquilizer dart!',
  'Huge catch under the boat—haul it to the Zoo Aquarium!',
  'Ready the harpoon tranq! Sea creature spotted!',
  'Dropping the ocean net—off to the Zoo water tank!',
];

export function buildHumanMesh({
  shirtColor,
  pantsColor,
  hatColor = null,
  skinColor = 0xe8b490,
  hairColor = 0x3b281c,
  isZookeeper = false,
  isHunter = false,
  isVisitor = false,
  hasBackpack = false,
  hasCamera = false,
  scale = 1.0,
}) {
  const root = new THREE.Group();
  const skinMat = new THREE.MeshStandardMaterial({ color: skinColor, roughness: 0.62 });
  const shirtMat = new THREE.MeshStandardMaterial({ color: shirtColor, roughness: 0.82 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: pantsColor, roughness: 0.86 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: 0x26201c, roughness: 0.72 });
  const soleMat = new THREE.MeshStandardMaterial({ color: 0xe6e6e4, roughness: 0.85 });
  const beltMat = new THREE.MeshStandardMaterial({ color: 0x2e1f14, roughness: 0.65 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xe8c448, metalness: 0.82, roughness: 0.25 });
  const hairMat = new THREE.MeshStandardMaterial({ color: hairColor, roughness: 0.85 });
  const hatMat = hatColor ? new THREE.MeshStandardMaterial({ color: hatColor, roughness: 0.78 }) : null;

  const body = new THREE.Group();
  root.add(body);

  // Realistic Articulated Legs + Lace-Up Boots/Sneakers
  const legs = [];
  for (const s of [-1, 1]) {
    const legPivot = new THREE.Group();
    legPivot.position.set(s * 0.165, 0.94, 0);
    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.115, 0.34, 8, 12), pantsMat);
    thigh.position.y = -0.22;
    thigh.castShadow = true;
    const shin = new THREE.Mesh(new THREE.CapsuleGeometry(0.095, 0.34, 8, 12), pantsMat);
    shin.position.y = -0.58;
    shin.castShadow = true;
    const shoe = new THREE.Mesh(new THREE.SphereGeometry(0.125, 12, 10), shoeMat);
    shoe.scale.set(0.88, 0.56, 1.55);
    shoe.position.set(0, -0.84, 0.08);
    const sole = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.04, 0.34), soleMat);
    sole.position.set(0, -0.9, 0.08);
    legPivot.add(thigh, shin, shoe, sole);
    body.add(legPivot);
    legs.push(legPivot);
  }

  // Sculpted Torso, Waist Belt, Collar & Chest Details
  const pelvis = new THREE.Mesh(new THREE.SphereGeometry(0.27, 14, 12), pantsMat);
  pelvis.scale.set(1.08, 0.65, 0.82);
  pelvis.position.y = 0.98;
  body.add(pelvis);

  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.275, 0.28, 0.085, 16), beltMat);
  belt.scale.set(1.06, 1, 0.8);
  belt.position.y = 1.07;
  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.08, 0.05), brassMat);
  buckle.position.set(0, 1.07, 0.23);
  body.add(belt, buckle);

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.285, 0.52, 10, 16), shirtMat);
  torso.position.y = 1.44;
  torso.scale.set(1.12, 1.0, 0.76);
  torso.castShadow = true;
  body.add(torso);

  // Tailored Shirt Collar & Neck
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.17, 0.09, 12), shirtMat);
  collar.position.y = 1.82;
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.11, 0.16, 12), skinMat);
  neck.position.y = 1.9;
  body.add(collar, neck);

  // Uniform Badge / Pockets for Zookeepers & Hunters
  if (isZookeeper || isHunter) {
    const badge = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.02, 8), brassMat);
    badge.rotation.x = Math.PI / 2;
    badge.position.set(0.15, 1.6, 0.22);
    body.add(badge);
  }
  if (hasBackpack) {
    const packMat = new THREE.MeshStandardMaterial({ color: 0x2f5a8a, roughness: 0.82 });
    const pack = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.48, 0.2), packMat);
    pack.position.set(0, 1.46, -0.26);
    pack.castShadow = true;
    body.add(pack);
  }

  // Sculpted Arms (Shoulder cap, Sleeve, Forearm & Hand)
  const arms = [];
  for (const s of [-1, 1]) {
    const armPivot = new THREE.Group();
    armPivot.position.set(s * 0.37, 1.72, 0);
    const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), shirtMat);
    const upperArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.088, 0.28, 8, 10), shirtMat);
    upperArm.position.y = -0.17;
    upperArm.castShadow = true;
    const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.072, 0.26, 8, 10), isVisitor ? skinMat : shirtMat);
    forearm.position.y = -0.44;
    forearm.castShadow = true;
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.082, 10, 8), skinMat);
    hand.scale.set(0.85, 1.05, 1.15);
    hand.position.y = -0.62;
    armPivot.add(shoulder, upperArm, forearm, hand);
    body.add(armPivot);
    arms.push(armPivot);
  }

  // Lifelike Sculpted Head: Cranium, Jaw, Nose, Ears, Eyes with Irises, Eyebrows & Hair!
  const head = new THREE.Group();
  head.position.set(0, 2.1, 0);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.225, 18, 16), skinMat);
  skull.scale.set(0.94, 1.08, 0.98);
  skull.castShadow = true;
  head.add(skull);

  // Sculpted Nose & Ears
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.085, 8), skinMat);
  nose.rotation.x = Math.PI / 2 - 0.15;
  nose.position.set(0, -0.01, 0.225);
  head.add(nose);

  const scleraMat = new THREE.MeshBasicMaterial({ color: 0xfafafa });
  const irisMat = new THREE.MeshBasicMaterial({ color: 0x261e18 });
  const mouthMat = new THREE.MeshBasicMaterial({ color: 0x9c5548 });
  for (const s of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), skinMat);
    ear.scale.set(0.45, 1.15, 0.75);
    ear.position.set(s * 0.21, 0.0, -0.01);
    head.add(ear);

    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), scleraMat);
    sclera.scale.set(1.1, 0.85, 0.6);
    sclera.position.set(s * 0.078, 0.038, 0.195);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.019, 8, 8), irisMat);
    pupil.position.set(s * 0.078, 0.038, 0.212);
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.016, 0.02), hairMat);
    brow.position.set(s * 0.078, 0.082, 0.2);
    head.add(sclera, pupil, brow);
  }
  const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.015, 0.016), mouthMat);
  mouth.position.set(0, -0.095, 0.205);
  head.add(mouth);

  // Sculpted Hair Cap
  const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.235, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.56), hairMat);
  hairCap.scale.set(0.96, 1.06, 1.02);
  hairCap.position.y = 0.025;
  hairCap.rotation.x = -0.22;
  head.add(hairCap);

  // Hat (Safari Pith Helmet for Zookeeper, Field Hat for Hunter, Sun Cap for Owners/Visitors)
  if (hatMat) {
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.38, 0.055, 16), hatMat);
    brim.position.y = 0.14;
    const crown = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), hatMat);
    crown.position.y = 0.15;
    head.add(brim, crown);
  }
  body.add(head);

  // Optional Visitor Camera (with clickable flash!)
  let cameraFlash = null;
  if (hasCamera) {
    const camBody = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.11, 0.1), new THREE.MeshStandardMaterial({ color: 0x1a1d22, roughness: 0.4, metalness: 0.5 }));
    camBody.position.set(0, 1.48, 0.26);
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.04, 0.08, 10), new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.85, roughness: 0.15 }));
    lens.rotation.x = Math.PI / 2;
    lens.position.set(0, 1.48, 0.32);
    cameraFlash = new THREE.Mesh(
      new THREE.SphereGeometry(0.12, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 })
    );
    cameraFlash.position.set(0, 1.54, 0.36);
    cameraFlash.visible = false;
    body.add(camBody, lens, cameraFlash);
  }

  // Zookeeper holds a detailed 3D Tranquilizer Dart Rifle with optical scope!
  let gunTip = null;
  if (isZookeeper) {
    const gunGroup = new THREE.Group();
    gunGroup.position.set(0, -0.58, 0.22);
    const metal = new THREE.MeshStandardMaterial({ color: 0x242b32, metalness: 0.78, roughness: 0.28 });
    const stock = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.13, 0.44), new THREE.MeshStandardMaterial({ color: 0x5c391d, roughness: 0.72 }));
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.042, 0.76, 10), metal);
    barrel.rotation.x = Math.PI / 2;
    barrel.position.set(0, 0.05, 0.38);
    const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.3, 10), metal);
    scope.rotation.x = Math.PI / 2;
    scope.position.set(0, 0.13, 0.18);
    const canister = new THREE.Mesh(
      new THREE.CylinderGeometry(0.038, 0.038, 0.18, 10),
      new THREE.MeshStandardMaterial({ color: 0x39e5c6, emissive: 0x169c84, emissiveIntensity: 0.85 })
    );
    canister.position.set(0, -0.06, 0.28);
    gunGroup.add(stock, barrel, scope, canister);
    arms[1].add(gunGroup);
    gunTip = new THREE.Object3D();
    gunTip.position.set(0, 0.05, 0.8);
    gunGroup.add(gunTip);
  } else if (!isVisitor) {
    // Owner or Brown-Uniform Hunter carries a capture net!
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, isHunter ? 1.48 : 1.05, 8),
      new THREE.MeshStandardMaterial({ color: isHunter ? 0x4a2e18 : 0x8a5b32, roughness: 0.72 })
    );
    pole.rotation.x = Math.PI / 3;
    pole.position.set(0, -0.6, 0.42);
    const hoop = new THREE.Mesh(
      new THREE.TorusGeometry(isHunter ? 0.42 : 0.28, 0.03, 8, 18),
      new THREE.MeshStandardMaterial({ color: isHunter ? 0x8f7454 : 0xdbe2e8, metalness: 0.45, roughness: 0.4 })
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

  if (scale !== 1.0) root.scale.setScalar(scale);

  // Alert indicator ring above head
  const alertDot = new THREE.Mesh(
    new THREE.ConeGeometry(0.16, 0.44, 6),
    new THREE.MeshBasicMaterial({ color: isZookeeper ? 0x2df2d0 : isHunter ? 0x9c5a24 : 0xff4c3b })
  );
  alertDot.rotation.x = Math.PI;
  alertDot.position.y = 2.88;
  alertDot.visible = false;
  root.add(alertDot);

  return { root, body, legs, arms, head, stunGroup, iceBlock, alertDot, gunTip, cameraFlash };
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
      speed: 6.4,
      visionRange: 24,
      waypoints: [
        new THREE.Vector3(-4, 0, 11.5),
        new THREE.Vector3(7, 0, 11.5),
        new THREE.Vector3(6, 0, 4),
        new THREE.Vector3(-4, 0, 4),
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
    // OCEAN FISHER 1 (Realistic 3D Fishing Trawler Boat patrolling Vibrant Coral Reef!)
    {
      server: 'wildlands',
      role: 'fisher',
      name: 'Ocean Fisher 1',
      shirtColor: 0xf2c12e, // Bright yellow marine rain slicker!
      pantsColor: 0x1e3a5f,
      hatColor: 0xe6a817,
      speed: 7.6,
      visionRange: 54,
      waypoints: [
        new THREE.Vector3(238, WATER_LEVEL, -18),
        new THREE.Vector3(272, WATER_LEVEL, 42),
        new THREE.Vector3(226, WATER_LEVEL, 88),
        new THREE.Vector3(205, WATER_LEVEL, 32),
      ],
    },
    // OCEAN FISHER 2 (Realistic 3D Fishing Boat patrolling Giant Kelp Forest & Shipwreck Sea!)
    {
      server: 'wildlands',
      role: 'fisher',
      name: 'Ocean Fisher 2',
      shirtColor: 0xeb9b23,
      pantsColor: 0x1b3354,
      hatColor: 0xd98a16,
      speed: 7.8,
      visionRange: 54,
      waypoints: [
        new THREE.Vector3(235, WATER_LEVEL, 125),
        new THREE.Vector3(288, WATER_LEVEL, 185),
        new THREE.Vector3(252, WATER_LEVEL, 245),
        new THREE.Vector3(212, WATER_LEVEL, 175),
      ],
    },
  ];

  function attachFishingBoat(rig) {
    const boat = new THREE.Group();
    const hullMat = new THREE.MeshStandardMaterial({ color: 0xf2f4f7, roughness: 0.42, metalness: 0.12 });
    const stripeMat = new THREE.MeshStandardMaterial({ color: 0x1b4d82, roughness: 0.48 });
    const deckMat = new THREE.MeshStandardMaterial({ color: 0x9c6e44, roughness: 0.82 });
    const cabinGlassMat = new THREE.MeshPhysicalMaterial({ color: 0x1d3b54, roughness: 0.08, clearcoat: 1.0 });
    const buoyMat = new THREE.MeshStandardMaterial({ color: 0xd93829, roughness: 0.55 });
    const metalMat = new THREE.MeshStandardMaterial({ color: 0x38424d, metalness: 0.72, roughness: 0.35 });

    // Tapered trawler hull + blue waterline stripe + timber deck
    const hull = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.25, 7.2), hullMat);
    hull.position.set(0, 0.35, 0);
    hull.castShadow = true;
    const bow = new THREE.Mesh(new THREE.ConeGeometry(1.65, 2.6, 4), hullMat);
    bow.rotation.x = Math.PI / 2;
    bow.rotation.y = Math.PI / 4;
    bow.scale.set(1.38, 0.54, 1.0);
    bow.position.set(0, 0.42, 4.7);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(3.28, 0.28, 7.25), stripeMat);
    stripe.position.set(0, 0.72, 0);
    const deck = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.14, 6.8), deckMat);
    deck.position.set(0, 0.98, 0);

    // White Wheelhouse Cabin + Windshield + Mast & Radar Dome
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.3, 2.0, 2.5), hullMat);
    cabin.position.set(0, 1.98, -1.3);
    cabin.castShadow = true;
    const windshield = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.72, 0.14), cabinGlassMat);
    windshield.position.set(0, 2.35, -0.02);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 2.6, 8), metalMat);
    mast.position.set(0, 4.1, -1.4);
    const radar = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.16, 0.22), hullMat);
    radar.position.set(0, 5.2, -1.4);

    // Red-and-white Lifebuoy + Trailing Underwater Capture Net Hoist
    const buoy = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.1, 8, 16), buoyMat);
    buoy.rotation.y = Math.PI / 2;
    buoy.position.set(1.65, 1.15, -0.4);
    const netHoist = new THREE.Mesh(
      new THREE.CylinderGeometry(1.2, 0.65, 2.2, 8, 1, true),
      new THREE.MeshStandardMaterial({ color: 0xb09a78, wireframe: true, side: THREE.DoubleSide })
    );
    netHoist.position.set(0, -0.9, -2.8);

    // Glowing green & red maritime navigation lamps
    const portLamp = new THREE.Mesh(new THREE.SphereGeometry(0.11, 6, 6), new THREE.MeshBasicMaterial({ color: 0xff3b30 }));
    portLamp.position.set(-1.3, 2.95, -0.2);
    const stbdLamp = new THREE.Mesh(new THREE.SphereGeometry(0.11, 6, 6), new THREE.MeshBasicMaterial({ color: 0x30d158 }));
    stbdLamp.position.set(1.3, 2.95, -0.2);

    boat.add(hull, bow, stripe, deck, cabin, windshield, mast, radar, buoy, netHoist, portLamp, stbdLamp);
    // Stand the sculpted 3D Fisher cleanly on the front deck aiming forward!
    rig.body.position.set(0, 2.38, 1.35);
    rig.legs[0].position.set(-0.18, 1.85, 1.35);
    rig.legs[1].position.set(0.18, 1.85, 1.35);
    rig.stunGroup.position.set(0, 3.7, 1.35);
    rig.alertDot.position.set(0, 3.95, 1.35);
    rig.root.add(boat);
  }

  for (const def of definitions) {
    const isFisher = def.role === 'fisher';
    const rig = buildHumanMesh({
      shirtColor: def.shirtColor,
      pantsColor: def.pantsColor,
      hatColor: def.hatColor,
      isZookeeper: def.role === 'zookeeper' || isFisher,
      isHunter: def.role === 'hunter',
    });
    if (isFisher) {
      attachFishingBoat(rig);
    }
    const start = def.waypoints[0].clone();
    start.y = isFisher ? WATER_LEVEL : def.server === 'wildlands' ? getTerrainHeight(start.x, start.z) : 0.15;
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

  function fireDart(origin, targetPos, onDartFired, isOceanDart = false) {
    const dg = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(isOceanDart ? 0.065 : 0.045, isOceanDart ? 0.065 : 0.045, isOceanDart ? 0.65 : 0.44, 8), dartBodyMat);
    body.rotation.x = Math.PI / 2;
    const needle = new THREE.Mesh(new THREE.ConeGeometry(isOceanDart ? 0.045 : 0.03, 0.22, 6), dartTipMat);
    needle.rotation.x = Math.PI / 2;
    needle.position.z = isOceanDart ? 0.36 : 0.28;
    const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.2, 6), dartTailMat);
    tuft.rotation.x = -Math.PI / 2;
    tuft.position.z = isOceanDart ? -0.34 : -0.26;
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
      vel: dir.multiplyScalar(isOceanDart ? 24 : 28),
      life: isOceanDart ? 2.8 : 2.2,
      isOceanDart,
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
    playerInHouse = false,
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
    onMomPutInHouse,
    onHunterCatch,
    onFisherCatch,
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

      // When Mom grabs you outside the house, she carries you back inside the house to put you back!
      // Only way to break free while grabbed is by JUMPING (Space / Touch Jump)!
      if (npc.name === 'Owner (Mom)' && momHoldingPlayer) {
        const homeX = -4.5;
        const homeZ = 4.2;
        const hdx = homeX - npc.pos.x;
        const hdz = homeZ - npc.pos.z;
        const hDist = Math.hypot(hdx, hdz);
        if (hDist > 1.6) {
          const carrySpeed = npc.speed * 0.72;
          npc.yaw = Math.atan2(hdx, hdz);
          npc.rig.root.rotation.y = npc.yaw;
          npc.pos.x += (hdx / hDist) * carrySpeed * dt;
          npc.pos.z += (hdz / hDist) * carrySpeed * dt;
          npc.pos.y = activeWorld.getTerrainHeight(npc.pos.x, npc.pos.z);
          npc.rig.root.position.copy(npc.pos);
          const stride = Math.sin(elapsed * 8) * 0.55;
          npc.rig.legs[0].rotation.x = stride;
          npc.rig.legs[1].rotation.x = -stride;
        } else {
          npc.grabCooldown = 4.5;
          if (onMomPutInHouse) onMomPutInHouse(npc);
        }
        npc.rig.arms[0].rotation.x = -1.18;
        npc.rig.arms[1].rotation.x = -1.18;
        npc.rig.alertDot.visible = true;
        continue;
      }

      const isFisher = npc.role === 'fisher';
      const playerInOpenOcean = activeServer === 'wildlands' && playerPos.x > world.getCoastlineX(playerPos.z) + 2;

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

      // While crouching, burrowed, underwater, or ragdolling, land guards won't notice you!
      // Ocean Fishers use boat sonar to spot underwater / ocean swimmers out in the open sea!
      const zooSafeFromZookeeper = npc.role === 'zookeeper' && !isGuardSpotlightRush && (playerInZoo || (npc.subRole !== 'guard' && !hasEscapedZoo));
      const houseSafeFromMom = npc.name === 'Owner (Mom)' && playerInHouse;
      const hidden = isFisher
        ? !playerInOpenOcean || playerBurrowed || playerInZoo || ragdollActive || momHoldingPlayer
        : playerBurrowed || playerUnderwater || playerCrouching || ragdollActive || zooSafeFromZookeeper || houseSafeFromMom || momHoldingPlayer;
      const distPlayer = Math.hypot(playerPos.x - npc.pos.x, playerPos.z - npc.pos.z);
      const effectiveVision = npc.visionRange * (isFisher ? 1.0 : stealthFactor);
      const tooHigh = playerPos.y > npc.pos.y + 13;

      let targetPos = null;
      let companionTarget = null;
      if (!isFisher && decoyPos && Math.hypot(decoyPos.x - npc.pos.x, decoyPos.z - npc.pos.z) < 28) {
        targetPos = decoyPos;
        npc.alerted = true;
      } else if (isGuardSpotlightRush && !tooHigh) {
        targetPos = playerPos;
        npc.alerted = true;
      } else if (!hidden && !tooHigh && distPlayer < effectiveVision) {
        targetPos = playerPos;
        if (!npc.alerted && elapsed - npc.lastSpeechTime > 6.5) {
          npc.lastSpeechTime = elapsed;
          const pool = isFisher ? FISHER_LINES : npc.role === 'zookeeper' ? ZOOKEEPER_LINES : npc.role === 'hunter' ? HUNTER_LINES : OWNER_LINES;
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
        npc.rig.alertDot.position.y = (isFisher ? 3.95 : 2.88) + Math.sin(elapsed * 9) * 0.12;
      }

      let moveSpeed = npc.speed * (isGuardSpotlightRush ? 1.48 : npc.alerted ? 1.08 : 0.62) * owlSlowFactor;
      let goal = targetPos;
      if (!goal) {
        goal = npc.waypoints[npc.wpIndex];
        if (Math.hypot(goal.x - npc.pos.x, goal.z - npc.pos.z) < (isFisher ? 5.5 : 1.8)) {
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
        (isFisher || ((npc.subRole === 'guard' || hasEscapedZoo) && !playerInZoo && !playerCrouching)) &&
        distPlayer < npc.visionRange;
      const canShootCompanion = !!companionTarget && targetPos === companionTarget && hasEscapedZoo && distGoal < npc.visionRange;
      if ((npc.role === 'zookeeper' || isFisher) && npc.alerted && (canShootPlayer || canShootCompanion)) {
        aiming = true;
        npc.rig.arms[1].rotation.x = -Math.PI / 2 + (isFisher ? 0.35 : 0.12);
        if (distGoal < 12 && !isGuardSpotlightRush && !isFisher) moveSpeed *= 0.35;

        if (npc.shootCooldown <= 0) {
          npc.shootCooldown = isFisher ? 2.6 : 2.35;
          const muzzlePos = new THREE.Vector3();
          if (npc.rig.gunTip) {
            npc.rig.gunTip.getWorldPosition(muzzlePos);
          } else {
            muzzlePos.set(npc.pos.x, npc.pos.y + (isFisher ? 2.6 : 1.65), npc.pos.z);
          }
          const aimAt = targetPos.clone().add(new THREE.Vector3(0, isFisher ? 0.15 : 0.55, 0));
          fireDart(muzzlePos, aimAt, onDartFired, isFisher);
        }
      } else {
        npc.rig.arms[1].rotation.x *= 0.85;
      }

      if (isFisher) {
        if (distGoal > 3.0) {
          npc.pos.x += (dx / distGoal) * moveSpeed * dt;
          npc.pos.z += (dz / distGoal) * moveSpeed * dt;
          const minSeaX = world.getCoastlineX(npc.pos.z) + 22;
          if (npc.pos.x < minSeaX) npc.pos.x = minSeaX;
        }
        // Realistic gentle ocean wave heave & roll on the 3D Fishing Boat!
        npc.pos.y = WATER_LEVEL + Math.sin(elapsed * 2.1 + npc.pos.z * 0.08) * 0.18;
        npc.rig.root.position.copy(npc.pos);
        npc.rig.root.rotation.z = Math.sin(elapsed * 1.7 + npc.pos.x * 0.05) * 0.055;
        npc.rig.root.rotation.x = Math.cos(elapsed * 1.9) * 0.035;
        // Boat trawl net catch directly beneath fishing boat
        if (!hidden && npc.grabCooldown <= 0 && distPlayer < 3.6) {
          npc.grabCooldown = 5.5;
          if (onFisherCatch) onFisherCatch(npc);
        }
        continue;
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

    // Update flying 3D Tranquilizer Darts & Marine Harpoon Darts (hits Player, Packmates, OR Babies!)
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
      const canHitPlayer = d.isOceanDart
        ? (!playerBurrowed && !ragdollActive && !momHoldingPlayer)
        : (!playerBurrowed && !playerUnderwater && !playerCrouching && !ragdollActive && !momHoldingPlayer);
      if (canHitPlayer) {
        const hitDist = Math.hypot(d.pos.x - playerPos.x, d.pos.z - playerPos.z);
        const dy = Math.abs(d.pos.y - (playerPos.y + 0.55));
        if (hitDist < (d.isOceanDart ? 1.45 : 1.05) && dy < (d.isOceanDart ? 1.45 : 1.05)) {
          consumed = true;
          if (d.isOceanDart && onFisherCatch) {
            onFisherCatch({ name: 'Ocean Fisher' });
          } else if (onDartHit) {
            onDartHit();
          }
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
