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
    id: 'flying_squirrel',
    name: 'Flying Squirrel',
    tag: 'Gliding Sky Flier',
    icon: '🐿️',
    canFly: true,
    canDiveUnderwater: false,
    canBurrow: true,
    speed: 14.4,
    jumpForce: 11.4,
    scale: 0.96,
    attackName: 'Acorn Dive-Bomb',
    attackDesc: 'Swoops in with flared gliding membranes and knocks back pursuers!',
    attackCooldown: 1.25,
    specialName: 'Canopy Thermal Soar',
    specialDesc: 'Spreads its furry patagium gliding wings wide to fly high & streak across rooftops and treetops!',
    specialCooldown: 4.2,
    summary: 'Big-eyed nocturnal tree glider with furry wing-membranes — flies through the sky, pounces far, and burrows!',
    accent: '#c29264',
  },
  {
    id: 'platypus',
    name: 'Duck-Billed Platypus',
    tag: 'Underwater & Land',
    icon: '🦆',
    canFly: false,
    canDiveUnderwater: true,
    canBurrow: true,
    speed: 12.0,
    jumpForce: 8.8,
    scale: 0.98,
    attackName: 'Electro-Bill Sweep',
    attackDesc: 'Swings its broad slate duck-bill and venomous hind spur with a splashy knockback!',
    attackCooldown: 1.3,
    specialName: 'Bill Electro-Sense Glide',
    specialDesc: 'Dives smoothly underwater AND walks freely on land — burrows riverbanks and glides beneath waves!',
    specialCooldown: 4.2,
    summary: 'Realistic waterproof chocolate-furred Australian platypus with wide duck bill, webbed feet & paddle tail — swims underwater and walks on land!',
    accent: '#7a583f',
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
    canDiveUnderwater: true,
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
  {
    id: 'wolf',
    name: 'Timber Wolf',
    tag: 'Land Pack Alpha',
    icon: '🐺',
    canFly: false,
    canDiveUnderwater: false,
    canBurrow: true,
    speed: 15.0,
    jumpForce: 11.4,
    scale: 1.18,
    attackName: 'Alpha Fang Rush',
    attackDesc: 'Lunges forward with razor fangs, knocking back & stunning guards!',
    attackCooldown: 1.35,
    specialName: 'Moonlight Pack Howl',
    specialDesc: 'Unleashes a chilling howl shockwave that freezes nearby enemies & supercharges your speed!',
    specialCooldown: 5.5,
    summary: 'Silver-gray forest pack leader built for relentless pursuit and booming howls.',
    accent: '#7a8a99',
  },
  {
    id: 'tiger',
    name: 'Bengal Tiger',
    tag: 'Land Apex Cat',
    icon: '🐅',
    canFly: false,
    canDiveUnderwater: false,
    canBurrow: true,
    speed: 15.4,
    jumpForce: 12.6,
    scale: 1.3,
    attackName: 'Striped Claw Rend',
    attackDesc: 'Ferocious leaping slash that sends guards reeling!',
    attackCooldown: 1.35,
    specialName: 'Jungle Ambush Dash',
    specialDesc: 'Blazing striped sprint & colossal jungle pounce!',
    specialCooldown: 5.0,
    summary: 'Bold black-striped orange jungle apex cat — leaps tall walls and strikes hard.',
    accent: '#eb7a1c',
  },
  {
    id: 'cheetah',
    name: 'Savanna Cheetah',
    tag: 'Fastest Animal!',
    icon: '🐆',
    canFly: false,
    canDiveUnderwater: false,
    canBurrow: true,
    speed: 17.6,
    jumpForce: 12.2,
    scale: 1.12,
    attackName: 'Supersonic Swipe',
    attackDesc: 'Blur-speed forward lunge that stuns enemies before they can blink!',
    attackCooldown: 1.15,
    specialName: 'Mach-Speed Sprint',
    specialDesc: 'Fastest creature on Earth! Rockets across the 10x world platform at lightning velocity!',
    specialCooldown: 4.5,
    summary: 'Spotted golden sprinter with tear-stripe markings and unmatched top speed.',
    accent: '#e6b84c',
  },
  {
    id: 'bear',
    name: 'Grizzly Bear',
    tag: 'Land Heavy Titan',
    icon: '🐻',
    canFly: false,
    canDiveUnderwater: false,
    canBurrow: true,
    speed: 12.8,
    jumpForce: 9.8,
    scale: 1.38,
    attackName: 'Earth-Crushing Maul',
    attackDesc: 'Massive heavy paw slam that creates a giant 360° stun shockwave!',
    attackCooldown: 1.75,
    specialName: 'Grizzly Rampage',
    specialDesc: 'Unstoppable charging stampede that bowls over guards, owners & hunters!',
    specialCooldown: 6.0,
    summary: 'Towering chocolate-brown mountain grizzly with immense strength and earth-shaking slams.',
    accent: '#6b4226',
  },
  {
    id: 'polar_bear',
    name: 'Polar Bear',
    tag: 'Arctic Titan',
    icon: '🐻‍❄️',
    canFly: false,
    canDiveUnderwater: false,
    canBurrow: true,
    speed: 13.0,
    jumpForce: 10.0,
    scale: 1.4,
    attackName: 'Glacial Paw Smash',
    attackDesc: 'Icy frost slam that freezes & stuns nearby guards!',
    attackCooldown: 1.7,
    specialName: 'Arctic Frost Charge',
    specialDesc: 'Master of snow & tundra! Burrows into snowbanks and charges with frosty force!',
    specialCooldown: 5.5,
    summary: 'Snow-white Arctic giant — fearless in icy tundras and unstoppable on land.',
    accent: '#d8ecf7',
  },
  {
    id: 'panda',
    name: 'Giant Panda',
    tag: 'Land Tumbler',
    icon: '🐼',
    canFly: false,
    canDiveUnderwater: false,
    canBurrow: true,
    speed: 12.4,
    jumpForce: 10.2,
    scale: 1.24,
    attackName: 'Bamboo Belly Slam',
    attackDesc: 'Bouncy heavy slam that sends shockwaves knocking pursuers back!',
    attackCooldown: 1.5,
    specialName: 'Rolling Panda Tumble',
    specialDesc: 'Tucks into a giant rolling black-and-white panda ball that blasts forward!',
    specialCooldown: 4.8,
    summary: 'Iconic black-and-white bamboo bear with joyful high-speed somersault rolls.',
    accent: '#e8edf2',
  },
  {
    id: 'elephant',
    name: 'African Elephant',
    tag: 'Colossal Titan',
    icon: '🐘',
    canFly: false,
    canDiveUnderwater: false,
    canBurrow: true,
    speed: 12.4,
    jumpForce: 9.0,
    scale: 1.58,
    attackName: 'Trunk Quake Stomp',
    attackDesc: 'Thundering tusk & stomp earthquake that stuns everything in a massive radius!',
    attackCooldown: 1.85,
    specialName: 'Ivory Stampede',
    specialDesc: 'Colossal armored charge that shakes the earth and bowls over every guard!',
    specialCooldown: 6.0,
    summary: 'Towering gray giant with curved ivory tusks, swinging trunk, and mighty earthquakes.',
    accent: '#7c828a',
  },
  {
    id: 'giraffe',
    name: 'Savanna Giraffe',
    tag: 'Tallest Animal',
    icon: '🦒',
    canFly: false,
    canDiveUnderwater: false,
    canBurrow: true,
    speed: 14.6,
    jumpForce: 11.4,
    scale: 1.32,
    attackName: 'Sky-High Neck Whip',
    attackDesc: 'Sweeping long-neck swing and heavy hoof stomp with huge reach!',
    attackCooldown: 1.5,
    specialName: 'Long-Stride Gallop',
    specialDesc: 'Covers huge ground across the 10x platform with towering leaping strides!',
    specialCooldown: 5.0,
    summary: 'Graceful spotted savanna tower that sees over walls and gallops at highway speed.',
    accent: '#e0a943',
  },
  {
    id: 'zebra',
    name: 'Plains Zebra',
    tag: 'Striped Sprinter',
    icon: '🦓',
    canFly: false,
    canDiveUnderwater: false,
    canBurrow: true,
    speed: 15.8,
    jumpForce: 11.8,
    scale: 1.18,
    attackName: 'Double Hoof Kick',
    attackDesc: 'Blistering twin hoof buck that launches guards backward!',
    attackCooldown: 1.35,
    specialName: 'Dazzle Stripe Dash',
    specialDesc: 'Blinding black-and-white optical blur dash that confuses & outruns every guard!',
    specialCooldown: 4.8,
    summary: 'High-contrast striped stallion with blazing speed and a wicked rear kick.',
    accent: '#d9dfe6',
  },
  {
    id: 'kangaroo',
    name: 'Red Kangaroo',
    tag: 'Mega Jumper',
    icon: '🦘',
    canFly: false,
    canDiveUnderwater: false,
    canBurrow: true,
    speed: 14.8,
    jumpForce: 15.6,
    scale: 1.18,
    attackName: 'Outback Boxing Kick',
    attackDesc: 'Balances on its thick tail to unleash a double kangaroo dropkick!',
    attackCooldown: 1.35,
    specialName: 'Mega Outback Bound',
    specialDesc: 'Launches sky-high over entire houses, streets, and Zoo walls in one giant hop!',
    specialCooldown: 4.2,
    summary: 'Muscular rust-red marsupial with a cozy pouch, massive tail, and colossal leaps.',
    accent: '#c9673c',
  },
  {
    id: 'deer',
    name: 'Forest Stag',
    tag: 'Antlered Sprinter',
    icon: '🦌',
    canFly: false,
    canDiveUnderwater: false,
    canBurrow: true,
    speed: 15.5,
    jumpForce: 13.6,
    scale: 1.2,
    attackName: 'Antler Ram Charge',
    attackDesc: 'Lowers its branching crown of antlers to ram and stun pursuers!',
    attackCooldown: 1.4,
    specialName: 'Woodland Crown Leap',
    specialDesc: 'Graceful high-altitude stag vault & forest sprint burst!',
    specialCooldown: 4.6,
    summary: 'Regal chestnut woodland stag crowned with tall 3D antlers and effortless agility.',
    accent: '#9c6239',
  },
  {
    id: 'alligator',
    name: 'Marsh Alligator',
    tag: 'Aquatic & Land',
    icon: '🐊',
    canFly: false,
    canDiveUnderwater: true,
    canBurrow: true,
    speed: 13.2,
    jumpForce: 8.6,
    scale: 1.26,
    attackName: 'Death Roll Snap',
    attackDesc: 'Snapping armored jaws + spinning tail whip that stuns enemies for extra long!',
    attackCooldown: 1.45,
    specialName: 'Swamp Torpedo Rush',
    specialDesc: 'Armored aquatic ambush! Dives deep underwater, burrows in mud, and rockets forward!',
    specialCooldown: 5.0,
    summary: 'Armored emerald-green crocodilian with spiked scutes, fierce jaws, and amphibious speed.',
    accent: '#3b7542',
  },
  {
    id: 'dolphin',
    name: 'Bottlenose Dolphin',
    tag: 'Ocean Acrobat',
    icon: '🐬',
    canFly: false,
    canDiveUnderwater: true,
    canBurrow: false,
    speed: 15.4,
    jumpForce: 12.8,
    scale: 1.18,
    attackName: 'Sonar Wave Pulse',
    attackDesc: 'Emits a dazzling 360° echolocation shockwave that disorients guards!',
    attackCooldown: 1.4,
    specialName: 'Hydro Breach Leap',
    specialDesc: 'Master of all 5 Ocean Biomes! Launches out of the waves in an acrobatic turbo arc!',
    specialCooldown: 4.4,
    summary: 'Sleek silver-blue marine acrobat with dorsal fin, sonar pulse, and ocean turbo speed.',
    accent: '#49a6d1',
  },
  {
    id: 'shark',
    name: 'Great White Shark',
    tag: 'Ocean Apex Hunter',
    icon: '🦈',
    canFly: false,
    canDiveUnderwater: true,
    canBurrow: false,
    speed: 16.0,
    jumpForce: 11.2,
    scale: 1.35,
    attackName: 'Jaws Chomp Frenzy',
    attackDesc: 'Colossal toothy lunge that terrifies & stuns nearby enemies!',
    attackCooldown: 1.45,
    specialName: 'Fin Torpedo Rush',
    specialDesc: 'Blasts through all 5 Ocean Biomes & glides across beaches at apex predator speed!',
    specialCooldown: 4.8,
    summary: 'Fearsome slate-gray ocean predator with iconic dorsal fin, gills, and turbo torpedo rush.',
    accent: '#5d7385',
  },
  {
    id: 'penguin',
    name: 'Emperor Penguin',
    tag: 'Aquatic Slider',
    icon: '🐧',
    canFly: false,
    canDiveUnderwater: true,
    canBurrow: false,
    speed: 13.0,
    jumpForce: 9.2,
    scale: 1.0,
    attackName: 'Tuxedo Flipper Slap',
    attackDesc: 'Rapid double flipper smack with an icy splash ring!',
    attackCooldown: 1.3,
    specialName: 'Ice Belly Rocket',
    specialDesc: 'Dives deep underwater + slides at rocket speed on its sleek tuxedo belly!',
    specialCooldown: 4.2,
    summary: 'Charming Antarctic diver with golden collar, waddling gait, and turbo belly-slides.',
    accent: '#2c3e50',
  },
  {
    id: 'eagle',
    name: 'Bald Eagle',
    tag: 'Giant Flying Bird',
    icon: '🦅',
    canFly: true,
    canDiveUnderwater: false,
    canBurrow: false,
    speed: 16.0,
    jumpForce: 11.4,
    scale: 1.18,
    attackName: 'Golden Talon Dive',
    attackDesc: 'Thunderous aerial talon strike & gust wave that stuns guards below!',
    attackCooldown: 1.4,
    specialName: 'Freedom Thermal Soar',
    specialDesc: 'Hold Space to FLY! Rockets skyward on a golden thermal gust over the 10x map!',
    specialCooldown: 4.8,
    summary: 'Majestic white-headed giant eagle with massive wingspan and unmatched sky mastery.',
    accent: '#d99f26',
  },
  {
    id: 'parrot',
    name: 'Scarlet Macaw',
    tag: 'Tropical Flyer',
    icon: '🦜',
    canFly: true,
    canDiveUnderwater: false,
    canBurrow: false,
    speed: 15.2,
    jumpForce: 11.0,
    scale: 0.92,
    attackName: 'Rainbow Sonic Squawk',
    attackDesc: 'Ear-splitting tropical squawk ring that startles & freezes every nearby guard!',
    attackCooldown: 1.35,
    specialName: 'Canopy Barrel Roll',
    specialDesc: 'Hold Space to FLY! Spirals through the air in a vibrant high-speed rainbow dash!',
    specialCooldown: 4.2,
    summary: 'Brilliant red, gold, and cobalt tropical parrot with colorful tail plumes and sonic squawks.',
    accent: '#e63946',
  },
  {
    id: 'turtle',
    name: 'Giant Sea Turtle',
    tag: 'Armored Swimmer',
    icon: '🐢',
    canFly: false,
    canDiveUnderwater: true,
    canBurrow: false,
    speed: 12.6,
    jumpForce: 8.4,
    scale: 1.18,
    attackName: 'Armored Shell Spin',
    attackDesc: 'Tucks into its emerald hexagonal shell and spins into pursuers like a wrecking ball!',
    attackCooldown: 1.5,
    specialName: 'Ocean Current Glide',
    specialDesc: 'Effortless aquatic swimmer! Rides a glowing ocean current across land and all 5 Ocean Biomes!',
    specialCooldown: 4.8,
    summary: 'Ancient armored sea voyager with sculpted emerald shell and wide sweeping flippers.',
    accent: '#2e8b57',
  },
];

// =========================================================================
// 50 BRAND-NEW PLAYABLE REALISTIC 3D ANIMALS (37 + 50 = 87 TOTAL SPECIES!)
// =========================================================================
const EXTRA_50_SPECS = [
  // --- 16 OCEAN & WATER ANIMALS (Spawn in the Ocean; die if stranded on land!) ---
  {
    id: 'orca', name: 'Orca Killer Whale', tag: 'Ocean Apex', icon: '🐋',
    canFly: false, canDiveUnderwater: true, canBurrow: false, speed: 16.4, jumpForce: 13.0, scale: 1.48,
    attackName: 'Orca Breach Slam', attackDesc: 'Colossal wave-crashing bite & tail slam that stuns enemies!', attackCooldown: 1.45,
    specialName: 'Pod Surge Wave', specialDesc: 'Blasts across all 5 Ocean Biomes in a towering black-and-white breach!', specialCooldown: 4.6,
    summary: 'Iconic black-and-white ocean titan with towering dorsal fin and acrobatic power.', accent: '#1d2d3a',
    model: { arch: 'cetacean', body: '#14181d', belly: '#f4f7fa', accent: '#ffffff', dorsal: 0.78, patch: true, iris: '#2a3540' },
  },
  {
    id: 'blue_whale', name: 'Blue Whale', tag: 'Ocean Colossal', icon: '🐳',
    canFly: false, canDiveUnderwater: true, canBurrow: false, speed: 14.5, jumpForce: 10.5, scale: 1.72,
    attackName: 'Abyssal Song Quake', attackDesc: 'Earth-shaking deep-sea sonar boom that stuns everything nearby!', attackCooldown: 1.8,
    specialName: 'Tidal Giant Surge', specialDesc: 'Largest creature on Earth gliding effortlessly through the Deep Ocean!', specialCooldown: 5.5,
    summary: 'Majestic sapphire-blue ocean giant with pleated throat and thundering deep song.', accent: '#2f6ea8',
    model: { arch: 'cetacean', body: '#366996', belly: '#a5c4de', accent: '#234a6e', dorsal: 0.22, pattern: 'spotted', iris: '#1f2d3d' },
  },
  {
    id: 'narwhal', name: 'Arctic Narwhal', tag: 'Unicorn Whale', icon: '🦄',
    canFly: false, canDiveUnderwater: true, canBurrow: false, speed: 15.6, jumpForce: 11.8, scale: 1.24,
    attackName: 'Spiral Tusk Joust', attackDesc: 'Charges forward with its gleaming ivory unicorn tusk!', attackCooldown: 1.35,
    specialName: 'Arctic Ice Lance', specialDesc: 'Slices through the Frozen Arctic Sea at blinding speed!', specialCooldown: 4.6,
    summary: 'Mottled silver-white Arctic whale crowned with a long spiraled ivory tusk.', accent: '#8cb8d9',
    model: { arch: 'cetacean', body: '#7c96ab', belly: '#e4edf2', accent: '#f5ecd4', dorsal: 0.05, tusk: true, pattern: 'spotted', iris: '#2a3a47' },
  },
  {
    id: 'hammerhead', name: 'Hammerhead Shark', tag: 'Ocean Predator', icon: '🦈',
    canFly: false, canDiveUnderwater: true, canBurrow: false, speed: 16.2, jumpForce: 11.4, scale: 1.32,
    attackName: 'Hammer Sweep Bite', attackDesc: 'Sweeps its wide cephalofoil head in a devastating 360° strike!', attackCooldown: 1.4,
    specialName: 'Electro-Sense Rush', specialDesc: 'Locks onto ocean prey and accelerates like a sleek torpedo!', specialCooldown: 4.5,
    summary: 'Distinctive bronze-gray shark with wide T-shaped hammerhead and razor fins.', accent: '#5c6e78',
    model: { arch: 'fish', body: '#5a6b73', belly: '#d8e0e4', accent: '#3d4c54', hammer: true, dorsal: 0.65, iris: '#1c2428' },
  },
  {
    id: 'manta_ray', name: 'Giant Manta Ray', tag: 'Ocean Glider', icon: '🌊',
    canFly: false, canDiveUnderwater: true, canBurrow: false, speed: 15.8, jumpForce: 12.2, scale: 1.34,
    attackName: 'Wingtip Vortex', attackDesc: 'Sweeps massive pectoral wings to blast enemies with a current ring!', attackCooldown: 1.4,
    specialName: 'Ocean Wing Glide', specialDesc: 'Soars gracefully underwater through coral reefs and abyssal trenches!', specialCooldown: 4.4,
    summary: 'Graceful dark-cobalt ocean glider with sweeping diamond wings and whip tail.', accent: '#1e3c5c',
    model: { arch: 'ray', body: '#1f3347', belly: '#e6eff5', accent: '#48769e', span: 1.75, iris: '#111820' },
  },
  {
    id: 'stingray', name: 'Spotted Stingray', tag: 'Reef Glider', icon: '🌊',
    canFly: false, canDiveUnderwater: true, canBurrow: false, speed: 15.0, jumpForce: 10.6, scale: 1.08,
    attackName: 'Venom Tail Lash', attackDesc: 'Whips its barbed tail in a stinging defensive arc!', attackCooldown: 1.35,
    specialName: 'Sandbar Reef Glide', specialDesc: 'Skims silently across coral sands at turbo speed!', specialCooldown: 4.4,
    summary: 'Blue-spotted golden-olive reef stingray with undulating wing fins.', accent: '#4b869e',
    model: { arch: 'ray', body: '#6e7a52', belly: '#ebe6d3', accent: '#2cb3d9', span: 1.35, pattern: 'spotted', iris: '#383018' },
  },
  {
    id: 'octopus', name: 'Giant Octopus', tag: '8-Arm Genius', icon: '🐙',
    canFly: false, canDiveUnderwater: true, canBurrow: false, speed: 14.4, jumpForce: 10.4, scale: 1.15,
    attackName: 'Ink Cloud Burst', attackDesc: 'Blasts a blinding dark ink shockwave that stuns & disorients foes!', attackCooldown: 1.4,
    specialName: 'Jet Siphon Rocket', specialDesc: 'Fires its water siphon to rocket backward & dash through reefs!', specialCooldown: 4.2,
    summary: 'Crimson-orange eight-armed sea mastermind with writhing tentacles and ink clouds.', accent: '#d14b34',
    model: { arch: 'cephalopod', body: '#cf4832', belly: '#eb9678', accent: '#8c2214', arms: 8, iris: '#f2c94c' },
  },
  {
    id: 'squid', name: 'Glowing Giant Squid', tag: 'Abyss Hunter', icon: '🦑',
    canFly: false, canDiveUnderwater: true, canBurrow: false, speed: 15.6, jumpForce: 11.0, scale: 1.22,
    attackName: 'Bioluminescent Lash', attackDesc: 'Whips glowing tentacles in a dazzling deep-sea shockwave!', attackCooldown: 1.35,
    specialName: 'Abyssal Jet Boost', specialDesc: 'Torpedo-shaped glowing mantle blasts through the Bioluminescent Abyss!', specialCooldown: 4.3,
    summary: 'Sleek luminescent rose-violet deep-sea squid with trailing tentacles and fins.', accent: '#c94c8a',
    model: { arch: 'cephalopod', body: '#b83d73', belly: '#f29bc4', accent: '#6ef7ff', arms: 8, torpedo: true, iris: '#7af7ff' },
  },
  {
    id: 'beluga', name: 'Beluga Whale', tag: 'Arctic Singer', icon: '🐳',
    canFly: false, canDiveUnderwater: true, canBurrow: false, speed: 14.8, jumpForce: 11.2, scale: 1.28,
    attackName: 'Sonic Canary Pulse', attackDesc: 'Emits a crystal-clear 360° sonar ring that freezes enemies in awe!', attackCooldown: 1.45,
    specialName: 'Glacier Bubble Dash', specialDesc: 'Swims gracefully through icy waters leaving shimmering bubble rings!', specialCooldown: 4.6,
    summary: 'Snow-white Arctic whale with expressive melon forehead and melodic sonar.', accent: '#dbeaf2',
    model: { arch: 'cetacean', body: '#eef5f9', belly: '#ffffff', accent: '#c7dce8', dorsal: 0.02, melon: true, iris: '#24303a' },
  },
  {
    id: 'manatee', name: 'Sea Cow Manatee', tag: 'Gentle Diver', icon: '🌊',
    canFly: false, canDiveUnderwater: true, canBurrow: false, speed: 12.8, jumpForce: 8.6, scale: 1.25,
    attackName: 'Paddle Tail Bump', attackDesc: 'Hefty rolling splash bump that bounces foes back!', attackCooldown: 1.55,
    specialName: 'Kelp Drift Surge', specialDesc: 'Glides serenely through giant kelp forests with a soothing current!', specialCooldown: 4.8,
    summary: 'Plump slate-gray gentle sea cow with whiskered snout and broad paddle tail.', accent: '#75828a',
    model: { arch: 'cetacean', body: '#6e7980', belly: '#98a3aa', accent: '#535d63', dorsal: 0.0, paddle: true, iris: '#242220' },
  },
  {
    id: 'swordfish', name: 'Blue Swordfish', tag: 'Fastest Fish', icon: '🐟',
    canFly: false, canDiveUnderwater: true, canBurrow: false, speed: 17.4, jumpForce: 13.5, scale: 1.15,
    attackName: 'Rapier Bill Thrust', attackDesc: 'Lightning-fast sword-bill lunge that stuns enemies cleanly!', attackCooldown: 1.15,
    specialName: 'Marlin Hydro-Missile', specialDesc: 'Cuts through ocean water at blistering 60mph torpedo velocity!', specialCooldown: 4.0,
    summary: 'Metallic cobalt-blue ocean sprinter armed with a long razor sword bill.', accent: '#2474c4',
    model: { arch: 'fish', body: '#1f64b0', belly: '#d9ecfa', accent: '#0e3c73', bill: true, dorsal: 0.72, iris: '#d9efff' },
  },
  {
    id: 'clownfish', name: 'Coral Clownfish', tag: 'Reef Swimmer', icon: '🐠',
    canFly: false, canDiveUnderwater: true, canBurrow: false, speed: 14.2, jumpForce: 10.6, scale: 0.78,
    attackName: 'Anemone Sting Pop', attackDesc: 'Releases a sparkling sea-anemone bubble pop that startles foes!', attackCooldown: 1.2,
    specialName: 'Coral Zig-Zag Dart', specialDesc: 'Zips rapidly between vibrant coral reefs in dazzling orange stripes!', specialCooldown: 3.8,
    summary: 'Bright tangerine-orange reef fish with bold white-and-black banded stripes.', accent: '#ff7b24',
    model: { arch: 'fish', body: '#f56c18', belly: '#ff9a42', accent: '#ffffff', pattern: 'striped', dorsal: 0.38, compact: true, iris: '#1f1610' },
  },
  {
    id: 'electric_eel', name: 'Electric Eel', tag: 'Shock Swimmer', icon: '⚡',
    canFly: false, canDiveUnderwater: true, canBurrow: false, speed: 15.2, jumpForce: 9.8, scale: 1.16,
    attackName: 'High-Voltage Shock', attackDesc: 'Unleashes a crackling 360° electric arc that stuns all nearby foes!', attackCooldown: 1.45,
    specialName: 'Lightning Surge', specialDesc: 'Crackles through deep water with blazing bio-electric speed!', specialCooldown: 4.5,
    summary: 'Sleek dark-slate bio-electric sea serpent crackling with cyan lightning.', accent: '#36d6ff',
    model: { arch: 'eel', body: '#273540', belly: '#e38a3b', accent: '#4af0ff', iris: '#6ef7ff' },
  },
  {
    id: 'pufferfish', name: 'Spiky Pufferfish', tag: 'Spiny Swimmer', icon: '🐡',
    canFly: false, canDiveUnderwater: true, canBurrow: false, speed: 13.4, jumpForce: 9.8, scale: 0.92,
    attackName: 'Mega Spike Puff', attackDesc: 'Inflates into a spiky ocean sphere knocking back everyone nearby!', attackCooldown: 1.4,
    specialName: 'Spiny Bubble Bounce', specialDesc: 'Bounces swiftly through ocean currents in armored spiky form!', specialCooldown: 4.2,
    summary: 'Round golden-ochre pufferfish covered in protective 3D spines and fluttering fins.', accent: '#d9a93b',
    model: { arch: 'fish', body: '#c99b3e', belly: '#f2e8c9', accent: '#5e451b', puffer: true, pattern: 'spotted', iris: '#243542' },
  },
  {
    id: 'axolotl', name: 'Pink Axolotl', tag: 'Cute Aquatic', icon: '🦎',
    canFly: false, canDiveUnderwater: true, canBurrow: false, speed: 13.8, jumpForce: 9.6, scale: 0.88,
    attackName: 'Gill Splash Wave', attackDesc: 'Flutters its bright pink feathery gills to fire a healing splash ring!', attackCooldown: 1.3,
    specialName: 'Regen Swim Dash', specialDesc: 'Zips smoothly underwater with adorable smiling salamander grace!', specialCooldown: 4.2,
    summary: 'Rosy leucistic water salamander with bright magenta feathery gill fronds.', accent: '#ff8cb8',
    model: { arch: 'amphibian', body: '#f7c8d8', belly: '#ffe8f0', accent: '#e84384', gills: true, iris: '#1f161b' },
  },
  {
    id: 'giant_crab', name: 'Red King Crab', tag: 'Armored Crustacean', icon: '🦀',
    canFly: false, canDiveUnderwater: true, canBurrow: false, speed: 13.6, jumpForce: 9.2, scale: 1.06,
    attackName: 'Titanic Pincer Snap', attackDesc: 'Snaps twin massive armored claws for a heavy crunch stun!', attackCooldown: 1.35,
    specialName: 'Sideways Scuttle Dash', specialDesc: 'Scuttles at blazing sideways speed across the seabed!', specialCooldown: 4.0,
    summary: 'Crimson armored deep-sea king crab with giant articulated pincers and 6 legs.', accent: '#d43b2a',
    model: { arch: 'crustacean', body: '#c93824', belly: '#eb8b63', accent: '#7a1910', iris: '#111111' },
  },

  // --- 12 FLYING BIRDS & WINGED CREATURES (Hold Space to FLY!) ---
  {
    id: 'flamingo', name: 'Pink Flamingo', tag: 'Flying Bird', icon: '🦩',
    canFly: true, canDiveUnderwater: false, canBurrow: false, speed: 14.8, jumpForce: 11.0, scale: 1.12,
    attackName: 'Rose Wing Gust', attackDesc: 'Sweeps bright coral wings in a dazzling feather vortex!', attackCooldown: 1.4,
    specialName: 'Lagoon Sky Soar', specialDesc: 'Hold Space to FLY! Rockets skyward in radiant pink plumage!', specialCooldown: 4.5,
    summary: 'Graceful coral-pink wader with curved neck, dark-tipped beak, and broad wings.', accent: '#ff6fa5',
    model: { arch: 'bird', body: '#f576a8', wing: '#e34b85', accent: '#221c1e', longNeck: true, longLegs: true, iris: '#f2c94c' },
  },
  {
    id: 'toucan', name: 'Rainbow Toucan', tag: 'Tropical Flyer', icon: '🦜',
    canFly: true, canDiveUnderwater: false, canBurrow: false, speed: 15.0, jumpForce: 11.0, scale: 0.94,
    attackName: 'Giant Beak Clack', attackDesc: 'Swoops forward with a booming colorful beak snap!', attackCooldown: 1.3,
    specialName: 'Rainforest Glide', specialDesc: 'Hold Space to FLY! Glides swiftly through tropical canopies!', specialCooldown: 4.2,
    summary: 'Sleek jet-black rainforest bird with golden throat and oversized sunset-orange beak.', accent: '#ff8e1c',
    model: { arch: 'bird', body: '#1c1e24', wing: '#292d36', accent: '#ff7b14', chest: '#ffd230', bigBeak: true, iris: '#3aa8e8' },
  },
  {
    id: 'snowy_owl', name: 'Snowy Arctic Owl', tag: 'Arctic Flyer', icon: '🦉',
    canFly: true, canDiveUnderwater: false, canBurrow: false, speed: 15.2, jumpForce: 11.2, scale: 1.08,
    attackName: 'Blizzard Screech', attackDesc: 'Freezing snow-owl shriek ring that stuns pursuers cold!', attackCooldown: 1.5,
    specialName: 'Silent Snow Glide', specialDesc: 'Hold Space to FLY! Effortless snow-white flight across icy peaks!', specialCooldown: 4.8,
    summary: 'Pure white tundra owl flecked with slate bars and glowing amber eyes.', accent: '#e8f1f8',
    model: { arch: 'bird', body: '#eef3f7', wing: '#d8e3eb', accent: '#2c3238', pattern: 'spotted', iris: '#f5b824' },
  },
  {
    id: 'peacock', name: 'Royal Peacock', tag: 'Plumed Flyer', icon: '🦚',
    canFly: true, canDiveUnderwater: false, canBurrow: false, speed: 14.4, jumpForce: 11.4, scale: 1.12,
    attackName: 'Dazzle Tail Fan', attackDesc: 'Unfurls its iridescent emerald tail fan to blind & stun guards!', attackCooldown: 1.45,
    specialName: 'Emerald Sky Burst', specialDesc: 'Hold Space to FLY! Vaults aloft trailing shimmering turquoise feathers!', specialCooldown: 4.6,
    summary: 'Regal sapphire-blue bird crowned with a crest and radiant emerald tail fan.', accent: '#1aa69c',
    model: { arch: 'bird', body: '#15549e', wing: '#1c8c7e', accent: '#28d9a8', fanTail: true, crest: true, iris: '#241a10' },
  },
  {
    id: 'swan', name: 'Mute White Swan', tag: 'Graceful Flyer', icon: '🦢',
    canFly: true, canDiveUnderwater: false, canBurrow: false, speed: 15.0, jumpForce: 10.8, scale: 1.14,
    attackName: 'Thunder Wing Clap', attackDesc: 'Powerful white wing buffet that shoves enemies away!', attackCooldown: 1.4,
    specialName: 'Royal Lake Liftoff', specialDesc: 'Hold Space to FLY! Sweeps majestically over lakes and rooftops!', specialCooldown: 4.6,
    summary: 'Snow-white arched-neck waterfowl with bright orange bill and broad wings.', accent: '#f5f8fa',
    model: { arch: 'bird', body: '#f5f7fa', wing: '#e3eaf0', accent: '#eb6c1c', longNeck: true, iris: '#241e18' },
  },
  {
    id: 'pelican', name: 'Coastal Pelican', tag: 'Coastal Flyer', icon: '🐦',
    canFly: true, canDiveUnderwater: false, canBurrow: false, speed: 14.8, jumpForce: 10.6, scale: 1.16,
    attackName: 'Pouch Scoop Slam', attackDesc: 'Swoops low with its massive bill pouch to knock foes flying!', attackCooldown: 1.45,
    specialName: 'Sea Breeze Thermal', specialDesc: 'Hold Space to FLY! Rides ocean winds high above the coast!', specialCooldown: 4.5,
    summary: 'Creamy-white coastal glider with huge golden throat pouch and wide wingspan.', accent: '#e8b648',
    model: { arch: 'bird', body: '#edeae1', wing: '#8b949e', accent: '#f2b838', bigBeak: true, iris: '#2e4557' },
  },
  {
    id: 'albatross', name: 'Wandering Albatross', tag: 'Giant Glider', icon: '🕊️',
    canFly: true, canDiveUnderwater: false, canBurrow: false, speed: 16.4, jumpForce: 11.4, scale: 1.2,
    attackName: 'Gale Wing Sweep', attackDesc: 'Creates a wide ocean-wind gust that knocks guards off balance!', attackCooldown: 1.4,
    specialName: 'Jetstream Soar', specialDesc: 'Hold Space to FLY! Longest wingspan of any bird — crosses the 10x map fast!', specialCooldown: 4.2,
    summary: 'Colossal ocean-soaring seabird with dark-tipped ultra-wide wings.', accent: '#c9d8e6',
    model: { arch: 'bird', body: '#f2f5f7', wing: '#2c3540', accent: '#e6b873', wideWings: true, iris: '#24201c' },
  },
  {
    id: 'hawk', name: 'Red-Tailed Hawk', tag: 'Apex Raptor', icon: '🦅',
    canFly: true, canDiveUnderwater: false, canBurrow: false, speed: 16.0, jumpForce: 11.4, scale: 1.06,
    attackName: 'Crimson Dive Strike', attackDesc: 'Razor talon dive-bomb that stuns enemies instantly!', attackCooldown: 1.3,
    specialName: 'Canyon Thermal Dive', specialDesc: 'Hold Space to FLY! Spirals skyward and blasts forward at raptor speed!', specialCooldown: 4.3,
    summary: 'Sharp-eyed chestnut raptor with rust-red tail fan and golden hooked beak.', accent: '#a84724',
    model: { arch: 'bird', body: '#6e472b', wing: '#4f301a', accent: '#b83c20', chest: '#e8dcc8', iris: '#d99e26' },
  },
  {
    id: 'vulture', name: 'Andean Condor', tag: 'Giant Flyer', icon: '🦅',
    canFly: true, canDiveUnderwater: false, canBurrow: false, speed: 15.4, jumpForce: 11.2, scale: 1.26,
    attackName: 'Shadow Swoop Crash', attackDesc: 'Heavy giant-wing slam that stuns guards across a wide radius!', attackCooldown: 1.5,
    specialName: 'Mountain Updraft', specialDesc: 'Hold Space to FLY! Circles high over peaks with massive dark wings!', specialCooldown: 4.8,
    summary: 'Massive charcoal-black mountain condor with snowy neck ruff and giant wings.', accent: '#424952',
    model: { arch: 'bird', body: '#24272c', wing: '#383e47', accent: '#d96b6b', chest: '#f0f2f5', wideWings: true, iris: '#b84224' },
  },
  {
    id: 'kingfisher', name: 'Azure Kingfisher', tag: 'Dart Flyer', icon: '🐦',
    canFly: true, canDiveUnderwater: false, canBurrow: false, speed: 16.2, jumpForce: 11.4, scale: 0.82,
    attackName: 'Sapphire Dart Strike', attackDesc: 'Shoots forward like a bright blue arrow stunning foes!', attackCooldown: 1.15,
    specialName: 'River Flash Zip', specialDesc: 'Hold Space to FLY! Electric-blue turbo burst through the skies!', specialCooldown: 3.8,
    summary: 'Jewel-like turquoise-and-amber river bird with spear beak and dazzling speed.', accent: '#12a8d9',
    model: { arch: 'bird', body: '#1298cc', wing: '#0b6d9c', accent: '#1f2326', chest: '#eb7d24', iris: '#1f1812' },
  },
  {
    id: 'phoenix', name: 'Golden Phoenix', tag: 'Mythic Flyer', icon: '🔥',
    canFly: true, canDiveUnderwater: false, canBurrow: false, speed: 16.8, jumpForce: 12.2, scale: 1.22,
    attackName: 'Solar Feather Nova', attackDesc: 'Erupts in a blazing golden flame ring that stuns everyone nearby!', attackCooldown: 1.4,
    specialName: 'Sunfire Ascent', specialDesc: 'Hold Space to FLY! Blasts skyward in radiant fiery plumage!', specialCooldown: 4.5,
    summary: 'Immortal golden-crimson firebird with glowing solar crest and blazing wings.', accent: '#ff7b1c',
    model: { arch: 'bird', body: '#e63c1c', wing: '#ffae24', accent: '#ffe866', crest: true, fanTail: true, glow: true, iris: '#fff066' },
  },
  {
    id: 'griffin', name: 'Sky Griffin', tag: 'Mythic Flyer', icon: '🦅',
    canFly: true, canDiveUnderwater: false, canBurrow: false, speed: 16.4, jumpForce: 12.4, scale: 1.28,
    attackName: 'Royal Talon Swipe', attackDesc: 'Combines eagle talons and lion roar in a fierce shockwave!', attackCooldown: 1.45,
    specialName: 'Golden Gale Charge', specialDesc: 'Hold Space to FLY! Four-legged lion body with soaring golden eagle wings!', specialCooldown: 4.8,
    summary: 'Legendary winged guardian — golden lion body, eagle head, and soaring wings.', accent: '#d99e30',
    model: { arch: 'winged_quad', body: '#c98e38', wing: '#6e4520', accent: '#f5e4bc', iris: '#f2b824' },
  },

  // --- 22 REALISTIC LAND ANIMALS (Can Burrow; Land Mammals & Reptiles!) ---
  {
    id: 'gorilla', name: 'Silverback Gorilla', tag: 'Jungle Titan', icon: '🦍',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 13.8, jumpForce: 11.4, scale: 1.34,
    attackName: 'Chest-Beat Quake', attackDesc: 'Drums its massive chest and slams both fists for a huge stun wave!', attackCooldown: 1.6,
    specialName: 'Silverback Charge', specialDesc: 'Unstoppable muscular knuckle-run that smashes straight past guards!', specialCooldown: 5.2,
    summary: 'Powerful jet-black mountain gorilla with shimmering silver saddle and broad shoulders.', accent: '#4d565e',
    model: { arch: 'primate', body: '#1f2226', belly: '#363b42', accent: '#b8c0c7', silverback: true, iris: '#4a2e14' },
  },
  {
    id: 'rhino', name: 'Black Rhinoceros', tag: 'Armored Tank', icon: '🦏',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 14.2, jumpForce: 9.2, scale: 1.46,
    attackName: 'Twin Horn Ram', attackDesc: 'Lowers its armored twin horns to launch enemies sky-high!', attackCooldown: 1.65,
    specialName: 'Juggernaut Stampede', specialDesc: 'Armored gray bulldozer blitz that bowls through every obstacle!', specialCooldown: 5.5,
    summary: 'Heavy slate-gray armored savanna titan with twin curved keratin horns.', accent: '#6d757d',
    model: { arch: 'quadruped', body: '#666d73', belly: '#52585e', accent: '#d8d0be', rhinoHorn: true, heavy: true, iris: '#2a221c' },
  },
  {
    id: 'hippo', name: 'River Hippo', tag: 'Heavy Chomp', icon: '🦛',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 13.0, jumpForce: 9.0, scale: 1.44,
    attackName: 'Colossal Jaw Chomp', attackDesc: 'Massive wide-jaw crunch & ground stomp that stuns everyone nearby!', attackCooldown: 1.65,
    specialName: 'Hippo Barrel Blitz', specialDesc: 'Surprisingly fast heavyweight barrel charge!', specialCooldown: 5.4,
    summary: 'Round plum-gray savanna heavyweight with wide snout and ivory tusk teeth.', accent: '#7c6e78',
    model: { arch: 'quadruped', body: '#756873', belly: '#9e8b96', accent: '#f5efe0', wideSnout: true, heavy: true, iris: '#382a24' },
  },
  {
    id: 'snow_leopard', name: 'Snow Leopard', tag: 'Alpine Ghost', icon: '🐆',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 15.8, jumpForce: 14.2, scale: 1.18,
    attackName: 'Frost Phantom Pounce', attackDesc: 'Silent high-altitude leap strike that stuns foes cold!', attackCooldown: 1.3,
    specialName: 'Himalayan Super-Leap', specialDesc: 'Vaults colossal vertical distances with its long fluffy snow tail!', specialCooldown: 4.5,
    summary: 'Smoky-white rosette-spotted mountain ghost with plush balancing tail.', accent: '#b8c9d6',
    model: { arch: 'quadruped', body: '#cfd6db', belly: '#eef2f5', accent: '#3d454d', pattern: 'spotted', longTail: true, catEars: true, iris: '#6ec4a8' },
  },
  {
    id: 'jaguar', name: 'Black Panther', tag: 'Stealth Apex', icon: '🐆',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 16.0, jumpForce: 13.4, scale: 1.2,
    attackName: 'Midnight Claw Rend', attackDesc: 'Razor-sharp shadow lunge with devastating bite stun!', attackCooldown: 1.3,
    specialName: 'Shadow Jungle Blitz', specialDesc: 'Sleek obsidian-black big cat sprint with emerald eyes glowing in the dark!', specialCooldown: 4.6,
    summary: 'Glossy midnight-black melanistic jaguar with fierce emerald eyes and silent power.', accent: '#283038',
    model: { arch: 'quadruped', body: '#1a1d21', belly: '#262b30', accent: '#121417', longTail: true, catEars: true, iris: '#4ae878' },
  },
  {
    id: 'lynx', name: 'Eurasian Lynx', tag: 'Forest Stalker', icon: '🐱',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 15.2, jumpForce: 13.2, scale: 1.04,
    attackName: 'Tufted Ear Pounce', attackDesc: 'Lightning spring-pounce with snowshoe paw swipe!', attackCooldown: 1.25,
    specialName: 'Boreal Snow Vault', specialDesc: 'Bounds effortlessly over deep snowbanks and woodland fences!', specialCooldown: 4.4,
    summary: 'Tawny spotted forest wildcat with black ear tufts, cheek ruff, and bobtail.', accent: '#b88f64',
    model: { arch: 'quadruped', body: '#b88d63', belly: '#ede2d3', accent: '#3b2c1e', pattern: 'spotted', catEars: true, bobTail: true, iris: '#d9b538' },
  },
  {
    id: 'hyena', name: 'Spotted Hyena', tag: 'Pack Crusher', icon: '🐺',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 15.0, jumpForce: 11.0, scale: 1.15,
    attackName: 'Cackle Bone-Crunch', attackDesc: 'Eerie laughing shockwave + fierce jaw snap!', attackCooldown: 1.35,
    specialName: 'Savanna Endurance Run', specialDesc: 'Relentless high-stamina savanna sprint that wears down guards!', specialCooldown: 4.8,
    summary: 'Spotted sandy-tan savanna powerhouse with sloped shoulders and bold round ears.', accent: '#b8945e',
    model: { arch: 'quadruped', body: '#b5925b', belly: '#d9c298', accent: '#3b2c1a', pattern: 'spotted', roundEars: true, iris: '#382514' },
  },
  {
    id: 'arctic_fox', name: 'White Arctic Fox', tag: 'Snow Trickster', icon: '🦊',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 15.0, jumpForce: 11.8, scale: 0.96,
    attackName: 'Snowdrift Dive Snap', attackDesc: 'Leaps up and dives nose-first sending a frosty shockwave!', attackCooldown: 1.25,
    specialName: 'Blizzard Blur Dash', specialDesc: 'Zips across snowdrifts leaving swirling ice sparkles behind!', specialCooldown: 4.2,
    summary: 'Fluffy pure-white winter fox with plush cloud-like tail and nimble paws.', accent: '#e6f0f7',
    model: { arch: 'quadruped', body: '#f0f5f8', belly: '#ffffff', accent: '#cfdbe3', longTail: true, foxEars: true, iris: '#7aa8c9' },
  },
  {
    id: 'moose', name: 'Giant Forest Moose', tag: 'Antler Giant', icon: '🫎',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 14.6, jumpForce: 11.6, scale: 1.44,
    attackName: 'Palmate Antler Sweep', attackDesc: 'Sweeps colossal wide antlers knocking back every guard in front!', attackCooldown: 1.6,
    specialName: 'Taiga Freight Train', specialDesc: 'Charges through dense timber at unstoppable towering speed!', specialCooldown: 5.2,
    summary: 'Towering dark-mahogany boreal giant crowned with broad sculpted palmate antlers.', accent: '#5c3c24',
    model: { arch: 'quadruped', body: '#4a301d', belly: '#6e4c32', accent: '#d9c7a3', antlers: true, tallLegs: true, iris: '#2b1b10' },
  },
  {
    id: 'bison', name: 'American Bison', tag: 'Plains Bulldozer', icon: '🦬',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 14.4, jumpForce: 10.0, scale: 1.42,
    attackName: 'Prairie Horn Slam', attackDesc: 'Shaggy-maned headbutt that creates an earth-rattling quake!', attackCooldown: 1.6,
    specialName: 'Thunder Herd Stampede', specialDesc: 'Blasts across the prairies like a thundering locomotive!', specialCooldown: 5.2,
    summary: 'Massive shaggy-shouldered dark-brown prairie buffalo with curved black horns.', accent: '#5e3c22',
    model: { arch: 'quadruped', body: '#593920', belly: '#382212', accent: '#241c18', horns: true, shaggy: true, heavy: true, iris: '#2b1b10' },
  },
  {
    id: 'camel', name: 'Desert Camel', tag: 'Dune Runner', icon: '🐪',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 14.8, jumpForce: 10.6, scale: 1.32,
    attackName: 'Sandstorm Spit Blast', attackDesc: 'Launches a shocking desert blast + heavy hoof kick!', attackCooldown: 1.4,
    specialName: 'Oasis Mirage Gallop', specialDesc: 'Races effortlessly across the Golden Desert with tireless speed!', specialCooldown: 4.8,
    summary: 'Sandy-gold desert ship with twin sculpted humps, curved neck, and long stride.', accent: '#d4a662',
    model: { arch: 'quadruped', body: '#cfa05c', belly: '#e8cfa0', accent: '#9e7036', humps: 2, tallLegs: true, iris: '#3d2814' },
  },
  {
    id: 'koala', name: 'Eucalyptus Koala', tag: 'Fluffy Climber', icon: '🐨',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 12.2, jumpForce: 11.4, scale: 0.92,
    attackName: 'Fluffy Bear Hug Slam', attackDesc: 'Springs onto foes with a surprisingly fierce eucalyptus claw swipe!', attackCooldown: 1.4,
    specialName: 'Gumtree Spring Bounce', specialDesc: 'Bounces joyfully over fences and trees with big fluffy ears!', specialCooldown: 4.4,
    summary: 'Plush silver-gray Australian marsupial with oversized velvety ears and black nose.', accent: '#9aa4ad',
    model: { arch: 'primate', body: '#8e979e', belly: '#e6eaed', accent: '#222022', koalaEars: true, iris: '#241c18' },
  },
  {
    id: 'sloth', name: 'Three-Toed Sloth', tag: 'Chill Climber', icon: '🦥',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 11.4, jumpForce: 9.8, scale: 0.98,
    attackName: 'Triple Claw Sweep', attackDesc: 'Delivers a calm, shockingly strong long-claw knockback!', attackCooldown: 1.5,
    specialName: 'Turbo Sloth Zoomies', specialDesc: 'Breaks all physics with a hilarious sudden burst of turbo speed!', specialCooldown: 4.6,
    summary: 'Smiling shaggy-brown canopy dweller with bandit eye mask and curved claws.', accent: '#8c755e',
    model: { arch: 'primate', body: '#806a54', belly: '#c4b199', accent: '#3d2e20', iris: '#2b1e14' },
  },
  {
    id: 'raccoon', name: 'Bandit Raccoon', tag: 'Street Trickster', icon: '🦝',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 14.2, jumpForce: 11.6, scale: 0.96,
    attackName: 'Trash-Bandit Swipe', attackDesc: 'Crafty double paw swipe that steals attention & stuns guards!', attackCooldown: 1.25,
    specialName: 'Alleyway Heist Dash', specialDesc: 'Sprints through streets & alleys with mischievous striped-tail agility!', specialCooldown: 4.2,
    summary: 'Clever charcoal-masked neighborhood rascal with bushy black-and-gray ringed tail.', accent: '#6d757d',
    model: { arch: 'quadruped', body: '#787e85', belly: '#b5bbc2', accent: '#1e2124', pattern: 'ringed', longTail: true, foxEars: true, iris: '#241a12' },
  },
  {
    id: 'skunk', name: 'Striped Skunk', tag: 'Stink Defender', icon: '🦨',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 13.4, jumpForce: 10.2, scale: 0.92,
    attackName: 'Mega Stink Cloud', attackDesc: 'Blasts a giant green 360° stink wave that sends all enemies gagging!', attackCooldown: 1.5,
    specialName: 'Plume Tail Sprint', specialDesc: 'Raises its fluffy striped tail and zips away while foes cough!', specialCooldown: 4.6,
    summary: 'Glossy jet-black woodland critter with bold twin white stripes and fluffy tail.', accent: '#36c968',
    model: { arch: 'quadruped', body: '#1c1e21', belly: '#2d3036', accent: '#f5f7fa', pattern: 'striped', longTail: true, roundEars: true, iris: '#1f1814' },
  },
  {
    id: 'badger', name: 'Honey Badger', tag: 'Fearless Brawler', icon: '🦡',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 14.2, jumpForce: 10.8, scale: 0.98,
    attackName: 'Fearless Fury Mauling', attackDesc: 'Zero-fear spinning claw frenzy that stuns even the toughest guards!', attackCooldown: 1.2,
    specialName: 'Honey Badger Don\'t Care', specialDesc: 'Unstoppable fearless rush that shrugs off danger and blasts forward!', specialCooldown: 4.2,
    summary: 'Silver-mantled black brawler famous for fearless attitude and heavy digging claws.', accent: '#c9cfd6',
    model: { arch: 'quadruped', body: '#1e2124', belly: '#15171a', accent: '#dce2e8', mantle: true, roundEars: true, iris: '#241c14' },
  },
  {
    id: 'capybara', name: 'Chill Capybara', tag: 'Ultimate Friend', icon: '🦫',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 13.4, jumpForce: 10.4, scale: 1.08,
    attackName: 'Zen Vibe Pulse', attackDesc: 'Emits an irresistibly chill aura that pacifies & stuns chasing guards!', attackCooldown: 1.4,
    specialName: 'Pull-Up Chill Cruise', specialDesc: 'Cruises calmly at turbo speed with an orange balanced on its head!', specialCooldown: 4.4,
    summary: 'World\'s largest and chillest rodent — warm chestnut coat with a cute tangerine hat.', accent: '#9c6c42',
    model: { arch: 'quadruped', body: '#8f623c', belly: '#b58860', accent: '#ff8c1c', orangeHat: true, bobTail: true, roundEars: true, iris: '#261b12' },
  },
  {
    id: 'meerkat', name: 'Desert Meerkat', tag: 'Tunnel Scout', icon: '🐾',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 15.2, jumpForce: 11.8, scale: 0.84,
    attackName: 'Sentry Bark & Scratch', attackDesc: 'Stands tall on hind legs to rally a stunning desert bark wave!', attackCooldown: 1.2,
    specialName: 'Kalahari Tunnel Dash', specialDesc: 'Ultra-nimble desert sprinter and master underground burrower!', specialCooldown: 3.9,
    summary: 'Slender sandy-cream desert lookout with dark eye rings and alert upright posture.', accent: '#d9b584',
    model: { arch: 'quadruped', body: '#cfa876', belly: '#edd5b2', accent: '#3d2c1e', longTail: true, roundEars: true, iris: '#1f1610' },
  },
  {
    id: 'armadillo', name: 'Armored Armadillo', tag: 'Rolling Tank', icon: '🦔',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 14.0, jumpForce: 10.2, scale: 0.94,
    attackName: 'Plated Shell Bash', attackDesc: 'Slams its banded armor shell into pursuers with metallic impact!', attackCooldown: 1.35,
    specialName: 'Armored Bowling Roll', specialDesc: 'Curls into a tough rolling armored ball that bowls guards over!', specialCooldown: 4.3,
    summary: 'Banded bronze-gray armored desert digger with pointed snout and plated tail.', accent: '#8f7e6e',
    model: { arch: 'quadruped', body: '#8a7a6a', belly: '#b5a28f', accent: '#54483d', shell: true, foxEars: true, iris: '#261e18' },
  },
  {
    id: 'komodo', name: 'Komodo Dragon', tag: 'Giant Lizard', icon: '🦎',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 14.2, jumpForce: 10.0, scale: 1.28,
    attackName: 'Venom Tail Whip', attackDesc: 'Crushing heavy reptile tail whip & bite that stuns enemies long!', attackCooldown: 1.45,
    specialName: 'Island Apex Rampage', specialDesc: 'Ancient scaly titan charging with forked tongue flicking!', specialCooldown: 4.8,
    summary: 'Armored olive-bronze island monitor lizard with muscular legs and whip tail.', accent: '#5d6b47',
    model: { arch: 'lizard', body: '#5a6345', belly: '#8a8e6e', accent: '#3b422d', crest: true, iris: '#d99e26' },
  },
  {
    id: 'chameleon', name: 'Jungle Chameleon', tag: 'Color Ninja', icon: '🦎',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 13.8, jumpForce: 11.4, scale: 0.92,
    attackName: 'Whip Tongue Lash', attackDesc: 'Fires its lightning-fast sticky tongue forward to stun foes from afar!', attackCooldown: 1.25,
    specialName: 'Rainbow Camo Cloak', specialDesc: 'Blends into shimmering jungle emerald while dashing silently past guards!', specialCooldown: 4.5,
    summary: 'Vibrant emerald-and-turquoise lizard with casque helmet, turret eyes, and curled tail.', accent: '#28d474',
    model: { arch: 'lizard', body: '#26bf68', belly: '#75f2a8', accent: '#12a8cc', crest: true, curledTail: true, iris: '#ffe042' },
  },
  {
    id: 'ostrich', name: 'Savanna Ostrich', tag: 'Giant Sprinter', icon: '🐦',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 17.2, jumpForce: 12.8, scale: 1.32,
    attackName: 'Thunder Stride Kick', attackDesc: 'Delivers a blistering forward karate-kick that launches guards!', attackCooldown: 1.3,
    specialName: 'Highway Feather Dash', specialDesc: 'Blazes across the 10x map on towering legs at 45mph highway speed!', specialCooldown: 4.2,
    summary: 'Towering black-and-white flightless savanna sprinter with tall neck and plumed wings.', accent: '#e0d8cc',
    model: { arch: 'bird', body: '#1f2226', wing: '#f2f5f7', accent: '#d9968c', longNeck: true, longLegs: true, iris: '#4a2e16' },
  },
];

for (const extra of EXTRA_50_SPECS) {
  ANIMALS.push(extra);
}

// 50 MORE PLAYABLE REALISTIC 3D CHARACTERS (87 -> 137 TOTAL PLAYABLE 3D ANIMALS!)
const EXTRA_50_WAVE2_SPECS = [
  // === 10 CUTE RODENTS, HAMSTER KIN & SMALL LAND BURROWERS ===
  {
    id: 'dwarf_hamster', name: 'Roborovski Dwarf Hamster', tag: 'Tiny Turbo Hamster', icon: '🐹',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 12.8, jumpForce: 10.6, scale: 0.72,
    attackName: 'Cheek-Pouch Seed Burst', attackDesc: 'Blasts sunflower seeds in a shockwave knocking guards back!', attackCooldown: 1.15,
    specialName: 'Hamster Wheel Hyper-Roll', specialDesc: 'Blurs forward at tiny lightning speed across floors and tunnels!', specialCooldown: 3.6,
    summary: 'Ultra-fluffy sandy-cream dwarf hamster with white eyebrows, tiny pink paws, and turbo pounce.', accent: '#f5cfa0',
    model: { arch: 'quadruped', body: '#d9b48a', belly: '#fff7eb', accent: '#f5e6d3', iris: '#1f1814' },
  },
  {
    id: 'guinea_pig', name: 'Tricolor Guinea Pig', tag: 'Cozy Burrower', icon: '🐹',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 11.2, jumpForce: 9.2, scale: 0.85,
    attackName: 'Wheek Sonic Squeak', attackDesc: 'Releases an adorable high-pitched squeak wave that dazes pursuers!', attackCooldown: 1.25,
    specialName: 'Popcorn Joy Hop', specialDesc: 'Bounces wildly in a joyful popcorn sprint bursting past obstacles!', specialCooldown: 4.0,
    summary: 'Plump calico orange-white-and-chocolate guinea pig with floppy velvet ears.', accent: '#e38c44',
    model: { arch: 'quadruped', body: '#cf7a38', belly: '#f7f2ea', accent: '#4a3022', mantle: true, iris: '#241812' },
  },
  {
    id: 'chinchilla', name: 'Velvet Chinchilla', tag: 'Cloud Jumper', icon: '🐭',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 13.0, jumpForce: 12.4, scale: 0.84,
    attackName: 'Dust-Bath Cloud', attackDesc: 'Kicks up a shimmering volcanic dust cloud that blinds nearby guards!', attackCooldown: 1.3,
    specialName: 'Andean Spring Leap', specialDesc: 'Ricochets sky-high with plush silver-grey agility!', specialCooldown: 4.0,
    summary: 'Soft blue-grey Andean chinchilla with oversized round velvet ears and plumed tail.', accent: '#b8c0cc',
    model: { arch: 'quadruped', body: '#9fa8b5', belly: '#eef2f7', accent: '#6d7580', foxEars: true, bushyTail: true, iris: '#1c181a' },
  },
  {
    id: 'ferret', name: 'Black-Footed Ferret', tag: 'Tunnel Noodle', icon: '🦡',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 14.2, jumpForce: 10.4, scale: 0.9,
    attackName: 'Weasel War-Dance', attackDesc: 'Darts in a zigzag whirlwind nipping and tripping pursuers!', attackCooldown: 1.15,
    specialName: 'Slinky Tube Dash', specialDesc: 'Squeezes low and shoots through narrow spaces at blistering pace!', specialCooldown: 3.8,
    summary: 'Long slender cream-and-sable ferret with black bandit mask and nimble dark paws.', accent: '#d9c29e',
    model: { arch: 'quadruped', body: '#dfd0b4', belly: '#f5ede0', accent: '#2b241f', mask: true, iris: '#241b16' },
  },
  {
    id: 'chipmunk', name: 'Eastern Chipmunk', tag: 'Striped Dasher', icon: '🐿️',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 14.4, jumpForce: 11.4, scale: 0.78,
    attackName: 'Acorn Rapid-Fire', attackDesc: 'Pitches stored acorns out of stuffed cheeks to bonk guards!', attackCooldown: 1.1,
    specialName: 'Zippy Stripe Sprint', specialDesc: 'Zips up logs and across meadows faster than the eye can follow!', specialCooldown: 3.5,
    summary: 'Energetic russet-brown chipmunk with bold dark racing stripes and fluffy tail.', accent: '#c77a3c',
    model: { arch: 'quadruped', body: '#b86e35', belly: '#f2e4ce', accent: '#3d2415', stripes: true, bushyTail: true, iris: '#261810' },
  },
  {
    id: 'porcupine', name: 'Crested Porcupine', tag: 'Quill Fortress', icon: '🦔',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 11.0, jumpForce: 8.8, scale: 1.02,
    attackName: 'Quill Rattle Nova', attackDesc: 'Fluffs out razor-sharp black-and-white quills stunning all nearby foes!', attackCooldown: 1.45,
    specialName: 'Spiky Armor Charge', specialDesc: 'Brushes past pursuers protected by a bristling shield of quills!', specialCooldown: 4.8,
    summary: 'Stout bristled porcupine with dramatic black-and-white quills and shuffling gait.', accent: '#e0dcd5',
    model: { arch: 'quadruped', body: '#36322f', belly: '#59524c', accent: '#f0ece4', shaggy: true, stripes: true, iris: '#2b1e16' },
  },
  {
    id: 'beaver', name: 'North American Beaver', tag: 'River Builder', icon: '🦫',
    canFly: false, canDiveUnderwater: true, canBurrow: true, speed: 11.4, jumpForce: 8.8, scale: 1.04,
    attackName: 'Paddle-Tail Slap', attackDesc: 'Slams its flat leathery tail with a booming shockwave!', attackCooldown: 1.35,
    specialName: 'Timber Dam Surge', specialDesc: 'Plows through water and timber with unstoppable chomping momentum!', specialCooldown: 4.5,
    summary: 'Sturdy chestnut-brown river beaver with buck teeth and wide flat paddle tail.', accent: '#8c5a32',
    model: { arch: 'quadruped', body: '#6e4526', belly: '#9c6e49', accent: '#2e241d', heavy: true, iris: '#261910' },
  },
  {
    id: 'marmot', name: 'Alpine Marmot', tag: 'Mountain Whistler', icon: '🐿️',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 11.6, jumpForce: 9.6, scale: 0.96,
    attackName: 'Alpine Whistle Blast', attackDesc: 'Lets out an echoing mountain shriek that startles guards!', attackCooldown: 1.3,
    specialName: 'Boulder Burrow Dash', specialDesc: 'Scampers swiftly across snow ridges and rocky outcrops!', specialCooldown: 4.2,
    summary: 'Stocky tawny-brown mountain marmot with round ears and thick winter coat.', accent: '#a8845c',
    model: { arch: 'quadruped', body: '#947452', belly: '#d6c1a3', accent: '#4f3b28', bushyTail: true, iris: '#291d14' },
  },
  {
    id: 'quokka', name: 'Smiling Quokka', tag: 'Happy Hopper', icon: '🦘',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 13.0, jumpForce: 11.8, scale: 0.88,
    attackName: 'Cheerful Bounce Kick', attackDesc: 'Hops forward with a playful double-kick that knocks foes back!', attackCooldown: 1.2,
    specialName: 'Island Hop Streak', specialDesc: 'Springs joyfully across beaches and islands in big bouncy bounds!', specialCooldown: 3.9,
    summary: 'Always-smiling warm brown Australian marsupial with round ears and springy legs.', accent: '#b88b62',
    model: { arch: 'quadruped', body: '#9c7450', belly: '#dbc3a6', accent: '#5c432c', iris: '#1f1610' },
  },

  // === 12 BIG MAMMALS & WILD PREDATORS ===
  {
    id: 'wolverine', name: 'Fierce Wolverine', tag: 'Snow Brawler', icon: '🦡',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 13.8, jumpForce: 10.2, scale: 1.08,
    attackName: 'Frost Claw Frenzy', attackDesc: 'Unleashes a fearless double-claw swipe that sends guards tumbling!', attackCooldown: 1.2,
    specialName: 'Tundra Berserk Sprint', specialDesc: 'Charges through deep snow and barriers with unstoppable grit!', specialCooldown: 4.4,
    summary: 'Muscular dark-chocolate snow predator with golden flank stripe and thick claws.', accent: '#a87c44',
    model: { arch: 'quadruped', body: '#36261d', belly: '#594030', accent: '#c99c58', shaggy: true, mantle: true, iris: '#4a2b14' },
  },
  {
    id: 'tasmanian_devil', name: 'Tasmanian Devil', tag: 'Whirlwind Chomper', icon: '🐾',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 13.4, jumpForce: 10.0, scale: 0.96,
    attackName: 'Tornado Spin Bite', attackDesc: 'Spins in a furious black-furred whirlwind dazing nearby hunters!', attackCooldown: 1.25,
    specialName: 'Screeching Rampage', specialDesc: 'Screeches loudly and bolts forward with fierce marsupial speed!', specialCooldown: 4.2,
    summary: 'Stocky jet-black Tasmanian marsupial with white chest blaze and mighty jaws.', accent: '#3d3938',
    model: { arch: 'quadruped', body: '#1f1d1d', belly: '#e8e4de', accent: '#8f4444', wideSnout: true, iris: '#451c16' },
  },
  {
    id: 'fennec_fox', name: 'Fennec Fox', tag: 'Giant-Ear Sprinter', icon: '🦊',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 15.0, jumpForce: 11.6, scale: 0.82,
    attackName: 'Sand-Kick Flip', attackDesc: 'Flips golden desert sand into guards\' eyes with nimble paws!', attackCooldown: 1.15,
    specialName: 'Dune Mirage Dash', specialDesc: 'Glides almost weightlessly over dunes with oversized radar ears!', specialCooldown: 3.6,
    summary: 'Tiny cream-colored desert fox with huge triangular ears and fluffy cream tail.', accent: '#f2d9b1',
    model: { arch: 'quadruped', body: '#ebd3ac', belly: '#fff7e8', accent: '#c79b6b', foxEars: true, bushyTail: true, iris: '#2e1d12' },
  },
  {
    id: 'silver_fox', name: 'Silver Fox', tag: 'Moonlit Stalker', icon: '🦊',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 15.4, jumpForce: 11.8, scale: 1.0,
    attackName: 'Silver Fang Snap', attackDesc: 'Lunges with frost-tipped speed to stun pursuing humans!', attackCooldown: 1.18,
    specialName: 'Shadow Frost Cloak', specialDesc: 'Slips past spotlights and guards in shimmering midnight stealth!', specialCooldown: 4.2,
    summary: 'Rare jet-black and silver-frosted fox with snowy tail tip and piercing amber eyes.', accent: '#c4cdd9',
    model: { arch: 'quadruped', body: '#2a2e36', belly: '#b8c2cf', accent: '#eef3f8', foxEars: true, bushyTail: true, iris: '#f2b830' },
  },
  {
    id: 'caracal', name: 'Desert Caracal', tag: 'Sky-Leap Lynx', icon: '🐱',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 15.8, jumpForce: 14.2, scale: 1.06,
    attackName: 'Tuft-Ear Aerial Swipe', attackDesc: 'Leaps high and slashes downward with razor desert claws!', attackCooldown: 1.15,
    specialName: '10-Foot Vertical Vault', specialDesc: 'Springs straight over zoo fences and walls in a single athletic leap!', specialCooldown: 4.0,
    summary: 'Sleek cinnamon-red desert wildcat with dramatic black-tufted ears and explosive jump.', accent: '#cf8253',
    model: { arch: 'quadruped', body: '#c4794b', belly: '#f0dbc4', accent: '#1f1c1a', catEars: true, longTail: true, iris: '#e8b838' },
  },
  {
    id: 'ocelot', name: 'Jungle Ocelot', tag: 'Rosette Prowler', icon: '🐆',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 15.6, jumpForce: 12.6, scale: 1.02,
    attackName: 'Rainforest Claw Slash', attackDesc: 'Strikes swiftly from the foliage with spotted jungle grace!', attackCooldown: 1.15,
    specialName: 'Canopy Prowl Stealth', specialDesc: 'Glides silently through trees and bushes invisible to patrols!', specialCooldown: 4.2,
    summary: 'Slender golden rainforest wildcat patterned in dark chain rosettes.', accent: '#e0a958',
    model: { arch: 'quadruped', body: '#d99e4c', belly: '#f5e4c8', accent: '#362417', catEars: true, spots: true, longTail: true, iris: '#c99322' },
  },
  {
    id: 'panther', name: 'Black Panther', tag: 'Midnight Apex', icon: '🐆',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 16.4, jumpForce: 13.4, scale: 1.24,
    attackName: 'Obsidian Mauling Swipe', attackDesc: 'Cleaves through obstacles and knocks guards flying in the dark!', attackCooldown: 1.2,
    specialName: 'Shadow Stalk Surge', specialDesc: 'Turns nearly invisible at night while sprinting at apex feline speed!', specialCooldown: 4.4,
    summary: 'Sleek glossy-black melanistic big cat with glowing emerald eyes and muscular build.', accent: '#485263',
    model: { arch: 'quadruped', body: '#191b20', belly: '#252930', accent: '#101216', catEars: true, longTail: true, iris: '#45e87a' },
  },
  {
    id: 'leopard', name: 'African Leopard', tag: 'Tree-Climbing Cat', icon: '🐆',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 16.2, jumpForce: 13.2, scale: 1.22,
    attackName: 'Savanna Ambush Bite', attackDesc: 'Pounces with classic leopard precision to stun enemies!', attackCooldown: 1.2,
    specialName: 'Acacia Sprint Burst', specialDesc: 'Surges forward at blistering savanna speed with high vaulting power!', specialCooldown: 4.2,
    summary: 'Powerful golden big cat covered in crisp dark rosettes with long balancing tail.', accent: '#e8b654',
    model: { arch: 'quadruped', body: '#dea945', belly: '#f5e6c8', accent: '#2b1e14', catEars: true, spots: true, longTail: true, iris: '#7ad45a' },
  },
  {
    id: 'coyote', name: 'Prairie Coyote', tag: 'Canyon Trickster', icon: '🐺',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 15.6, jumpForce: 11.4, scale: 1.06,
    attackName: 'Yip-Howl Bite', attackDesc: 'Snaps swiftly while letting out an echoing canyon yip!', attackCooldown: 1.2,
    specialName: 'Roadrunner Chase Dash', specialDesc: 'Hits high-speed canyon stride across desert and city streets!', specialCooldown: 3.9,
    summary: 'Lean sandy-grey wild canine with pointed ears, slender muzzle, and black-tipped tail.', accent: '#c4ab89',
    model: { arch: 'quadruped', body: '#b39a79', belly: '#ede3d1', accent: '#4f4236', foxEars: true, bushyTail: true, iris: '#e0a928' },
  },
  {
    id: 'dingo', name: 'Outback Dingo', tag: 'Golden Wild Dog', icon: '🐕',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 15.4, jumpForce: 11.4, scale: 1.08,
    attackName: 'Outback Pack Snap', attackDesc: 'Delivers a sharp lunging snap that sends pursuers stumbling!', attackCooldown: 1.2,
    specialName: 'Red-Sand Sprint', specialDesc: 'Streaks across red desert sand with tireless outback stamina!', specialCooldown: 4.0,
    summary: 'Athletic golden-ginger Australian wild dog with upright ears and white socks.', accent: '#e09e48',
    model: { arch: 'quadruped', body: '#d4903b', belly: '#f5e5cc', accent: '#f7f2e8', foxEars: true, bushyTail: true, iris: '#6b421a' },
  },
  {
    id: 'kodiak_grizzly', name: 'Kodiak Grizzly', tag: 'Titan Bruin', icon: '🐻',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 13.0, jumpForce: 9.8, scale: 1.48,
    attackName: 'Seismic Grizzly Maul', attackDesc: 'Smashes the ground with titanic claws sending shockwaves outward!', attackCooldown: 1.5,
    specialName: 'Mountain Roar Charge', specialDesc: 'Thunders forward scattering guards and smashing barricades!', specialCooldown: 5.0,
    summary: 'Enormous shaggy silver-tipped Kodiak brown bear with mighty shoulder hump.', accent: '#7d5638',
    model: { arch: 'quadruped', body: '#5c3c24', belly: '#825b3d', accent: '#a8896c', heavy: true, shaggy: true, wideSnout: true, iris: '#382210' },
  },
  {
    id: 'sun_bear', name: 'Malayan Sun Bear', tag: 'Honey Climber', icon: '🐻',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 13.2, jumpForce: 10.6, scale: 1.12,
    attackName: 'Golden Crescent Swipe', attackDesc: 'Swipes long curved jungle claws with a fierce bear bark!', attackCooldown: 1.25,
    specialName: 'Honey-Tree Scramble', specialDesc: 'Dashes nimbly through rainforest clearings fueled by wild honey!', specialCooldown: 4.2,
    summary: 'Compact sleek-black jungle bear featuring a bright golden U-shaped chest sun.', accent: '#f0b838',
    model: { arch: 'quadruped', body: '#1f1d1c', belly: '#f0b838', accent: '#d99a26', heavy: true, iris: '#452b14' },
  },

  // === 10 HOOFED, PRIMATES & EXOTIC LAND ===
  {
    id: 'chimpanzee', name: 'Chimpanzee', tag: 'Clever Primate', icon: '🐒',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 14.0, jumpForce: 12.6, scale: 1.08,
    attackName: 'Double-Fist Slap', attackDesc: 'Hurls a powerful primate slam that stuns any guard nearby!', attackCooldown: 1.2,
    specialName: 'Jungle Parkour Bound', specialDesc: 'Vaults and swings forward with astonishing ape agility!', specialCooldown: 3.9,
    summary: 'Expressive dark-furred chimpanzee with clever eyes, big ears, and strong arms.', accent: '#54463c',
    model: { arch: 'primate', body: '#292421', belly: '#c49d7d', accent: '#1c1816', iris: '#472c18' },
  },
  {
    id: 'orangutan', name: 'Bornean Orangutan', tag: 'Red Canopy Sage', icon: '🦧',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 12.6, jumpForce: 12.2, scale: 1.22,
    attackName: 'Long-Arm Sweep', attackDesc: 'Sweeps its huge shaggy orange arms to knock foes wide!', attackCooldown: 1.35,
    specialName: 'Canopy Swing Leap', specialDesc: 'Launches smoothly forward with immense treetop reach!', specialCooldown: 4.3,
    summary: 'Majestic reddish-orange great ape with broad cheeks and long flowing coat.', accent: '#d96926',
    model: { arch: 'primate', body: '#bf561d', belly: '#8f3e14', accent: '#523626', iris: '#3d2210' },
  },
  {
    id: 'lemur', name: 'Ring-Tailed Lemur', tag: 'Striped Acrobat', icon: '🐒',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 14.6, jumpForce: 13.0, scale: 0.92,
    attackName: 'Ring-Tail Whip', attackDesc: 'Snaps its long black-and-white ringed tail to dazzle pursuers!', attackCooldown: 1.15,
    specialName: 'Madagascar Dance Leap', specialDesc: 'Bounds gracefully sideways and skyward in acrobatic springs!', specialCooldown: 3.8,
    summary: 'Agile silver-grey Madagascar lemur with iconic black-and-white striped tail.', accent: '#d9dfe6',
    model: { arch: 'quadruped', body: '#9ea6b0', belly: '#f2f5f7', accent: '#1f2226', mask: true, stripes: true, longTail: true, iris: '#e8a224' },
  },
  {
    id: 'baboon', name: 'Savanna Baboon', tag: 'Troop Leader', icon: '🐒',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 14.2, jumpForce: 12.0, scale: 1.1,
    attackName: 'Troop Bark Charge', attackDesc: 'Barks ferociously and lunges to scatter pursuers!', attackCooldown: 1.25,
    specialName: 'Kopje Rock Scramble', specialDesc: 'Darts across savanna rocks and fences at primate sprint speed!', specialCooldown: 4.0,
    summary: 'Bold olive-tan savanna monkey with silver mane and strong troop presence.', accent: '#a8966e',
    model: { arch: 'primate', body: '#8f7d58', belly: '#c4b594', accent: '#4f3a2e', iris: '#4a2e16' },
  },
  {
    id: 'llama', name: 'Andean Llama', tag: 'Mountain Spitter', icon: '🦙',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 13.6, jumpForce: 11.0, scale: 1.28,
    attackName: 'Supersonic Llama Spit', attackDesc: 'Fires a hilarious accuracy-guided splash that stuns guards!', attackCooldown: 1.25,
    specialName: 'Highland Trot Boost', specialDesc: 'Strides proudly up steep hills with woolly momentum!', specialCooldown: 4.2,
    summary: 'Tall woolly cream-and-chestnut Andean llama with banana-shaped ears and proud neck.', accent: '#ebd7bc',
    model: { arch: 'quadruped', body: '#e0cbb0', belly: '#f7efe3', accent: '#8c5f3c', tallLegs: true, shaggy: true, foxEars: true, iris: '#2e2016' },
  },
  {
    id: 'alpaca', name: 'Fluffy Alpaca', tag: 'Cloud Fleece', icon: '🦙',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 13.2, jumpForce: 11.2, scale: 1.18,
    attackName: 'Fleece Puff Boop', attackDesc: 'Bumps forward in a puffy cloud of soft wool that bounces foes back!', attackCooldown: 1.2,
    specialName: 'Fluffy Pronk Hop', specialDesc: 'Pronks high on all four hooves in an adorable high-speed bound!', specialCooldown: 4.0,
    summary: 'Extra-fluffy snow-white alpaca with plush cloud fleece and gentle dark eyes.', accent: '#f7f4ee',
    model: { arch: 'quadruped', body: '#f2ede4', belly: '#ffffff', accent: '#d9ccb8', tallLegs: true, shaggy: true, iris: '#241b16' },
  },
  {
    id: 'reindeer', name: 'Arctic Reindeer', tag: 'Antler Sprinter', icon: '🦌',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 15.8, jumpForce: 12.6, scale: 1.32,
    attackName: 'Winter Antler Sweep', attackDesc: 'Sweeps sweeping snowy antlers to toss pursuers aside!', attackCooldown: 1.3,
    specialName: 'North-Wind Gallop', specialDesc: 'Gallops swiftly across snowfields with frost sparkles trailing behind!', specialCooldown: 4.2,
    summary: 'Noble caribou with creamy winter neck ruff and wide branching antlers.', accent: '#d6c7b4',
    model: { arch: 'quadruped', body: '#7d6854', belly: '#ede6dc', accent: '#b8a288', tallLegs: true, antlers: true, iris: '#2b1d12' },
  },
  {
    id: 'antelope', name: 'Pronghorn Antelope', tag: 'Prairie Rocket', icon: '🦌',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 17.6, jumpForce: 13.0, scale: 1.2,
    attackName: 'Horn-Dash Gore', attackDesc: 'Darts forward at blistering speed delivering a crisp horn jolt!', attackCooldown: 1.2,
    specialName: '60mph Prairie Jet', specialDesc: 'Blazes across open plains as the second-fastest land mammal alive!', specialCooldown: 4.0,
    summary: 'Sleek tan-and-white pronghorn with forked black horns and explosive speed.', accent: '#e0a96b',
    model: { arch: 'quadruped', body: '#cc9356', belly: '#f7f4ee', accent: '#26221e', tallLegs: true, horns: true, iris: '#2b1e14' },
  },
  {
    id: 'warthog', name: 'Savanna Warthog', tag: 'Tusk Charger', icon: '🐗',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 14.4, jumpForce: 9.8, scale: 1.14,
    attackName: 'Curved-Tusk Ram', attackDesc: 'Charges head-down with curved tusks launching guards backward!', attackCooldown: 1.3,
    specialName: 'Tail-Up Turbo Stampede', specialDesc: 'Raises its tufted tail straight up and rockets across the savanna!', specialCooldown: 4.2,
    summary: 'Tough dusty-grey wild boar with curved ivory tusks and bristling ridge mane.', accent: '#8f7d6e',
    model: { arch: 'quadruped', body: '#756659', belly: '#9e8e80', accent: '#f2ead8', heavy: true, horns: true, wideSnout: true, iris: '#3d2816' },
  },
  {
    id: 'tapir', name: 'Malayan Tapir', tag: 'Saddle-Back Stroller', icon: '🐘',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 12.6, jumpForce: 9.2, scale: 1.26,
    attackName: 'Trunk-Snout Boop', attackDesc: 'Swings its flexible snout and stout body into nearby foes!', attackCooldown: 1.3,
    specialName: 'Jungle Brush Plow', specialDesc: 'Crashes straight through thick undergrowth at steady pace!', specialCooldown: 4.4,
    summary: 'Distinctive black-and-white saddle-patterned forest mammal with prehensile snout.', accent: '#ecebe6',
    model: { arch: 'quadruped', body: '#1f2124', belly: '#f0efe9', accent: '#f0efe9', heavy: true, mantle: true, wideSnout: true, iris: '#2e2218' },
  },

  // === 9 FLYING BIRDS & WINGED ===
  {
    id: 'blue_jay', name: 'Blue Jay', tag: 'Crested Flier', icon: '🐦',
    canFly: true, canDiveUnderwater: false, canBurrow: false, speed: 15.0, jumpForce: 11.4, scale: 0.85,
    attackName: 'Crest Dive-Peck', attackDesc: 'Swoops down with a bold blue-feathered peck!', attackCooldown: 1.1,
    specialName: 'Mimic Hawk Cry', specialDesc: 'Imitates a red-tailed hawk call to startle guards while soaring away!', specialCooldown: 3.8,
    summary: 'Brilliant cobalt-blue backyard songbird with bold crest and crisp white chest.', accent: '#368ce6',
    model: { arch: 'bird', body: '#2474cc', wing: '#1c56a3', accent: '#f2f6fa', crest: true, iris: '#1a1a1a' },
  },
  {
    id: 'cardinal', name: 'Northern Cardinal', tag: 'Crimson Songbird', icon: '🐦',
    canFly: true, canDiveUnderwater: false, canBurrow: false, speed: 14.8, jumpForce: 11.2, scale: 0.84,
    attackName: 'Scarlet Wing Flutter', attackDesc: 'Flashes crimson feathers in a dazzling stun burst!', attackCooldown: 1.1,
    specialName: 'Ruby Sky Streak', specialDesc: 'Shoots upward through the trees like a bright red comet!', specialCooldown: 3.8,
    summary: 'Vivid scarlet-red crested songbird with jet-black face mask and orange beak.', accent: '#e62e2e',
    model: { arch: 'bird', body: '#d92323', wing: '#a81818', accent: '#ff8a24', crest: true, iris: '#1a1515' },
  },
  {
    id: 'puffin', name: 'Atlantic Puffin', tag: 'Fly & Dive Seabird', icon: '🐧',
    canFly: true, canDiveUnderwater: true, canBurrow: false, speed: 13.8, jumpForce: 10.6, scale: 0.92,
    attackName: 'Rainbow-Beak Peck', attackDesc: 'Strikes with its bright striped triangular seabird beak!', attackCooldown: 1.15,
    specialName: 'Sea-to-Sky Torpedo', specialDesc: 'Flies cleanly out of ocean waves straight into the clouds!', specialCooldown: 4.0,
    summary: 'Tuxedo seabird with vibrant orange-and-yellow parrot beak that both flies and dives.', accent: '#ff7b24',
    model: { arch: 'bird', body: '#1c2026', wing: '#f5f7fa', accent: '#ff6f1a', iris: '#2e2218' },
  },
  {
    id: 'woodpecker', name: 'Pileated Woodpecker', tag: 'Timber Drummer', icon: '🐦',
    canFly: true, canDiveUnderwater: false, canBurrow: false, speed: 14.6, jumpForce: 11.2, scale: 0.9,
    attackName: 'Jackhammer Rapid-Peck', attackDesc: 'Drums furiously at 20 pecks per second smashing gates and stunning foes!', attackCooldown: 1.05,
    specialName: 'Undulating Swoop', specialDesc: 'Surges through the forest canopy in thrilling roller-coaster arcs!', specialCooldown: 3.9,
    summary: 'Striking black-and-white forest woodpecker with flaming red head crest.', accent: '#e62e26',
    model: { arch: 'bird', body: '#1f2226', wing: '#f2f5f7', accent: '#e6261f', crest: true, iris: '#f2d230' },
  },
  {
    id: 'robin', name: 'American Robin', tag: 'Backyard Flier', icon: '🐦',
    canFly: true, canDiveUnderwater: false, canBurrow: false, speed: 14.6, jumpForce: 11.2, scale: 0.84,
    attackName: 'Early-Bird Dive', attackDesc: 'Drops smoothly from above with a quick nip!', attackCooldown: 1.1,
    specialName: 'Spring Breeze Glide', specialDesc: 'Rides warm neighborhood breezes effortlessly over rooftops!', specialCooldown: 3.7,
    summary: 'Cheerful slate-backed songbird with warm brick-red breast and yellow bill.', accent: '#d95b36',
    model: { arch: 'bird', body: '#d95b36', wing: '#4a525c', accent: '#f2c12e', iris: '#1a1816' },
  },
  {
    id: 'seagull', name: 'Coastal Seagull', tag: 'Island Soarer', icon: '🕊️',
    canFly: true, canDiveUnderwater: false, canBurrow: false, speed: 15.2, jumpForce: 11.6, scale: 0.96,
    attackName: 'Beach-Fry Snatch', attackDesc: 'Dives loudly with a cheeky coastal squawk that distracts guards!', attackCooldown: 1.15,
    specialName: 'Ocean Thermal Soar', specialDesc: 'Glides effortlessly from beach to distant Ocean Islands!', specialCooldown: 3.8,
    summary: 'Crisp white-and-silver coastal gull with black wingtips and golden bill.', accent: '#eef3f7',
    model: { arch: 'bird', body: '#f2f5f7', wing: '#9eaab5', accent: '#f0b829', iris: '#e8c438' },
  },
  {
    id: 'macaw', name: 'Hyacinth Macaw', tag: 'Sapphire Parrot', icon: '🦜',
    canFly: true, canDiveUnderwater: false, canBurrow: false, speed: 15.4, jumpForce: 11.8, scale: 1.04,
    attackName: 'Sapphire Tail-Crack', attackDesc: 'Sweeps brilliant cobalt wings and curved beak with a booming squawk!', attackCooldown: 1.2,
    specialName: 'Rainforest Jet Glider', specialDesc: 'Streaks across island skies in a trail of sapphire feathers!', specialCooldown: 4.0,
    summary: 'World\'s largest flying parrot — pure cobalt blue with bright yellow eye rings.', accent: '#2463eb',
    model: { arch: 'bird', body: '#1c54d9', wing: '#163fa8', accent: '#ffd62b', crest: true, iris: '#ffd62b' },
  },
  {
    id: 'cockatoo', name: 'Sulphur Cockatoo', tag: 'Crest Dancer', icon: '🦜',
    canFly: true, canDiveUnderwater: false, canBurrow: false, speed: 14.8, jumpForce: 11.6, scale: 0.98,
    attackName: 'Rockstar Screech', attackDesc: 'Flares its bright yellow crown and unleashes a deafening stun squawk!', attackCooldown: 1.2,
    specialName: 'Snow-Wing Spiral', specialDesc: 'Soars upward in dazzling white-and-gold aerial loops!', specialCooldown: 4.0,
    summary: 'Snow-white Australian parrot topped with an expressive sulphur-yellow crest.', accent: '#ffe142',
    model: { arch: 'bird', body: '#f7f7f2', wing: '#edece4', accent: '#ffe030', crest: true, iris: '#241a16' },
  },
  {
    id: 'condor', name: 'Andean Condor', tag: 'Colossal Sky King', icon: '🦅',
    canFly: true, canDiveUnderwater: false, canBurrow: false, speed: 16.4, jumpForce: 12.6, scale: 1.38,
    attackName: 'Cyclone Wing-Gust', attackDesc: 'Beats massive 10-foot wings blasting enemies backward!', attackCooldown: 1.35,
    specialName: 'Stratosphere Glide', specialDesc: 'Rides towering mountain updrafts across entire biomes without tiring!', specialCooldown: 4.4,
    summary: 'Colossal jet-black Andean raptor with snowy collar ruff and huge wingspan.', accent: '#424752',
    model: { arch: 'bird', body: '#1c1f24', wing: '#2e333b', accent: '#f2f5f7', iris: '#b84226' },
  },

  // === 9 OCEAN, AMPHIBIOUS & REPTILES ===
  {
    id: 'walrus', name: 'Arctic Walrus', tag: 'Tusked Swimmer', icon: '🦭',
    canFly: false, canDiveUnderwater: true, canBurrow: false, speed: 11.2, jumpForce: 8.4, scale: 1.42,
    attackName: 'Ivory Tusk Slam', attackDesc: 'Crashes down with twin ivory tusks sending icy waves outward!', attackCooldown: 1.45,
    specialName: 'Glacier Belly-Slide', specialDesc: 'Plunges off icebergs and rockets through Arctic waters!', specialCooldown: 4.5,
    summary: 'Massive whiskered Arctic pinniped with long ivory tusks and thick blubber.', accent: '#a87d63',
    model: { arch: 'quadruped', body: '#8f6952', belly: '#b58d74', accent: '#f5efe1', heavy: true, horns: true, wideSnout: true, iris: '#261a14' },
  },
  {
    id: 'sea_lion', name: 'California Sea Lion', tag: 'Acrobatic Swimmer', icon: '🦭',
    canFly: false, canDiveUnderwater: true, canBurrow: false, speed: 13.8, jumpForce: 10.6, scale: 1.16,
    attackName: 'Bark & Flipper Slap', attackDesc: 'Barks playfully and whips its strong flippers in a splashy knockback!', attackCooldown: 1.2,
    specialName: 'Surf Wave Barrel-Roll', specialDesc: 'Cuts through island surf and coastal reefs at dazzling speed!', specialCooldown: 4.0,
    summary: 'Sleek chocolate-brown coastal sea lion equally swift in waves and on sandy beaches.', accent: '#8c6244',
    model: { arch: 'amphibian', body: '#6e4c35', belly: '#9c7456', accent: '#3d281c', iris: '#1f1610' },
  },
  {
    id: 'megalodon', name: 'Megalodon Shark', tag: 'Prehistoric Ocean Titan', icon: '🦈',
    canFly: false, canDiveUnderwater: true, canBurrow: false, speed: 16.4, jumpForce: 11.0, scale: 1.65,
    attackName: 'Titanic Abyssal Chomp', attackDesc: 'Snaps colossal prehistoric jaws sending a huge underwater shockwave!', attackCooldown: 1.45,
    specialName: 'Deep-Sea Torpedo Rush', specialDesc: 'Surges through the ocean depths with unstoppable apex power!', specialCooldown: 4.6,
    summary: 'Colossal ancient slate-grey apex shark towering over every reef and trench.', accent: '#5a7387',
    model: { arch: 'fish', body: '#4c6070', belly: '#dde6ed', accent: '#2e3c47', dorsalFin: true, iris: '#1a2026' },
  },
  {
    id: 'whale_shark', name: 'Whale Shark', tag: 'Starry Gentle Giant', icon: '🦈',
    canFly: false, canDiveUnderwater: true, canBurrow: false, speed: 13.6, jumpForce: 9.2, scale: 1.68,
    attackName: 'Vortex Filter Wave', attackDesc: 'Creates a sweeping hydro swirl that pushes pursuers away!', attackCooldown: 1.4,
    specialName: 'Starlight Reef Cruise', specialDesc: 'Glides serenely across the sea covered in glowing constellation spots!', specialCooldown: 4.5,
    summary: 'World\'s largest fish — calm blue-grey gentle giant speckled with pale white stars.', accent: '#62a4cc',
    model: { arch: 'fish', body: '#3a6685', belly: '#e8f1f5', accent: '#d9f0ff', dorsalFin: true, spots: true, iris: '#1c2b36' },
  },
  {
    id: 'seahorse', name: 'Giant Seahorse', tag: 'Coral Drifter', icon: '🐠',
    canFly: false, canDiveUnderwater: true, canBurrow: false, speed: 12.6, jumpForce: 9.4, scale: 0.96,
    attackName: 'Coral Bubble Jet', attackDesc: 'Shoots shimmering golden coral bubbles straight ahead!', attackCooldown: 1.15,
    specialName: 'Golden Kelp Camo', specialDesc: 'Shimmers seamlessly among coral reefs and kelp forests!', specialCooldown: 3.9,
    summary: 'Enchanting golden-amber marine seahorse with crown crest and curled tail.', accent: '#f5b836',
    model: { arch: 'fish', body: '#ebaa28', belly: '#ffe085', accent: '#c96f16', dorsalFin: true, iris: '#2e1d0a' },
  },
  {
    id: 'blue_lobster', name: 'Blue Reef Lobster', tag: 'Armored Pincer', icon: '🦞',
    canFly: false, canDiveUnderwater: true, canBurrow: false, speed: 12.2, jumpForce: 8.8, scale: 1.05,
    attackName: 'Cobalt Crusher Snap', attackDesc: 'Clamps massive electric-blue claws together with a booming snap!', attackCooldown: 1.25,
    specialName: 'Tail-Flip Jet Escape', specialDesc: 'Snaps its armored tail to rocket swiftly across the ocean floor!', specialCooldown: 4.0,
    summary: 'Rare sapphire-blue ocean lobster armed with heavy twin crusher claws.', accent: '#2480eb',
    model: { arch: 'crustacean', body: '#1c63c9', belly: '#69a8ff', accent: '#0e3b82', iris: '#121821' },
  },
  {
    id: 'iguana', name: 'Green Iguana', tag: 'Island Climber', icon: '🦎',
    canFly: false, canDiveUnderwater: true, canBurrow: true, speed: 13.6, jumpForce: 11.0, scale: 1.08,
    attackName: 'Spiny Tail Whip', attackDesc: 'Cracks its long banded emerald tail to send enemies reeling!', attackCooldown: 1.2,
    specialName: 'Tropical Sun Dash', specialDesc: 'Scampers swiftly across island palms and plunges into coastal coves!', specialCooldown: 4.0,
    summary: 'Vibrant emerald island iguana with spiky dorsal ridge and banded swimming tail.', accent: '#36c959',
    model: { arch: 'lizard', body: '#2db34d', belly: '#8be89a', accent: '#1e6e33', crest: true, iris: '#e8b824' },
  },
  {
    id: 'gecko', name: 'Leopard Gecko', tag: 'Spotted Dasher', icon: '🦎',
    canFly: false, canDiveUnderwater: false, canBurrow: true, speed: 13.8, jumpForce: 11.2, scale: 0.86,
    attackName: 'Gecko Tail Flick', attackDesc: 'Distracts guards with a dazzling spotted tail shake!', attackCooldown: 1.15,
    specialName: 'Desert Wall-Zip', specialDesc: 'Darts smoothly over rocks and sand with cheerful gecko speed!', specialCooldown: 3.8,
    summary: 'Bright yellow-and-black spotted desert gecko with plump tail and smiling face.', accent: '#ffd43b',
    model: { arch: 'lizard', body: '#f5c72e', belly: '#fff6d6', accent: '#2b241c', spots: true, iris: '#5c4214' },
  },
  {
    id: 'king_cobra', name: 'King Cobra', tag: 'Hooded Serpent', icon: '🐍',
    canFly: false, canDiveUnderwater: true, canBurrow: true, speed: 14.4, jumpForce: 10.6, scale: 1.22,
    attackName: 'Hooded Venom Strike', attackDesc: 'Flares its regal hood and strikes forward with lightning speed!', attackCooldown: 1.2,
    specialName: 'Royal Hiss Intimidate', specialDesc: 'Rises tall and hisses loudly, sending nearby humans stepping back!', specialCooldown: 4.3,
    summary: 'Regal olive-gold venomous serpent with wide flared hood and agile slither.', accent: '#9ea842',
    model: { arch: 'eel', body: '#737d32', belly: '#ded699', accent: '#2e3318', iris: '#f2b824' },
  },
];

for (const extra2 of EXTRA_50_WAVE2_SPECS) {
  ANIMALS.push(extra2);
}

// REALISTIC BIOLOGICAL RULES:
// 1. ONLY the Cosmic Syrian Hamster can Freeze Time (T)!
// 2. Semi-aquatic / amphibious animals can BOTH swim underwater AND safely walk/waddle/slither on land!
// 3. Strictly aquatic ocean/water animals spawn directly in the Ocean and die if stranded on dry land!
// 4. Everything can POUNCE EXCEPT water creatures — AND Hamsters & Otters CAN pounce!
const SEMI_AQUATIC_EXTRA_SWIMMERS = new Set(['polar_bear', 'hippo', 'capybara']);
const LAND_SAFE_AQUATIC_IDS = new Set([
  'otter',
  'seal',
  'hamster',
  'dragon',
  'penguin',
  'turtle',
  'alligator',
  'snake',
  'python',
  'polar_bear',
  'hippo',
  'capybara',
  'platypus',
  'beaver',
  'puffin',
  'walrus',
  'sea_lion',
  'iguana',
  'king_cobra',
]);
const OCEAN_SPAWN_AMPHIBIOUS_IDS = new Set(['seal', 'penguin', 'turtle', 'walrus', 'sea_lion']);

const BIG_ANIMAL_IDS = new Set([
  'elephant', 'lion', 'tiger', 'bear', 'polar_bear', 'giraffe', 'hippo', 'rhino', 'dragon',
  'horse', 'moose', 'bison', 'camel', 'gorilla', 'alligator', 'crocodile', 'zebra', 'elk',
  'walrus', 'whale', 'orca', 'shark', 'great_white', 'killer_whale', 'blue_whale', 'humpback',
  'hammerhead', 'tiger_shark', 'cow', 'buffalo', 'yak', 'ostrich', 'panda', 'grizzly_bear',
  'kodiak_bear', 'komodo_dragon', 'manta_ray', 'narwhal', 'beluga', 'manatee', 'clydesdale',
]);
const SMALL_ANIMAL_IDS = new Set([
  'hamster', 'dwarf_hamster', 'flying_squirrel', 'platypus', 'squirrel', 'rabbit', 'cat',
  'hedgehog', 'hummingbird', 'crow', 'bat', 'owl', 'falcon', 'pigeon', 'parrot', 'robin',
  'blue_jay', 'toucan', 'puffin', 'ferret', 'meerkat', 'raccoon', 'red_panda', 'skunk',
  'badger', 'gecko', 'frog', 'chinchilla', 'guinea_pig', 'mouse', 'chipmunk', 'mole',
  'sugar_glider', 'clownfish', 'seahorse', 'pufferfish', 'crab', 'lobster', 'axolotl',
  'duck', 'chicken', 'lemur', 'marmoset', 'fennec_fox', 'kiwi', 'kingfisher', 'canary',
  'cockatoo', 'macaw', 'pika', 'jerboa', 'shrew', 'weasel', 'stoat', 'mink',
]);

export function getAnimalSizeClass(spec) {
  if (!spec) return 'medium';
  if (BIG_ANIMAL_IDS.has(spec.id) || (spec.scale && spec.scale >= 1.24)) return 'big';
  if (SMALL_ANIMAL_IDS.has(spec.id) || (spec.scale && spec.scale <= 0.85)) return 'small';
  return 'medium';
}

for (const a of ANIMALS) {
  if (SEMI_AQUATIC_EXTRA_SWIMMERS.has(a.id)) {
    a.canDiveUnderwater = true;
  }
  a.canFreezeTime = a.id === 'hamster';
  a.diesOnLand = !!(a.canDiveUnderwater && !LAND_SAFE_AQUATIC_IDS.has(a.id));
  a.spawnsInOcean = a.diesOnLand || OCEAN_SPAWN_AMPHIBIOUS_IDS.has(a.id);
  // Everything can pounce EXCEPT water creatures — except Hamsters & Otters CAN pounce!
  a.canPounce = !a.canDiveUnderwater || a.id === 'hamster' || a.id === 'dwarf_hamster' || a.id === 'otter';
  a.sizeClass = getAnimalSizeClass(a);
  a.labGrabbersNeeded = a.sizeClass === 'big' ? 4 : a.sizeClass === 'small' ? 1 : 2;
}

export function getAnimalSpec(id) {
  return ANIMALS.find((a) => a.id === id) || ANIMALS[0];
}

// Helper for sculpted, realistic fur, feather & scale materials (fast high-FPS PBR Standard shader)
function makeFurMat(opts, roughness = 0.84, clearcoat = 0) {
  const { map, bumpMap } = createFurTextures(opts);
  return new THREE.MeshStandardMaterial({
    map,
    bumpMap,
    bumpScale: clearcoat > 0 ? 0.048 : 0.068,
    roughness: clearcoat > 0 ? Math.max(0.24, roughness * 0.72) : roughness,
    metalness: clearcoat > 0 ? 0.14 : 0.03,
  });
}

function makeSimpleMat(color, roughness = 0.76, metalness = 0.04) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

function makeWetNoseMat(color = 0x141112) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: 0.1,
    metalness: 0.22,
  });
}

function addRealisticEyes(head, { x = 0.14, y = 0.06, z = 0.24, radius = 0.055, iris = '#9c6220', slit = false }) {
  const eyeTex = createEyeTexture(iris, slit);
  const eyeMat = new THREE.MeshStandardMaterial({
    map: eyeTex,
    roughness: 0.03,
    metalness: 0.14,
    envMapIntensity: 2.2,
  });
  const rimMat = makeSimpleMat(0x181210, 0.68);
  const geo = new THREE.SphereGeometry(radius, 20, 18);
  const rimGeo = new THREE.SphereGeometry(radius * 1.18, 16, 14);
  const lidGeo = new THREE.SphereGeometry(radius * 1.2, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.45);

  const eyes = [];
  for (const side of [-1, 1]) {
    const eyeGroup = new THREE.Group();
    eyeGroup.position.set(side * x, y, z);

    const rim = new THREE.Mesh(rimGeo, rimMat);
    rim.scale.set(1.04, 0.94, 0.72);
    rim.position.z = -radius * 0.18;
    eyeGroup.add(rim);

    // Subtle sculpted upper eyelid hood for lifelike animal expression
    const lid = new THREE.Mesh(lidGeo, rimMat);
    lid.rotation.x = -0.35;
    lid.position.set(0, radius * 0.08, -radius * 0.06);
    eyeGroup.add(lid);

    const ball = new THREE.Mesh(geo, eyeMat);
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

const sharedClawMat = new THREE.MeshStandardMaterial({ color: 0x26211e, roughness: 0.32, metalness: 0.12 });
const sharedClawGeo = new THREE.ConeGeometry(0.018, 0.065, 6);

function makeArticulatedLimb(upperLen, lowerLen, rTop, rBot, upperMat, pawMat, pawScale = [1.1, 0.65, 1.4]) {
  const hip = new THREE.Group();

  // Organic shoulder/haunch muscle blend cap
  const shoulder = makeSphereMesh(rTop * 1.18, upperMat, 1.0, 1.12, 1.12);
  hip.add(shoulder);

  const upper = makeCapsuleMesh(rTop, upperLen, upperMat);
  upper.position.y = -upperLen * 0.5;
  hip.add(upper);

  const knee = new THREE.Group();
  knee.position.y = -upperLen;
  hip.add(knee);

  const lower = makeCapsuleMesh(rBot, lowerLen, pawMat || upperMat);
  lower.position.y = -lowerLen * 0.5;
  knee.add(lower);

  const paw = makeSphereMesh(rBot * 1.16, pawMat || upperMat, pawScale[0], pawScale[1], pawScale[2]);
  paw.position.set(0, -lowerLen - rBot * 0.3, rBot * 0.45);
  knee.add(paw);

  // Sculpted toes / claws on large predators & titans for close-up realism
  if (rBot >= 0.085) {
    for (const tx of [-0.55, 0, 0.55]) {
      const claw = new THREE.Mesh(sharedClawGeo, sharedClawMat);
      claw.rotation.x = Math.PI / 2 + 0.25;
      claw.scale.setScalar(Math.min(1.4, rBot * 12));
      claw.position.set(tx * rBot * 0.9, -lowerLen - rBot * 0.45, rBot * 1.5);
      knee.add(claw);
    }
  }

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
  } else if (id === 'flying_squirrel') {
    parts.style = 'flying_squirrel';
    parts.baseHeight = 0.44;
    const fur = makeFurMat(
      {
        id: 'flying_squirrel_fur',
        baseColor: '#8d735c',
        undercoatColor: '#5c4939',
        highlightColor: '#c7b099',
        pattern: 'solid',
        seed: 707,
      },
      0.86
    );
    const bellyMat = makeFurMat(
      { id: 'flying_squirrel_belly', baseColor: '#f5efe6', undercoatColor: '#ddd2c2', highlightColor: '#ffffff', seed: 708 },
      0.9
    );
    const membraneMat = makeFurMat(
      { id: 'flying_squirrel_wing', baseColor: '#a68b72', undercoatColor: '#735c47', highlightColor: '#e8dccb', seed: 709 },
      0.85
    );
    const membraneEdgeMat = makeSimpleMat(0x2e251f, 0.78);
    const pinkNoseMat = makeWetNoseMat(0xd98a82);

    const torso = new THREE.Group();
    bodyPivot.add(torso);
    parts.torso = torso;

    // Sleek agile squirrel body + snowy creamy underside
    const bodyCore = makeSphereMesh(0.28, fur, 0.96, 0.78, 1.85);
    torso.add(bodyCore);
    const belly = makeSphereMesh(0.23, bellyMat, 0.92, 0.56, 1.68);
    belly.position.set(0, -0.09, 0.02);
    torso.add(belly);

    // Cute rounded head with huge soulful glossy nocturnal eyes & delicate whiskers
    const head = new THREE.Group();
    head.position.set(0, 0.14, 0.54);
    torso.add(head);
    parts.head = head;

    const skull = makeSphereMesh(0.21, fur, 1.05, 0.92, 1.12);
    head.add(skull);
    const cheekL = makeSphereMesh(0.11, bellyMat, 1.0, 0.85, 1.05);
    cheekL.position.set(-0.1, -0.04, 0.12);
    const cheekR = makeSphereMesh(0.11, bellyMat, 1.0, 0.85, 1.05);
    cheekR.position.set(0.1, -0.04, 0.12);
    const snout = makeSphereMesh(0.095, bellyMat, 1.0, 0.8, 1.18);
    snout.position.set(0, -0.03, 0.19);
    const nose = makeSphereMesh(0.034, pinkNoseMat, 1.2, 0.9, 0.85);
    nose.position.set(0, -0.005, 0.29);
    head.add(cheekL, cheekR, snout, nose);

    // Huge dark nocturnal flying-squirrel eyes that catch sky reflections!
    addRealisticEyes(head, { x: 0.13, y: 0.055, z: 0.14, radius: 0.064, iris: '#1a120d' });
    addWhiskers(head, { x: 0.09, y: -0.03, z: 0.22, len: 0.24, count: 4, color: 0x3b2f26 });

    // Rounded fuzzy upright ears with soft pink inner lining
    for (const s of [-1, 1]) {
      const ear = new THREE.Group();
      ear.position.set(s * 0.15, 0.17, -0.02);
      const outerEar = makeSphereMesh(0.075, fur, 0.65, 1.28, 0.42);
      const innerEar = makeSphereMesh(0.05, makeSimpleMat(0xd9a198, 0.72), 0.52, 1.05, 0.28);
      innerEar.position.set(0, 0, 0.018);
      ear.add(outerEar, innerEar);
      ear.rotation.z = s * -0.22;
      head.add(ear);
      parts.ears.push(ear);
    }

    // Articulated Furry Patagium Gliding Wing-Membranes (spread wide when flying, fold neatly when running!)
    for (const s of [-1, 1]) {
      const wingPivot = new THREE.Group();
      wingPivot.position.set(s * 0.22, 0.02, 0.02);
      const patagium = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.045, 0.86), membraneMat);
      patagium.position.set(s * 0.34, 0, -0.02);
      patagium.castShadow = true;
      patagium.receiveShadow = true;
      const darkRim = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.052, 0.88), membraneEdgeMat);
      darkRim.position.set(s * 0.67, 0, -0.02);
      const whiteUnder = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.022, 0.82), bellyMat);
      whiteUnder.position.set(s * 0.34, -0.022, -0.02);
      wingPivot.add(patagium, darkRim, whiteUnder);
      torso.add(wingPivot);
      parts.wings.push(wingPivot);
    }

    // Agile climbing legs with nimble toes
    const sqLegs = [
      [-0.2, -0.1, 0.32],
      [0.2, -0.1, 0.32],
      [-0.21, -0.1, -0.32],
      [0.21, -0.1, -0.32],
    ];
    for (const [lx, ly, lz] of sqLegs) {
      const limb = makeArticulatedLimb(0.16, 0.15, 0.068, 0.05, fur, bellyMat, [1.1, 0.6, 1.45]);
      limb.hip.position.set(lx, ly, lz);
      torso.add(limb.hip);
      parts.legs.push(limb);
    }

    // Broad, flat, silky feathered gliding rudder tail!
    const tail = makeSegmentedTail(5, 0.11, 0.06, 0.19, fur);
    tail.segments.forEach((seg) => {
      seg.scale.set(1.9, 0.45, 1.0);
    });
    tail.root.position.set(0, 0.03, -0.48);
    torso.add(tail.root);
    parts.tail = tail;
  } else if (id === 'platypus') {
    parts.style = 'otter';
    parts.baseHeight = 0.36;
    const fur = makeFurMat(
      {
        id: 'platypus_fur',
        baseColor: '#4c3424',
        undercoatColor: '#2e1e14',
        highlightColor: '#7a5a42',
        pattern: 'sleek',
        seed: 711,
      },
      0.46,
      0.42
    );
    const bellyMat = makeFurMat(
      { id: 'platypus_belly', baseColor: '#99826c', undercoatColor: '#75604e', highlightColor: '#c2ae9a', pattern: 'sleek', seed: 712 },
      0.56,
      0.22
    );
    const billMat = new THREE.MeshStandardMaterial({
      color: 0x3b444f,
      roughness: 0.24,
      metalness: 0.1,
      envMapIntensity: 1.35,
    });
    const billUnderMat = makeSimpleMat(0x6e6460, 0.45);
    const webFootMat = makeSimpleMat(0x323840, 0.38);

    const torso = new THREE.Group();
    bodyPivot.add(torso);
    parts.torso = torso;

    // Streamlined low-slung waterproof platypus body
    const bodyCore = makeSphereMesh(0.32, fur, 1.08, 0.72, 1.98);
    torso.add(bodyCore);
    const belly = makeSphereMesh(0.28, bellyMat, 1.02, 0.5, 1.78);
    belly.position.set(0, -0.1, 0.02);
    torso.add(belly);

    // Smooth streamlined head flowing directly into the iconic wide flat Duck Bill!
    const head = new THREE.Group();
    head.position.set(0, 0.08, 0.62);
    torso.add(head);
    parts.head = head;

    const cranium = makeSphereMesh(0.21, fur, 1.1, 0.76, 1.18);
    head.add(cranium);

    // Sculpted wide, flat, leathery slate-grey Duck Bill with frontal shield & dual nostrils!
    const billShield = makeSphereMesh(0.145, billMat, 1.32, 0.52, 0.75);
    billShield.position.set(0, 0.015, 0.16);
    const upperBill = makeSphereMesh(0.155, billMat, 1.48, 0.3, 2.05);
    upperBill.position.set(0, -0.025, 0.34);
    const lowerBill = makeSphereMesh(0.13, billUnderMat, 1.3, 0.22, 1.8);
    lowerBill.position.set(0, -0.068, 0.31);
    head.add(billShield, upperBill, lowerBill);

    // Dual top nostrils on the duck bill
    const nostrilMat = makeSimpleMat(0x161a1f, 0.3);
    for (const s of [-0.045, 0.045]) {
      const nos = new THREE.Mesh(new THREE.SphereGeometry(0.014, 6, 6), nostrilMat);
      nos.position.set(s, 0.02, 0.43);
      head.add(nos);
    }

    // Small glossy dark amphibious eyes tucked neatly behind the duck bill
    addRealisticEyes(head, { x: 0.125, y: 0.055, z: 0.11, radius: 0.04, iris: '#241810' });

    // Short sprawling amphibious legs with broad webbed swimming paddles!
    const platLegs = [
      [-0.28, -0.1, 0.32],
      [0.28, -0.1, 0.32],
      [-0.29, -0.1, -0.34],
      [0.29, -0.1, -0.34],
    ];
    for (const [lx, ly, lz] of platLegs) {
      const limb = makeArticulatedLimb(0.14, 0.13, 0.082, 0.062, fur, webFootMat, [2.1, 0.32, 2.0]);
      limb.hip.position.set(lx, ly, lz);
      torso.add(limb.hip);
      parts.legs.push(limb);
    }

    // Broad, flat, fat-storing beaver-like swimming paddle tail!
    const tail = makeSegmentedTail(4, 0.145, 0.105, 0.2, fur);
    tail.segments.forEach((seg) => {
      seg.scale.set(1.75, 0.38, 1.0);
    });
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
  } else if (id === 'rabbit') {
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
  } else if (id === 'snake') {
    // 10-segment realistic iridescent emerald serpent with forked tongue!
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
  } else if (id === 'python') {
    // Giant Python (12-segment thick reticulated golden-brown constrictor!)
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
  } else if (id === 'hummingbird' || id === 'crow') {
    // Ruby-Throated Hummingbird & Raven Crow (realistic flying birds!)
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
  } else if (id === 'bat') {
    // Midnight Bat (Velvety dark flying mammal with wide veined leathery wings & sonar ears!)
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
  } else if (id === 'dragon') {
    // Crimson Dragon (Main Flying Legend — armored scales, curved golden horns, huge wings & spiked tail!)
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
  } else if (id === 'cougar' || id === 'lion') {
    // Mountain Cougar & African Lion (Muscular realistic 3D Big Cats!)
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
  } else if (id === 'hedgehog') {
    // ⭐ MOD ANIMAL: Spiky Hedgehog (realistic dome of layered 3D quills, cream belly, pointed dark snout!)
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
  } else if (id === 'wolf') {
    parts.style = 'quadruped';
    parts.baseHeight = 0.72;
    const fur = makeFurMat({ id: 'wolf', baseColor: '#7c858e', undercoatColor: '#4c535b', highlightColor: '#b8c0c8', pattern: 'sleek', seed: 101 }, 0.88);
    const saddle = makeSimpleMat(0x3a4047, 0.9);
    const cream = makeSimpleMat(0xdbe0e5, 0.85);
    const torso = new THREE.Group();
    bodyPivot.add(torso);
    parts.torso = torso;
    const body = makeCapsuleMesh(0.28, 0.92, fur);
    body.rotation.x = Math.PI / 2;
    torso.add(body);
    const backSaddle = makeSphereMesh(0.26, saddle, 0.95, 0.72, 1.65);
    backSaddle.position.set(0, 0.08, -0.05);
    torso.add(backSaddle);
    const chest = makeSphereMesh(0.24, cream, 0.9, 0.85, 1.1);
    chest.position.set(0, -0.06, 0.34);
    torso.add(chest);
    const head = new THREE.Group();
    head.position.set(0, 0.24, 0.62);
    torso.add(head);
    parts.head = head;
    head.add(makeSphereMesh(0.21, fur, 1.0, 0.95, 1.12));
    const snout = makeCapsuleMesh(0.085, 0.24, cream);
    snout.rotation.x = Math.PI / 2;
    snout.position.set(0, -0.04, 0.24);
    head.add(snout);
    const nose = makeSphereMesh(0.045, noseMat, 1.2, 0.9, 0.9);
    nose.position.set(0, -0.01, 0.39);
    head.add(nose);
    addRealisticEyes(head, { x: 0.11, y: 0.06, z: 0.16, radius: 0.044, iris: '#e8b638' });
    for (const s of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.2, 8), fur);
      ear.position.set(s * 0.13, 0.23, -0.02);
      ear.rotation.z = -s * 0.12;
      head.add(ear);
      parts.ears.push(ear);
    }
    const tail = makeSegmentedTail(4, 0.11, 0.04, 0.18, saddle);
    tail.root.position.set(0, 0.04, -0.56);
    torso.add(tail.root);
    parts.tail = tail;
    for (const [lx, ly, lz] of [[-0.18, -0.14, 0.36], [0.18, -0.14, 0.36], [-0.19, -0.14, -0.36], [0.19, -0.14, -0.36]]) {
      const limb = makeArticulatedLimb(0.28, 0.28, 0.078, 0.056, fur, cream);
      limb.hip.position.set(lx, ly, lz);
      torso.add(limb.hip);
      parts.legs.push(limb);
    }
  } else if (id === 'tiger' || id === 'cheetah') {
    const isTiger = id === 'tiger';
    parts.style = 'quadruped';
    parts.baseHeight = isTiger ? 0.74 : 0.78;
    const fur = makeFurMat(
      {
        id,
        baseColor: isTiger ? '#e6781e' : '#e8be5a',
        undercoatColor: isTiger ? '#b8500b' : '#b88b32',
        highlightColor: isTiger ? '#ff9f45' : '#f7d883',
        pattern: isTiger ? 'striped' : 'spotted',
        seed: isTiger ? 102 : 103,
      },
      0.84
    );
    const bellyMat = makeSimpleMat(0xf5ead6, 0.88);
    const stripeMat = makeSimpleMat(0x171412, 0.85);
    const torso = new THREE.Group();
    bodyPivot.add(torso);
    parts.torso = torso;
    const body = makeCapsuleMesh(isTiger ? 0.3 : 0.23, isTiger ? 1.02 : 0.98, fur);
    body.rotation.x = Math.PI / 2;
    torso.add(body);
    const belly = makeSphereMesh(isTiger ? 0.26 : 0.2, bellyMat, 0.9, 0.65, 1.8);
    belly.position.set(0, -0.12, 0);
    torso.add(belly);
    if (isTiger) {
      for (const sz of [-0.36, -0.12, 0.14, 0.36]) {
        const band = new THREE.Mesh(new THREE.TorusGeometry(0.285, 0.032, 6, 14), stripeMat);
        band.position.set(0, 0.02, sz);
        torso.add(band);
      }
    }
    const head = new THREE.Group();
    head.position.set(0, 0.22, 0.66);
    torso.add(head);
    parts.head = head;
    head.add(makeSphereMesh(isTiger ? 0.24 : 0.18, fur, 1.08, 0.95, 1.05));
    const muzzle = makeSphereMesh(isTiger ? 0.13 : 0.1, bellyMat, 1.1, 0.82, 1.0);
    muzzle.position.set(0, -0.05, 0.19);
    head.add(muzzle);
    const nose = makeSphereMesh(0.048, pinkNoseMat, 1.2, 0.8, 0.8);
    nose.position.set(0, -0.01, 0.29);
    head.add(nose);
    addRealisticEyes(head, { x: 0.11, y: 0.06, z: 0.17, radius: 0.045, iris: '#e8b030', slit: true });
    addWhiskers(head, { x: 0.1, y: -0.04, z: 0.22, len: 0.24 });
    for (const s of [-1, 1]) {
      const ear = makeSphereMesh(0.068, fur, 0.9, 1.0, 0.45);
      ear.position.set(s * 0.16, 0.19, -0.03);
      head.add(ear);
      parts.ears.push(ear);
    }
    const tail = makeSegmentedTail(5, 0.075, 0.038, 0.2, fur);
    tail.root.position.set(0, 0.04, -0.58);
    torso.add(tail.root);
    parts.tail = tail;
    const legUpper = isTiger ? 0.29 : 0.34;
    const legLower = isTiger ? 0.28 : 0.33;
    for (const [lx, ly, lz] of [[-0.2, -0.14, 0.38], [0.2, -0.14, 0.38], [-0.21, -0.14, -0.38], [0.21, -0.14, -0.38]]) {
      const limb = makeArticulatedLimb(legUpper, legLower, isTiger ? 0.095 : 0.068, isTiger ? 0.07 : 0.048, fur, bellyMat);
      limb.hip.position.set(lx, ly, lz);
      torso.add(limb.hip);
      parts.legs.push(limb);
    }
  } else if (id === 'bear' || id === 'polar_bear' || id === 'panda') {
    parts.style = 'quadruped';
    parts.baseHeight = id === 'panda' ? 0.68 : 0.78;
    const isPolar = id === 'polar_bear';
    const isPanda = id === 'panda';
    const bodyCol = isPolar ? '#eef4f8' : isPanda ? '#f4f6f8' : '#5e3c23';
    const fur = makeFurMat({ id, baseColor: bodyCol, undercoatColor: isPolar ? '#cfdbe6' : isPanda ? '#d8dfe6' : '#3a2313', highlightColor: isPolar ? '#ffffff' : isPanda ? '#ffffff' : '#7d5334', pattern: 'sleek', seed: 105 }, 0.9);
    const blackMat = makeSimpleMat(0x18181b, 0.88);
    const snoutMat = isPanda ? fur : makeSimpleMat(isPolar ? 0xdfe7ed : 0x855c3c, 0.82);
    const torso = new THREE.Group();
    bodyPivot.add(torso);
    parts.torso = torso;
    const body = makeSphereMesh(0.42, fur, 1.0, 0.94, 1.38);
    torso.add(body);
    if (isPanda) {
      const band = makeCapsuleMesh(0.41, 0.24, blackMat);
      band.rotation.x = Math.PI / 2;
      band.position.set(0, 0.01, 0.24);
      torso.add(band);
    } else {
      const hump = makeSphereMesh(0.32, fur, 1.05, 0.85, 0.95);
      hump.position.set(0, 0.19, 0.28);
      torso.add(hump);
    }
    const head = new THREE.Group();
    head.position.set(0, 0.24, 0.62);
    torso.add(head);
    parts.head = head;
    head.add(makeSphereMesh(0.27, fur, 1.06, 0.98, 1.04));
    const muzzle = makeSphereMesh(0.14, snoutMat, 1.05, 0.82, 1.15);
    muzzle.position.set(0, -0.05, 0.24);
    head.add(muzzle);
    const nose = makeSphereMesh(0.058, noseMat, 1.2, 0.85, 0.85);
    nose.position.set(0, -0.01, 0.37);
    head.add(nose);
    if (isPanda) {
      for (const s of [-1, 1]) {
        const patch = makeSphereMesh(0.088, blackMat, 1.05, 0.82, 0.45);
        patch.position.set(s * 0.125, 0.06, 0.21);
        patch.rotation.z = s * 0.28;
        head.add(patch);
      }
    }
    addRealisticEyes(head, { x: 0.125, y: 0.06, z: 0.23, radius: 0.045, iris: '#2a1d14' });
    for (const s of [-1, 1]) {
      const ear = makeSphereMesh(0.085, isPanda ? blackMat : fur, 1.0, 1.0, 0.45);
      ear.position.set(s * 0.2, 0.22, -0.02);
      head.add(ear);
      parts.ears.push(ear);
    }
    const stubTail = makeSphereMesh(0.11, isPanda ? blackMat : fur);
    stubTail.position.set(0, 0.04, -0.56);
    torso.add(stubTail);
    const limbMat = isPanda ? blackMat : fur;
    const pawMat = makeSimpleMat(0x1f1916, 0.82);
    for (const [lx, ly, lz] of [[-0.27, -0.18, 0.34], [0.27, -0.18, 0.34], [-0.28, -0.18, -0.34], [0.28, -0.18, -0.34]]) {
      const limb = makeArticulatedLimb(0.28, 0.26, 0.12, 0.095, limbMat, pawMat, [1.25, 0.65, 1.4]);
      limb.hip.position.set(lx, ly, lz);
      torso.add(limb.hip);
      parts.legs.push(limb);
    }
  } else if (id === 'elephant') {
    parts.style = 'quadruped';
    parts.baseHeight = 0.96;
    const skin = makeFurMat({ id: 'elephant', baseColor: '#767b82', undercoatColor: '#555a60', highlightColor: '#989ea6', pattern: 'sleek', seed: 108 }, 0.94);
    const ivory = makeSimpleMat(0xf7f2e4, 0.28, 0.08);
    const torso = new THREE.Group();
    bodyPivot.add(torso);
    parts.torso = torso;
    const body = makeSphereMesh(0.52, skin, 0.98, 0.96, 1.32);
    torso.add(body);
    const head = new THREE.Group();
    head.position.set(0, 0.26, 0.66);
    torso.add(head);
    parts.head = head;
    head.add(makeSphereMesh(0.36, skin, 1.0, 1.05, 1.0));
    addRealisticEyes(head, { x: 0.22, y: 0.08, z: 0.24, radius: 0.048, iris: '#3a2b1c' });
    // Huge flapping elephant ears
    for (const s of [-1, 1]) {
      const ear = makeSphereMesh(0.34, skin, 0.14, 1.08, 0.92);
      ear.position.set(s * 0.38, 0.06, -0.06);
      ear.rotation.y = s * 0.42;
      head.add(ear);
      parts.ears.push(ear);
      // Curved Ivory Tusks!
      const tusk = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.56, 10), ivory);
      tusk.rotation.x = Math.PI / 2 - 0.32;
      tusk.rotation.z = -s * 0.16;
      tusk.position.set(s * 0.14, -0.14, 0.42);
      head.add(tusk);
    }
    // Sculpted Elephant Trunk!
    const trunk = new THREE.Group();
    trunk.position.set(0, -0.06, 0.32);
    let tp = trunk;
    for (let i = 0; i < 4; i++) {
      const seg = makeCapsuleMesh(0.11 - i * 0.018, 0.2, skin);
      seg.position.set(0, -0.11, 0.04);
      seg.rotation.x = 0.18 - i * 0.12;
      tp.add(seg);
      const next = new THREE.Group();
      next.position.set(0, -0.19, 0.05);
      tp.add(next);
      tp = next;
    }
    head.add(trunk);
    const tail = makeSegmentedTail(3, 0.04, 0.02, 0.2, skin);
    tail.root.position.set(0, 0.0, -0.66);
    torso.add(tail.root);
    parts.tail = tail;
    for (const [lx, ly, lz] of [[-0.3, -0.24, 0.38], [0.3, -0.24, 0.38], [-0.32, -0.24, -0.38], [0.32, -0.24, -0.38]]) {
      const limb = makeArticulatedLimb(0.36, 0.32, 0.15, 0.13, skin, ivory, [1.05, 0.6, 1.05]);
      limb.hip.position.set(lx, ly, lz);
      torso.add(limb.hip);
      parts.legs.push(limb);
    }
  } else if (id === 'giraffe') {
    parts.style = 'quadruped';
    parts.baseHeight = 0.96;
    const fur = makeFurMat({ id: 'giraffe', baseColor: '#e6b24c', undercoatColor: '#7a451a', highlightColor: '#f5d284', pattern: 'spotted', seed: 109 }, 0.85);
    const hornMat = makeSimpleMat(0x6e3d19, 0.8);
    const hoofMat = makeSimpleMat(0x26201c, 0.7);
    const torso = new THREE.Group();
    bodyPivot.add(torso);
    parts.torso = torso;
    const body = makeCapsuleMesh(0.28, 0.88, fur);
    body.rotation.x = Math.PI / 2 - 0.14;
    torso.add(body);
    // Iconic towering giraffe neck!
    const neck = makeCapsuleMesh(0.125, 1.25, fur);
    neck.position.set(0, 0.72, 0.52);
    neck.rotation.x = 0.18;
    torso.add(neck);
    const head = new THREE.Group();
    head.position.set(0, 1.42, 0.68);
    torso.add(head);
    parts.head = head;
    head.add(makeSphereMesh(0.16, fur, 0.92, 0.9, 1.35));
    const snout = makeSphereMesh(0.095, makeSimpleMat(0xc4955c, 0.85), 0.9, 0.75, 1.3);
    snout.position.set(0, -0.04, 0.22);
    head.add(snout);
    addRealisticEyes(head, { x: 0.11, y: 0.05, z: 0.12, radius: 0.042, iris: '#382515' });
    for (const s of [-1, 1]) {
      const ossicone = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, 0.18, 6), hornMat);
      ossicone.position.set(s * 0.06, 0.18, -0.02);
      head.add(ossicone);
      const ear = makeSphereMesh(0.06, fur, 1.4, 0.5, 0.5);
      ear.position.set(s * 0.16, 0.08, -0.08);
      head.add(ear);
      parts.ears.push(ear);
    }
    const tail = makeSegmentedTail(3, 0.038, 0.022, 0.2, hornMat);
    tail.root.position.set(0, -0.04, -0.52);
    torso.add(tail.root);
    parts.tail = tail;
    for (const [lx, ly, lz] of [[-0.2, -0.16, 0.34], [0.2, -0.16, 0.34], [-0.2, -0.22, -0.34], [0.2, -0.22, -0.34]]) {
      const limb = makeArticulatedLimb(0.42, 0.4, 0.072, 0.052, fur, hoofMat, [1.0, 0.8, 1.1]);
      limb.hip.position.set(lx, ly, lz);
      torso.add(limb.hip);
      parts.legs.push(limb);
    }
  } else if (id === 'zebra' || id === 'deer') {
    const isZebra = id === 'zebra';
    parts.style = 'quadruped';
    parts.baseHeight = 0.82;
    const fur = makeFurMat(
      {
        id,
        baseColor: isZebra ? '#f2f4f7' : '#9c6438',
        undercoatColor: isZebra ? '#1a1c20' : '#6e4221',
        highlightColor: isZebra ? '#ffffff' : '#c28955',
        pattern: isZebra ? 'striped' : 'sleek',
        seed: isZebra ? 110 : 111,
      },
      0.84
    );
    const darkMat = makeSimpleMat(0x1b1c20, 0.82);
    const creamMat = makeSimpleMat(0xf0e4d0, 0.85);
    const torso = new THREE.Group();
    bodyPivot.add(torso);
    parts.torso = torso;
    const body = makeCapsuleMesh(0.27, 0.96, fur);
    body.rotation.x = Math.PI / 2;
    torso.add(body);
    if (isZebra) {
      for (const sz of [-0.36, -0.16, 0.04, 0.24, 0.42]) {
        const st = new THREE.Mesh(new THREE.TorusGeometry(0.265, 0.032, 6, 14), darkMat);
        st.position.set(0, 0, sz);
        torso.add(st);
      }
    }
    const neck = makeCapsuleMesh(0.14, 0.44, fur);
    neck.position.set(0, 0.26, 0.54);
    neck.rotation.x = 0.35;
    torso.add(neck);
    if (isZebra) {
      const mane = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.45, 0.14), darkMat);
      mane.position.set(0, 0.32, 0.45);
      mane.rotation.x = 0.35;
      torso.add(mane);
    }
    const head = new THREE.Group();
    head.position.set(0, 0.52, 0.72);
    torso.add(head);
    parts.head = head;
    head.add(makeSphereMesh(0.16, fur, 0.9, 0.92, 1.38));
    const muzzle = makeSphereMesh(0.095, isZebra ? darkMat : creamMat, 0.92, 0.8, 1.25);
    muzzle.position.set(0, -0.05, 0.24);
    head.add(muzzle);
    addRealisticEyes(head, { x: 0.11, y: 0.05, z: 0.12, radius: 0.04, iris: '#3a2414' });
    for (const s of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.18, 7), fur);
      ear.position.set(s * 0.11, 0.18, -0.04);
      ear.rotation.z = -s * 0.22;
      head.add(ear);
      parts.ears.push(ear);
      if (!isZebra) {
        // Branching 3D Stag Antlers!
        const antMat = makeSimpleMat(0xd9ccb4, 0.65);
        const mainBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.03, 0.58, 7), antMat);
        mainBeam.position.set(s * 0.18, 0.36, -0.02);
        mainBeam.rotation.z = -s * 0.45;
        mainBeam.rotation.x = -0.15;
        head.add(mainBeam);
        const tine1 = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.02, 0.24, 6), antMat);
        tine1.position.set(s * 0.22, 0.42, 0.08);
        tine1.rotation.x = 0.55;
        const tine2 = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.02, 0.24, 6), antMat);
        tine2.position.set(s * 0.32, 0.56, 0.02);
        tine2.rotation.z = -s * 0.12;
        head.add(tine1, tine2);
      }
    }
    const tail = makeSegmentedTail(3, 0.055, 0.03, 0.16, isZebra ? darkMat : creamMat);
    tail.root.position.set(0, 0.06, -0.54);
    torso.add(tail.root);
    parts.tail = tail;
    for (const [lx, ly, lz] of [[-0.19, -0.16, 0.38], [0.19, -0.16, 0.38], [-0.19, -0.16, -0.38], [0.19, -0.16, -0.38]]) {
      const limb = makeArticulatedLimb(0.34, 0.34, 0.072, 0.048, fur, darkMat);
      limb.hip.position.set(lx, ly, lz);
      torso.add(limb.hip);
      parts.legs.push(limb);
    }
  } else if (id === 'kangaroo') {
    parts.style = 'rabbit';
    parts.baseHeight = 0.72;
    const fur = makeFurMat({ id: 'kangaroo', baseColor: '#c46438', undercoatColor: '#8c3f1d', highlightColor: '#e38a5b', pattern: 'sleek', seed: 112 }, 0.88);
    const belly = makeSimpleMat(0xf0dec4, 0.88);
    const torso = new THREE.Group();
    bodyPivot.add(torso);
    parts.torso = torso;
    const body = makeCapsuleMesh(0.28, 0.68, fur);
    body.rotation.x = 0.38;
    torso.add(body);
    const pouch = makeSphereMesh(0.22, belly, 0.9, 1.0, 0.75);
    pouch.position.set(0, -0.05, 0.22);
    torso.add(pouch);
    const head = new THREE.Group();
    head.position.set(0, 0.56, 0.34);
    torso.add(head);
    parts.head = head;
    head.add(makeSphereMesh(0.16, fur, 0.92, 0.92, 1.25));
    const snout = makeSphereMesh(0.085, belly, 0.9, 0.8, 1.2);
    snout.position.set(0, -0.04, 0.2);
    head.add(snout);
    head.add(makeSphereMesh(0.04, noseMat).translateZ(0.3));
    addRealisticEyes(head, { x: 0.1, y: 0.05, z: 0.12, radius: 0.042, iris: '#3a2212' });
    for (const s of [-1, 1]) {
      const ear = makeCapsuleMesh(0.045, 0.22, fur);
      ear.position.set(s * 0.1, 0.22, -0.04);
      ear.rotation.z = -s * 0.2;
      head.add(ear);
      parts.ears.push(ear);
    }
    // Muscular balancing kangaroo tail!
    const tail = makeSegmentedTail(4, 0.14, 0.055, 0.26, fur);
    tail.root.position.set(0, -0.22, -0.32);
    tail.root.rotation.x = -0.22;
    torso.add(tail.root);
    parts.tail = tail;
    // Small boxing forelimbs + huge springy hind legs
    for (const s of [-1, 1]) {
      const arm = makeArticulatedLimb(0.16, 0.14, 0.05, 0.04, fur, belly);
      arm.hip.position.set(s * 0.2, 0.22, 0.24);
      arm.hip.rotation.x = -0.75;
      torso.add(arm.hip);
      parts.legs.push(arm);
    }
    for (const s of [-1, 1]) {
      const leg = makeArticulatedLimb(0.3, 0.34, 0.11, 0.075, fur, belly, [1.1, 0.55, 2.3]);
      leg.hip.position.set(s * 0.22, -0.18, -0.06);
      torso.add(leg.hip);
      parts.legs.push(leg);
    }
  } else if (id === 'alligator') {
    parts.style = 'otter';
    parts.baseHeight = 0.34;
    const scaleMat = makeFurMat({ id: 'alligator', baseColor: '#366638', undercoatColor: '#1d3b21', highlightColor: '#568c52', pattern: 'spotted', seed: 113 }, 0.62, 0.22);
    const bellyMat = makeSimpleMat(0xc7c293, 0.78);
    const scuteMat = makeSimpleMat(0x214224, 0.65);
    const toothMat = makeSimpleMat(0xfafaf2, 0.3);
    const torso = new THREE.Group();
    bodyPivot.add(torso);
    parts.torso = torso;
    const body = makeCapsuleMesh(0.28, 1.08, scaleMat);
    body.rotation.x = Math.PI / 2;
    body.scale.set(1.18, 1.0, 0.68);
    torso.add(body);
    const belly = makeSphereMesh(0.26, bellyMat, 1.05, 0.45, 2.1);
    belly.position.set(0, -0.12, 0);
    torso.add(belly);
    for (let z = -0.5; z <= 0.45; z += 0.18) {
      for (const s of [-0.1, 0.1]) {
        const scute = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.11, 5), scuteMat);
        scute.position.set(s, 0.2, z);
        torso.add(scute);
      }
    }
    const head = new THREE.Group();
    head.position.set(0, 0.04, 0.74);
    torso.add(head);
    parts.head = head;
    head.add(makeSphereMesh(0.2, scaleMat, 1.15, 0.68, 1.1));
    const snout = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.54), scaleMat);
    snout.position.set(0, -0.02, 0.34);
    head.add(snout);
    for (let t = 0; t < 4; t++) {
      for (const s of [-0.13, 0.13]) {
        const tooth = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.06, 5), toothMat);
        tooth.rotation.x = Math.PI;
        tooth.position.set(s, -0.09, 0.18 + t * 0.11);
        head.add(tooth);
      }
    }
    addRealisticEyes(head, { x: 0.13, y: 0.11, z: 0.06, radius: 0.046, iris: '#e8c430', slit: true });
    const tail = makeSegmentedTail(5, 0.18, 0.04, 0.26, scaleMat);
    tail.root.position.set(0, -0.02, -0.66);
    torso.add(tail.root);
    parts.tail = tail;
    for (const [lx, ly, lz] of [[-0.32, -0.08, 0.38], [0.32, -0.08, 0.38], [-0.34, -0.08, -0.36], [0.34, -0.08, -0.36]]) {
      const limb = makeArticulatedLimb(0.14, 0.13, 0.082, 0.06, scaleMat, scuteMat, [1.4, 0.45, 1.5]);
      limb.hip.position.set(lx, ly, lz);
      torso.add(limb.hip);
      parts.legs.push(limb);
    }
  } else if (id === 'dolphin' || id === 'shark') {
    const isShark = id === 'shark';
    parts.style = 'seal';
    parts.baseHeight = 0.46;
    const topMat = new THREE.MeshPhysicalMaterial({
      color: isShark ? 0x5c6e7d : 0x4c9ec4,
      roughness: 0.24,
      metalness: 0.08,
      clearcoat: 0.65,
    });
    const bellyMat = makeSimpleMat(isShark ? 0xeaf0f5 : 0xcce8f5, 0.45);
    const torso = new THREE.Group();
    bodyPivot.add(torso);
    parts.torso = torso;
    const body = makeCapsuleMesh(isShark ? 0.34 : 0.28, isShark ? 1.24 : 1.08, topMat);
    body.rotation.x = Math.PI / 2;
    body.scale.set(0.95, 1.0, 0.95);
    torso.add(body);
    const belly = makeSphereMesh(isShark ? 0.31 : 0.25, bellyMat, 0.88, 0.68, 1.95);
    belly.position.set(0, -0.12, 0.05);
    torso.add(belly);
    // Iconic Dorsal Fin!
    const dorsal = new THREE.Mesh(new THREE.ConeGeometry(isShark ? 0.22 : 0.15, isShark ? 0.56 : 0.36, 5), topMat);
    dorsal.scale.set(0.28, 1, 1.2);
    dorsal.position.set(0, isShark ? 0.46 : 0.36, 0.02);
    dorsal.rotation.x = -0.35;
    torso.add(dorsal);
    const head = new THREE.Group();
    head.position.set(0, 0.02, 0.72);
    torso.add(head);
    parts.head = head;
    if (isShark) {
      const noseCone = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.56, 12), topMat);
      noseCone.rotation.x = Math.PI / 2;
      noseCone.position.set(0, 0.02, 0.14);
      head.add(noseCone);
      const jaw = makeSphereMesh(0.2, makeSimpleMat(0xf5f5f5, 0.3), 0.95, 0.45, 0.9);
      jaw.position.set(0, -0.12, 0.08);
      head.add(jaw);
      addRealisticEyes(head, { x: 0.2, y: 0.04, z: 0.05, radius: 0.045, iris: '#111111' });
    } else {
      head.add(makeSphereMesh(0.24, topMat, 0.95, 0.95, 1.1));
      const beak = makeCapsuleMesh(0.065, 0.26, topMat);
      beak.rotation.x = Math.PI / 2;
      beak.position.set(0, -0.06, 0.26);
      head.add(beak);
      addRealisticEyes(head, { x: 0.19, y: 0.02, z: 0.08, radius: 0.042, iris: '#1b2630' });
    }
    for (const s of [-1, 1]) {
      const fin = makeSphereMesh(isShark ? 0.28 : 0.22, topMat, 1.4, 0.18, 0.65);
      fin.position.set(s * 0.38, -0.1, 0.16);
      fin.rotation.y = -s * 0.32;
      torso.add(fin);
      parts.flippers.push(fin);
    }
    const tail = makeSegmentedTail(3, 0.17, 0.07, 0.26, topMat);
    tail.root.position.set(0, 0, -0.66);
    const fluke = makeSphereMesh(0.32, topMat, isShark ? 0.2 : 1.55, isShark ? 1.45 : 0.16, 0.65);
    fluke.position.set(0, 0, -0.65);
    tail.root.add(fluke);
    torso.add(tail.root);
    parts.tail = tail;
  } else if (id === 'penguin') {
    parts.style = 'seal';
    parts.baseHeight = 0.56;
    const blackMat = makeSimpleMat(0x1b222c, 0.45);
    const whiteMat = makeSimpleMat(0xf5f8fa, 0.65);
    const goldMat = makeSimpleMat(0xf5b82e, 0.5);
    const orangeMat = makeSimpleMat(0xe87a24, 0.55);
    const torso = new THREE.Group();
    bodyPivot.add(torso);
    parts.torso = torso;
    const body = makeSphereMesh(0.32, blackMat, 0.96, 1.42, 0.92);
    torso.add(body);
    const belly = makeSphereMesh(0.28, whiteMat, 0.88, 1.3, 0.65);
    belly.position.set(0, -0.04, 0.14);
    torso.add(belly);
    const collar = makeSphereMesh(0.22, goldMat, 1.0, 0.55, 0.85);
    collar.position.set(0, 0.32, 0.08);
    torso.add(collar);
    const head = new THREE.Group();
    head.position.set(0, 0.48, 0.04);
    torso.add(head);
    parts.head = head;
    head.add(makeSphereMesh(0.2, blackMat, 0.98, 0.96, 1.02));
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.24, 8), orangeMat);
    beak.rotation.x = Math.PI / 2 + 0.12;
    beak.position.set(0, -0.02, 0.24);
    head.add(beak);
    addRealisticEyes(head, { x: 0.12, y: 0.05, z: 0.14, radius: 0.038, iris: '#2a1d14' });
    for (const s of [-1, 1]) {
      const wing = makeSphereMesh(0.22, blackMat, 0.24, 1.45, 0.58);
      wing.position.set(s * 0.32, 0.02, 0.02);
      wing.rotation.z = -s * 0.25;
      torso.add(wing);
      parts.flippers.push(wing);
      const foot = makeSphereMesh(0.11, orangeMat, 1.0, 0.32, 1.45);
      foot.position.set(s * 0.14, -0.45, 0.08);
      torso.add(foot);
    }
  } else if (id === 'eagle' || id === 'parrot') {
    const isEagle = id === 'eagle';
    parts.style = 'bird';
    parts.baseHeight = isEagle ? 0.68 : 0.55;
    const bodyMat = makeSimpleMat(isEagle ? 0x422c1b : 0xe02828, 0.78);
    const headMat = makeSimpleMat(isEagle ? 0xf7f7f5 : 0xe62e2e, 0.76);
    const wing2Mat = makeSimpleMat(isEagle ? 0x2a1b10 : 0x1d5fd6, 0.72);
    const accentMat = makeSimpleMat(isEagle ? 0xf2ba24 : 0xffd22b, 0.45);
    const torso = new THREE.Group();
    bodyPivot.add(torso);
    parts.torso = torso;
    const body = makeSphereMesh(isEagle ? 0.28 : 0.22, bodyMat, 0.92, 0.9, 1.48);
    torso.add(body);
    const head = new THREE.Group();
    head.position.set(0, 0.24, 0.38);
    torso.add(head);
    parts.head = head;
    head.add(makeSphereMesh(isEagle ? 0.18 : 0.15, headMat));
    const beak = new THREE.Mesh(new THREE.ConeGeometry(isEagle ? 0.075 : 0.07, isEagle ? 0.24 : 0.2, 8), isEagle ? accentMat : makeSimpleMat(0x262626, 0.4));
    beak.rotation.x = Math.PI / 2 + 0.32;
    beak.position.set(0, -0.02, 0.2);
    head.add(beak);
    addRealisticEyes(head, { x: 0.11, y: 0.05, z: 0.1, radius: 0.04, iris: isEagle ? '#f0c420' : '#1c1c1c' });
    // Articulated Flapping Bird Wings
    for (const side of [-1, 1]) {
      const wRoot = new THREE.Group();
      wRoot.position.set(side * 0.22, 0.08, 0.04);
      const inner = new THREE.Mesh(new THREE.BoxGeometry(isEagle ? 0.75 : 0.54, 0.06, isEagle ? 0.42 : 0.3), isEagle ? bodyMat : accentMat);
      inner.position.x = side * (isEagle ? 0.36 : 0.26);
      wRoot.add(inner);
      const outer = new THREE.Group();
      outer.position.x = side * (isEagle ? 0.72 : 0.5);
      const tip = new THREE.Mesh(new THREE.BoxGeometry(isEagle ? 0.68 : 0.46, 0.05, isEagle ? 0.34 : 0.24), wing2Mat);
      tip.position.x = side * (isEagle ? 0.32 : 0.22);
      outer.add(tip);
      wRoot.add(outer);
      torso.add(wRoot);
      parts.wings.push({ root: wRoot, outer, side });
    }
    const tailFan = new THREE.Mesh(new THREE.BoxGeometry(isEagle ? 0.36 : 0.22, 0.05, isEagle ? 0.52 : 0.72), isEagle ? headMat : wing2Mat);
    tailFan.position.set(0, -0.04, -0.58);
    torso.add(tailFan);
    for (const s of [-1, 1]) {
      const leg = makeArticulatedLimb(0.16, 0.16, 0.042, 0.03, accentMat, accentMat, [1.2, 0.4, 1.5]);
      leg.hip.position.set(s * 0.12, -0.2, -0.02);
      torso.add(leg.hip);
      parts.legs.push(leg);
    }
  } else if (id === 'turtle') {
    parts.style = 'seal';
    parts.baseHeight = 0.4;
    const shellMat = makeFurMat({ id: 'turtle_shell', baseColor: '#2a6b43', undercoatColor: '#163d25', highlightColor: '#56a36b', pattern: 'spotted', seed: 118 }, 0.55, 0.28);
    const skinMat = makeSimpleMat(0x528f5c, 0.72);
    const bellyMat = makeSimpleMat(0xd9cc9c, 0.78);
    const torso = new THREE.Group();
    bodyPivot.add(torso);
    parts.torso = torso;
    // Domed Armored Turtle Carapace
    const shell = makeSphereMesh(0.46, shellMat, 1.08, 0.58, 1.28);
    shell.position.y = 0.08;
    torso.add(shell);
    const plastron = makeSphereMesh(0.42, bellyMat, 1.0, 0.28, 1.18);
    plastron.position.y = -0.06;
    torso.add(plastron);
    const head = new THREE.Group();
    head.position.set(0, 0.02, 0.64);
    torso.add(head);
    parts.head = head;
    head.add(makeSphereMesh(0.16, skinMat, 0.95, 0.85, 1.25));
    addRealisticEyes(head, { x: 0.11, y: 0.05, z: 0.1, radius: 0.04, iris: '#241a10' });
    for (const s of [-1, 1]) {
      const fFlipper = makeSphereMesh(0.28, skinMat, 1.55, 0.18, 0.62);
      fFlipper.position.set(s * 0.48, -0.04, 0.24);
      fFlipper.rotation.y = -s * 0.35;
      torso.add(fFlipper);
      parts.flippers.push(fFlipper);
      const bFlipper = makeSphereMesh(0.18, skinMat, 1.0, 0.16, 0.72);
      bFlipper.position.set(s * 0.32, -0.06, -0.44);
      torso.add(bFlipper);
    }
  } else {
    // Rich realistic 3D anatomical builder for all 50 expanded animal species!
    const extraSpec = getAnimalSpec(id);
    const m = extraSpec.model || { arch: 'quadruped', body: '#8c6d52', belly: '#c4ad96', accent: '#3b2e24', iris: '#4a3014' };
    const seed = id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0) * 17, 101);
    const isAqua = extraSpec.canDiveUnderwater;
    const isBirdArch = m.arch === 'bird' || m.arch === 'winged_quad';
    const bodyMat = makeFurMat(
      {
        id: `extra_${id}`,
        baseColor: m.body,
        undercoatColor: m.accent || m.body,
        highlightColor: m.belly || m.body,
        pattern: m.pattern || (isAqua ? 'sleek' : isBirdArch ? 'feathers' : 'solid'),
        patternColor: m.accent || '#222222',
        seed,
      },
      isAqua ? 0.28 : isBirdArch ? 0.65 : 0.85,
      isAqua ? 0.65 : m.arch === 'lizard' || m.arch === 'crustacean' ? 0.35 : 0
    );
    const bellyMat = makeSimpleMat(m.belly || m.body, isAqua ? 0.32 : 0.82);
    const accentMat = makeSimpleMat(m.accent || '#2a2a2a', isAqua ? 0.25 : 0.62, m.arch === 'crustacean' ? 0.2 : 0.05);
    const wingMat = makeFurMat(
      { id: `extra_w_${id}`, baseColor: m.wing || m.body, undercoatColor: m.accent || m.body, highlightColor: m.belly || '#ffffff', pattern: 'feathers', seed: seed + 7 },
      0.66
    );
    if (m.glow) {
      bodyMat.emissive = new THREE.Color('#ff5a14');
      bodyMat.emissiveIntensity = 0.42;
      wingMat.emissive = new THREE.Color('#ff9d1c');
      wingMat.emissiveIntensity = 0.38;
    }

    const torso = new THREE.Group();
    bodyPivot.add(torso);
    parts.torso = torso;

    if (m.arch === 'cetacean' || m.arch === 'fish') {
      parts.style = 'seal';
      parts.baseHeight = 0.45;
      const bodyLen = m.puffer ? 0.62 : m.compact ? 0.72 : 1.15;
      const bodyRad = m.puffer ? 0.44 : m.compact ? 0.32 : 0.36;
      const main = makeSphereMesh(bodyRad, bodyMat, m.puffer ? 1.05 : 0.88, m.puffer ? 1.02 : 0.92, bodyLen / bodyRad);
      torso.add(main);
      const under = makeSphereMesh(bodyRad * 0.85, bellyMat, 0.82, 0.62, (bodyLen / bodyRad) * 0.88);
      under.position.set(0, -bodyRad * 0.36, 0.06);
      torso.add(under);

      const head = new THREE.Group();
      head.position.set(0, 0.02, bodyLen * 0.82);
      torso.add(head);
      parts.head = head;
      head.add(makeSphereMesh(bodyRad * 0.68, bodyMat, 0.92, 0.84, m.melon ? 1.15 : 1.3));
      if (m.patch) {
        for (const s of [-1, 1]) {
          const patch = makeSphereMesh(0.11, bellyMat, 0.35, 0.6, 1.35);
          patch.position.set(s * 0.21, 0.06, -0.02);
          head.add(patch);
        }
      }
      if (m.tusk) {
        const tusk = new THREE.Mesh(new THREE.ConeGeometry(0.042, 1.35, 10), makeSimpleMat(0xf5ecd2, 0.25, 0.1));
        tusk.rotation.x = Math.PI / 2;
        tusk.position.set(0, 0.03, 0.85);
        tusk.castShadow = true;
        head.add(tusk);
      }
      if (m.bill) {
        const bill = new THREE.Mesh(new THREE.ConeGeometry(0.038, 1.25, 8), accentMat);
        bill.rotation.x = Math.PI / 2;
        bill.position.set(0, 0.02, 0.82);
        head.add(bill);
      }
      if (m.hammer) {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.12, 0.22), bodyMat);
        bar.position.set(0, 0.02, 0.24);
        head.add(bar);
        addRealisticEyes(head, { x: 0.42, y: 0.04, z: 0.26, radius: 0.045, iris: m.iris });
      } else {
        addRealisticEyes(head, { x: bodyRad * 0.56, y: 0.06, z: 0.14, radius: 0.046, iris: m.iris });
      }
      if (m.puffer) {
        const spGeo = new THREE.ConeGeometry(0.03, 0.18, 5);
        for (let i = 0; i < 24; i++) {
          const phi = Math.acos(1 - (2 * (i + 0.5)) / 24);
          const theta = Math.PI * (1 + Math.sqrt(5)) * i;
          const sp = new THREE.Mesh(spGeo, accentMat);
          const nx = Math.sin(phi) * Math.cos(theta);
          const ny = Math.cos(phi);
          const nz = Math.sin(phi) * Math.sin(theta);
          sp.position.set(nx * 0.44, ny * 0.42, nz * 0.48);
          sp.lookAt(nx * 2, ny * 2, nz * 2);
          sp.rotateX(Math.PI / 2);
          torso.add(sp);
        }
      }
      if (m.dorsal && m.dorsal > 0.04) {
        const dorsal = new THREE.Mesh(new THREE.ConeGeometry(0.14, m.dorsal, 6), bodyMat);
        dorsal.scale.set(0.32, 1.0, 1.2);
        dorsal.rotation.x = -0.35;
        dorsal.position.set(0, bodyRad + m.dorsal * 0.35, -0.08);
        torso.add(dorsal);
      }
      for (const s of [-1, 1]) {
        const fGroup = new THREE.Group();
        fGroup.position.set(s * bodyRad * 0.85, -0.1, 0.18);
        const fin = makeSphereMesh(0.22, bodyMat, 1.8, 0.18, 0.85);
        fin.position.set(s * 0.24, -0.02, -0.05);
        fin.rotation.y = -s * 0.35;
        fGroup.add(fin);
        torso.add(fGroup);
        parts.flippers.push(fGroup);
      }
      const tail = new THREE.Group();
      tail.position.set(0, 0, -bodyLen * 0.92);
      torso.add(tail);
      const fluke = makeSphereMesh(0.28, bodyMat, m.arch === 'cetacean' ? 1.85 : 0.26, m.arch === 'cetacean' ? 0.22 : 1.75, 0.88);
      fluke.position.z = -0.22;
      tail.add(fluke);
      parts.tail = { root: tail, segments: [tail] };
    } else if (m.arch === 'ray') {
      parts.style = 'seal';
      parts.baseHeight = 0.38;
      const disk = makeSphereMesh(0.46, bodyMat, m.span || 1.5, 0.22, 1.45);
      torso.add(disk);
      const under = makeSphereMesh(0.42, bellyMat, (m.span || 1.5) * 0.92, 0.14, 1.32);
      under.position.y = -0.05;
      torso.add(under);
      const head = new THREE.Group();
      head.position.set(0, 0.04, 0.56);
      torso.add(head);
      parts.head = head;
      addRealisticEyes(head, { x: 0.26, y: 0.05, z: 0.02, radius: 0.045, iris: m.iris });
      for (const s of [-1, 1]) {
        const wg = new THREE.Group();
        wg.position.set(s * 0.52, 0, 0.05);
        const wingBlade = makeSphereMesh(0.36, bodyMat, 1.85, 0.12, 1.05);
        wingBlade.position.set(s * 0.35, 0, -0.06);
        wg.add(wingBlade);
        torso.add(wg);
        parts.flippers.push(wg);
      }
      const tail = makeSegmentedTail(5, 0.05, 0.015, 0.26, accentMat);
      tail.root.position.set(0, 0, -0.62);
      torso.add(tail.root);
      parts.tail = tail;
    } else if (m.arch === 'cephalopod') {
      parts.style = 'seal';
      parts.baseHeight = 0.56;
      const mantle = makeSphereMesh(0.38, bodyMat, m.torpedo ? 0.72 : 1.05, m.torpedo ? 0.78 : 1.15, m.torpedo ? 1.85 : 1.12);
      mantle.position.set(0, m.torpedo ? 0.04 : 0.22, m.torpedo ? -0.25 : -0.06);
      torso.add(mantle);
      const head = new THREE.Group();
      head.position.set(0, 0.05, 0.36);
      torso.add(head);
      parts.head = head;
      head.add(makeSphereMesh(0.24, bodyMat, 1.05, 0.85, 1.0));
      addRealisticEyes(head, { x: 0.17, y: 0.06, z: 0.12, radius: 0.058, iris: m.iris, slit: true });
      const tentSegs = [];
      for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const arm = makeSegmentedTail(4, 0.072, 0.022, 0.24, i % 2 === 0 ? bodyMat : bellyMat);
        arm.root.position.set(Math.cos(ang) * 0.22, -0.1, Math.sin(ang) * 0.22 - (m.torpedo ? 0.45 : 0.0));
        arm.root.rotation.y = -ang + Math.PI / 2;
        torso.add(arm.root);
        tentSegs.push(...arm.segments);
        if (i < 2) parts.flippers.push(arm.root);
      }
      parts.tail = { root: torso, segments: tentSegs };
    } else if (m.arch === 'eel') {
      parts.style = 'snake';
      parts.baseHeight = 0.28;
      const head = new THREE.Group();
      head.position.set(0, 0.1, 0.48);
      torso.add(head);
      parts.head = head;
      head.add(makeSphereMesh(0.16, bodyMat, 0.9, 0.78, 1.45));
      addRealisticEyes(head, { x: 0.1, y: 0.04, z: 0.12, radius: 0.036, iris: m.iris });
      const tail = makeSegmentedTail(9, 0.14, 0.03, 0.28, bodyMat);
      tail.root.position.set(0, 0.08, 0.34);
      torso.add(tail.root);
      // Glowing electric dorsal fin strip along the eel's back
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.12, 1.65), new THREE.MeshStandardMaterial({ color: m.accent, emissive: m.accent, emissiveIntensity: 0.9 }));
      fin.position.set(0, 0.14, -0.75);
      tail.root.add(fin);
      parts.tail = tail;
    } else if (m.arch === 'crustacean') {
      parts.style = 'quadruped';
      parts.baseHeight = 0.34;
      const shell = makeSphereMesh(0.42, bodyMat, 1.32, 0.52, 1.05);
      torso.add(shell);
      const head = new THREE.Group();
      head.position.set(0, 0.14, 0.38);
      torso.add(head);
      parts.head = head;
      addRealisticEyes(head, { x: 0.15, y: 0.12, z: 0.08, radius: 0.046, iris: m.iris });
      // Giant front pincer arms
      for (const s of [-1, 1]) {
        const clawArm = new THREE.Group();
        clawArm.position.set(s * 0.44, 0.0, 0.28);
        const seg = makeCapsuleMesh(0.065, 0.32, bodyMat);
        seg.rotation.z = s * -0.7;
        seg.position.set(s * 0.16, 0, 0.14);
        const pincer = makeSphereMesh(0.14, accentMat, 0.72, 0.55, 1.45);
        pincer.position.set(s * 0.28, 0.02, 0.34);
        clawArm.add(seg, pincer);
        torso.add(clawArm);
      }
      for (const [lx, lz] of [[-0.44, 0.1], [0.44, 0.1], [-0.46, -0.18], [0.46, -0.18]]) {
        const limb = makeArticulatedLimb(0.18, 0.22, 0.048, 0.032, bodyMat, accentMat, [0.9, 0.5, 1.1]);
        limb.hip.position.set(lx, -0.05, lz);
        torso.add(limb.hip);
        parts.legs.push(limb);
      }
    } else if (m.arch === 'bird' || m.arch === 'winged_quad') {
      const isWingedQuad = m.arch === 'winged_quad';
      parts.style = isWingedQuad ? 'dragon' : 'bird';
      const legLen = m.longLegs ? 0.52 : 0.22;
      parts.baseHeight = isWingedQuad ? 0.78 : 0.42 + legLen;
      const chestMat = m.chest ? makeSimpleMat(m.chest, 0.78) : bellyMat;
      const bodyGeo = makeSphereMesh(isWingedQuad ? 0.36 : 0.28, bodyMat, isWingedQuad ? 0.92 : 0.88, 0.95, isWingedQuad ? 1.85 : 1.45);
      torso.add(bodyGeo);
      const breast = makeSphereMesh(0.24, chestMat, 0.86, 0.82, 1.1);
      breast.position.set(0, -0.04, 0.14);
      torso.add(breast);

      const neckH = m.longNeck ? 0.58 : 0.2;
      const head = new THREE.Group();
      head.position.set(0, 0.22 + neckH, isWingedQuad ? 0.62 : 0.34);
      torso.add(head);
      parts.head = head;
      if (m.longNeck) {
        const neck = makeCapsuleMesh(0.085, neckH, bodyMat);
        neck.position.set(0, -neckH * 0.48, -0.06);
        neck.rotation.x = 0.25;
        head.add(neck);
      }
      head.add(makeSphereMesh(0.18, isWingedQuad ? makeSimpleMat('#f5ecd6', 0.75) : bodyMat, 0.95, 0.95, 1.12));
      const beakLen = m.bigBeak ? 0.52 : 0.26;
      const beak = new THREE.Mesh(new THREE.ConeGeometry(m.bigBeak ? 0.11 : 0.065, beakLen, 8), accentMat);
      beak.rotation.x = Math.PI / 2 + 0.12;
      beak.position.set(0, -0.02, 0.18 + beakLen * 0.42);
      head.add(beak);
      if (m.crest) {
        for (let ci = -1; ci <= 1; ci++) {
          const pl = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.22, 6), accentMat);
          pl.position.set(ci * 0.045, 0.22, -0.02);
          pl.rotation.x = -0.25;
          head.add(pl);
        }
      }
      addRealisticEyes(head, { x: 0.11, y: 0.05, z: 0.1, radius: 0.042, iris: m.iris });

      // Articulated 2-joint wings!
      const span = m.wideWings ? 0.78 : isWingedQuad ? 0.72 : 0.52;
      for (const s of [-1, 1]) {
        const wRoot = new THREE.Group();
        wRoot.position.set(s * 0.24, 0.12, 0.04);
        const inner = makeSphereMesh(0.24, wingMat, span / 0.24, 0.18, 1.15);
        inner.position.set(s * span * 0.52, 0, -0.04);
        wRoot.add(inner);
        const outer = new THREE.Group();
        outer.position.set(s * span, 0, 0);
        const tip = makeSphereMesh(0.2, wingMat, (span * 0.85) / 0.2, 0.14, 0.92);
        tip.position.set(s * span * 0.42, 0, -0.05);
        outer.add(tip);
        wRoot.add(outer);
        torso.add(wRoot);
        parts.wings.push({ root: wRoot, outer, side: s });
      }

      if (m.fanTail) {
        const fan = new THREE.Group();
        fan.position.set(0, 0.14, -0.45);
        for (let fi = -3; fi <= 3; fi++) {
          const plume = makeSphereMesh(0.11, fi % 2 === 0 ? accentMat : wingMat, 0.55, 0.12, 2.8);
          plume.rotation.y = fi * 0.22;
          plume.rotation.x = 0.42;
          plume.position.set(fi * 0.1, 0.15, -0.35);
          fan.add(plume);
        }
        torso.add(fan);
        parts.tail = { root: fan, segments: [fan] };
      } else {
        const tail = makeSegmentedTail(3, 0.11, 0.04, 0.2, wingMat);
        tail.root.position.set(0, 0.02, isWingedQuad ? -0.62 : -0.4);
        torso.add(tail.root);
        parts.tail = tail;
      }

      const legList = isWingedQuad
        ? [[-0.24, -0.14, 0.36], [0.24, -0.14, 0.36], [-0.25, -0.14, -0.38], [0.25, -0.14, -0.38]]
        : [[-0.14, -0.2, -0.04], [0.14, -0.2, -0.04]];
      for (const [lx, ly, lz] of legList) {
        const limb = makeArticulatedLimb(legLen, legLen * 0.9, 0.055, 0.036, accentMat, accentMat, [1.2, 0.45, 1.5]);
        limb.hip.position.set(lx, ly, lz);
        torso.add(limb.hip);
        parts.legs.push(limb);
      }
    } else if (m.arch === 'lizard' || m.arch === 'amphibian') {
      parts.style = m.arch === 'amphibian' ? 'otter' : 'quadruped';
      parts.baseHeight = 0.36;
      const body = makeCapsuleMesh(0.22, 0.78, bodyMat);
      body.rotation.x = Math.PI / 2;
      torso.add(body);
      if (m.crest) {
        for (let ci = 0; ci < 7; ci++) {
          const sp = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.16, 5), accentMat);
          sp.position.set(0, 0.24, 0.34 - ci * 0.13);
          torso.add(sp);
        }
      }
      const head = new THREE.Group();
      head.position.set(0, 0.1, 0.56);
      torso.add(head);
      parts.head = head;
      head.add(makeSphereMesh(0.18, bodyMat, 1.05, 0.76, 1.38));
      addRealisticEyes(head, { x: 0.13, y: 0.06, z: 0.11, radius: 0.046, iris: m.iris, slit: m.arch === 'lizard' });
      if (m.gills) {
        for (const s of [-1, 1]) {
          for (let g = 0; g < 3; g++) {
            const frond = makeCapsuleMesh(0.025, 0.18, accentMat);
            frond.position.set(s * 0.21, 0.04 + (g - 1) * 0.07, -0.05);
            frond.rotation.z = s * (-1.15 + (g - 1) * 0.32);
            head.add(frond);
          }
        }
      }
      for (const [lx, lz] of [[-0.24, 0.28], [0.24, 0.28], [-0.25, -0.28], [0.25, -0.28]]) {
        const limb = makeArticulatedLimb(0.16, 0.16, 0.065, 0.048, bodyMat, accentMat, [1.4, 0.45, 1.6]);
        limb.hip.position.set(lx, -0.08, lz);
        torso.add(limb.hip);
        parts.legs.push(limb);
      }
      const tail = makeSegmentedTail(m.curledTail ? 6 : 5, 0.12, 0.025, 0.22, bodyMat);
      tail.root.position.set(0, -0.02, -0.5);
      if (m.curledTail) {
        tail.segments.forEach((sg, idx) => { sg.rotation.x = idx * 0.35; });
      }
      torso.add(tail.root);
      parts.tail = tail;
    } else if (m.arch === 'primate') {
      parts.style = 'quadruped';
      parts.baseHeight = 0.72;
      const chest = makeSphereMesh(0.36, bodyMat, 1.15, 1.22, 0.96);
      chest.position.set(0, 0.08, 0.08);
      torso.add(chest);
      if (m.silverback) {
        const saddle = makeSphereMesh(0.34, accentMat, 1.06, 0.92, 0.95);
        saddle.position.set(0, 0.14, -0.1);
        torso.add(saddle);
      }
      const head = new THREE.Group();
      head.position.set(0, 0.42, 0.34);
      torso.add(head);
      parts.head = head;
      head.add(makeSphereMesh(0.24, bodyMat, 1.02, 1.04, 1.0));
      const face = makeSphereMesh(0.16, bellyMat, 1.05, 0.85, 0.85);
      face.position.set(0, -0.05, 0.15);
      head.add(face);
      const nose = makeSphereMesh(0.055, noseMat, 1.2, 0.9, 0.75);
      nose.position.set(0, -0.02, 0.27);
      head.add(nose);
      addRealisticEyes(head, { x: 0.095, y: 0.05, z: 0.2, radius: 0.042, iris: m.iris });
      for (const s of [-1, 1]) {
        const ear = makeSphereMesh(m.koalaEars ? 0.13 : 0.065, m.koalaEars ? bellyMat : bodyMat, 0.8, 1.0, 0.4);
        ear.position.set(s * 0.23, m.koalaEars ? 0.1 : 0.04, -0.02);
        head.add(ear);
        parts.ears.push(ear);
      }
      for (const [lx, ly, lz, uL, lL] of [
        [-0.34, 0.02, 0.24, 0.34, 0.32],
        [0.34, 0.02, 0.24, 0.34, 0.32],
        [-0.26, -0.14, -0.22, 0.26, 0.24],
        [0.26, -0.14, -0.22, 0.26, 0.24],
      ]) {
        const limb = makeArticulatedLimb(uL, lL, 0.095, 0.072, bodyMat, accentMat, [1.2, 0.55, 1.4]);
        limb.hip.position.set(lx, ly, lz);
        torso.add(limb.hip);
        parts.legs.push(limb);
      }
    } else {
      // Realistic Sculpted Quadruped (Rhino, Hippo, Snow Leopard, Panther, Lynx, Hyena, Arctic Fox, Moose, Bison, Camel, Raccoon, Skunk, Badger, Capybara, Meerkat, Armadillo!)
      parts.style = 'quadruped';
      const uLen = m.tallLegs ? 0.42 : m.heavy ? 0.28 : 0.24;
      const lLen = m.tallLegs ? 0.42 : m.heavy ? 0.24 : 0.22;
      parts.baseHeight = uLen + lLen + 0.18;

      const tRad = m.heavy ? 0.4 : 0.27;
      const tLen = m.heavy ? 0.82 : 0.68;
      const main = makeCapsuleMesh(tRad, tLen, bodyMat);
      main.rotation.x = Math.PI / 2;
      torso.add(main);
      const under = makeSphereMesh(tRad * 0.85, bellyMat, 0.9, 0.68, 1.42);
      under.position.set(0, -tRad * 0.32, 0);
      torso.add(under);

      if (m.shaggy) {
        const mane = makeSphereMesh(tRad * 1.24, bodyMat, 1.15, 1.22, 1.05);
        mane.position.set(0, 0.14, 0.3);
        torso.add(mane);
      }
      if (m.mantle) {
        const cap = makeSphereMesh(tRad * 0.95, accentMat, 0.96, 0.5, 1.65);
        cap.position.set(0, tRad * 0.62, 0.05);
        torso.add(cap);
      }
      if (m.shell) {
        for (let b = -2; b <= 2; b++) {
          const band = makeSphereMesh(tRad * 1.06, b % 2 === 0 ? accentMat : bodyMat, 1.04, 0.92, 0.34);
          band.position.set(0, 0.06, b * 0.17);
          torso.add(band);
        }
      }
      if (m.humps) {
        for (const hz of [0.16, -0.22]) {
          const hump = makeSphereMesh(0.24, bodyMat, 0.82, 1.15, 0.92);
          hump.position.set(0, 0.34, hz);
          torso.add(hump);
        }
      }

      const head = new THREE.Group();
      head.position.set(0, m.tallLegs ? 0.42 : 0.18, tLen * 0.72 + 0.18);
      torso.add(head);
      parts.head = head;
      if (m.tallLegs) {
        const neck = makeCapsuleMesh(0.16, 0.38, bodyMat);
        neck.position.set(0, -0.18, -0.14);
        neck.rotation.x = 0.55;
        head.add(neck);
      }
      head.add(makeSphereMesh(m.heavy ? 0.28 : 0.21, bodyMat, 1.02, 0.92, 1.16));
      const snout = makeSphereMesh(m.wideSnout ? 0.24 : 0.13, bellyMat, m.wideSnout ? 1.28 : 0.92, 0.78, 1.25);
      snout.position.set(0, -0.05, m.heavy ? 0.26 : 0.18);
      head.add(snout);
      const nose = makeSphereMesh(0.05, noseMat, 1.2, 0.85, 0.8);
      nose.position.set(0, -0.01, m.heavy ? 0.44 : 0.31);
      head.add(nose);
      addRealisticEyes(head, { x: m.heavy ? 0.16 : 0.12, y: 0.06, z: 0.16, radius: 0.044, iris: m.iris, slit: !!m.catEars });

      if (m.orangeHat) {
        const orange = makeSphereMesh(0.11, new THREE.MeshStandardMaterial({ color: 0xff8c1a, roughness: 0.42 }), 1.05, 0.92, 1.05);
        orange.position.set(0, 0.24, 0.02);
        const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.02, 0.04), new THREE.MeshStandardMaterial({ color: 0x36a844 }));
        leaf.position.set(0.04, 0.35, 0.02);
        head.add(orange, leaf);
      }
      if (m.rhinoHorn) {
        const h1 = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.46, 8), accentMat);
        h1.position.set(0, 0.16, 0.38);
        h1.rotation.x = 0.28;
        const h2 = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.24, 8), accentMat);
        h2.position.set(0, 0.14, 0.18);
        head.add(h1, h2);
      }
      if (m.horns) {
        for (const s of [-1, 1]) {
          const h = new THREE.Mesh(new THREE.ConeGeometry(0.052, 0.34, 8), accentMat);
          h.position.set(s * 0.2, 0.24, 0.02);
          h.rotation.z = -s * 0.55;
          head.add(h);
        }
      }
      if (m.antlers) {
        for (const s of [-1, 1]) {
          const palm = makeSphereMesh(0.22, accentMat, 1.35, 0.26, 0.85);
          palm.position.set(s * 0.38, 0.32, -0.02);
          palm.rotation.z = s * 0.32;
          head.add(palm);
        }
      }
      for (const s of [-1, 1]) {
        const ear = m.foxEars || m.catEars
          ? new THREE.Mesh(new THREE.ConeGeometry(0.072, m.foxEars ? 0.22 : 0.15, 6), bodyMat)
          : makeSphereMesh(0.075, bodyMat, 0.8, 0.95, 0.45);
        ear.position.set(s * 0.16, 0.18, -0.04);
        ear.rotation.z = -s * 0.22;
        head.add(ear);
        parts.ears.push(ear);
      }

      const legX = m.heavy ? 0.27 : 0.19;
      const legZ = tLen * 0.52;
      for (const [lx, lz] of [[-legX, legZ], [legX, legZ], [-legX, -legZ], [legX, -legZ]]) {
        const limb = makeArticulatedLimb(uLen, lLen, m.heavy ? 0.115 : 0.072, m.heavy ? 0.095 : 0.052, bodyMat, accentMat);
        limb.hip.position.set(lx, -tRad * 0.35, lz);
        torso.add(limb.hip);
        parts.legs.push(limb);
      }

      const tail = makeSegmentedTail(m.longTail ? 5 : m.bobTail ? 2 : 3, m.longTail ? 0.09 : 0.07, 0.035, m.longTail ? 0.22 : 0.14, m.pattern === 'ringed' || m.pattern === 'striped' ? bodyMat : accentMat);
      tail.root.position.set(0, 0.04, -tLen * 0.72);
      torso.add(tail.root);
      parts.tail = tail;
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

  // Breathing idle life + subtle organic head curiosity & ear alertness when standing still!
  const breath = Math.sin(time * 3.1) * 0.024;
  if (torso) {
    torso.scale.set(1 + breath, 1 + breath * 0.85, 1);
  }

  // Reset rotations & crouch scale smoothly
  bodyPivot.rotation.set(0, 0, 0);
  bodyPivot.scale.set(1, 1, 1);
  bodyPivot.position.y = baseHeight;
  const isIdle = speedRatio < 0.08 && !isFlying && !isUnderwater && !isBurrowed && attackTimer <= 0 && ragdollTimer <= 0;
  if (head) {
    head.rotation.z = isIdle ? Math.sin(time * 1.15) * 0.055 : 0;
    head.rotation.x = isIdle ? Math.sin(time * 0.85) * 0.045 : 0;
    head.rotation.y = isIdle ? Math.sin(time * 0.72) * 0.14 : 0;
  }
  if (ears && ears.length > 0 && isIdle) {
    const earTwitch = Math.pow(Math.max(0, Math.sin(time * 2.3)), 10) * 0.18;
    ears.forEach((e, idx) => {
      if (e && e.rotation) e.rotation.z = (idx % 2 === 0 ? 1 : -1) * earTwitch;
    });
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
    if (animalId === 'hamster' || animalId === 'hedgehog' || animalId === 'panda') {
      bodyPivot.rotation.x = time * 19;
      bodyPivot.position.y = baseHeight + Math.abs(Math.sin(time * 19)) * 0.14;
      return;
    }
    if (animalId === 'seal' || animalId === 'penguin') {
      bodyPivot.position.y = baseHeight * 0.65;
      bodyPivot.rotation.x = animalId === 'penguin' ? Math.PI / 2 - 0.15 : 0.08;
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
    if (animalId === 'otter' || animalId === 'turtle' || animalId === 'alligator') {
      bodyPivot.rotation.y = (1 - attackTimer / 0.45) * Math.PI * 2;
    } else if (animalId === 'red_panda' || animalId === 'bear' || animalId === 'polar_bear') {
      bodyPivot.rotation.x = -0.82 * t;
      bodyPivot.position.y = baseHeight + 0.25 * t;
      if (legs[0] && legs[1]) {
        legs[0].hip.rotation.x = -1.2 * t + Math.sin(time * 32) * 0.5;
        legs[1].hip.rotation.x = -1.2 * t - Math.sin(time * 32) * 0.5;
      }
    } else if (animalId === 'seal' || animalId === 'panda') {
      bodyPivot.position.y = baseHeight + 0.35 * t;
      bodyPivot.rotation.z = Math.sin(attackTimer * 24) * 0.45;
    } else if (animalId === 'hamster') {
      cheeks.forEach((c) => c.scale.setScalar(1 + 0.48 * t));
    } else if (animalId === 'snake' || animalId === 'python') {
      bodyPivot.position.y = baseHeight + 0.25 * t;
      bodyPivot.position.z = 0.48 * t;
      if (head) head.rotation.x = -0.28 * t;
    } else if (animalId === 'dragon' || animalId === 'lion' || animalId === 'wolf' || animalId === 'elephant') {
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

  // Underwater swimming for Otter, Seal, Alligator, Dolphin, Shark, Penguin, Turtle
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
      const g = Math.sin(time * 9.5);
      bodyPivot.position.y = baseHeight + Math.max(0, g) * 0.16;
      bodyPivot.rotation.x = animalId === 'penguin' ? 0 : Math.cos(time * 9.5) * 0.18;
      if (animalId === 'penguin') bodyPivot.rotation.z = Math.sin(time * 10) * 0.18;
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

  if (style === 'flying_squirrel' && wings.length === 2) {
    if (isFlying || !isGrounded) {
      // Spread furry patagium gliding membranes wide open & stretch all 4 legs outward like a real gliding squirrel!
      const soarWave = Math.sin(time * 5.8) * 0.14;
      bodyPivot.rotation.x = 0.08 + Math.sin(time * 3.5) * 0.05;
      bodyPivot.rotation.z = Math.sin(time * 2.6) * 0.1;
      wings[0].scale.set(1.08, 1, 1.05);
      wings[1].scale.set(1.08, 1, 1.05);
      wings[0].rotation.z = -0.08 - soarWave;
      wings[1].rotation.z = 0.08 + soarWave;
      legs.forEach((l, i) => {
        const isLeft = i % 2 === 0;
        l.hip.rotation.z = isLeft ? -1.05 : 1.05;
        l.hip.rotation.x = i < 2 ? -0.35 : 0.35;
        l.knee.rotation.x = 0;
      });
      if (tail && tail.segments) {
        tail.segments.forEach((seg, idx) => {
          seg.rotation.y = Math.sin(time * 3.4 - idx * 0.4) * 0.12;
          seg.rotation.x = 0.04;
        });
      }
      return;
    } else {
      // Fold patagium membranes neatly along the sides while scampering on land!
      wings[0].scale.set(0.28, 1, 0.85);
      wings[1].scale.set(0.28, 1, 0.85);
      wings[0].rotation.z = 1.25;
      wings[1].rotation.z = -1.25;
      legs.forEach((l) => {
        l.hip.rotation.z = 0;
      });
    }
  }

  // Quadruped / Otter on land / Hamster / Platypus on land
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

  // Expressive tail sway, subtle real-life chest breathing & natural ear twitches
  const chestBreath = 1 + Math.sin(time * (moving ? 6.5 : 2.3)) * (moving ? 0.018 : 0.022);
  if (rig.parts && rig.parts.torso) {
    rig.parts.torso.scale.set(chestBreath, 1 + (chestBreath - 1) * 0.65, 1);
  }
  if (tail && tail.segments) {
    const swaySpeed = animalId === 'dog' ? 9.0 : 3.2;
    const swayAmp = animalId === 'dog' ? 0.32 : 0.14;
    tail.segments.forEach((seg, idx) => {
      seg.rotation.y = Math.sin(time * swaySpeed - idx * 0.55) * swayAmp;
      seg.rotation.x = Math.cos(time * 2.4 - idx * 0.4) * 0.06;
    });
  }

  if (head) {
    head.rotation.y = Math.sin(time * 1.5) * 0.11;
    head.rotation.x = Math.sin(time * 2.3) * 0.04;
  }
  ears.forEach((e, i) => {
    const twitch = Math.pow(Math.max(0, Math.sin(time * 1.7 + i * 2.7)), 14) * 0.22;
    e.rotation.x = Math.sin(time * 4.2 + i * 2.1) * 0.05 + twitch;
  });
}
