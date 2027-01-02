import * as THREE from 'three';
import {
  getTerrainHeight,
  getCoastlineX,
  WATER_LEVEL,
  HOUSE_BATHTUB_POS,
  HOUSE_FOOD_BOWL_POS,
  POUND_BOUNDS,
  isInsidePound,
  isInsideLab,
  isInsideHouse,
} from './world.js';
import { isInsideZoo } from './zoo_and_prey.js';
import { createSignTexture } from './textures.js';

const OWNER_OUTSIDE_LINES = [
  'Come back inside, buddy!',
  'Hey! Don\'t run into the street!',
  'Sweetie, get back inside the house!',
  'Who left the door open?! Come home!',
];

const OWNER_CARING_LINES = [
  'Who\'s a good pet? You are!',
  'Fresh yummy treats are in your kitchen bowl!',
  'Aww, you look so cozy today!',
  'Dinner time, sweetie! Come eat your food!',
];

const ZOOKEEPER_LINES = [
  'Target sighted! Firing dart!',
  'Back to the Zoo you go!',
  'Hold still—tranq dart!',
  'Escaped animal spotted!',
];

const FISHER_LINES = [
  '📞 Hello Police?! There\'s an animal right here on the beach shore!',
  '📞 Police dispatch! Loose animal spotted on the shore surface!',
  '📞 Calling the Police! Come bring the animal-control van to the beach!',
];

const POLICE_LINES = [
  '🚓 Police Animal Control! Stay right there!',
  '🚓 Got you! Putting you in the van cage — off to the Animal Pound!',
  '🚓 Flashing lights on! Driving straight to the City Animal Pound!',
];

const LAB_WORKER_LINES = [
  '🧪 Specimen spotted! No nets — grab it hands-on for the Research Lab!',
  '🧪 White-coat team moving in! Hold it steady for the tranquilizer dart!',
  '🧪 Apex Bio-Lab team! Surround the specimen and prep the sedative dart!',
];

export function buildHumanMesh({
  shirtColor,
  pantsColor,
  hatColor = null,
  skinColor = 0xe8b490,
  hairColor = 0x3b281c,
  isZookeeper = false,
  isHunter = false,
  isFisher = false,
  isPolice = false,
  isLabWorker = false,
  isVisitor = false,
  hasBackpack = false,
  hasCamera = false,
  scale = 1.0,
}) {
  const root = new THREE.Group();
  const skinMat = new THREE.MeshStandardMaterial({ color: skinColor, roughness: 0.62 });
  const shirtMat = new THREE.MeshStandardMaterial({ color: shirtColor, roughness: isLabWorker ? 0.58 : 0.82 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: pantsColor, roughness: isLabWorker ? 0.6 : 0.86 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: isLabWorker ? 0xeef4fa : 0x26201c, roughness: 0.72 });
  const soleMat = new THREE.MeshStandardMaterial({ color: isLabWorker ? 0x1e88ff : 0xe6e6e4, roughness: 0.85 });
  const beltMat = new THREE.MeshStandardMaterial({ color: isLabWorker ? 0x1e88ff : 0x2e1f14, roughness: 0.55 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xe8c448, metalness: 0.82, roughness: 0.25 });
  const hairMat = new THREE.MeshStandardMaterial({ color: hairColor, roughness: 0.85 });
  const hatMat = hatColor ? new THREE.MeshStandardMaterial({ color: hatColor, roughness: 0.78 }) : null;
  const blueGloveMat = new THREE.MeshStandardMaterial({ color: 0x3ca6ff, roughness: 0.42 });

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
  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.08, 0.05), isLabWorker ? blueGloveMat : brassMat);
  buckle.position.set(0, 1.07, 0.23);
  body.add(belt, buckle);

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.285, 0.52, 10, 16), shirtMat);
  torso.position.y = 1.44;
  torso.scale.set(1.12, 1.0, 0.76);
  torso.castShadow = true;
  body.add(torso);

  // Signature Blue Lab Strips on White Uniform!
  if (isLabWorker) {
    const chestStrip = new THREE.Mesh(
      new THREE.CylinderGeometry(0.305, 0.305, 0.11, 16),
      new THREE.MeshStandardMaterial({ color: 0x1a82ff, emissive: 0x0b56cc, emissiveIntensity: 0.45, roughness: 0.4 })
    );
    chestStrip.scale.set(1.08, 1, 0.76);
    chestStrip.position.y = 1.56;
    body.add(chestStrip);
  }

  // Tailored Shirt Collar & Neck
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.17, 0.09, 12), shirtMat);
  collar.position.y = 1.82;
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.11, 0.16, 12), skinMat);
  neck.position.y = 1.9;
  body.add(collar, neck);

  // Uniform Badge for Zookeepers, Hunters, Police Officers & Lab Workers
  if (isZookeeper || isHunter || isPolice || isLabWorker) {
    const badge = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.025, 8), isLabWorker ? blueGloveMat : brassMat);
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

  // Sculpted Arms (Shoulder cap, Sleeve, Forearm & Hand — blue nitrile gloves for Lab Workers, NO NET!)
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
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.082, 10, 8), isLabWorker ? blueGloveMat : skinMat);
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

  // Safety Lab Goggles for White-Uniform Lab Workers!
  if (isLabWorker) {
    const goggle = new THREE.Mesh(
      new THREE.BoxGeometry(0.29, 0.095, 0.07),
      new THREE.MeshPhysicalMaterial({ color: 0x7ee6ff, roughness: 0.1, transparent: true, opacity: 0.65 })
    );
    goggle.position.set(0, 0.04, 0.21);
    head.add(goggle);
  }

  // Sculpted Hair Cap
  const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.235, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.56), hairMat);
  hairCap.scale.set(0.96, 1.06, 1.02);
  hairCap.position.y = 0.025;
  hairCap.rotation.x = -0.22;
  head.add(hairCap);

  // Hat (Safari Pith Helmet for Zookeeper, Police Cap w/ Badge, Field Hat for Hunter, Sun Hat for Fisher)
  if (hatMat) {
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.38, 0.055, 16), hatMat);
    brim.position.y = 0.14;
    const crown = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), hatMat);
    crown.position.y = 0.15;
    head.add(brim, crown);
    if (isPolice) {
      const capBadge = new THREE.Mesh(new THREE.OctahedronGeometry(0.055, 0), brassMat);
      capBadge.position.set(0, 0.24, 0.24);
      head.add(capBadge);
    }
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

  // Equipment per role:
  // - Zookeeper: 3D Tranquilizer Dart Rifle
  // - Beach Fisher: Realistic 3D Fishing Rod, Reel & Line (NO boat, NO gun!)
  // - Hunter: Brown-uniform Capture Net
  // - Lab Worker: NO NET! Bare gloved hands for grabbing + retractable handheld sedative dart syringe when stabbing!
  // - Owners & Police: Clean open hands (caring owners never carry nets!)
  let gunTip = null;
  let labDartMesh = null;
  if (isLabWorker) {
    const syringe = new THREE.Group();
    syringe.position.set(0, -0.62, 0.18);
    const barrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.032, 0.36, 8),
      new THREE.MeshStandardMaterial({ color: 0x45f5ff, emissive: 0x18a8e0, emissiveIntensity: 1.0 })
    );
    barrel.rotation.x = Math.PI / 2;
    const needle = new THREE.Mesh(
      new THREE.ConeGeometry(0.018, 0.22, 6),
      new THREE.MeshStandardMaterial({ color: 0xe6edf5, metalness: 0.9, roughness: 0.15 })
    );
    needle.rotation.x = Math.PI / 2;
    needle.position.z = 0.26;
    syringe.add(barrel, needle);
    syringe.visible = false; // Only pulled out right when stabbing you after grabbing!
    arms[1].add(syringe);
    labDartMesh = syringe;
  } else if (isZookeeper) {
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
  } else if (isFisher) {
    // Realistic 3D Beach Fishing Rod, Reel & Hanging Line + Bobber!
    const rodMat = new THREE.MeshStandardMaterial({ color: 0x4f3622, roughness: 0.65 });
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.032, 3.2, 8), rodMat);
    rod.rotation.x = Math.PI / 3;
    rod.position.set(0, -0.05, 1.35);
    const reel = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.08, 10), brassMat);
    reel.rotation.z = Math.PI / 2;
    reel.position.set(0.06, -0.45, 0.42);
    const bobber = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), new THREE.MeshStandardMaterial({ color: 0xe6392e, roughness: 0.3 }));
    bobber.position.set(0, -0.95, 2.75);
    arms[1].add(rod, reel, bobber);
  } else if (isHunter) {
    // Brown-Uniform Hunter carries a capture net!
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 1.48, 8),
      new THREE.MeshStandardMaterial({ color: 0x4a2e18, roughness: 0.72 })
    );
    pole.rotation.x = Math.PI / 3;
    pole.position.set(0, -0.6, 0.42);
    const hoop = new THREE.Mesh(
      new THREE.TorusGeometry(0.42, 0.03, 8, 18),
      new THREE.MeshStandardMaterial({ color: 0x8f7454, metalness: 0.45, roughness: 0.4 })
    );
    hoop.position.set(0, -0.26, 1.12);
    const netBag = new THREE.Mesh(
      new THREE.ConeGeometry(0.42, 0.72, 10, 1, true),
      new THREE.MeshStandardMaterial({ color: 0xb8a382, wireframe: true, side: THREE.DoubleSide })
    );
    netBag.rotation.x = -Math.PI / 2;
    netBag.position.set(0, -0.26, 1.45);
    arms[1].add(pole, hoop, netBag);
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
    new THREE.MeshBasicMaterial({ color: isLabWorker ? 0x269eff : isZookeeper ? 0x2df2d0 : isHunter ? 0x9c5a24 : 0xff4c3b })
  );
  alertDot.rotation.x = Math.PI;
  alertDot.position.y = 2.88;
  alertDot.visible = false;
  root.add(alertDot);

  return { root, body, legs, arms, head, stunGroup, iceBlock, alertDot, gunTip, labDartMesh, cameraFlash };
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
    // Owner 1 (Mom): Loving owner patrolling inside the big house & front porch — gives baths & only grabs if you run OUTSIDE!
    {
      server: 'wildlands',
      role: 'owner',
      name: 'Owner (Mom)',
      shirtColor: 0xc95a4c,
      pantsColor: 0x355070,
      hatColor: null,
      speed: 6.4,
      visionRange: 24,
      waypoints: [
        new THREE.Vector3(-8, 0, 5),
        new THREE.Vector3(8, 0, 5),
        new THREE.Vector3(4, 0, -6),
        new THREE.Vector3(-6, 0, 14),
      ],
    },
    // Owner 2 (Dad): Loving owner who feeds you fresh food inside the house & ONLY shoos you back if he sees you OUTSIDE!
    {
      server: 'wildlands',
      role: 'owner',
      name: 'Owner (Dad)',
      shirtColor: 0x3c76a8,
      pantsColor: 0x454a52,
      hatColor: 0x2c4b6e,
      speed: 6.8,
      visionRange: 20,
      waypoints: [
        new THREE.Vector3(8, 0, 6),
        new THREE.Vector3(14, 0, 18),
        new THREE.Vector3(-14, 0, 18),
        new THREE.Vector3(-8, 0, 4),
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
        new THREE.Vector3(-155, 0, -48),
        new THREE.Vector3(-85, 0, -52),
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
    // ONLY 1 BEACH SHORE FISHER (NO BOAT! Stands on the sandy beach shore with a fishing rod;
    // ONLY sees you if you go on the water surface or beach shore, then calls the Police!)
    {
      server: 'wildlands',
      role: 'fisher',
      name: 'Beach Fisher',
      shirtColor: 0xf2c12e,
      pantsColor: 0x1e3a5f,
      hatColor: 0xc99c52,
      speed: 3.4,
      visionRange: 38,
      waypoints: [
        new THREE.Vector3(getCoastlineX(-10) - 5.5, 0, -10),
        new THREE.Vector3(getCoastlineX(22) - 5.5, 0, 22),
        new THREE.Vector3(getCoastlineX(54) - 5.5, 0, 54),
        new THREE.Vector3(getCoastlineX(22) - 6.0, 0, 22),
      ],
    },
    // POLICE ANIMAL CONTROL OFFICER (Responds when the Beach Fisher calls the Police,
    // visibly carries you into the Police Van cage & drives you live to the City Animal Pound!)
    {
      server: 'wildlands',
      role: 'police',
      name: 'Police Officer',
      shirtColor: 0x1c355e,
      pantsColor: 0x13223b,
      hatColor: 0x162b4d,
      speed: 11.4,
      visionRange: 44,
      waypoints: [
        new THREE.Vector3(62, 0, 22),
        new THREE.Vector3(74, 0, 22),
      ],
    },
    // 4 WHITE-UNIFORM BIO-LAB WORKERS (NO NETS! Grab hands-on: 4 if Big, 2 if Medium, 1 if Small -> Dart Stab -> Research Lab!)
    {
      server: 'wildlands',
      role: 'lab_worker',
      name: 'Lab Worker 1',
      shirtColor: 0xf5f9fd,
      pantsColor: 0xebf2f8,
      hatColor: null,
      speed: 8.1,
      visionRange: 28,
      waypoints: [
        new THREE.Vector3(-14, 0, -54),
        new THREE.Vector3(12, 0, -54),
        new THREE.Vector3(24, 0, -38),
        new THREE.Vector3(-24, 0, -38),
      ],
    },
    {
      server: 'wildlands',
      role: 'lab_worker',
      name: 'Lab Worker 2',
      shirtColor: 0xf5f9fd,
      pantsColor: 0xebf2f8,
      hatColor: null,
      speed: 8.1,
      visionRange: 28,
      waypoints: [
        new THREE.Vector3(6, 0, -58),
        new THREE.Vector3(-18, 0, -58),
        new THREE.Vector3(-30, 0, -40),
        new THREE.Vector3(16, 0, -40),
      ],
    },
    {
      server: 'wildlands',
      role: 'lab_worker',
      name: 'Lab Worker 3',
      shirtColor: 0xf5f9fd,
      pantsColor: 0xebf2f8,
      hatColor: null,
      speed: 8.2,
      visionRange: 28,
      waypoints: [
        new THREE.Vector3(-46, 0, -52),
        new THREE.Vector3(-46, 0, -22),
        new THREE.Vector3(-12, 0, -34),
        new THREE.Vector3(-38, 0, -64),
      ],
    },
    {
      server: 'wildlands',
      role: 'lab_worker',
      name: 'Lab Worker 4',
      shirtColor: 0xf5f9fd,
      pantsColor: 0xebf2f8,
      hatColor: null,
      speed: 8.2,
      visionRange: 28,
      waypoints: [
        new THREE.Vector3(36, 0, -52),
        new THREE.Vector3(36, 0, -24),
        new THREE.Vector3(8, 0, -36),
        new THREE.Vector3(36, 0, -68),
      ],
    },
  ];

  // =========================================================================
  // 3D POLICE ANIMAL-CONTROL VAN (Flashing Red/Blue Lightbar + Visible Open-Bar
  // Rear Transport Cage so you visibly see yourself riding to the Animal Pound!)
  // =========================================================================
  const policeVan = new THREE.Group();
  const vanWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf2f4f7, roughness: 0.35, metalness: 0.15 });
  const vanNavyMat = new THREE.MeshStandardMaterial({ color: 0x183159, roughness: 0.42, metalness: 0.2 });
  const vanGlassMat = new THREE.MeshStandardMaterial({ color: 0x26445e, roughness: 0.12, metalness: 0.3, transparent: true, opacity: 0.78 });
  const vanBarMat = new THREE.MeshStandardMaterial({ color: 0x3b434d, metalness: 0.85, roughness: 0.25 });
  const vanWheelMat = new THREE.MeshStandardMaterial({ color: 0x1b1e22, roughness: 0.9 });

  // Front Cab + Hood + Windshield
  const cabBody = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.85, 2.5), vanNavyMat);
  cabBody.position.set(0, 1.35, 2.2);
  cabBody.castShadow = true;
  const cabHood = new THREE.Mesh(new THREE.BoxGeometry(2.7, 1.05, 1.3), vanWhiteMat);
  cabHood.position.set(0, 0.96, 3.8);
  const windshield = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.82, 0.15), vanGlassMat);
  windshield.position.set(0, 1.85, 3.45);

  // Rear Open-Barred Visible Transport Cage Deck (you ride visibly inside here!)
  const cageFloor = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.36, 3.6), vanWhiteMat);
  cageFloor.position.set(0, 0.62, -0.75);
  const cageRoof = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.2, 3.6), vanWhiteMat);
  cageRoof.position.set(0, 2.55, -0.75);
  const policeSignTex = createSignTexture('POLICE', 'ANIMAL CONTROL', '#183159', '#ffffff');
  for (const sx of [-1.44, 1.44]) {
    const sideBadge = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.56, 2.3),
      new THREE.MeshStandardMaterial({ map: policeSignTex, roughness: 0.4 })
    );
    sideBadge.position.set(sx, 1.02, 2.2);
    policeVan.add(sideBadge);
    // Steel vertical cage bars on both sides so player is 100% visible inside!
    for (let bz = -2.35; bz <= 0.85; bz += 0.45) {
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 1.85, 6), vanBarMat);
      bar.position.set(sx * 0.96, 1.62, bz);
      policeVan.add(bar);
    }
  }
  for (let bx = -1.2; bx <= 1.2; bx += 0.48) {
    const rBar = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 1.85, 6), vanBarMat);
    rBar.position.set(bx, 1.62, -2.52);
    policeVan.add(rBar);
  }

  // Flashing Red & Blue Emergency Roof Lightbar
  const redLightMat = new THREE.MeshStandardMaterial({ color: 0xff2b2b, emissive: 0xff1e1e, emissiveIntensity: 0.2 });
  const blueLightMat = new THREE.MeshStandardMaterial({ color: 0x2b8bff, emissive: 0x1e7aff, emissiveIntensity: 0.2 });
  const lightBarBase = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.16, 0.42), vanBarMat);
  lightBarBase.position.set(0, 2.35, 2.2);
  const redLamp = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.22, 0.36), redLightMat);
  redLamp.position.set(-0.46, 2.48, 2.2);
  const blueLamp = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.22, 0.36), blueLightMat);
  blueLamp.position.set(0.46, 2.48, 2.2);

  // 4 Wheels
  const wheelGeo = new THREE.CylinderGeometry(0.48, 0.48, 0.38, 12);
  wheelGeo.rotateZ(Math.PI / 2);
  for (const [wx, wz] of [[-1.42, 3.1], [1.42, 3.1], [-1.42, -1.55], [1.42, -1.55]]) {
    const wh = new THREE.Mesh(wheelGeo, vanWheelMat);
    wh.position.set(wx, 0.48, wz);
    policeVan.add(wh);
  }
  policeVan.add(cabBody, cabHood, windshield, cageFloor, cageRoof, lightBarBase, redLamp, blueLamp);
  const policeVanPos = new THREE.Vector3(64, 0.12, 26);
  let policeVanYaw = Math.PI / 2;
  policeVan.position.copy(policeVanPos);
  policeVan.rotation.y = policeVanYaw;
  scene.add(policeVan);

  // Police capture state machine (NO black screen — fully visible live!)
  // 'idle' | 'responding' | 'carrying' | 'driving' | 'escorting'
  let policePhase = 'idle';
  let policeTargetSpot = new THREE.Vector3(120, 0, 24);
  let policeCooldown = 0;

  // Caring Owner state timers (Mom Bath Time & Dad Feed Time inside the house!)
  let houseCareTimer = 14.0; // First bath time offer ~14s after hanging out indoors!
  let dadFeedTimer = 12.0;   // Dad periodically refills your food bowl!
  let momBathState = 'idle'; // 'idle' | 'approach' | 'carrying' | 'washing'
  let momBathWashTimer = 0;

  // Size-based White-Uniform Lab Worker Grab Squad (4 if Big, 2 if Medium, 1 if Small — NO nets!)
  let labGrabSquad = [];
  function releaseLabGrab(stunDuration = 5.2, knockCenter = null) {
    for (const w of labGrabSquad) {
      w.grabCooldown = 7.5;
      if (w.rig.labDartMesh) w.rig.labDartMesh.visible = false;
      if (stunDuration > 0) {
        w.stunTimer = Math.max(w.stunTimer, stunDuration);
        if (knockCenter) {
          const dx = w.pos.x - knockCenter.x;
          const dz = w.pos.z - knockCenter.z;
          const len = Math.max(0.01, Math.hypot(dx, dz));
          w.pos.x += (dx / len) * 3.4;
          w.pos.z += (dz / len) * 3.4;
          world.resolveCollisions(w.pos, 0.55, false);
          w.rig.root.position.copy(w.pos);
        }
      }
    }
    labGrabSquad = [];
  }

  for (const def of definitions) {
    const isFisher = def.role === 'fisher';
    const isPolice = def.role === 'police';
    const isLabWorker = def.role === 'lab_worker';
    const rig = buildHumanMesh({
      shirtColor: def.shirtColor,
      pantsColor: def.pantsColor,
      hatColor: def.hatColor,
      isZookeeper: def.role === 'zookeeper',
      isHunter: def.role === 'hunter',
      isFisher,
      isPolice,
      isLabWorker,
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

  // Spawn a glowing 3D Tranquilizer Dart projectile (Zookeepers only!)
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
    const needle = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.22, 6), dartTipMat);
    needle.rotation.x = Math.PI / 2;
    needle.position.z = 0.28;
    const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.2, 6), dartTailMat);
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

  function cancelMomBath() {
    momBathState = 'idle';
    momBathWashTimer = 0;
    houseCareTimer = 28.0;
    world.setBathActive(false);
  }

  function resetPoliceState() {
    policePhase = 'idle';
    policeCooldown = 0;
    policeVanPos.set(64, 0.12, 26);
    policeVanYaw = Math.PI / 2;
    policeVan.position.copy(policeVanPos);
    policeVan.rotation.y = policeVanYaw;
    const po = npcs.find((n) => n.role === 'police');
    if (po) {
      po.pos.set(62, getTerrainHeight(62, 22), 22);
      po.rig.root.visible = activeServer === 'wildlands';
      po.rig.root.position.copy(po.pos);
    }
  }

  function setActiveServer(server) {
    activeServer = server;
    clearDarts();
    clearSpotlightAlert();
    cancelMomBath();
    policeVan.visible = server === 'wildlands';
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
      if (npc.role === 'police' && (policePhase === 'carrying' || policePhase === 'driving' || policePhase === 'escorting')) continue;
      const d = Math.hypot(npc.pos.x - center.x, npc.pos.z - center.z);
      if (d <= radius) {
        npc.stunTimer = Math.max(npc.stunTimer, duration);
        const dx = npc.pos.x - center.x;
        const dz = npc.pos.z - center.z;
        const len = Math.max(0.01, Math.hypot(dx, dz));
        npc.pos.x += (dx / len) * 2.5;
        npc.pos.z += (dz / len) * 2.5;
        world.resolveCollisions(npc.pos, 0.55, false);
        count++;
      }
    }
    return count;
  }

  function freezeNearby(center, radius, duration = 8.0) {
    let count = 0;
    for (const npc of npcs) {
      if (npc.server !== activeServer) continue;
      if (npc.role === 'police' && (policePhase === 'carrying' || policePhase === 'driving' || policePhase === 'escorting')) continue;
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
    playerSleeping = false,
    playerInZoo = false,
    playerInHouse = false,
    hasEscapedZoo = false,
    momHoldingPlayer = false,
    momBathActive = false,
    playerLabGrabbersNeeded = 2,
    labGrabActive = false,
    labStabPhase = false,
    labReleaseCooldown = 0,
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
    onMomStartBathCarry,
    onMomStartBathWash,
    onMomFinishBath,
    onOwnerFedYou,
    onHunterCatch,
    onLabGrabStart,
    onPackmateLabCapture,
    onPoliceCalled,
    onPoliceCarryUpdate,
    onPoliceDeliveredToPound,
    onGuardCatch,
    onDartHit,
    onPackmateDartHit,
    onBabyDartHit,
    onDartFired,
    onSpeech,
  }) {
    if (timeFrozen) return;

    if (policeCooldown > 0) policeCooldown = Math.max(0, policeCooldown - dt);
    const playerInPound = activeServer === 'wildlands' && isInsidePound(playerPos.x, playerPos.z);
    const playerInLab = activeServer === 'wildlands' && isInsideLab(playerPos.x, playerPos.z);
    const policeLock = policePhase === 'carrying' || policePhase === 'driving' || policePhase === 'escorting';

    // Precompute which White-Uniform Lab Workers respond when ANY worker spots you:
    // 4 workers if BIG animal, 2 workers if MEDIUM animal, 1 worker if SMALL animal!
    const allLabWorkers = npcs.filter((n) => n.role === 'lab_worker' && n.server === activeServer);
    const labHidden =
      playerBurrowed ||
      playerUnderwater ||
      playerCrouching ||
      ragdollActive ||
      momHoldingPlayer ||
      momBathActive ||
      policeLock ||
      labReleaseCooldown > 0 ||
      playerInHouse ||
      playerInZoo ||
      playerInPound ||
      playerInLab ||
      playerPos.y > 13;
    let labAlertTriggered = false;
    if (!labGrabActive && !labHidden) {
      for (const lw of allLabWorkers) {
        if (lw.stunTimer > 0 || lw.iceTimer > 0 || lw.grabCooldown > 0) continue;
        if (Math.hypot(playerPos.x - lw.pos.x, playerPos.z - lw.pos.z) < lw.visionRange * stealthFactor) {
          labAlertTriggered = true;
          break;
        }
      }
    }
    const labChaseSet = new Set();
    if (labAlertTriggered && !labGrabActive) {
      const sorted = allLabWorkers
        .filter((w) => w.stunTimer <= 0 && w.iceTimer <= 0 && w.grabCooldown <= 0)
        .sort((a, b) => Math.hypot(a.pos.x - playerPos.x, a.pos.z - playerPos.z) - Math.hypot(b.pos.x - playerPos.x, b.pos.z - playerPos.z));
      const needed = Math.max(1, Math.min(4, playerLabGrabbersNeeded || 2));
      for (let i = 0; i < Math.min(needed, sorted.length); i++) {
        labChaseSet.add(sorted[i]);
      }
    }

    // Flash red/blue Police Van roof lightbar whenever Police are active!
    const sirensOn = policePhase !== 'idle';
    if (sirensOn) {
      const flash = Math.floor(elapsed * 8) % 2 === 0;
      redLightMat.emissiveIntensity = flash ? 2.4 : 0.15;
      blueLightMat.emissiveIntensity = flash ? 0.15 : 2.4;
    } else {
      redLightMat.emissiveIntensity = 0.2;
      blueLightMat.emissiveIntensity = 0.2;
    }

    if (spotlightAlertTimer > 0) {
      spotlightAlertTimer = Math.max(0, spotlightAlertTimer - dt);
      if (playerInZoo) {
        spotlightAlertTimer = 0;
      } else if (!playerCrouching && !playerBurrowed && !playerUnderwater && spotlightAlertPos) {
        spotlightAlertPos.copy(playerPos);
      }
    }

    // Caring House Timers (only tick while player is cozy inside the house!)
    if (activeServer === 'wildlands' && playerInHouse && !momHoldingPlayer && !momBathActive && !policeLock && !ragdollActive) {
      if (!playerSleeping && momBathState === 'idle') {
        houseCareTimer -= dt;
        if (houseCareTimer <= 0) {
          momBathState = 'approach';
          houseCareTimer = 36.0;
          if (onSpeech) onSpeech('Owner (Mom)', '🛁 Bath time, sweetie! Come let Mom turn on the bath and wash you!', 'owner');
        }
      }
      dadFeedTimer -= dt;
    } else if (!playerInHouse && momBathState === 'approach') {
      momBathState = 'idle';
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

      // =====================================================================
      // 1. OWNER (MOM): Outside Grab Carry Home OR Loving Inside Bath Time!
      // =====================================================================
      if (npc.name === 'Owner (Mom)') {
        if (momHoldingPlayer && momBathState !== 'carrying') {
          // Carrying you back inside the house strictly through open doorways (NEVER walks through walls!)
          const homeX = -4.5;
          const homeZ = 4.2;
          let wpX = homeX;
          let wpZ = homeZ;
          const outsideHouse = npc.pos.z > 9.4 || npc.pos.x < -19.2 || npc.pos.x > 19.2 || npc.pos.z < -15.2;
          if (outsideHouse) {
            if (npc.pos.z < 12.2 && Math.abs(npc.pos.x) > 3.2) {
              // Walk around to the front yard before approaching the front door
              wpX = npc.pos.x > 0 ? 22.5 : -22.5;
              wpZ = 18.0;
            } else if (npc.pos.z > 13.5 && Math.abs(npc.pos.x) > 2.2) {
              wpX = 0;
              wpZ = 14.5;
            } else {
              // Walk straight through the open front doorway (x=0, z=10)!
              wpX = 0;
              wpZ = 8.4;
            }
          } else if (npc.pos.x > 0.6 && (npc.pos.z < 2.8 || npc.pos.z > 5.8)) {
            wpX = 0;
            wpZ = 4.3;
          }
          const hdx = wpX - npc.pos.x;
          const hdz = wpZ - npc.pos.z;
          const hDist = Math.hypot(hdx, hdz);
          const homeDist = Math.hypot(homeX - npc.pos.x, homeZ - npc.pos.z);
          if (homeDist > 1.8 && hDist > 0.25) {
            const carrySpeed = npc.speed * 0.72;
            npc.yaw = Math.atan2(hdx, hdz);
            npc.rig.root.rotation.y = npc.yaw;
            npc.pos.x += (hdx / hDist) * carrySpeed * dt;
            npc.pos.z += (hdz / hDist) * carrySpeed * dt;
            activeWorld.resolveCollisions(npc.pos, 0.55, false);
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

        if (momBathState === 'approach') {
          const bdx = playerPos.x - npc.pos.x;
          const bdz = playerPos.z - npc.pos.z;
          const bDist = Math.hypot(bdx, bdz);
          if (bDist > 1.85) {
            npc.yaw = Math.atan2(bdx, bdz);
            npc.rig.root.rotation.y = npc.yaw;
            npc.pos.x += (bdx / bDist) * 5.8 * dt;
            npc.pos.z += (bdz / bDist) * 5.8 * dt;
            activeWorld.resolveCollisions(npc.pos, 0.55, false);
            npc.pos.y = getTerrainHeight(npc.pos.x, npc.pos.z);
            npc.rig.root.position.copy(npc.pos);
            const sw = Math.sin(elapsed * 8) * 0.5;
            npc.rig.legs[0].rotation.x = sw;
            npc.rig.legs[1].rotation.x = -sw;
            npc.rig.arms[0].rotation.x = -0.5;
            npc.rig.arms[1].rotation.x = -0.5;
          } else {
            momBathState = 'carrying';
            if (onMomStartBathCarry) onMomStartBathCarry(npc);
          }
          continue;
        }

        if (momBathState === 'carrying') {
          // Route Mom through open interior archways into the Bathroom (NEVER through walls!)
          const tx = HOUSE_BATHTUB_POS.x;
          const tz = HOUSE_BATHTUB_POS.z + 1.85;
          let wpX = tx;
          let wpZ = tz;
          if (npc.pos.z > -1.4) {
            if (npc.pos.x < -0.6 && (npc.pos.z < 2.8 || npc.pos.z > 5.8)) {
              wpX = 0.2;
              wpZ = 4.3;
            } else {
              wpX = 0.5;
              wpZ = -3.4;
            }
          } else if (npc.pos.x < -1.5) {
            wpX = -0.5;
            wpZ = -8.3;
          }
          const tdx = wpX - npc.pos.x;
          const tdz = wpZ - npc.pos.z;
          const tDist = Math.hypot(tdx, tdz);
          const tubDist = Math.hypot(tx - npc.pos.x, tz - npc.pos.z);
          if (tubDist > 1.25 && tDist > 0.25) {
            npc.yaw = Math.atan2(tdx, tdz);
            npc.rig.root.rotation.y = npc.yaw;
            npc.pos.x += (tdx / tDist) * 5.2 * dt;
            npc.pos.z += (tdz / tDist) * 5.2 * dt;
            activeWorld.resolveCollisions(npc.pos, 0.52, false);
            npc.pos.y = getTerrainHeight(npc.pos.x, npc.pos.z);
            npc.rig.root.position.copy(npc.pos);
            const sw = Math.sin(elapsed * 8) * 0.5;
            npc.rig.legs[0].rotation.x = sw;
            npc.rig.legs[1].rotation.x = -sw;
            npc.rig.arms[0].rotation.x = -1.18;
            npc.rig.arms[1].rotation.x = -1.18;
          } else {
            momBathState = 'washing';
            momBathWashTimer = 6.2;
            world.setBathActive(true);
            if (onMomStartBathWash) onMomStartBathWash(npc);
          }
          continue;
        }

        if (momBathState === 'washing') {
          // Mom turns on the faucet & washes you lovingly inside the bathtub!
          npc.yaw = Math.atan2(HOUSE_BATHTUB_POS.x - npc.pos.x, HOUSE_BATHTUB_POS.z - npc.pos.z);
          npc.rig.root.rotation.y = npc.yaw;
          npc.rig.legs[0].rotation.x = 0;
          npc.rig.legs[1].rotation.x = 0;
          // Gentle washing/scrubbing arm motion!
          npc.rig.arms[0].rotation.x = -0.95 + Math.sin(elapsed * 9) * 0.28;
          npc.rig.arms[1].rotation.x = -0.95 + Math.cos(elapsed * 9) * 0.28;
          momBathWashTimer -= dt;
          if (momBathWashTimer <= 0) {
            momBathState = 'idle';
            houseCareTimer = 38.0;
            world.setBathActive(false);
            if (onMomFinishBath) onMomFinishBath(npc);
          }
          continue;
        }
      }

      // =====================================================================
      // 2. OWNER (DAD): Loving Food Bowl Refill Inside + ONLY Shoos OUTSIDE!
      // =====================================================================
      if (npc.name === 'Owner (Dad)' && dadFeedTimer <= 0 && !world.isFoodBowlFull()) {
        const fdx = HOUSE_FOOD_BOWL_POS.x - npc.pos.x;
        const fdz = HOUSE_FOOD_BOWL_POS.z - 1.3 - npc.pos.z;
        const fDist = Math.hypot(fdx, fdz);
        if (fDist > 1.3) {
          npc.yaw = Math.atan2(fdx, fdz);
          npc.rig.root.rotation.y = npc.yaw;
          npc.pos.x += (fdx / fDist) * 5.2 * dt;
          npc.pos.z += (fdz / fDist) * 5.2 * dt;
          activeWorld.resolveCollisions(npc.pos, 0.55, false);
          npc.pos.y = getTerrainHeight(npc.pos.x, npc.pos.z);
          npc.rig.root.position.copy(npc.pos);
          const sw = Math.sin(elapsed * 7) * 0.45;
          npc.rig.legs[0].rotation.x = sw;
          npc.rig.legs[1].rotation.x = -sw;
          continue;
        } else {
          dadFeedTimer = 24.0;
          world.setFoodBowlFull(true);
          if (onOwnerFedYou) onOwnerFedYou(npc);
        }
      } else if (npc.name === 'Owner (Dad)' && dadFeedTimer <= 0 && playerInHouse) {
        dadFeedTimer = 24.0;
        if (onSpeech) onSpeech('Owner (Dad)', OWNER_CARING_LINES[Math.floor(Math.random() * OWNER_CARING_LINES.length)], 'owner');
      }

      // =====================================================================
      // 3. ONLY 1 BEACH SHORE FISHER (NO BOAT! Surface-Only Spotting -> Calls Police!)
      // =====================================================================
      if (npc.role === 'fisher') {
        const coastX = getCoastlineX(playerPos.z);
        const onBeachOrSurface =
          playerPos.x > coastX - 24 &&
          playerPos.y > WATER_LEVEL - 0.55; // ONLY sees you on shore or surface — NOT deep underwater!
        const dFisher = Math.hypot(playerPos.x - npc.pos.x, playerPos.z - npc.pos.z);
        const fisherSees =
          onBeachOrSurface &&
          dFisher < npc.visionRange &&
          !playerBurrowed &&
          !playerCrouching &&
          !ragdollActive &&
          !policeLock &&
          !playerInPound &&
          !momHoldingPlayer;

        if (fisherSees) {
          npc.alerted = true;
          npc.rig.alertDot.visible = true;
          npc.yaw = Math.atan2(playerPos.x - npc.pos.x, playerPos.z - npc.pos.z);
          npc.rig.root.rotation.y = npc.yaw;
          // Raise left arm to ear as if calling Police on radio/phone!
          npc.rig.arms[0].rotation.x = -2.1;
          npc.rig.legs[0].rotation.x = 0;
          npc.rig.legs[1].rotation.x = 0;

          if (policePhase === 'idle' && policeCooldown <= 0) {
            policePhase = 'responding';
            policeTargetSpot.copy(playerPos);
            if (onSpeech) onSpeech('Beach Fisher', FISHER_LINES[Math.floor(Math.random() * FISHER_LINES.length)], 'fisher');
            if (onPoliceCalled) onPoliceCalled(playerPos.clone());
          } else if (policePhase === 'responding') {
            policeTargetSpot.copy(playerPos);
          }
          continue;
        }

        // Otherwise peacefully stroll along the sandy beach shore fishing!
        npc.alerted = false;
        npc.rig.alertDot.visible = false;
        npc.rig.arms[0].rotation.x *= 0.85;
        const goal = npc.waypoints[npc.wpIndex];
        const dx = goal.x - npc.pos.x;
        const dz = goal.z - npc.pos.z;
        const dist = Math.hypot(dx, dz);
        if (dist > 1.4) {
          npc.yaw = Math.atan2(dx, dz);
          npc.rig.root.rotation.y = npc.yaw;
          npc.pos.x += (dx / dist) * npc.speed * dt;
          npc.pos.z += (dz / dist) * npc.speed * dt;
          activeWorld.resolveCollisions(npc.pos, 0.55, false);
          const sw = Math.sin(elapsed * 5.2) * 0.45;
          npc.rig.legs[0].rotation.x = sw;
          npc.rig.legs[1].rotation.x = -sw;
        } else {
          // Pause briefly facing the ocean casting line
          npc.yaw = Math.PI / 2;
          npc.rig.root.rotation.y = npc.yaw;
          npc.rig.legs[0].rotation.x = 0;
          npc.rig.legs[1].rotation.x = 0;
          if (Math.random() < dt * 0.25) {
            npc.wpIndex = (npc.wpIndex + 1) % npc.waypoints.length;
          }
        }
        npc.pos.y = getTerrainHeight(npc.pos.x, npc.pos.z);
        npc.rig.root.position.copy(npc.pos);
        continue;
      }

      // =====================================================================
      // 4. POLICE OFFICER & 3D POLICE VAN (LIVE VISIBLE CARRY + CAGE DRIVE TO POUND!)
      // =====================================================================
      if (npc.role === 'police') {
        if (policePhase === 'idle') {
          npc.rig.root.visible = true;
          npc.rig.alertDot.visible = false;
          npc.rig.legs[0].rotation.x = 0;
          npc.rig.legs[1].rotation.x = 0;
          npc.rig.arms[0].rotation.x = 0;
          npc.rig.arms[1].rotation.x = 0;
          continue;
        }

        if (policePhase === 'responding') {
          // If player dives deep underwater, hides, or escapes far away from the shore before caught, Police call off!
          const coastX = getCoastlineX(playerPos.z);
          if (playerBurrowed || playerInHouse || playerInPound || (playerUnderwater && playerPos.y < WATER_LEVEL - 1.2) || playerPos.x < coastX - 75) {
            policePhase = 'idle';
            if (onSpeech) onSpeech('Police Officer', '🚓 Suspect slipped away! Returning to patrol.', 'police');
            continue;
          }

          // Drive the 3D Police Van up to the beach road staging point!
          const stageX = getCoastlineX(playerPos.z) - 24;
          const stageZ = THREE.MathUtils.clamp(playerPos.z, -24, 66);
          const vdx = stageX - policeVanPos.x;
          const vdz = stageZ - policeVanPos.z;
          const vDist = Math.hypot(vdx, vdz);
          if (vDist > 3.5) {
            policeVanYaw = Math.atan2(vdx, vdz);
            policeVanPos.x += (vdx / vDist) * 26 * dt;
            policeVanPos.z += (vdz / vDist) * 26 * dt;
            policeVanPos.y = Math.max(0.12, getTerrainHeight(policeVanPos.x, policeVanPos.z));
            policeVan.position.copy(policeVanPos);
            policeVan.rotation.y = policeVanYaw;
            // Police Officer rides in cab until van pulls up near beach!
            npc.pos.set(policeVanPos.x, policeVanPos.y, policeVanPos.z);
            npc.rig.root.visible = false;
          } else {
            // Van arrived! Police Officer hops out and sprints straight to catch you!
            npc.rig.root.visible = true;
            npc.rig.alertDot.visible = true;
            const pdx = playerPos.x - npc.pos.x;
            const pdz = playerPos.z - npc.pos.z;
            const pDist = Math.hypot(pdx, pdz);
            if (pDist > 2.2) {
              npc.yaw = Math.atan2(pdx, pdz);
              npc.rig.root.rotation.y = npc.yaw;
              npc.pos.x += (pdx / pDist) * npc.speed * dt;
              npc.pos.z += (pdz / pDist) * npc.speed * dt;
              activeWorld.resolveCollisions(npc.pos, 0.55, false);
              npc.pos.y = Math.max(WATER_LEVEL + 0.05, getTerrainHeight(npc.pos.x, npc.pos.z));
              npc.rig.root.position.copy(npc.pos);
              const sw = Math.sin(elapsed * 11) * 0.65;
              npc.rig.legs[0].rotation.x = sw;
              npc.rig.legs[1].rotation.x = -sw;
            } else {
              // CAUGHT! Start LIVE VISIBLE carry to the Police Van Cage (NO black screen!)
              policePhase = 'carrying';
              if (onSpeech) onSpeech('Police Officer', POLICE_LINES[1], 'police');
            }
          }
          continue;
        }

        if (policePhase === 'carrying') {
          // Officer visibly carries you right in front of them straight to the back cage of the Police Van!
          npc.rig.root.visible = true;
          const rearX = policeVanPos.x - Math.sin(policeVanYaw) * 3.1;
          const rearZ = policeVanPos.z - Math.cos(policeVanYaw) * 3.1;
          const rdx = rearX - npc.pos.x;
          const rdz = rearZ - npc.pos.z;
          const rDist = Math.hypot(rdx, rdz);
          if (rDist > 1.35) {
            npc.yaw = Math.atan2(rdx, rdz);
            npc.rig.root.rotation.y = npc.yaw;
            npc.pos.x += (rdx / rDist) * 7.8 * dt;
            npc.pos.z += (rdz / rDist) * 7.8 * dt;
            activeWorld.resolveCollisions(npc.pos, 0.55, false);
            npc.pos.y = Math.max(WATER_LEVEL + 0.05, getTerrainHeight(npc.pos.x, npc.pos.z));
            npc.rig.root.position.copy(npc.pos);
            const sw = Math.sin(elapsed * 9) * 0.55;
            npc.rig.legs[0].rotation.x = sw;
            npc.rig.legs[1].rotation.x = -sw;
            npc.rig.arms[0].rotation.x = -1.2;
            npc.rig.arms[1].rotation.x = -1.2;
            const holdPos = new THREE.Vector3(
              npc.pos.x + Math.sin(npc.yaw) * 0.85,
              npc.pos.y + 1.15,
              npc.pos.z + Math.cos(npc.yaw) * 0.85
            );
            if (onPoliceCarryUpdate) onPoliceCarryUpdate(holdPos, npc.yaw, 'carrying');
          } else {
            // Put you inside the visible rear cage & hop in the driver seat to drive to the Pound!
            policePhase = 'driving';
            npc.rig.root.visible = false;
            if (onSpeech) onSpeech('Police Officer', POLICE_LINES[2], 'police');
          }
          continue;
        }

        if (policePhase === 'driving') {
          // LIVE VISIBLE RIDE INSIDE THE POLICE VAN CAGE ALL THE WAY TO THE CITY ANIMAL POUND!
          const destX = POUND_BOUNDS.vanDropPos.x;
          const destZ = POUND_BOUNDS.vanDropPos.z;
          const ddx = destX - policeVanPos.x;
          const ddz = destZ - policeVanPos.z;
          const dDist = Math.hypot(ddx, ddz);
          if (dDist > 3.2) {
            policeVanYaw = Math.atan2(ddx, ddz);
            policeVanPos.x += (ddx / dDist) * 32 * dt;
            policeVanPos.z += (ddz / dDist) * 32 * dt;
            policeVanPos.y = Math.max(0.12, getTerrainHeight(policeVanPos.x, policeVanPos.z));
            policeVan.position.copy(policeVanPos);
            policeVan.rotation.y = policeVanYaw;
            // Position player visibly inside the open-barred rear cage!
            const cagePos = new THREE.Vector3(
              policeVanPos.x - Math.sin(policeVanYaw) * 0.85,
              policeVanPos.y + 0.92,
              policeVanPos.z - Math.cos(policeVanYaw) * 0.85
            );
            if (onPoliceCarryUpdate) onPoliceCarryUpdate(cagePos, policeVanYaw, 'driving');
          } else {
            // Arrived at the Big City Animal Pound! Officer carries you into your locked cell!
            policePhase = 'escorting';
            npc.pos.set(policeVanPos.x - 2.5, getTerrainHeight(policeVanPos.x - 2.5, policeVanPos.z), policeVanPos.z);
            npc.rig.root.visible = true;
            npc.rig.root.position.copy(npc.pos);
          }
          continue;
        }

        if (policePhase === 'escorting') {
          const cellX = POUND_BOUNDS.dropPos.x;
          const cellZ = POUND_BOUNDS.dropPos.z;
          const cdx = cellX - npc.pos.x;
          const cdz = cellZ - npc.pos.z;
          const cDist = Math.hypot(cdx, cdz);
          if (cDist > 1.8) {
            npc.yaw = Math.atan2(cdx, cdz);
            npc.rig.root.rotation.y = npc.yaw;
            npc.pos.x += (cdx / cDist) * 14.5 * dt;
            npc.pos.z += (cdz / cDist) * 14.5 * dt;
            npc.pos.y = getTerrainHeight(npc.pos.x, npc.pos.z);
            npc.rig.root.position.copy(npc.pos);
            const sw = Math.sin(elapsed * 9) * 0.55;
            npc.rig.legs[0].rotation.x = sw;
            npc.rig.legs[1].rotation.x = -sw;
            npc.rig.arms[0].rotation.x = -1.2;
            npc.rig.arms[1].rotation.x = -1.2;
            const holdPos = new THREE.Vector3(
              npc.pos.x + Math.sin(npc.yaw) * 0.85,
              npc.pos.y + 1.15,
              npc.pos.z + Math.cos(npc.yaw) * 0.85
            );
            if (onPoliceCarryUpdate) onPoliceCarryUpdate(holdPos, npc.yaw, 'escorting');
          } else {
            // Delivered cleanly into your Locked Animal Pound Cell! Reset vent so you must break it (1 hit) to escape!
            policePhase = 'idle';
            policeCooldown = 14.0;
            world.setPoundVentBroken(false);
            // Officer steps back outside by the Police Van
            npc.pos.set(POUND_BOUNDS.vanDropPos.x + 2.5, getTerrainHeight(POUND_BOUNDS.vanDropPos.x + 2.5, POUND_BOUNDS.vanDropPos.z), POUND_BOUNDS.vanDropPos.z);
            npc.rig.root.position.copy(npc.pos);
            if (onPoliceDeliveredToPound) onPoliceDeliveredToPound();
          }
          continue;
        }
      }

      // =====================================================================
      // 4.5 WHITE-UNIFORM BIO-LAB WORKERS (NO NETS! 4 if Big, 2 if Medium, 1 if Small!)
      // Physically grab & surround you -> you struggle to escape -> if not, they stab you with a dart!
      // =====================================================================
      if (npc.role === 'lab_worker') {
        const grabIdx = labGrabSquad.indexOf(npc);
        if (labGrabActive && grabIdx >= 0) {
          // Physically surround & hold the animal tightly with gloved hands (NO nets!)
          const count = Math.max(1, labGrabSquad.length);
          const angle = (grabIdx / count) * Math.PI * 2 + 0.55;
          const holdRadius = count === 4 ? 1.55 : count === 2 ? 1.25 : 1.05;
          const gx = playerPos.x + Math.cos(angle) * holdRadius;
          const gz = playerPos.z + Math.sin(angle) * holdRadius;
          npc.pos.x = THREE.MathUtils.lerp(npc.pos.x, gx, Math.min(1, 14 * dt));
          npc.pos.z = THREE.MathUtils.lerp(npc.pos.z, gz, Math.min(1, 14 * dt));
          activeWorld.resolveCollisions(npc.pos, 0.45, false);
          npc.pos.y = getTerrainHeight(npc.pos.x, npc.pos.z);
          npc.yaw = Math.atan2(playerPos.x - npc.pos.x, playerPos.z - npc.pos.z);
          npc.rig.root.position.copy(npc.pos);
          npc.rig.root.rotation.y = npc.yaw;
          npc.rig.alertDot.visible = true;
          npc.rig.legs[0].rotation.x = 0.14;
          npc.rig.legs[1].rotation.x = -0.14;
          // Outstretched grabbing arms (or stabbing forward with the glowing dart syringe in stab phase!)
          if (labStabPhase && grabIdx === 0) {
            if (npc.rig.labDartMesh) npc.rig.labDartMesh.visible = true;
            npc.rig.arms[0].rotation.x = -1.1;
            npc.rig.arms[1].rotation.x = -1.45 + Math.sin(elapsed * 26) * 0.25;
          } else {
            if (npc.rig.labDartMesh) npc.rig.labDartMesh.visible = false;
            const gripShake = Math.sin(elapsed * 16 + grabIdx) * 0.12;
            npc.rig.arms[0].rotation.x = -1.15 + gripShake;
            npc.rig.arms[1].rotation.x = -1.15 - gripShake;
          }
          continue;
        }

        if (npc.rig.labDartMesh) npc.rig.labDartMesh.visible = false;

        const chasing = !labGrabActive && labChaseSet.has(npc);
        let packTarget = null;
        if (!chasing && !labGrabActive && npc.grabCooldown <= 0 && packMembers && packMembers.length > 0) {
          let bestD = 22;
          for (const pm of packMembers) {
            if (pm.inLab || pm.labCaptureCd > 0 || pm.ragdollTimer > 0 || pm.server !== activeServer) continue;
            if (isInsideLab(pm.pos.x, pm.pos.z) || isInsideHouse(pm.pos.x, pm.pos.z) || isInsideZoo(pm.pos.x, pm.pos.z)) continue;
            const dP = Math.hypot(pm.pos.x - npc.pos.x, pm.pos.z - npc.pos.z);
            if (dP < bestD) {
              bestD = dP;
              packTarget = pm;
            }
          }
        }

        let goal;
        if (chasing) {
          goal = playerPos;
          if (!npc.alerted && elapsed - npc.lastSpeechTime > 7.5) {
            npc.lastSpeechTime = elapsed;
            if (onSpeech) {
              const cnt = labChaseSet.size;
              onSpeech(
                npc.name,
                cnt === 4
                  ? '🧪 Big animal spotted! All 4 white-coat workers — grab it together!'
                  : cnt === 2
                  ? '🧪 Medium animal spotted! Both of us — grab it now!'
                  : LAB_WORKER_LINES[Math.floor(Math.random() * LAB_WORKER_LINES.length)],
                'lab'
              );
            }
          }
          npc.alerted = true;
        } else if (packTarget) {
          goal = packTarget.pos;
          if (!npc.alerted && elapsed - npc.lastSpeechTime > 8.5) {
            npc.lastSpeechTime = elapsed;
            if (onSpeech) {
              onSpeech(npc.name, `🧪 Packmate ${packTarget.spec.name} spotted! Taking it to the Research Lab for shots & study!`, 'lab');
            }
          }
          npc.alerted = true;
        } else {
          npc.alerted = false;
          goal = npc.waypoints[npc.wpIndex];
          if (Math.hypot(goal.x - npc.pos.x, goal.z - npc.pos.z) < 1.8) {
            npc.wpIndex = (npc.wpIndex + 1) % npc.waypoints.length;
            goal = npc.waypoints[npc.wpIndex];
          }
        }

        npc.rig.alertDot.visible = npc.alerted;
        const dx = goal.x - npc.pos.x;
        const dz = goal.z - npc.pos.z;
        const dist = Math.hypot(dx, dz);
        const pursuing = chasing || !!packTarget;
        const spd = npc.speed * (pursuing ? 1.12 : 0.6) * owlSlowFactor;
        if (dist > 1.05) {
          npc.yaw = Math.atan2(dx, dz);
          npc.rig.root.rotation.y = npc.yaw;
          npc.pos.x += (dx / dist) * spd * dt;
          npc.pos.z += (dz / dist) * spd * dt;
          activeWorld.resolveCollisions(npc.pos, 0.58, false);
          const sw = Math.sin(elapsed * (pursuing ? 10.5 : 6.2)) * 0.58;
          npc.rig.legs[0].rotation.x = sw;
          npc.rig.legs[1].rotation.x = -sw;
          npc.rig.arms[0].rotation.x = pursuing ? -0.95 : -sw * 0.65;
          npc.rig.arms[1].rotation.x = pursuing ? -0.95 : sw * 0.65;
        }
        npc.pos.y = getTerrainHeight(npc.pos.x, npc.pos.z);
        npc.rig.root.position.copy(npc.pos);

        // Capture a Pack Teammate -> inject & transport straight into the White-and-Blue Research Lab!
        if (packTarget && !chasing && !labGrabActive && npc.grabCooldown <= 0 && dist < 2.45) {
          npc.grabCooldown = 7.0;
          if (npc.rig.labDartMesh) npc.rig.labDartMesh.visible = true;
          if (onPackmateLabCapture) onPackmateLabCapture(packTarget, npc);
          continue;
        }

        // Trigger hands-on grab once a pursuing Lab Worker reaches you — the full required squad (4 Big / 2 Medium / 1 Small) closes in & grabs you!
        if (chasing && !labGrabActive && npc.grabCooldown <= 0 && dist < 2.25 && Math.abs(playerPos.y - npc.pos.y) < 2.0) {
          const needed = Math.max(1, Math.min(4, playerLabGrabbersNeeded || 2));
          const squad = Array.from(labChaseSet).slice(0, needed);
          // Ensure exact required worker count (4/2/1) surrounds the player immediately!
          if (squad.length < needed) {
            for (const w of allLabWorkers) {
              if (!squad.includes(w) && squad.length < needed) {
                w.stunTimer = 0;
                w.iceTimer = 0;
                squad.push(w);
              }
            }
          }
          labGrabSquad = squad;
          // Bring the grabbing team cleanly into the perimeter around you so you visibly see all 4, 2, or 1 grabbing you!
          labGrabSquad.forEach((w, idx) => {
            const ang = (idx / labGrabSquad.length) * Math.PI * 2 + 0.55;
            const rad = labGrabSquad.length === 4 ? 1.85 : 1.45;
            w.pos.set(playerPos.x + Math.cos(ang) * rad, getTerrainHeight(playerPos.x + Math.cos(ang) * rad, playerPos.z + Math.sin(ang) * rad), playerPos.z + Math.sin(ang) * rad);
            activeWorld.resolveCollisions(w.pos, 0.45, false);
            w.rig.root.position.copy(w.pos);
          });
          if (onLabGrabStart) onLabGrabStart(labGrabSquad.length);
        }
        continue;
      }

      // =====================================================================
      // 5. ZOOKEEPERS, HUNTERS & OUTSIDE-ONLY OWNERS!
      // =====================================================================
      // Spotlight Guard Dispatch: When spotted by a spotlight outside the zoo, the 2 Zoo Guards come out!
      const isGuardSpotlightRush =
        npc.role === 'zookeeper' &&
        npc.subRole === 'guard' &&
        spotlightAlertTimer > 0 &&
        !playerInZoo &&
        !playerInHouse &&
        !playerInPound &&
        !playerInLab &&
        !playerCrouching &&
        !playerBurrowed &&
        !playerUnderwater &&
        !ragdollActive &&
        !momHoldingPlayer &&
        !labGrabActive &&
        !policeLock;

      // Owners ONLY chase/shoo/grab you if they see you OUTSIDE the house!
      // Zookeepers NEVER shoot you inside the Zoo, Pound, or Research Lab!
      const zooSafeFromZookeeper =
        npc.role === 'zookeeper' &&
        !isGuardSpotlightRush &&
        (playerInZoo || playerInPound || playerInLab || (npc.subRole !== 'guard' && !hasEscapedZoo));
      const houseSafeFromOwners = npc.role === 'owner' && (playerInHouse || playerInPound || playerInLab);
      const hidden =
        playerBurrowed ||
        playerUnderwater ||
        playerCrouching ||
        ragdollActive ||
        zooSafeFromZookeeper ||
        houseSafeFromOwners ||
        momHoldingPlayer ||
        momBathActive ||
        labGrabActive ||
        policeLock ||
        playerInPound ||
        playerInLab;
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
          const pool = npc.role === 'zookeeper' ? ZOOKEEPER_LINES : npc.role === 'hunter' ? HUNTER_LINES : OWNER_OUTSIDE_LINES;
          const line = pool[Math.floor(Math.random() * pool.length)];
          if (onSpeech) onSpeech(npc.name, line, npc.role);
        }
        npc.alerted = true;
      } else if (npc.role === 'zookeeper' && hasEscapedZoo) {
        // Zookeepers searching for escaped zoo animals can also tranquilize roaming Packmates or Babies!
        let bestD = npc.visionRange * 0.9;
        for (const m of packMembers) {
          if (m.ragdollTimer > 0 || m.tranqOnsetTimer > 0) continue;
          const d = Math.hypot(m.pos.x - npc.pos.x, m.pos.z - npc.pos.z);
          if (d < bestD) {
            bestD = d;
            companionTarget = m.pos;
          }
        }
        for (const b of babies) {
          if (b.ragdollTimer > 0 || b.tranqOnsetTimer > 0) continue;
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
        !playerInHouse &&
        !playerInPound &&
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

      // Owner catch ONLY OUTSIDE THE HOUSE! (Inside the house they care for you!)
      if (npc.role === 'owner' && !hidden && !playerInHouse && npc.grabCooldown <= 0 && distPlayer < 2.05 && Math.abs(playerPos.y - npc.pos.y) < 1.8) {
        npc.grabCooldown = 2.6;
        if (onOwnerCatch) onOwnerCatch(npc);
      }

      // Brown-Uniform Hunter Net Capture -> Brings you to the Connected Town Pet Adoption Center!
      if (npc.role === 'hunter' && !hidden && npc.grabCooldown <= 0 && distPlayer < 2.35 && Math.abs(playerPos.y - npc.pos.y) < 2.0) {
        npc.grabCooldown = 5.0;
        if (onHunterCatch) onHunterCatch(npc);
      }
    }

    // Update flying 3D Tranquilizer Darts (Zookeepers -> hits Player, Packmates, OR Babies!)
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
      const canHitPlayer = !playerBurrowed && !playerUnderwater && !playerCrouching && !ragdollActive && !momHoldingPlayer && !policeLock && !playerInPound;
      if (canHitPlayer) {
        const hitDist = Math.hypot(d.pos.x - playerPos.x, d.pos.z - playerPos.z);
        const dy = Math.abs(d.pos.y - (playerPos.y + 0.55));
        if (hitDist < 1.05 && dy < 1.05) {
          consumed = true;
          if (onDartHit) onDartHit();
        }
      }

      // Check Packmate dart hit -> progressive slowdown (slower & slower for 4s) then 60s Ragdoll right where collapsed!
      if (!consumed) {
        for (const m of packMembers) {
          if (m.ragdollTimer > 0 || m.tranqOnsetTimer > 0) continue;
          const hd = Math.hypot(d.pos.x - m.pos.x, d.pos.z - m.pos.z);
          if (hd < 1.15 && Math.abs(d.pos.y - (m.pos.y + 0.6)) < 1.2) {
            m.tranqOnsetTimer = 4.0;
            m.tranqWakeupTimer = 0;
            consumed = true;
            if (onPackmateDartHit) onPackmateDartHit(m);
            break;
          }
        }
      }

      // Check Baby dart hit -> progressive slowdown (slower & slower for 4s) then 60s Ragdoll right where collapsed!
      if (!consumed) {
        for (const b of babies) {
          if (b.ragdollTimer > 0 || b.tranqOnsetTimer > 0) continue;
          const hd = Math.hypot(d.pos.x - b.pos.x, d.pos.z - b.pos.z);
          if (hd < 1.05 && Math.abs(d.pos.y - (b.pos.y + 0.45)) < 1.15) {
            b.tranqOnsetTimer = 4.0;
            b.tranqWakeupTimer = 0;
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
    policeVan,
    getPolicePhase: () => policePhase,
    cancelMomBath,
    resetPoliceState,
    releaseLabGrab,
    setActiveServer,
    triggerSpotlightAlert,
    clearSpotlightAlert,
    stunNearby,
    freezeNearby,
    clearDarts,
    update,
  };
}
