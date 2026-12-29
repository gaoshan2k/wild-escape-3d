import * as THREE from 'three';
import { createFurTextures, createEyeTexture } from './textures.js';

export const ANIMALS = [
  {
    id: 'otter',
    name: 'River Otter',
    tag: 'Aquatic & Land',
    icon: '🦦',
    canFly: false,
    canDiveUnderwater: true,
    canBurrow: true,
    speed: 12.2,
    jumpForce: 9.2,
    scale: 1.05,
    attackName: 'Splash Tail Whip',
    attackDesc: 'Spins and whips its muscular tail to knock back & stun owners and zookeepers.',
    attackCooldown: 1.4,
    specialName: 'Deep Dive',
    specialDesc: 'Aquatic swimmer! Dive deep underwater to explore coral reefs, fish & sunken pearls.',
    specialCooldown: 0.8,
    summary: 'Sleek amphibious escape artist — dives underwater and burrows on land.',
    accent: '#2ea8c9',
  },
  {
    id: 'seal',
    name: 'Harbor Seal',
    tag: 'Aquatic Swimmer',
    icon: '🦭',
    canFly: false,
    canDiveUnderwater: true,
    canBurrow: false,
    speed: 10.6,
    jumpForce: 7.4,
    scale: 1.15,
    attackName: 'Flipper Slam',
    attackDesc: 'Heavy rolling belly-flop & flipper smash that creates a stun shockwave.',
    attackCooldown: 1.8,
    specialName: 'Belly Hydro-Slide',
    specialDesc: 'Aquatic diver + rockets forward on a super-slick belly slide that bowls over pursuers!',
    specialCooldown: 5.5,
    summary: 'Spotted coastal marine swimmer — dives deep underwater and hydro-slides across land & snow.',
    accent: '#7aa5b8',
  },
  {
    id: 'snake',
    name: 'Emerald Water Snake',
    tag: 'Aquatic & Burrower',
    icon: '🐍',
    canFly: false,
    canDiveUnderwater: true,
    canBurrow: true,
    speed: 13.0,
    jumpForce: 8.2,
    scale: 1.05,
    attackName: 'Venom Fang Strike',
    attackDesc: 'Coils and lunges forward with a lightning bite that stuns pursuers longer!',
    attackCooldown: 1.3,
    specialName: 'Coiled Viper Dash',
    specialDesc: 'Slithers at blinding speed across land & underwater! Can both dive underwater and burrow underground.',
    specialCooldown: 5.0,
    summary: 'Iridescent emerald serpent — glides silently through water, tunnels underground, and strikes fast.',
    accent: '#34a853',
  },
  {
    id: 'red_panda',
    name: 'Red Panda',
    tag: 'Land Climber',
    icon: '🦝',
    canFly: false,
    canDiveUnderwater: false,
    canBurrow: true,
    speed: 12.0,
    jumpForce: 11.2,
    scale: 1.0,
    attackName: 'Standing Claw Swipe',
    attackDesc: 'Rears up onto hind legs in threat stance and unleashes a fierce double swipe!',
    attackCooldown: 1.5,
    specialName: 'Canopy Vault',
    specialDesc: 'Acrobatic spring-vault high over fences, zoo enclosures, cars, and chasing guards.',
    specialCooldown: 4.5,
    summary: 'Lush rust-red coat & ringed tail with fearless standing swipes and springy high leaps.',
    accent: '#d95b2b',
  },
  {
    id: 'cat',
    name: 'Tabby Cat',
    tag: 'Land Stealth',
    icon: '🐈',
    canFly: false,
    canDiveUnderwater: false,
    canBurrow: true,
    speed: 13.4,
    jumpForce: 11.8,
    scale: 0.96,
    attackName: 'Feral Pounce',
    attackDesc: 'Lightning forward lunge & multi-claw strike that stuns the nearest pursuer.',
    attackCooldown: 1.3,
    specialName: 'Shadow Prowl',
    specialDesc: 'Enters near-silent feline stealth for 6s: owners & zookeepers barely notice you!',
    specialCooldown: 8.5,
    summary: 'Striped ginger ninja — ultra-agile, quiet on streets and rooftops, with stealth vision.',
    accent: '#e39a3b',
  },
  {
    id: 'dog',
    name: 'Golden Retriever',
    tag: 'Land Sprinter',
    icon: '🐕',
    canFly: false,
    canDiveUnderwater: false,
    canBurrow: true,
    speed: 13.8,
    jumpForce: 9.8,
    scale: 1.15,
    attackName: 'Thunder Bark',
    attackDesc: 'Unleashes a booming 360° sonic bark wave that pushes back & disorients nearby guards!',
    attackCooldown: 1.9,
    specialName: 'Scent Sprint',
    specialDesc: 'Blazing adrenaline sprint for 5s while illuminating golden trails toward Escape Tokens!',
    specialCooldown: 7.5,
    summary: 'Loyal, athletic golden hound with a booming bark wave and super-speed scent tracking.',
    accent: '#d89b42',
  },
  {
    id: 'hamster',
    name: 'Syrian Hamster',
    tag: 'COSMIC ALL-POWER',
    icon: '🐹',
    canFly: true,
    canDiveUnderwater: true,
    canBurrow: true,
    isCosmicHamster: true,
    speed: 13.8,
    jumpForce: 10.2,
    scale: 0.82,
    attackName: 'Seed Spit Barrage',
    attackDesc: 'Fires rapid-fire sunflower seeds + unlocks Stop Time, Fire Breath, Water Breath & Ice Freeze!',
    attackCooldown: 1.0,
    specialName: 'Turbo Fur-Ball',
    specialDesc: 'Can FLY, breathe underwater, burrow, STOP TIME, breathe FIRE & WATER, and FREEZE enemies in ice!',
    specialCooldown: 5.0,
    summary: 'Unstoppable cosmic hamster — flies for some reason, breathes underwater, stops time, breathes fire & water, and freezes stuff!',
    accent: '#f5b841',
  },
  {
    id: 'falcon',
    name: 'Peregrine Falcon',
    tag: 'Flying Bird',
    icon: '🦅',
    canFly: true,
    canDiveUnderwater: false,
    canBurrow: false,
    speed: 15.0,
    jumpForce: 10.5,
    scale: 1.0,
    attackName: 'Talon Dive-Strike',
    attackDesc: 'Razor-sharp swooping talon strike that deals heavy stun impact!',
    attackCooldown: 1.4,
    specialName: 'Skyward Jet-Gust',
    specialDesc: 'Hold Space to FLY high over the house, zoo, forest, snow & desert! Special launches a jet-boost!',
    specialCooldown: 5.0,
    summary: 'True flying raptor — soar high above spotlights and fences across every biome.',
    accent: '#4d7ea8',
  },
  {
    id: 'owl',
    name: 'Barn Owl',
    tag: 'Night Flying Bird',
    icon: '🦉',
    canFly: true,
    canDiveUnderwater: false,
    canBurrow: false,
    speed: 13.6,
    jumpForce: 10.2,
    scale: 1.04,
    attackName: 'Phantom Screech',
    attackDesc: 'Haunting 360° sonic ring that freezes all nearby owners & zookeepers!',
    attackCooldown: 1.9,
    specialName: 'Silent Night Glide',
    specialDesc: 'Hold Space to FLY silently! Press Special for 6s of ghostly flight that slows pursuers.',
    specialCooldown: 8.0,
    summary: 'Heart-faced snowy barn owl — silent master of the night sky with a freezing screech.',
    accent: '#c9b38c',
  },
  {
    id: 'fox',
    name: 'Red Fox',
    tag: 'Land Trickster',
    icon: '🦊',
    canFly: false,
    canDiveUnderwater: false,
    canBurrow: true,
    speed: 14.0,
    jumpForce: 10.6,
    scale: 1.05,
    attackName: 'Snap & Sidestep',
    attackDesc: 'Swift lunging snap followed by an agile evasive hop!',
    attackCooldown: 1.4,
    specialName: 'Phantom Decoy',
    specialDesc: 'Drops a shimmering fox decoy that lures owners & zookeepers away while you dash free!',
    specialCooldown: 8.0,
    summary: 'Fiery forest trickster with a snowy brush tail and clever decoy illusions.',
    accent: '#de6024',
  },
  {
    id: 'rabbit',
    name: 'Arctic Rabbit',
    tag: 'Land Hopper',
    icon: '🐇',
    canFly: false,
    canDiveUnderwater: false,
    canBurrow: true,
    speed: 13.2,
    jumpForce: 13.4,
    scale: 0.92,
    attackName: 'Thump Quake',
    attackDesc: 'Slams muscular hind feet down, sending an earth-shaking ring that trips pursuers!',
    attackCooldown: 1.6,
    specialName: 'Super Zig-Zag Hop',
    specialDesc: 'Launches an explosive triple-power spring leap with rapid speed burst!',
    specialCooldown: 4.5,
    summary: 'Velvety snow hare with booming earth-thumps and massive springy bounds.',
    accent: '#e2e6ef',
  },
  {
    id: 'dragon',
    name: 'Crimson Dragon',
    tag: 'Main Flying Legend',
    icon: '🐉',
    canFly: true,
    canDiveUnderwater: false,
    canBurrow: false,
    speed: 15.8,
    jumpForce: 11.5,
    scale: 1.28,
    attackName: 'Dragonfire Breath',
    attackDesc: 'Blasts blazing 3D fireballs that stun owners & zookeepers at long range!',
    attackCooldown: 1.5,
    specialName: 'Inferno Sky Roar',
    specialDesc: 'Hold Space to FLY! Launches skyward in a fiery shockwave with supersonic wing boost!',
    specialCooldown: 5.5,
    summary: 'Armored winged crimson dragon with glowing golden horns, blazing fireballs, and true flight.',
    accent: '#e03c28',
  },
  {
    id: 'bat',
    name: 'Midnight Bat',
    tag: 'Main Night Flyer',
    icon: '🦇',
    canFly: true,
    canDiveUnderwater: false,
    canBurrow: false,
    speed: 14.4,
    jumpForce: 10.6,
    scale: 0.96,
    attackName: 'Sonar Screech',
    attackDesc: 'Emits a 360° ultrasonic echolocation ring that disorients & freezes nearby guards!',
    attackCooldown: 1.6,
    specialName: 'Midnight Swoop',
    specialDesc: 'Hold Space to FLY! Activates silent night-cloak stealth & rapid gliding dash!',
    specialCooldown: 6.5,
    summary: 'Velvety dark night-flyer with wide veined wings, sonar screech, and shadow stealth.',
    accent: '#7a52c7',
  },
  {
    id: 'hummingbird',
    name: 'Ruby Hummingbird',
    tag: 'Flying Bird',
    icon: '🐦',
    canFly: true,
    canDiveUnderwater: false,
    canBurrow: false,
    speed: 15.6,
    jumpForce: 11.0,
    scale: 0.72,
    attackName: 'Needle Beak Dart',
    attackDesc: 'Ultra-fast humming dart-strike that zips forward and stuns pursuers!',
    attackCooldown: 1.0,
    specialName: 'Hyper-Hover Zip',
    specialDesc: 'Hold Space to FLY & HOVER! Triggers an instant blur-speed aerial zip burst!',
    specialCooldown: 4.0,
    summary: 'Iridescent emerald & ruby-throated bird with blur-fast humming wings and pinpoint agility.',
    accent: '#1ec48b',
  },
  {
    id: 'crow',
    name: 'Raven Crow',
    tag: 'Flying Bird',
    icon: '🐦‍⬛',
    canFly: true,
    canDiveUnderwater: false,
    canBurrow: false,
    speed: 14.6,
    jumpForce: 10.6,
    scale: 0.95,
    attackName: 'Murder Caw & Swoop',
    attackDesc: 'Piercing caw shockwave + talon slash that startles owners and zookeepers!',
    attackCooldown: 1.4,
    specialName: 'Shadow Flock Dive',
    specialDesc: 'Hold Space to FLY! Rockets forward in a dark wing-burst that confuses guards!',
    specialCooldown: 5.0,
    summary: 'Glossy midnight-black corvid with keen intelligence, swift wings, and startling caws.',
    accent: '#4a5568',
  },
  {
    id: 'cougar',
    name: 'Mountain Cougar',
    tag: 'Land Apex Cat',
    icon: '🐆',
    canFly: false,
    canDiveUnderwater: false,
    canBurrow: true,
    speed: 15.2,
    jumpForce: 13.0,
    scale: 1.22,
    attackName: 'Apex Pounce',
    attackDesc: 'Explosive forward claw lunge that slams and stuns owners & zookeepers!',
    attackCooldown: 1.35,
    specialName: 'Mountain Ambush Leap',
    specialDesc: 'Powerhouse feline super-leap that clears fences, cars, and Zoo walls in one bound!',
    specialCooldown: 4.8,
    summary: 'Muscular tawny mountain lion built for blazing sprints and colossal leaps.',
    accent: '#c9935b',
  },
  {
    id: 'lion',
    name: 'African Lion',
    tag: 'Land King',
    icon: '🦁',
    canFly: false,
    canDiveUnderwater: false,
    canBurrow: true,
    speed: 14.2,
    jumpForce: 11.4,
    scale: 1.32,
    attackName: 'King\'s Mighty Roar',
    attackDesc: 'Colossal 360° golden roar shockwave that stuns every nearby owner & zookeeper!',
    attackCooldown: 1.9,
    specialName: 'Savanna Charge',
    specialDesc: 'Unstoppable royal sprint burst that knocks guards back & shreds through danger!',
    specialCooldown: 6.0,
    summary: 'Majestic golden-maned king of the wild with an earth-shaking roar and fearless charge.',
    accent: '#d99a2b',
  },
  {
    id: 'python',
    name: 'Giant Python',
    tag: 'Aquatic & Burrower',
    icon: '🐍',
    canFly: false,
    canDiveUnderwater: true,
    canBurrow: true,
    speed: 12.8,
    jumpForce: 8.0,
    scale: 1.24,
    attackName: 'Constrictor Coil Slam',
    attackDesc: 'Heavy whipping constrictor slam that stuns pursuers for extra-long duration!',
    attackCooldown: 1.5,
    specialName: 'Silent Slither Surge',
    specialDesc: 'Aquatic & burrower! Blazing ambush slither speed on land AND deep underwater!',
    specialCooldown: 5.0,
    summary: 'Massive reticulated golden-brown constrictor that swims underwater and tunnels underground.',
    accent: '#b8893a',
  },
  {
    id: 'hedgehog',
    name: 'Spiky Hedgehog',
    tag: '⭐ MOD ANIMAL',
    icon: '🦔',
    canFly: false,
    canDiveUnderwater: false,
    canBurrow: true,
    isModAnimal: true,
    speed: 13.5,
    jumpForce: 10.4,
    scale: 0.9,
    attackName: 'Quill Spine Burst',
    attackDesc: 'Launches a 360° ring of razor-sharp 3D quills that stun every nearby owner, zookeeper & hunter!',
    attackCooldown: 1.35,
    specialName: 'Supersonic Spin-Dash',
    specialDesc: 'Curls into a blazing spiny 3D hedgehog ball that rockets across the map bowling over pursuers!',
    specialCooldown: 4.5,
    summary: 'Special Mod Character — adorable spiky woodland hedgehog with 3D layered quills and supersonic spin-dash!',
    accent: '#8c694a',
  },
];

// Most animals (15 of 19!) can Freeze Time (T) — also the ONLY way to escape if Owner (Mom) grabs you!
const NO_FREEZE_TIME_IDS = new Set(['cat', 'dog', 'red_panda', 'rabbit']);
for (const a of ANIMALS) {
  a.canFreezeTime = !NO_FREEZE_TIME_IDS.has(a.id);
}

export function getAnimalSpec(id) {
  return ANIMALS.find((a) => a.id === id) || ANIMALS[0];
}

// Helper for sculpted, smooth organic materials
function makeFurMat(opts, roughness = 0.86, clearcoat = 0) {
  const { map, bumpMap } = createFurTextures(opts);
  if (clearcoat > 0) {
    return new THREE.MeshPhysicalMaterial({
      map,
      bumpMap,
      bumpScale: 0.035,
      roughness,
      metalness: 0.04,
      clearcoat,
      clearcoatRoughness: 0.22,
    });
  }
  return new THREE.MeshStandardMaterial({
    map,
    bumpMap,
    bumpScale: 0.04,
    roughness,
    metalness: 0.02,
  });
}

function makeSimpleMat(color, roughness = 0.78, metalness = 0.04) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

function makeWetNoseMat(color = 0x161314) {
  return new THREE.MeshPhysicalMaterial({
    color,
    roughness: 0.14,
    metalness: 0.06,
    clearcoat: 0.85,
    clearcoatRoughness: 0.1,
  });
}

function addRealisticEyes(head, { x = 0.14, y = 0.06, z = 0.24, radius = 0.055, iris = '#9c6220', slit = false }) {
  const eyeTex = createEyeTexture(iris, slit);
  const eyeMat = new THREE.MeshPhysicalMaterial({
    map: eyeTex,
    roughness: 0.06,
    metalness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
  });
  const rimMat = makeSimpleMat(0x1b1512, 0.75);
  const geo = new THREE.SphereGeometry(radius, 18, 16);
  const rimGeo = new THREE.SphereGeometry(radius * 1.12, 14, 12);

  const eyes = [];
  for (const side of [-1, 1]) {
    const eyeGroup = new THREE.Group();
    eyeGroup.position.set(side * x, y, z);

    const rim = new THREE.Mesh(rimGeo, rimMat);
    rim.scale.set(1.0, 0.94, 0.72);
    rim.position.z = -radius * 0.18;
    eyeGroup.add(rim);

    const ball = new THREE.Mesh(geo, eyeMat);
    // Rotate sphere so UV center faces +Z
    ball.rotation.y = -Math.PI / 2;
    eyeGroup.add(ball);

    head.add(eyeGroup);
    eyes.push(eyeGroup);
  }
  return eyes;
}

function addWhiskers(parent, { x = 0.12, y = -0.02, z = 0.28, len = 0.26, count = 3, color = 0xeee8dc }) {
  const mat = new THREE.MeshBasicMaterial({ color });
  const geo = new THREE.CylinderGeometry(0.004, 0.0015, len, 5);
  geo.rotateZ(Math.PI / 2);
  for (const side of [-1, 1]) {
    for (let i = 0; i < count; i++) {
      const w = new THREE.Mesh(geo, mat);
      w.position.set(side * (x + len * 0.35), y + (i - 1) * 0.025, z - i * 0.012);
      w.rotation.y = side * (-0.25 + i * 0.1);
      w.rotation.z = side * (-0.12 + i * 0.09);
      parent.add(w);
    }
  }
}

function makeCapsuleMesh(radius, length, mat) {
  const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(radius, length, 10, 18), mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function makeSphereMesh(radius, mat, sx = 1, sy = 1, sz = 1) {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 22, 18), mat);
  mesh.scale.set(sx, sy, sz);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function makeArticulatedLimb(upperLen, lowerLen, rTop, rBot, upperMat, pawMat, pawScale = [1.1, 0.65, 1.4]) {
  const hip = new THREE.Group();

  const upper = makeCapsuleMesh(rTop, upperLen, upperMat);
  upper.position.y = -upperLen * 0.5;
  hip.add(upper);

  const knee = new THREE.Group();
  knee.position.y = -upperLen;
  hip.add(knee);

  const lower = makeCapsuleMesh(rBot, lowerLen, pawMat || upperMat);
  lower.position.y = -lowerLen * 0.5;
  knee.add(lower);

  const paw = makeSphereMesh(rBot * 1.15, pawMat || upperMat, pawScale[0], pawScale[1], pawScale[2]);
  paw.position.set(0, -lowerLen - rBot * 0.3, rBot * 0.45);
  knee.add(paw);

  return { hip, knee, paw };
}

function makeSegmentedTail(segments, baseRadius, tipRadius, segLen, mat) {
  const root = new THREE.Group();
  const list = [];
  let parent = root;
  for (let i = 0; i < segments; i++) {
    const t = i / Math.max(1, segments - 1);
    const r = THREE.MathUtils.lerp(baseRadius, tipRadius, t);
    const pivot = new THREE.Group();
    if (i > 0) pivot.position.z = -segLen * 0.88;
    const mesh = makeCapsuleMesh(r, segLen, mat);
    mesh.rotation.x = Math.PI / 2;
    mesh.position.z = -segLen * 0.45;
    pivot.add(mesh);
    parent.add(pivot);
    list.push(pivot);
    parent = pivot;
  }
  return { root, segments: list };
}

/**
 * Builds a realistic, volumetric 3D animal rig with named animatable parts.
 */
export function buildAnimalModel(id) {
  const root = new THREE.Group();
  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  const parts = {
    root,
    bodyPivot,
    torso: null,
    head: null,
    ears: [],
    legs: [], // [FL, FR, BL, BR]
    flippers: [],
    wings: [], // [Left, Right]
    tail: null,
    cheeks: [],
    style: 'quadruped',
    baseHeight: 0.65,
  };

  const noseMat = makeWetNoseMat(0x181314);
  const pinkNoseMat = makeWetNoseMat(0xd98a96);

  if (id === 'otter') {
    parts.style = 'otter';
    parts.baseHeight = 0.42;
    const fur = makeFurMat(
      { id: 'otter', baseColor: '#563c28', undercoatColor: '#372417', highlightColor: '#7a593f', pattern: 'sleek', seed: 11 },
      0.52,
      0.32
    );
    const bellyMat = makeFurMat(
      { id: 'otter_belly', baseColor: '#c7b093', undercoatColor: '#9e8468', highlightColor: '#dfd0ba', pattern: 'sleek', seed: 12 },
      0.62,
      0.18
    );
    const pawMat = makeSimpleMat(0x2d1e14, 0.55);

    const torso = new THREE.Group();
    bodyPivot.add(torso);
    parts.torso = torso;

    const mainBody = makeCapsuleMesh(0.28, 0.92, fur);
    mainBody.rotation.x = Math.PI / 2;
    mainBody.scale.set(1.02, 1.0, 0.88);
    torso.add(mainBody);

    const chest = makeSphereMesh(0.25, bellyMat, 0.88, 0.72, 1.45);
    chest.position.set(0, -0.09, 0.14);
    torso.add(chest);

    const rump = makeSphereMesh(0.27, fur, 1.02, 0.92, 1.15);
    rump.position.set(0, 0.0, -0.44);
    torso.add(rump);

    // Muscular neck + flat sleek otter head
    const head = new THREE.Group();
    head.position.set(0, 0.13, 0.64);
    torso.add(head);
    parts.head = head;

    const neck = makeCapsuleMesh(0.2, 0.24, fur);
    neck.rotation.x = Math.PI / 2.6;
    neck.position.set(0, -0.06, -0.14);
    head.add(neck);

    const cranium = makeSphereMesh(0.22, fur, 1.08, 0.84, 1.12);
    head.add(cranium);

    const muzzle = makeSphereMesh(0.145, bellyMat, 1.12, 0.78, 1.05);
    muzzle.position.set(0, -0.04, 0.18);
    head.add(muzzle);

    const nose = makeSphereMesh(0.055, noseMat, 1.25, 0.85, 0.8);
    nose.position.set(0, 0.005, 0.31);
    head.add(nose);

    addRealisticEyes(head, { x: 0.125, y: 0.06, z: 0.16, radius: 0.044, iris: '#3d2514' });
    addWhiskers(head, { x: 0.11, y: -0.03, z: 0.23, len: 0.26, count: 4 });

    for (const s of [-1, 1]) {
      const ear = makeSphereMesh(0.055, fur, 0.7, 0.9, 0.55);
      ear.position.set(s * 0.19, 0.08, -0.04);
      head.add(ear);
      parts.ears.push(ear);
    }

    // Short muscular webbed legs
    const legPos = [
      [-0.22, -0.12, 0.36],
      [0.22, -0.12, 0.36],
      [-0.23, -0.12, -0.38],
      [0.23, -0.12, -0.38],
    ];
    for (const [lx, ly, lz] of legPos) {
      const limb = makeArticulatedLimb(0.16, 0.14, 0.085, 0.068, fur, pawMat, [1.55, 0.45, 1.8]);
      limb.hip.position.set(lx, ly, lz);
      torso.add(limb.hip);
      parts.legs.push(limb);
    }

    // Thick tapering rudder tail
    const tail = makeSegmentedTail(5, 0.15, 0.045, 0.23, fur);
    tail.root.position.set(0, -0.02, -0.58);
    torso.add(tail.root);
    parts.tail = tail;
  } else if (id === 'seal') {
    parts.style = 'seal';
    parts.baseHeight = 0.36;
    const fur = makeFurMat(
      {
        id: 'seal',
        baseColor: '#8d969c',
        undercoatColor: '#5c666d',
        highlightColor: '#c3ccd1',
        pattern: 'spotted',
        patternColor: '#3a4147',
        seed: 21,
      },
      0.42,
      0.45
    );
    const belly = makeFurMat(
      { id: 'seal_belly', baseColor: '#bfc6ca', undercoatColor: '#98a1a8', highlightColor: '#dde3e6', pattern: 'sleek', seed: 22 },
      0.48,
      0.35
    );
    const flipperMat = makeSimpleMat(0x4b5359, 0.45);

    const torso = new THREE.Group();
    bodyPivot.add(torso);
    parts.torso = torso;

    // Streamlined fusiform seal body
    const mainBody = makeSphereMesh(0.42, fur, 1.0, 0.85, 2.05);
    torso.add(mainBody);

    const bellyMesh = makeSphereMesh(0.36, belly, 0.92, 0.65, 1.85);
    bellyMesh.position.set(0, -0.14, 0.05);
    torso.add(bellyMesh);

    const head = new THREE.Group();
    head.position.set(0, 0.18, 0.82);
    torso.add(head);
    parts.head = head;

    const neck = makeSphereMesh(0.28, fur, 0.95, 0.88, 1.25);
    neck.position.set(0, -0.07, -0.18);
    head.add(neck);

    const skull = makeSphereMesh(0.24, fur, 1.0, 0.92, 1.15);
    head.add(skull);

    const snout = makeSphereMesh(0.14, belly, 1.08, 0.78, 1.12);
    snout.position.set(0, -0.05, 0.21);
    head.add(snout);

    const nose = makeSphereMesh(0.055, noseMat, 1.15, 0.75, 0.75);
    nose.position.set(0, 0.0, 0.34);
    head.add(nose);

    // Big glossy soulful dark seal eyes
    addRealisticEyes(head, { x: 0.13, y: 0.06, z: 0.17, radius: 0.062, iris: '#1f1610' });
    addWhiskers(head, { x: 0.1, y: -0.04, z: 0.25, len: 0.28, count: 4, color: 0xe6e8eb });

    // Front paddle flippers
    for (const s of [-1, 1]) {
      const fGroup = new THREE.Group();
      fGroup.position.set(s * 0.35, -0.16, 0.34);
      const blade = makeSphereMesh(0.18, flipperMat, 1.85, 0.26, 0.95);
      blade.position.set(s * 0.22, -0.03, -0.06);
      blade.rotation.y = s * -0.45;
      fGroup.add(blade);
      torso.add(fGroup);
      parts.flippers.push(fGroup);
    }

    // Hind caudal flippers (split fan)
    const tail = new THREE.Group();
    tail.position.set(0, -0.06, -0.82);
    torso.add(tail);
    for (const s of [-1, 1]) {
      const hind = makeSphereMesh(0.17, flipperMat, 0.9, 0.24, 1.9);
      hind.position.set(s * 0.16, -0.02, -0.22);
      hind.rotation.y = s * 0.28;
      tail.add(hind);
    }
    parts.tail = { root: tail, segments: [tail] };
  } else if (id === 'red_panda') {
    parts.style = 'quadruped';
    parts.baseHeight = 0.56;
    const redFur = makeFurMat(
      { id: 'rp_red', baseColor: '#c44b1d', undercoatColor: '#8d2d0d', highlightColor: '#e6743c', seed: 31 },
      0.92
    );
    const darkFur = makeFurMat(
      { id: 'rp_dark', baseColor: '#251914', undercoatColor: '#140c09', highlightColor: '#402c24', seed: 32 },
      0.9
    );
    const creamFur = makeFurMat(
      { id: 'rp_cream', baseColor: '#f2e8dc', undercoatColor: '#d8c8b6', highlightColor: '#ffffff', seed: 33 },
      0.92
    );
    const ringTailMat = makeFurMat(
      {
        id: 'rp_tail',
        baseColor: '#cb5020',
        undercoatColor: '#8e2d0d',
        highlightColor: '#e97e46',
        pattern: 'ringed',
        patternColor: '#291710',
        seed: 34,
      },
      0.94
    );

    const torso = new THREE.Group();
    bodyPivot.add(torso);
    parts.torso = torso;

    const back = makeCapsuleMesh(0.28, 0.62, redFur);
    back.rotation.x = Math.PI / 2;
    torso.add(back);

    const belly = makeSphereMesh(0.26, darkFur, 0.94, 0.72, 1.48);
    belly.position.set(0, -0.1, 0);
    torso.add(belly);

    const head = new THREE.Group();
    head.position.set(0, 0.16, 0.52);
    torso.add(head);
    parts.head = head;

    head.add(makeSphereMesh(0.24, redFur, 1.12, 0.94, 1.0));

    // Iconic cream cheeks, eyebrows, and snout mask
    const muzzle = makeSphereMesh(0.12, creamFur, 1.15, 0.85, 1.05);
    muzzle.position.set(0, -0.05, 0.2);
    head.add(muzzle);

    for (const s of [-1, 1]) {
      const cheek = makeSphereMesh(0.095, creamFur, 1.0, 0.75, 0.7);
      cheek.position.set(s * 0.15, -0.05, 0.12);
      head.add(cheek);

      const brow = makeSphereMesh(0.042, creamFur, 1.1, 0.7, 0.6);
      brow.position.set(s * 0.1, 0.12, 0.19);
      head.add(brow);

      // Tear stripe
      const tear = makeSphereMesh(0.036, redFur, 0.7, 1.35, 0.5);
      tear.position.set(s * 0.085, -0.01, 0.21);
      head.add(tear);

      // Rounded white-rimmed triangular ears
      const earGroup = new THREE.Group();
      earGroup.position.set(s * 0.17, 0.21, 0.0);
      const outerEar = makeSphereMesh(0.09, creamFur, 0.85, 1.15, 0.45);
      const innerEar = makeSphereMesh(0.06, darkFur, 0.75, 1.05, 0.45);
      innerEar.position.z = 0.015;
      earGroup.add(outerEar, innerEar);
      earGroup.rotation.z = s * -0.25;
      head.add(earGroup);
      parts.ears.push(earGroup);
    }

    const nose = makeSphereMesh(0.042, noseMat, 1.15, 0.85, 0.8);
    nose.position.set(0, -0.02, 0.31);
    head.add(nose);

    addRealisticEyes(head, { x: 0.11, y: 0.045, z: 0.195, radius: 0.045, iris: '#301d12' });

    const legPos = [
      [-0.19, -0.1, 0.28],
      [0.19, -0.1, 0.28],
      [-0.2, -0.1, -0.28],
      [0.2, -0.1, -0.28],
    ];
    for (const [lx, ly, lz] of legPos) {
      const limb = makeArticulatedLimb(0.22, 0.19, 0.088, 0.072, darkFur, darkFur, [1.25, 0.58, 1.45]);
      limb.hip.position.set(lx, ly, lz);
      torso.add(limb.hip);
      parts.legs.push(limb);
    }

    // Lush fluffy ringed tail
    const tail = makeSegmentedTail(5, 0.145, 0.11, 0.23, ringTailMat);
    tail.root.position.set(0, 0.02, -0.44);
    torso.add(tail.root);
    parts.tail = tail;
  } else if (id === 'cat') {
    parts.style = 'quadruped';
    parts.baseHeight = 0.62;
    const tabby = makeFurMat(
      {
        id: 'cat_tabby',
        baseColor: '#d9883a',
        undercoatColor: '#ad5e1d',
        highlightColor: '#f2b872',
        pattern: 'tabby',
        patternColor: '#69340e',
        seed: 41,
      },
      0.85
    );
    const cream = makeFurMat(
      { id: 'cat_cream', baseColor: '#f4e6d2', undercoatColor: '#dfd0bc', highlightColor: '#ffffff', seed: 42 },
      0.88
    );

    const torso = new THREE.Group();
    bodyPivot.add(torso);
    parts.torso = torso;

    const spine = makeCapsuleMesh(0.21, 0.68, tabby);
    spine.rotation.x = Math.PI / 2;
    spine.scale.set(0.92, 1.0, 1.02);
    torso.add(spine);

    const chest = makeSphereMesh(0.19, cream, 0.85, 0.9, 1.1);
    chest.position.set(0, -0.05, 0.3);
    torso.add(chest);

    const head = new THREE.Group();
    head.position.set(0, 0.22, 0.54);
    torso.add(head);
    parts.head = head;

    const neck = makeCapsuleMesh(0.13, 0.22, tabby);
    neck.rotation.x = 0.65;
    neck.position.set(0, -0.1, -0.12);
    head.add(neck);

    head.add(makeSphereMesh(0.2, tabby, 1.05, 0.94, 1.02));

    const muzzle = makeSphereMesh(0.095, cream, 1.15, 0.8, 1.0);
    muzzle.position.set(0, -0.055, 0.17);
    head.add(muzzle);

    const nose = makeSphereMesh(0.032, pinkNoseMat, 1.1, 0.8, 0.7);
    nose.position.set(0, -0.025, 0.255);
    head.add(nose);

    // Bright green-amber slit-pupil cat eyes
    addRealisticEyes(head, { x: 0.095, y: 0.04, z: 0.165, radius: 0.046, iris: '#7db538', slit: true });
    addWhiskers(head, { x: 0.09, y: -0.045, z: 0.21, len: 0.28, count: 3, color: 0xffffff });

    // Pointed feline ears
    const earGeo = new THREE.ConeGeometry(0.075, 0.16, 12);
    const innerEarMat = makeSimpleMat(0xdba09e, 0.8);
    for (const s of [-1, 1]) {
      const earG = new THREE.Group();
      earG.position.set(s * 0.12, 0.19, 0.01);
      earG.rotation.z = s * -0.22;
      const e = new THREE.Mesh(earGeo, tabby);
      e.castShadow = true;
      const ie = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.11, 10), innerEarMat);
      ie.position.set(0, -0.01, 0.024);
      earG.add(e, ie);
      head.add(earG);
      parts.ears.push(earG);
    }

    const legPos = [
      [-0.14, -0.08, 0.3],
      [0.14, -0.08, 0.3],
      [-0.15, -0.08, -0.32],
      [0.15, -0.08, -0.32],
    ];
    for (const [lx, ly, lz] of legPos) {
      const limb = makeArticulatedLimb(0.26, 0.24, 0.062, 0.048, tabby, cream, [1.15, 0.55, 1.35]);
      limb.hip.position.set(lx, ly, lz);
      torso.add(limb.hip);
      parts.legs.push(limb);
    }

    const tail = makeSegmentedTail(6, 0.055, 0.036, 0.17, tabby);
    tail.root.position.set(0, 0.1, -0.42);
    tail.root.rotation.x = 0.55;
    torso.add(tail.root);
    parts.tail = tail;
  } else if (id === 'dog') {
    parts.style = 'quadruped';
    parts.baseHeight = 0.78;
    const goldFur = makeFurMat(
      { id: 'dog_gold', baseColor: '#d9a455', undercoatColor: '#b07b32', highlightColor: '#f3d296', seed: 51 },
      0.88
    );
    const creamFur = makeFurMat(
      { id: 'dog_cream', baseColor: '#eed6a8', undercoatColor: '#cfb17c', highlightColor: '#fff0cf', seed: 52 },
      0.9
    );

    const torso = new THREE.Group();
    bodyPivot.add(torso);
    parts.torso = torso;

    const chest = makeSphereMesh(0.32, goldFur, 0.92, 1.02, 1.2);
    chest.position.set(0, 0.02, 0.24);
    torso.add(chest);

    const loin = makeCapsuleMesh(0.25, 0.62, goldFur);
    loin.rotation.x = Math.PI / 2;
    loin.position.set(0, 0.02, -0.14);
    torso.add(loin);

    const ruff = makeSphereMesh(0.26, creamFur, 0.95, 1.0, 0.85);
    ruff.position.set(0, -0.02, 0.44);
    torso.add(ruff);

    const head = new THREE.Group();
    head.position.set(0, 0.34, 0.64);
    torso.add(head);
    parts.head = head;

    const neck = makeCapsuleMesh(0.18, 0.28, goldFur);
    neck.rotation.x = 0.58;
    neck.position.set(0, -0.15, -0.14);
    head.add(neck);

    head.add(makeSphereMesh(0.22, goldFur, 1.02, 0.95, 1.08));

    // Prominent canine snout + happy tongue
    const snout = makeCapsuleMesh(0.105, 0.2, creamFur);
    snout.rotation.x = Math.PI / 2;
    snout.position.set(0, -0.04, 0.23);
    head.add(snout);

    const nose = makeSphereMesh(0.056, noseMat, 1.15, 0.85, 0.85);
    nose.position.set(0, 0.005, 0.36);
    head.add(nose);

    const tongue = makeSphereMesh(0.045, makeSimpleMat(0xe06d7a, 0.4), 0.85, 0.35, 1.4);
    tongue.position.set(0, -0.11, 0.27);
    tongue.rotation.x = 0.35;
    head.add(tongue);

    addRealisticEyes(head, { x: 0.115, y: 0.05, z: 0.175, radius: 0.046, iris: '#5c3818' });

    // Floppy feathered Golden Retriever ears
    for (const s of [-1, 1]) {
      const earG = new THREE.Group();
      earG.position.set(s * 0.2, 0.08, 0.01);
      const ear = makeSphereMesh(0.1, goldFur, 0.42, 1.65, 0.95);
      ear.position.set(s * 0.02, -0.13, 0);
      earG.add(ear);
      earG.rotation.z = s * 0.18;
      head.add(earG);
      parts.ears.push(earG);
    }

    const legPos = [
      [-0.19, -0.1, 0.36],
      [0.19, -0.1, 0.36],
      [-0.2, -0.1, -0.38],
      [0.2, -0.1, -0.38],
    ];
    for (const [lx, ly, lz] of legPos) {
      const limb = makeArticulatedLimb(0.32, 0.31, 0.085, 0.064, goldFur, creamFur, [1.2, 0.6, 1.4]);
      limb.hip.position.set(lx, ly, lz);
      torso.add(limb.hip);
      parts.legs.push(limb);
    }

    const tail = makeSegmentedTail(5, 0.085, 0.045, 0.18, creamFur);
    tail.root.position.set(0, 0.1, -0.5);
    tail.root.rotation.x = 0.35;
    torso.add(tail.root);
    parts.tail = tail;
  } else if (id === 'hamster') {
    parts.style = 'hamster';
    parts.baseHeight = 0.34;
    const goldFur = makeFurMat(
      { id: 'ham_gold', baseColor: '#dfa15a', undercoatColor: '#b37534', highlightColor: '#f8cfa0', seed: 61 },
      0.95
    );
    const creamFur = makeFurMat(
      { id: 'ham_cream', baseColor: '#faf2e6', undercoatColor: '#e2d4c2', highlightColor: '#ffffff', seed: 62 },
      0.95
    );
    const pinkMat = makeSimpleMat(0xe8a5ad, 0.65);

    const torso = new THREE.Group();
    bodyPivot.add(torso);
    parts.torso = torso;

    // Adorable plump volumetric hamster body
    const body = makeSphereMesh(0.34, goldFur, 1.06, 0.92, 1.28);
    torso.add(body);

    const belly = makeSphereMesh(0.3, creamFur, 0.98, 0.72, 1.15);
    belly.position.set(0, -0.1, 0.04);
    torso.add(belly);

    const head = new THREE.Group();
    head.position.set(0, 0.08, 0.38);
    torso.add(head);
    parts.head = head;

    head.add(makeSphereMesh(0.24, goldFur, 1.12, 0.95, 0.98));

    // Chubby puffable cheek pouches!
    for (const s of [-1, 1]) {
      const cheek = makeSphereMesh(0.135, creamFur, 1.08, 0.95, 0.95);
      cheek.position.set(s * 0.16, -0.05, 0.11);
      head.add(cheek);
      parts.cheeks.push(cheek);

      const earG = new THREE.Group();
      earG.position.set(s * 0.17, 0.19, -0.02);
      const ear = makeSphereMesh(0.075, pinkMat, 0.95, 1.0, 0.38);
      earG.add(ear);
      earG.rotation.z = s * -0.3;
      head.add(earG);
      parts.ears.push(earG);
    }

    const nose = makeSphereMesh(0.038, pinkNoseMat, 1.1, 0.85, 0.8);
    nose.position.set(0, -0.015, 0.245);
    head.add(nose);

    addRealisticEyes(head, { x: 0.115, y: 0.06, z: 0.19, radius: 0.048, iris: '#16110e' });
    addWhiskers(head, { x: 0.1, y: -0.03, z: 0.21, len: 0.22, count: 3, color: 0xffffff });

    // Tiny fast pink scampering paws
    const legPos = [
      [-0.2, -0.18, 0.2],
      [0.2, -0.18, 0.2],
      [-0.22, -0.18, -0.22],
      [0.22, -0.18, -0.22],
    ];
    for (const [lx, ly, lz] of legPos) {
      const limb = makeArticulatedLimb(0.08, 0.07, 0.058, 0.044, creamFur, pinkMat, [1.3, 0.5, 1.5]);
      limb.hip.position.set(lx, ly, lz);
      torso.add(limb.hip);
      parts.legs.push(limb);
    }

    // Stubby little hamster tail
    const tailG = new THREE.Group();
    tailG.position.set(0, -0.04, -0.42);
    tailG.add(makeSphereMesh(0.055, pinkMat, 0.9, 0.9, 1.2));
    torso.add(tailG);
    parts.tail = { root: tailG, segments: [tailG] };
  } else if (id === 'falcon' || id === 'owl') {
    parts.style = 'bird';
    parts.baseHeight = 0.56;
    const isOwl = id === 'owl';

    const plumage = makeFurMat(
      isOwl
        ? {
            id: 'owl_plume',
            baseColor: '#c89b62',
            undercoatColor: '#916738',
            highlightColor: '#f5e4c8',
            pattern: 'owl',
            patternColor: '#5c3f20',
            seed: 71,
          }
        : {
            id: 'falcon_plume',
            baseColor: '#485b6e',
            undercoatColor: '#2c3947',
            highlightColor: '#8ba2b8',
            pattern: 'feathers',
            patternColor: '#1f2933',
            seed: 72,
          },
      0.86
    );
    const breastMat = makeFurMat(
      isOwl
        ? { id: 'owl_breast', baseColor: '#f7f1e6', undercoatColor: '#dfd3c1', highlightColor: '#ffffff', pattern: 'owl', patternColor: '#b59b7c', seed: 73 }
        : { id: 'falcon_breast', baseColor: '#ece4d5', undercoatColor: '#cfc3ae', highlightColor: '#ffffff', pattern: 'feathers', patternColor: '#4d463c', seed: 74 },
      0.88
    );
    const beakMat = makeSimpleMat(isOwl ? 0xd9c28c : 0xe3b12d, 0.35, 0.12);
    const talonMat = makeSimpleMat(isOwl ? 0x6b5c4d : 0xdca728, 0.48);

    const torso = new THREE.Group();
    bodyPivot.add(torso);
    parts.torso = torso;

    // Aerodynamic avian keel body
    const body = makeSphereMesh(0.28, plumage, 0.92, 0.95, 1.48);
    body.rotation.x = -0.22;
    torso.add(body);

    const chest = makeSphereMesh(0.25, breastMat, 0.88, 0.88, 1.15);
    chest.position.set(0, -0.04, 0.16);
    torso.add(chest);

    const head = new THREE.Group();
    head.position.set(0, 0.28, 0.36);
    torso.add(head);
    parts.head = head;

    head.add(makeSphereMesh(isOwl ? 0.23 : 0.175, isOwl ? breastMat : plumage, isOwl ? 1.12 : 0.95, 1.0, isOwl ? 0.95 : 1.08));

    if (isOwl) {
      // Iconic heart-shaped barn owl facial disc rim
      const discRim = makeSphereMesh(0.22, plumage, 1.18, 1.04, 0.55);
      discRim.position.set(0, 0.0, -0.04);
      head.add(discRim);
      addRealisticEyes(head, { x: 0.095, y: 0.04, z: 0.17, radius: 0.056, iris: '#1e120a' });
    } else {
      // Falcon cheek stripes & fierce golden eyes
      const hood = makeSphereMesh(0.176, makeSimpleMat(0x222c36, 0.8), 0.98, 0.82, 1.02);
      hood.position.set(0, 0.05, 0.01);
      head.add(hood);
      addRealisticEyes(head, { x: 0.1, y: 0.035, z: 0.125, radius: 0.042, iris: '#d99e26' });
    }

    // Curved raptor beak
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.18, 10), beakMat);
    beak.rotation.x = Math.PI / 2 + 0.38;
    beak.position.set(0, -0.03, isOwl ? 0.21 : 0.22);
    head.add(beak);

    // Articulated multi-layered 3D feathered wings!
    for (const s of [-1, 1]) {
      const wingRoot = new THREE.Group();
      wingRoot.position.set(s * 0.24, 0.1, 0.06);

      // Inner wing (coverts)
      const inner = makeSphereMesh(0.22, plumage, 2.2, 0.22, 1.15);
      inner.position.set(s * 0.42, 0, -0.05);
      wingRoot.add(inner);

      // Outer articulated primary feather tip
      const outerPivot = new THREE.Group();
      outerPivot.position.set(s * 0.84, 0, -0.06);
      wingRoot.add(outerPivot);

      for (let f = 0; f < 5; f++) {
        const feather = makeSphereMesh(0.08, plumage, 3.2 - f * 0.32, 0.16, 0.58);
        feather.position.set(s * (0.28 - f * 0.03), 0, -0.08 - f * 0.075);
        feather.rotation.y = s * (-0.12 - f * 0.11);
        outerPivot.add(feather);
      }

      torso.add(wingRoot);
      parts.wings.push({ root: wingRoot, outer: outerPivot, side: s });
    }

    // Fanned tail feathers
    const tailRoot = new THREE.Group();
    tailRoot.position.set(0, -0.04, -0.44);
    for (let f = -2; f <= 2; f++) {
      const tf = makeSphereMesh(0.075, plumage, 0.72, 0.16, 2.6);
      tf.position.set(f * 0.055, 0, -0.2);
      tf.rotation.y = -f * 0.13;
      tailRoot.add(tf);
    }
    torso.add(tailRoot);
    parts.tail = { root: tailRoot, segments: [tailRoot] };

    // Bird legs & curved talons
    for (const s of [-1, 1]) {
      const limb = makeArticulatedLimb(0.18, 0.2, 0.055, 0.034, breastMat, talonMat, [1.5, 0.45, 1.8]);
      limb.hip.position.set(s * 0.12, -0.2, -0.02);
      torso.add(limb.hip);
      parts.legs.push(limb);
    }
  } else if (id === 'fox') {
    parts.style = 'quadruped';
    parts.baseHeight = 0.68;
    const orangeFur = makeFurMat(
      { id: 'fox_orange', baseColor: '#d9571e', undercoatColor: '#9e330c', highlightColor: '#f58442', seed: 81 },
      0.86
    );
    const whiteFur = makeFurMat(
      { id: 'fox_white', baseColor: '#f7f4ee', undercoatColor: '#dcd6cc', highlightColor: '#ffffff', seed: 82 },
      0.88
    );
    const blackFur = makeSimpleMat(0x1b1715, 0.85);

    const torso = new THREE.Group();
    bodyPivot.add(torso);
    parts.torso = torso;

    const spine = makeCapsuleMesh(0.22, 0.74, orangeFur);
    spine.rotation.x = Math.PI / 2;
    torso.add(spine);

    const chest = makeSphereMesh(0.2, whiteFur, 0.9, 0.95, 1.15);
    chest.position.set(0, -0.05, 0.34);
    torso.add(chest);

    const head = new THREE.Group();
    head.position.set(0, 0.26, 0.58);
    torso.add(head);
    parts.head = head;

    head.add(makeSphereMesh(0.19, orangeFur, 1.05, 0.92, 1.08));

    // Pointed vulpine snout
    const snout = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.28, 14), orangeFur);
    snout.rotation.x = Math.PI / 2;
    snout.position.set(0, -0.04, 0.25);
    head.add(snout);

    const jaw = makeSphereMesh(0.085, whiteFur, 1.05, 0.55, 1.25);
    jaw.position.set(0, -0.09, 0.16);
    head.add(jaw);

    const nose = makeSphereMesh(0.036, noseMat, 1.0, 0.85, 0.85);
    nose.position.set(0, -0.03, 0.39);
    head.add(nose);

    addRealisticEyes(head, { x: 0.095, y: 0.045, z: 0.15, radius: 0.043, iris: '#d98824', slit: true });

    // Large pointed black-tipped fox ears
    for (const s of [-1, 1]) {
      const earG = new THREE.Group();
      earG.position.set(s * 0.125, 0.22, -0.01);
      earG.rotation.z = s * -0.18;
      const e = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.22, 12), orangeFur);
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.09, 10), blackFur);
      tip.position.y = 0.075;
      earG.add(e, tip);
      head.add(earG);
      parts.ears.push(earG);
    }

    const legPos = [
      [-0.15, -0.1, 0.32],
      [0.15, -0.1, 0.32],
      [-0.16, -0.1, -0.34],
      [0.16, -0.1, -0.34],
    ];
    for (const [lx, ly, lz] of legPos) {
      const limb = makeArticulatedLimb(0.28, 0.27, 0.065, 0.046, orangeFur, blackFur, [1.1, 0.55, 1.35]);
      limb.hip.position.set(lx, ly, lz);
      torso.add(limb.hip);
      parts.legs.push(limb);
    }

    // Lush bushy fox brush tail with white tip
    const tail = makeSegmentedTail(5, 0.135, 0.08, 0.21, orangeFur);
    const tipMesh = makeSphereMesh(0.11, whiteFur, 0.95, 0.95, 1.45);
    tipMesh.position.z = -0.18;
    tail.segments[tail.segments.length - 1].add(tipMesh);
    tail.root.position.set(0, 0.04, -0.46);
    torso.add(tail.root);
    parts.tail = tail;
  } else {
    // Arctic Rabbit
    parts.style = 'rabbit';
    parts.baseHeight = 0.44;
    const snowFur = makeFurMat(
      { id: 'rabbit_snow', baseColor: '#f3f2ee', undercoatColor: '#d9d8d2', highlightColor: '#ffffff', seed: 91 },
      0.95
    );
    const pinkMat = makeSimpleMat(0xebb2ba, 0.7);

    const torso = new THREE.Group();
    bodyPivot.add(torso);
    parts.torso = torso;

    const haunch = makeSphereMesh(0.32, snowFur, 0.96, 0.96, 1.25);
    haunch.position.set(0, 0.02, -0.08);
    torso.add(haunch);

    const chest = makeSphereMesh(0.24, snowFur, 0.9, 0.92, 1.0);
    chest.position.set(0, 0.05, 0.22);
    torso.add(chest);

    const head = new THREE.Group();
    head.position.set(0, 0.24, 0.42);
    torso.add(head);
    parts.head = head;

    head.add(makeSphereMesh(0.2, snowFur, 0.95, 0.94, 1.15));

    const nose = makeSphereMesh(0.036, pinkNoseMat, 1.0, 0.75, 0.8);
    nose.position.set(0, -0.02, 0.235);
    head.add(nose);

    addRealisticEyes(head, { x: 0.115, y: 0.045, z: 0.135, radius: 0.048, iris: '#543222' });
    addWhiskers(head, { x: 0.09, y: -0.03, z: 0.19, len: 0.22, count: 3, color: 0xffffff });

    // Tall velvety rabbit ears
    for (const s of [-1, 1]) {
      const earG = new THREE.Group();
      earG.position.set(s * 0.085, 0.18, -0.04);
      earG.rotation.z = s * -0.14;
      earG.rotation.x = -0.12;
      const outer = makeSphereMesh(0.075, snowFur, 0.72, 3.1, 0.45);
      outer.position.y = 0.22;
      const inner = makeSphereMesh(0.048, pinkMat, 0.62, 2.5, 0.35);
      inner.position.set(0, 0.21, 0.022);
      earG.add(outer, inner);
      head.add(earG);
      parts.ears.push(earG);
    }

    // Front paws + powerful hind hopping legs
    for (const s of [-1, 1]) {
      const front = makeArticulatedLimb(0.15, 0.14, 0.056, 0.042, snowFur, snowFur, [1.15, 0.55, 1.3]);
      front.hip.position.set(s * 0.14, -0.1, 0.26);
      torso.add(front.hip);
      parts.legs.push(front);
    }
    for (const s of [-1, 1]) {
      const hind = makeArticulatedLimb(0.22, 0.2, 0.095, 0.065, snowFur, snowFur, [1.25, 0.55, 2.3]);
      hind.hip.position.set(s * 0.2, -0.08, -0.22);
      torso.add(hind.hip);
      parts.legs.push(hind);
    }

    // Fluffy cotton-puff tail
    const tailG = new THREE.Group();
    tailG.position.set(0, 0.04, -0.44);
    tailG.add(makeSphereMesh(0.12, snowFur, 1.0, 1.0, 1.0));
    torso.add(tailG);
    parts.tail = { root: tailG, segments: [tailG] };
  }

  // Override if Snake (10-segment realistic iridescent emerald serpent with forked tongue!)
  if (id === 'snake') {
    bodyPivot.clear();
    parts.style = 'snake';
    parts.baseHeight = 0.16;
    parts.legs = [];
    parts.ears = [];
    parts.wings = [];
    parts.flippers = [];
    parts.cheeks = [];

    const scaleMat = makeFurMat(
      {
        id: 'snake_scales',
        baseColor: '#2c7d42',
        undercoatColor: '#1b542b',
        highlightColor: '#67b863',
        pattern: 'scales',
        patternColor: '#14331d',
        seed: 105,
      },
      0.34,
      0.55
    );
    const bellyMat = makeSimpleMat(0xcbd69e, 0.45);
    const tongueMat = new THREE.MeshBasicMaterial({ color: 0xe63244 });

    const torso = new THREE.Group();
    bodyPivot.add(torso);
    parts.torso = torso;

    // Sculpted triangular viper/anaconda head
    const head = new THREE.Group();
    head.position.set(0, 0.08, 0.52);
    torso.add(head);
    parts.head = head;

    const skull = makeSphereMesh(0.16, scaleMat, 1.05, 0.62, 1.48);
    head.add(skull);

    const jaw = makeSphereMesh(0.13, bellyMat, 0.92, 0.35, 1.32);
    jaw.position.set(0, -0.05, 0.02);
    head.add(jaw);

    // Glossy slit golden serpent eyes
    addRealisticEyes(head, { x: 0.1, y: 0.04, z: 0.08, radius: 0.042, iris: '#e8a825', slit: true });

    // Flicking forked red tongue
    const tongueGroup = new THREE.Group();
    tongueGroup.position.set(0, -0.02, 0.22);
    const tStem = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.18, 5), tongueMat);
    tStem.rotation.x = Math.PI / 2;
    tStem.position.z = 0.09;
    tongueGroup.add(tStem);
    for (const s of [-1, 1]) {
      const fork = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.004, 0.09, 5), tongueMat);
      fork.rotation.x = Math.PI / 2;
      fork.rotation.z = s * 0.45;
      fork.position.set(s * 0.025, 0, 0.2);
      tongueGroup.add(fork);
    }
    head.add(tongueGroup);
    parts.tongue = tongueGroup;

    // 10 articulated tapering serpentine body segments
    const snakeBody = makeSegmentedTail(10, 0.135, 0.028, 0.24, scaleMat);
    snakeBody.root.position.set(0, 0.02, 0.36);
    torso.add(snakeBody.root);
    parts.tail = snakeBody;
  }

  // Giant Python (12-segment thick reticulated golden-brown constrictor!)
  if (id === 'python') {
    bodyPivot.clear();
    parts.style = 'snake';
    parts.baseHeight = 0.2;
    parts.legs = [];
    parts.ears = [];
    parts.wings = [];
    parts.flippers = [];
    parts.cheeks = [];

    const pythonScaleMat = makeFurMat(
      {
        id: 'python_scales',
        baseColor: '#a88442',
        undercoatColor: '#694d22',
        highlightColor: '#e0c27b',
        pattern: 'scales',
        patternColor: '#2e2011',
        seed: 109,
      },
      0.32,
      0.58
    );
    const bellyMat = makeSimpleMat(0xe6d9b3, 0.48);
    const tongueMat = new THREE.MeshBasicMaterial({ color: 0xe63244 });

    const torso = new THREE.Group();
    bodyPivot.add(torso);
    parts.torso = torso;

    const head = new THREE.Group();
    head.position.set(0, 0.1, 0.62);
    torso.add(head);
    parts.head = head;

    head.add(makeSphereMesh(0.2, pythonScaleMat, 1.08, 0.66, 1.52));
    const jaw = makeSphereMesh(0.16, bellyMat, 0.94, 0.38, 1.38);
    jaw.position.set(0, -0.06, 0.03);
    head.add(jaw);

    addRealisticEyes(head, { x: 0.125, y: 0.045, z: 0.1, radius: 0.045, iris: '#d9981e', slit: true });

    const tongueGroup = new THREE.Group();
    tongueGroup.position.set(0, -0.02, 0.28);
    const tStem = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.22, 5), tongueMat);
    tStem.rotation.x = Math.PI / 2;
    tStem.position.z = 0.11;
    tongueGroup.add(tStem);
    for (const s of [-1, 1]) {
      const fork = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.004, 0.11, 5), tongueMat);
      fork.rotation.x = Math.PI / 2;
      fork.rotation.z = s * 0.45;
      fork.position.set(s * 0.028, 0, 0.24);
      tongueGroup.add(fork);
    }
    head.add(tongueGroup);
    parts.tongue = tongueGroup;

    const pythonBody = makeSegmentedTail(12, 0.185, 0.036, 0.28, pythonScaleMat);
    pythonBody.root.position.set(0, 0.02, 0.42);
    torso.add(pythonBody.root);
    parts.tail = pythonBody;
  }

  // Ruby-Throated Hummingbird & Raven Crow (realistic flying birds!)
  if (id === 'hummingbird' || id === 'crow') {
    bodyPivot.clear();
    parts.style = 'bird';
    parts.legs = [];
    parts.ears = [];
    parts.wings = [];
    parts.flippers = [];
    parts.cheeks = [];
    const isHum = id === 'hummingbird';
    parts.baseHeight = isHum ? 0.48 : 0.54;

    const bodyMat = isHum
      ? makeFurMat(
          { id: 'hum_green', baseColor: '#179c68', undercoatColor: '#0c6b48', highlightColor: '#48f2a8', pattern: 'feathers', patternColor: '#0a4a33', seed: 112 },
          0.35,
          0.6
        )
      : makeFurMat(
          { id: 'crow_black', baseColor: '#1f242c', undercoatColor: '#11141a', highlightColor: '#435166', pattern: 'feathers', patternColor: '#0a0c10', seed: 113 },
          0.42,
          0.35
        );
    const throatMat = isHum
      ? new THREE.MeshPhysicalMaterial({ color: 0xe61c4b, roughness: 0.22, metalness: 0.25, clearcoat: 0.85 })
      : bodyMat;
    const beakMat = makeSimpleMat(0x16181c, 0.3, 0.15);

    const torso = new THREE.Group();
    bodyPivot.add(torso);
    parts.torso = torso;

    const body = makeSphereMesh(isHum ? 0.2 : 0.26, bodyMat, 0.86, 0.9, 1.45);
    body.rotation.x = -0.22;
    torso.add(body);

    const chest = makeSphereMesh(isHum ? 0.17 : 0.22, throatMat, 0.84, 0.82, 1.0);
    chest.position.set(0, -0.02, 0.14);
    torso.add(chest);

    const head = new THREE.Group();
    head.position.set(0, isHum ? 0.2 : 0.26, isHum ? 0.24 : 0.34);
    torso.add(head);
    parts.head = head;

    head.add(makeSphereMesh(isHum ? 0.14 : 0.17, bodyMat, 0.96, 0.96, 1.1));
    if (isHum) {
      const gorget = makeSphereMesh(0.11, throatMat, 1.02, 0.72, 0.85);
      gorget.position.set(0, -0.06, 0.08);
      head.add(gorget);
    }

    addRealisticEyes(head, { x: isHum ? 0.08 : 0.095, y: 0.03, z: 0.1, radius: 0.034, iris: '#1a1612' });

    // Long slender needle beak for Hummingbird, strong corvid beak for Crow
    const beak = new THREE.Mesh(
      new THREE.ConeGeometry(isHum ? 0.022 : 0.052, isHum ? 0.44 : 0.24, 10),
      beakMat
    );
    beak.rotation.x = Math.PI / 2;
    beak.position.set(0, -0.01, isHum ? 0.34 : 0.24);
    head.add(beak);

    // Articulated feathered wings
    for (const s of [-1, 1]) {
      const wingRoot = new THREE.Group();
      wingRoot.position.set(s * (isHum ? 0.15 : 0.22), 0.08, 0.04);
      const inner = makeSphereMesh(isHum ? 0.14 : 0.2, bodyMat, isHum ? 2.4 : 2.2, 0.18, isHum ? 0.75 : 1.1);
      inner.position.set(s * (isHum ? 0.32 : 0.4), 0, -0.04);
      wingRoot.add(inner);

      const outerPivot = new THREE.Group();
      outerPivot.position.set(s * (isHum ? 0.6 : 0.8), 0, -0.05);
      wingRoot.add(outerPivot);
      for (let f = 0; f < 4; f++) {
        const feather = makeSphereMesh(isHum ? 0.05 : 0.075, bodyMat, 3.0 - f * 0.35, 0.14, 0.52);
        feather.position.set(s * (0.22 - f * 0.025), 0, -0.05 - f * 0.06);
        feather.rotation.y = s * (-0.1 - f * 0.11);
        outerPivot.add(feather);
      }
      torso.add(wingRoot);
      parts.wings.push({ root: wingRoot, outer: outerPivot, side: s });
    }

    // Fanned tail
    const tailRoot = new THREE.Group();
    tailRoot.position.set(0, -0.03, isHum ? -0.28 : -0.4);
    for (let f = -2; f <= 2; f++) {
      const tf = makeSphereMesh(isHum ? 0.048 : 0.07, bodyMat, 0.68, 0.15, 2.5);
      tf.position.set(f * 0.04, 0, -0.16);
      tf.rotation.y = -f * 0.14;
      tailRoot.add(tf);
    }
    torso.add(tailRoot);
    parts.tail = { root: tailRoot, segments: [tailRoot] };

    for (const s of [-1, 1]) {
      const limb = makeArticulatedLimb(0.14, 0.16, 0.04, 0.026, beakMat, beakMat, [1.4, 0.45, 1.7]);
      limb.hip.position.set(s * 0.09, -0.16, -0.02);
      torso.add(limb.hip);
      parts.legs.push(limb);
    }
  }

  // Midnight Bat (Velvety dark flying mammal with wide veined leathery wings & sonar ears!)
  if (id === 'bat') {
    bodyPivot.clear();
    parts.style = 'bird';
    parts.baseHeight = 0.52;
    parts.legs = [];
    parts.ears = [];
    parts.wings = [];
    parts.flippers = [];
    parts.cheeks = [];

    const batFur = makeFurMat(
      { id: 'bat_fur', baseColor: '#2f242c', undercoatColor: '#1b1419', highlightColor: '#54434f', seed: 118 },
      0.92
    );
    const membraneMat = new THREE.MeshStandardMaterial({ color: 0x261d24, roughness: 0.65, side: THREE.DoubleSide });
    const boneMat = makeSimpleMat(0x3f323b, 0.7);

    const torso = new THREE.Group();
    bodyPivot.add(torso);
    parts.torso = torso;

    torso.add(makeSphereMesh(0.24, batFur, 0.9, 0.95, 1.32));

    const head = new THREE.Group();
    head.position.set(0, 0.18, 0.34);
    torso.add(head);
    parts.head = head;

    head.add(makeSphereMesh(0.175, batFur, 1.0, 0.92, 1.08));
    const nose = makeSphereMesh(0.042, pinkNoseMat, 1.1, 1.1, 0.75);
    nose.position.set(0, -0.01, 0.19);
    head.add(nose);
    addRealisticEyes(head, { x: 0.085, y: 0.035, z: 0.135, radius: 0.042, iris: '#b83b2c' });

    // Large tall pointed sonar ears!
    for (const s of [-1, 1]) {
      const earG = new THREE.Group();
      earG.position.set(s * 0.11, 0.19, 0.0);
      earG.rotation.z = s * -0.22;
      const e = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.24, 10), batFur);
      earG.add(e);
      head.add(earG);
      parts.ears.push(earG);
    }

    // Wide articulated bat wings with finger struts & scalloped membrane
    for (const s of [-1, 1]) {
      const wingRoot = new THREE.Group();
      wingRoot.position.set(s * 0.2, 0.06, 0.06);

      const arm = makeCapsuleMesh(0.032, 0.62, boneMat);
      arm.rotation.z = Math.PI / 2;
      arm.position.set(s * 0.32, 0.04, 0.05);
      wingRoot.add(arm);

      const innerMem = makeSphereMesh(0.24, membraneMat, 1.9, 0.08, 1.45);
      innerMem.position.set(s * 0.36, 0, -0.14);
      wingRoot.add(innerMem);

      const outerPivot = new THREE.Group();
      outerPivot.position.set(s * 0.68, 0.03, 0.02);
      wingRoot.add(outerPivot);

      for (let f = 0; f < 4; f++) {
        const finger = makeCapsuleMesh(0.02, 0.58 - f * 0.06, boneMat);
        finger.rotation.z = Math.PI / 2;
        finger.rotation.y = s * (-0.15 - f * 0.28);
        finger.position.set(s * (0.28 - f * 0.05), 0, -0.06 - f * 0.11);
        outerPivot.add(finger);

        const web = makeSphereMesh(0.16, membraneMat, 2.2 - f * 0.2, 0.06, 0.88);
        web.position.set(s * (0.3 - f * 0.05), 0, -0.12 - f * 0.11);
        outerPivot.add(web);
      }

      torso.add(wingRoot);
      parts.wings.push({ root: wingRoot, outer: outerPivot, side: s });
    }

    for (const s of [-1, 1]) {
      const limb = makeArticulatedLimb(0.14, 0.14, 0.04, 0.03, batFur, boneMat, [1.2, 0.5, 1.5]);
      limb.hip.position.set(s * 0.1, -0.18, -0.2);
      torso.add(limb.hip);
      parts.legs.push(limb);
    }
  }

  // Crimson Dragon (Main Flying Legend — armored scales, curved golden horns, huge wings & spiked tail!)
  if (id === 'dragon') {
    bodyPivot.clear();
    parts.style = 'dragon';
    parts.baseHeight = 0.78;
    parts.legs = [];
    parts.ears = [];
    parts.wings = [];
    parts.flippers = [];
    parts.cheeks = [];

    const dragonScale = makeFurMat(
      {
        id: 'dragon_scales',
        baseColor: '#a82218',
        undercoatColor: '#69100b',
        highlightColor: '#e65432',
        pattern: 'scales',
        patternColor: '#3d0906',
        seed: 121,
      },
      0.38,
      0.52
    );
    const bellyGold = makeSimpleMat(0xd9a852, 0.48, 0.18);
    const hornMat = makeSimpleMat(0xe8d5a8, 0.35, 0.12);
    const wingMemMat = new THREE.MeshStandardMaterial({ color: 0x6b140e, roughness: 0.58, side: THREE.DoubleSide });

    const torso = new THREE.Group();
    bodyPivot.add(torso);
    parts.torso = torso;

    const chest = makeSphereMesh(0.38, dragonScale, 0.96, 1.0, 1.38);
    chest.position.set(0, 0.04, 0.18);
    torso.add(chest);

    const belly = makeSphereMesh(0.32, bellyGold, 0.85, 0.65, 1.55);
    belly.position.set(0, -0.12, 0.08);
    torso.add(belly);

    // Dorsal spine ridges
    for (let r = 0; r < 5; r++) {
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.22, 6), hornMat);
      spike.position.set(0, 0.38 - r * 0.02, 0.38 - r * 0.22);
      spike.rotation.x = -0.3;
      torso.add(spike);
    }

    // Long muscular dragon neck & horned draconic head
    const head = new THREE.Group();
    head.position.set(0, 0.54, 0.88);
    torso.add(head);
    parts.head = head;

    const neck = makeCapsuleMesh(0.18, 0.54, dragonScale);
    neck.rotation.x = 0.68;
    neck.position.set(0, -0.24, -0.24);
    head.add(neck);

    head.add(makeSphereMesh(0.24, dragonScale, 0.96, 0.84, 1.28));
    const snout = makeCapsuleMesh(0.13, 0.32, dragonScale);
    snout.rotation.x = Math.PI / 2;
    snout.position.set(0, -0.04, 0.32);
    head.add(snout);

    // Glowing fiery golden slit dragon eyes
    addRealisticEyes(head, { x: 0.145, y: 0.055, z: 0.16, radius: 0.05, iris: '#ffae19', slit: true });

    // Swept-back curved horns
    for (const s of [-1, 1]) {
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.48, 8), hornMat);
      horn.position.set(s * 0.14, 0.22, -0.18);
      horn.rotation.x = -0.85;
      horn.rotation.z = s * -0.28;
      head.add(horn);
    }

    // Huge articulated bat-like dragon wings!
    for (const s of [-1, 1]) {
      const wingRoot = new THREE.Group();
      wingRoot.position.set(s * 0.32, 0.26, 0.16);

      const bone1 = makeCapsuleMesh(0.055, 0.95, dragonScale);
      bone1.rotation.z = Math.PI / 2;
      bone1.position.set(s * 0.48, 0.12, 0.04);
      wingRoot.add(bone1);

      const innerMem = makeSphereMesh(0.36, wingMemMat, 1.9, 0.08, 1.35);
      innerMem.position.set(s * 0.52, 0.02, -0.22);
      wingRoot.add(innerMem);

      const outerPivot = new THREE.Group();
      outerPivot.position.set(s * 0.98, 0.1, 0.02);
      wingRoot.add(outerPivot);

      for (let f = 0; f < 4; f++) {
        const finger = makeCapsuleMesh(0.032, 0.85 - f * 0.1, dragonScale);
        finger.rotation.z = Math.PI / 2;
        finger.rotation.y = s * (-0.12 - f * 0.26);
        finger.position.set(s * (0.42 - f * 0.07), 0, -0.1 - f * 0.15);
        outerPivot.add(finger);

        const web = makeSphereMesh(0.24, wingMemMat, 2.2 - f * 0.18, 0.06, 0.95);
        web.position.set(s * (0.44 - f * 0.07), 0, -0.18 - f * 0.16);
        outerPivot.add(web);
      }

      torso.add(wingRoot);
      parts.wings.push({ root: wingRoot, outer: outerPivot, side: s });
    }

    // 4 Muscular clawed dragon legs
    const legPos = [
      [-0.25, -0.14, 0.36],
      [0.25, -0.14, 0.36],
      [-0.26, -0.14, -0.38],
      [0.26, -0.14, -0.38],
    ];
    for (const [lx, ly, lz] of legPos) {
      const limb = makeArticulatedLimb(0.32, 0.3, 0.11, 0.08, dragonScale, hornMat, [1.3, 0.55, 1.5]);
      limb.hip.position.set(lx, ly, lz);
      torso.add(limb.hip);
      parts.legs.push(limb);
    }

    // Long armored tapering dragon tail with spade tip!
    const tail = makeSegmentedTail(6, 0.16, 0.045, 0.28, dragonScale);
    const spade = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.32, 4), hornMat);
    spade.rotation.x = -Math.PI / 2;
    spade.position.z = -0.25;
    tail.segments[tail.segments.length - 1].add(spade);
    tail.root.position.set(0, 0.02, -0.48);
    torso.add(tail.root);
    parts.tail = tail;
  }

  // Mountain Cougar & African Lion (Muscular realistic 3D Big Cats!)
  if (id === 'cougar' || id === 'lion') {
    bodyPivot.clear();
    parts.style = 'quadruped';
    const isLion = id === 'lion';
    parts.baseHeight = isLion ? 0.84 : 0.76;
    parts.legs = [];
    parts.ears = [];
    parts.wings = [];
    parts.flippers = [];
    parts.cheeks = [];

    const coatMat = makeFurMat(
      isLion
        ? { id: 'lion_coat', baseColor: '#cfa052', undercoatColor: '#a67932', highlightColor: '#edd08e', seed: 131 }
        : { id: 'cougar_coat', baseColor: '#b88c5c', undercoatColor: '#8c643b', highlightColor: '#dfc096', seed: 132 },
      0.86
    );
    const creamMat = makeFurMat(
      { id: 'bigcat_belly', baseColor: '#efe1c8', undercoatColor: '#d1be9f', highlightColor: '#ffffff', seed: 133 },
      0.9
    );
    const maneMat = makeFurMat(
      { id: 'lion_mane', baseColor: '#693c18', undercoatColor: '#3b1e0a', highlightColor: '#9c622b', seed: 134 },
      0.95
    );
    const darkTipMat = makeSimpleMat(0x261d17, 0.85);

    const torso = new THREE.Group();
    bodyPivot.add(torso);
    parts.torso = torso;

    const shoulders = makeSphereMesh(isLion ? 0.36 : 0.31, coatMat, 0.94, 1.04, 1.24);
    shoulders.position.set(0, 0.04, 0.28);
    torso.add(shoulders);

    const spine = makeCapsuleMesh(isLion ? 0.28 : 0.24, 0.74, coatMat);
    spine.rotation.x = Math.PI / 2;
    spine.position.set(0, 0.03, -0.14);
    torso.add(spine);

    const belly = makeSphereMesh(0.24, creamMat, 0.88, 0.68, 1.55);
    belly.position.set(0, -0.12, 0.04);
    torso.add(belly);

    const head = new THREE.Group();
    head.position.set(0, isLion ? 0.36 : 0.3, isLion ? 0.72 : 0.68);
    torso.add(head);
    parts.head = head;

    const neck = makeCapsuleMesh(0.2, 0.28, coatMat);
    neck.rotation.x = 0.62;
    neck.position.set(0, -0.14, -0.16);
    head.add(neck);

    // Majestic multi-layered 3D Lion Mane!
    if (isLion) {
      const maneCenter = makeSphereMesh(0.42, maneMat, 1.08, 1.12, 0.92);
      maneCenter.position.set(0, -0.02, -0.08);
      head.add(maneCenter);
      for (let m = 0; m < 10; m++) {
        const a = (m / 10) * Math.PI * 2;
        const tuft = makeSphereMesh(0.18, maneMat, 1.0, 1.25, 0.85);
        tuft.position.set(Math.cos(a) * 0.32, Math.sin(a) * 0.32 - 0.02, -0.05);
        head.add(tuft);
      }
    }

    head.add(makeSphereMesh(0.24, coatMat, 1.04, 0.94, 1.1));

    const muzzle = makeSphereMesh(0.13, creamMat, 1.15, 0.85, 1.18);
    muzzle.position.set(0, -0.06, 0.22);
    head.add(muzzle);

    const nose = makeSphereMesh(0.055, noseMat, 1.25, 0.82, 0.75);
    nose.position.set(0, -0.015, 0.35);
    head.add(nose);

    addRealisticEyes(head, { x: 0.115, y: 0.05, z: 0.185, radius: 0.048, iris: '#d99a26', slit: true });
    addWhiskers(head, { x: 0.11, y: -0.05, z: 0.26, len: 0.32, count: 3, color: 0xf7f2e8 });

    // Rounded feline ears
    for (const s of [-1, 1]) {
      const earG = new THREE.Group();
      earG.position.set(s * 0.18, 0.22, -0.02);
      const ear = makeSphereMesh(0.082, isLion ? coatMat : darkTipMat, 0.85, 1.05, 0.45);
      earG.add(ear);
      head.add(earG);
      parts.ears.push(earG);
    }

    const legPos = [
      [-0.21, -0.1, 0.4],
      [0.21, -0.1, 0.4],
      [-0.22, -0.1, -0.42],
      [0.22, -0.1, -0.42],
    ];
    for (const [lx, ly, lz] of legPos) {
      const limb = makeArticulatedLimb(0.35, 0.33, 0.095, 0.072, coatMat, creamMat, [1.28, 0.58, 1.45]);
      limb.hip.position.set(lx, ly, lz);
      torso.add(limb.hip);
      parts.legs.push(limb);
    }

    const tail = makeSegmentedTail(6, 0.075, 0.042, 0.21, coatMat);
    const tuftTip = makeSphereMesh(isLion ? 0.12 : 0.068, isLion ? maneMat : darkTipMat, 0.9, 0.9, 1.5);
    tuftTip.position.z = -0.18;
    tail.segments[tail.segments.length - 1].add(tuftTip);
    tail.root.position.set(0, 0.08, -0.54);
    torso.add(tail.root);
    parts.tail = tail;
  }

  // ⭐ MOD ANIMAL: Spiky Hedgehog (realistic dome of layered 3D quills, cream belly, pointed dark snout!)
  if (id === 'hedgehog') {
    bodyPivot.clear();
    parts.style = 'hamster';
    parts.baseHeight = 0.34;
    parts.legs = [];
    parts.ears = [];
    parts.wings = [];
    parts.flippers = [];
    parts.cheeks = [];

    const faceFur = makeFurMat(
      { id: 'hedge_face', baseColor: '#c9b399', undercoatColor: '#9c8369', highlightColor: '#ebe0d2', seed: 141 },
      0.92
    );
    const quillDark = makeSimpleMat(0x4a3525, 0.78);
    const quillTip = makeSimpleMat(0xded1be, 0.75);
    const pawMat = makeSimpleMat(0xdba0a6, 0.7);

    const torso = new THREE.Group();
    bodyPivot.add(torso);
    parts.torso = torso;

    // Rounded woodland hedgehog body
    torso.add(makeSphereMesh(0.36, faceFur, 1.05, 0.88, 1.32));

    // Dense 3D Layered Quill Mantle (52 individual sculpted 3D quills!)
    const quillGeo = new THREE.ConeGeometry(0.042, 0.28, 6);
    for (let row = 0; row < 5; row++) {
      const zOff = 0.16 - row * 0.14;
      const count = row === 0 || row === 4 ? 7 : 12;
      for (let i = 0; i < count; i++) {
        const theta = ((i / (count - 1)) - 0.5) * Math.PI * 1.05;
        const q = new THREE.Mesh(quillGeo, (i + row) % 2 === 0 ? quillDark : quillTip);
        const r = 0.33 - Math.abs(row - 2) * 0.025;
        q.position.set(Math.sin(theta) * r, Math.cos(theta) * r * 0.85 + 0.05, zOff);
        q.rotation.z = -theta;
        q.rotation.x = -0.58;
        q.castShadow = true;
        torso.add(q);
      }
    }

    const head = new THREE.Group();
    head.position.set(0, 0.02, 0.44);
    torso.add(head);
    parts.head = head;

    const snout = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.38, 14), faceFur);
    snout.rotation.x = Math.PI / 2;
    snout.position.set(0, -0.02, 0.08);
    head.add(snout);

    const nose = makeSphereMesh(0.046, noseMat, 1.0, 0.9, 0.9);
    nose.position.set(0, -0.01, 0.27);
    head.add(nose);

    addRealisticEyes(head, { x: 0.115, y: 0.06, z: 0.06, radius: 0.046, iris: '#16110e' });
    for (const s of [-1, 1]) {
      const ear = makeSphereMesh(0.072, faceFur, 0.9, 1.0, 0.38);
      ear.position.set(s * 0.16, 0.14, -0.06);
      head.add(ear);
      parts.ears.push(ear);
    }

    const legPos = [
      [-0.2, -0.18, 0.2],
      [0.2, -0.18, 0.2],
      [-0.22, -0.18, -0.22],
      [0.22, -0.18, -0.22],
    ];
    for (const [lx, ly, lz] of legPos) {
      const limb = makeArticulatedLimb(0.09, 0.08, 0.056, 0.042, faceFur, pawMat, [1.25, 0.5, 1.45]);
      limb.hip.position.set(lx, ly, lz);
      torso.add(limb.hip);
      parts.legs.push(limb);
    }
  }

  // Cosmic Hamster glowing flight halo ring (only visible when airborne!)
  if (id === 'hamster') {
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(0.46, 0.035, 8, 22),
      new THREE.MeshBasicMaterial({ color: 0xffe066, transparent: true, opacity: 0.85 })
    );
    halo.rotation.x = Math.PI / 2;
    halo.position.y = -0.12;
    halo.visible = false;
    bodyPivot.add(halo);
    parts.flightHalo = halo;
  }

  const spec = getAnimalSpec(id);
  root.scale.setScalar(spec.scale);
  bodyPivot.position.y = parts.baseHeight;

  return parts;
}

/**
 * Lifelike procedural animation system per species & state.
 */
export function animateAnimal(rig, {
  time,
  speedRatio, // 0..1.5
  isGrounded,
  isFlying,
  isUnderwater,
  isBurrowed,
  attackTimer,
  specialTimer,
  ragdollTimer = 0,
  isCrouching = false,
  animalId,
}) {
  const { bodyPivot, torso, head, legs, flippers, wings, tail, ears, cheeks, tongue, flightHalo, style, baseHeight } = rig;

  // Breathing idle life
  const breath = Math.sin(time * 3.1) * 0.022;
  if (torso) {
    torso.scale.set(1 + breath, 1 + breath * 0.8, 1);
  }

  // Reset rotations & crouch scale smoothly
  bodyPivot.rotation.set(0, 0, 0);
  bodyPivot.scale.set(1, 1, 1);
  bodyPivot.position.y = baseHeight;
  if (head) {
    head.rotation.z = 0;
    head.rotation.x = 0;
  }

  if (flightHalo) {
    flightHalo.visible = isFlying || isUnderwater;
    flightHalo.rotation.z = time * 4;
    flightHalo.material.color.setHex(isUnderwater ? 0x6ef7ff : 0xffe066);
  }

  // Floppy 3D Ragdoll pose (when tranquilized by Zookeeper or tumbling into Zoo!)
  if (ragdollTimer > 0) {
    const flop = Math.min(1, ragdollTimer);
    bodyPivot.position.y = baseHeight * 0.52 + Math.abs(Math.sin(time * 8.5)) * 0.12 * flop;
    bodyPivot.rotation.z = (Math.PI / 2) * 0.92 + Math.sin(time * 11) * 0.38 * flop;
    bodyPivot.rotation.x = Math.cos(time * 9.2) * 0.45 * flop;
    legs.forEach((l, i) => {
      l.hip.rotation.x = Math.sin(time * 13 + i * 1.7) * 1.15;
      l.hip.rotation.z = Math.cos(time * 11 + i) * 0.65;
      l.knee.rotation.x = 0.6 + Math.sin(time * 15 + i) * 0.5;
    });
    wings.forEach((w) => {
      w.root.rotation.z = w.side * Math.sin(time * 10) * 0.9;
    });
    if (tail && tail.segments) {
      tail.segments.forEach((seg, idx) => {
        seg.rotation.y = Math.sin(time * 10 + idx) * 0.55;
        seg.rotation.x = Math.cos(time * 9 + idx) * 0.35;
      });
    }
    if (head) {
      head.rotation.z = Math.sin(time * 12) * 0.5;
      head.rotation.x = 0.35;
    }
    return;
  }

  // Clear ragdoll z-rotations on legs
  legs.forEach((l) => {
    l.hip.rotation.z = 0;
  });

  // Stealth Crouch posture: ducks low & flattens close to the ground so guards won't notice you!
  if (isCrouching && !isFlying && !isUnderwater && !isBurrowed) {
    bodyPivot.position.y = baseHeight * 0.56;
    bodyPivot.scale.set(1.06, 0.72, 1.06);
    bodyPivot.rotation.x = 0.08;
  }

  const moving = speedRatio > 0.06;
  const freq = style === 'hamster' ? 18 : style === 'rabbit' ? 11 : 10.5;
  const phase = time * freq;

  // Special ability overrides
  if (specialTimer > 0) {
    if (animalId === 'hamster' || animalId === 'hedgehog') {
      bodyPivot.rotation.x = time * 19;
      bodyPivot.position.y = baseHeight + Math.abs(Math.sin(time * 19)) * 0.14;
      return;
    }
    if (animalId === 'seal') {
      bodyPivot.position.y = baseHeight * 0.65;
      bodyPivot.rotation.x = 0.08;
      if (head) head.rotation.x = -0.25;
      flippers.forEach((f, i) => {
        f.rotation.y = (i === 0 ? 1 : -1) * 0.55;
      });
      return;
    }
    if (animalId === 'cat') {
      bodyPivot.position.y = baseHeight * 0.72;
    }
  }

  // Cosmic Hamster superman-hover pose when flying!
  if (animalId === 'hamster' && isFlying) {
    bodyPivot.position.y = baseHeight + Math.sin(time * 6) * 0.12;
    bodyPivot.rotation.x = 0.25;
    legs.forEach((l) => {
      l.hip.rotation.x = 1.1;
    });
    return;
  }

  // Attack pose animations
  if (attackTimer > 0) {
    const t = Math.sin((attackTimer / 0.45) * Math.PI);
    if (animalId === 'otter') {
      bodyPivot.rotation.y = (1 - attackTimer / 0.45) * Math.PI * 2;
    } else if (animalId === 'red_panda') {
      bodyPivot.rotation.x = -0.82 * t;
      bodyPivot.position.y = baseHeight + 0.25 * t;
      if (legs[0] && legs[1]) {
        legs[0].hip.rotation.x = -1.2 * t + Math.sin(time * 32) * 0.5;
        legs[1].hip.rotation.x = -1.2 * t - Math.sin(time * 32) * 0.5;
      }
    } else if (animalId === 'seal') {
      bodyPivot.position.y = baseHeight + 0.35 * t;
      bodyPivot.rotation.z = Math.sin(attackTimer * 24) * 0.45;
    } else if (animalId === 'hamster') {
      cheeks.forEach((c) => c.scale.setScalar(1 + 0.48 * t));
    } else if (animalId === 'snake' || animalId === 'python') {
      bodyPivot.position.y = baseHeight + 0.25 * t;
      bodyPivot.position.z = 0.48 * t;
      if (head) head.rotation.x = -0.28 * t;
    } else if (animalId === 'dragon' || animalId === 'lion') {
      if (head) head.rotation.x = -0.35 * t;
      bodyPivot.position.y = baseHeight + 0.16 * t;
    } else {
      bodyPivot.rotation.x = 0.25 * t;
      bodyPivot.position.z = 0.22 * t;
    }
  } else {
    bodyPivot.position.z = 0;
    cheeks.forEach((c) => c.scale.setScalar(1));
  }

  // Snake & Giant Python sinuous slither & underwater swimming
  if (style === 'snake') {
    const slitherSpeed = moving ? (isUnderwater ? 11.5 : 10.5) : 2.6;
    const slitherAmp = moving ? 0.42 : 0.14;
    if (head) {
      head.rotation.y = Math.sin(time * slitherSpeed) * (moving ? 0.25 : 0.1);
      head.position.y = isUnderwater ? 0.08 + Math.sin(time * 5) * 0.06 : 0.14;
    }
    if (tongue) {
      const flick = Math.sin(time * 7.5) > 0.55;
      tongue.visible = flick;
      tongue.rotation.x = Math.sin(time * 34) * 0.25;
    }
    if (tail && tail.segments) {
      tail.segments.forEach((seg, idx) => {
        seg.rotation.y = Math.sin(time * slitherSpeed - idx * 0.62) * slitherAmp;
        seg.rotation.x = isUnderwater ? Math.cos(time * 6 - idx * 0.5) * 0.1 : 0;
      });
    }
    return;
  }

  // Underwater swimming for Otter & Seal
  if (isUnderwater && (style === 'otter' || style === 'seal')) {
    bodyPivot.rotation.x = Math.sin(time * 6.5) * 0.14;
    bodyPivot.rotation.y += Math.sin(time * 5.2) * 0.12;
    if (head) head.rotation.y = -Math.sin(time * 5.2) * 0.15;
    legs.forEach((l, i) => {
      l.hip.rotation.x = 0.75 + Math.sin(time * 7 + i) * 0.25;
      l.knee.rotation.x = 0.3;
    });
    flippers.forEach((f, idx) => {
      f.rotation.z = (idx === 0 ? 1 : -1) * Math.sin(time * 6.5) * 0.55;
      f.rotation.y = (idx === 0 ? -1 : 1) * 0.35;
    });
    if (tail) {
      tail.segments.forEach((seg, idx) => {
        seg.rotation.x = Math.sin(time * 8 - idx * 0.7) * 0.26;
        seg.rotation.y = Math.cos(time * 5 - idx * 0.6) * 0.16;
      });
    }
    return;
  }

  // Winged Dragon (4-legged walk on land + majestic flapping flight in sky!)
  if (style === 'dragon') {
    const flapping = isFlying || !isGrounded;
    const flapSpeed = flapping ? 7.8 : 2.2;
    wings.forEach((w) => {
      if (flapping) {
        w.root.rotation.z = w.side * (Math.sin(time * flapSpeed) * 0.88 + 0.25);
        w.root.rotation.y = 0;
        w.outer.rotation.z = w.side * Math.sin(time * flapSpeed - 0.65) * 0.45;
      } else {
        w.root.rotation.z = w.side * 0.55;
        w.root.rotation.y = w.side * -0.45;
        w.outer.rotation.z = w.side * -0.5;
      }
    });
    if (flapping) {
      bodyPivot.position.y = baseHeight + Math.sin(time * flapSpeed) * 0.16;
      bodyPivot.rotation.x = 0.14;
      legs.forEach((l) => {
        l.hip.rotation.x = 0.75;
      });
    } else if (moving) {
      const offsets = [0, Math.PI, Math.PI * 0.85, Math.PI * 1.85];
      legs.forEach((l, i) => {
        l.hip.rotation.x = Math.sin(phase + offsets[i]) * 0.68 * Math.min(1, speedRatio);
      });
    } else {
      legs.forEach((l) => {
        l.hip.rotation.x *= 0.85;
      });
    }
    if (tail && tail.segments) {
      tail.segments.forEach((seg, idx) => {
        seg.rotation.y = Math.sin(time * 3.8 - idx * 0.5) * 0.18;
      });
    }
    return;
  }

  if (style === 'bird') {
    const isHum = animalId === 'hummingbird';
    const flapping = isFlying || !isGrounded || isHum;
    const flapSpeed = isHum ? 36.0 : flapping ? 11.5 : 2.2;
    const flapAmp = isHum ? 0.72 : flapping ? 0.95 : 0.06;
    wings.forEach((w) => {
      if (flapping) {
        const angle = Math.sin(time * flapSpeed) * flapAmp + 0.18;
        w.root.rotation.z = w.side * angle;
        w.root.rotation.y = 0;
        w.outer.rotation.z = w.side * Math.sin(time * flapSpeed - 0.7) * 0.48;
      } else {
        w.root.rotation.z = w.side * -1.05;
        w.root.rotation.y = w.side * -0.42;
        w.outer.rotation.z = w.side * -0.35;
      }
    });

    if (flapping) {
      bodyPivot.position.y = baseHeight + Math.sin(time * flapSpeed) * 0.12;
      bodyPivot.rotation.x = 0.16;
      legs.forEach((l) => {
        l.hip.rotation.x = 0.85;
      });
    } else if (moving) {
      bodyPivot.position.y = baseHeight + Math.abs(Math.sin(phase)) * 0.07;
      legs.forEach((l, i) => {
        const s = Math.sin(phase + i * Math.PI);
        l.hip.rotation.x = s * 0.65 * Math.min(1, speedRatio);
        l.knee.rotation.x = Math.max(0, -s * 0.5);
      });
    } else {
      legs.forEach((l) => {
        l.hip.rotation.x = 0;
        l.knee.rotation.x = 0;
      });
    }
    if (head) {
      head.rotation.y = Math.sin(time * 1.9) * 0.2;
    }
    return;
  }

  if (style === 'seal') {
    if (moving) {
      // Authentic seal galumphing / inchworm undulation
      const g = Math.sin(time * 9.5);
      bodyPivot.position.y = baseHeight + Math.max(0, g) * 0.16;
      bodyPivot.rotation.x = Math.cos(time * 9.5) * 0.18;
      flippers.forEach((f, idx) => {
        f.rotation.z = (idx === 0 ? 1 : -1) * (0.2 + g * 0.35);
        f.rotation.y = (idx === 0 ? -1 : 1) * (0.25 + Math.cos(time * 9.5) * 0.3);
      });
      if (tail) tail.root.rotation.x = -g * 0.22;
    } else {
      flippers.forEach((f, idx) => {
        f.rotation.z = (idx === 0 ? 1 : -1) * 0.12;
        f.rotation.y = 0;
      });
    }
    if (head) {
      head.rotation.y = Math.sin(time * 1.6) * 0.16;
      head.rotation.x = Math.sin(time * 2.2) * 0.05;
    }
    return;
  }

  if (style === 'rabbit') {
    if (moving || !isGrounded) {
      const hop = Math.sin(phase);
      bodyPivot.position.y = baseHeight + (isGrounded ? Math.max(0, hop) * 0.28 * Math.min(1, speedRatio) : 0);
      bodyPivot.rotation.x = -Math.cos(phase) * 0.25 * Math.min(1, speedRatio);
      if (legs.length === 4) {
        legs[0].hip.rotation.x = hop * 0.7;
        legs[1].hip.rotation.x = hop * 0.7;
        legs[2].hip.rotation.x = -hop * 0.9;
        legs[3].hip.rotation.x = -hop * 0.9;
      }
    } else {
      legs.forEach((l) => {
        l.hip.rotation.x = 0;
        l.knee.rotation.x = 0;
      });
    }
    ears.forEach((e, i) => {
      e.rotation.x = -0.14 + Math.sin(time * 3.5 + i) * 0.12 - (moving ? 0.35 : 0);
    });
    return;
  }

  // Quadruped / Otter on land / Hamster
  if (moving) {
    const amp = Math.min(1.15, speedRatio) * (style === 'hamster' ? 0.55 : 0.78);
    const bounce = Math.abs(Math.sin(phase)) * (isBurrowed ? 0.04 : 0.1) * Math.min(1, speedRatio);
    bodyPivot.position.y += bounce;
    bodyPivot.rotation.x += Math.sin(phase) * 0.07 * Math.min(1, speedRatio);

    // Diagonal bounding gait [FL, FR, BL, BR]
    const offsets = [0, Math.PI, Math.PI * 0.85, Math.PI * 1.85];
    legs.forEach((l, i) => {
      const s = Math.sin(phase + offsets[i]);
      l.hip.rotation.x = s * amp;
      l.knee.rotation.x = Math.max(0, -Math.cos(phase + offsets[i]) * 0.55 * Math.min(1, speedRatio));
    });
  } else {
    legs.forEach((l) => {
      l.hip.rotation.x *= 0.8;
      l.knee.rotation.x *= 0.8;
    });
  }

  // Expressive tail sway & ear twitches
  if (tail && tail.segments) {
    const swaySpeed = animalId === 'dog' ? 9.0 : 3.2;
    const swayAmp = animalId === 'dog' ? 0.32 : 0.14;
    tail.segments.forEach((seg, idx) => {
      seg.rotation.y = Math.sin(time * swaySpeed - idx * 0.55) * swayAmp;
      seg.rotation.x = Math.cos(time * 2.4 - idx * 0.4) * 0.06;
    });
  }

  if (head) {
    head.rotation.y = Math.sin(time * 1.5) * 0.1;
  }
  ears.forEach((e, i) => {
    e.rotation.x = Math.sin(time * 4.2 + i * 2.1) * 0.05;
  });
}
