import { WORLD_RADIUS, getCoastlineX } from './world.js';
import { ZOO_BOUNDS } from './zoo_and_prey.js';
import { CITY_RADIUS, SHELTER_BOUNDS } from './city_server.js';

/**
 * Renders both the live corner Minimap and the Full-Screen Interactive Map
 * (supports "world" view, "house" floorplan view, and separate "city" Big City Server map!).
 */
export function renderMapCanvas(canvas, state, mode = 'world') {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  if (state.activeServer === 'city' && mode !== 'house') {
    drawCityServerMap(ctx, w, h, state, mode);
    return;
  }

  if (mode === 'house') {
    drawHouseFloorplan(ctx, w, h, state);
    return;
  }

  const range = mode === 'mini' ? 185 : WORLD_RADIUS + 10;
  const centerX = mode === 'mini' ? state.playerPos.x : 0;
  const centerZ = mode === 'mini' ? state.playerPos.z : 0;

  const toX = (wx) => ((wx - centerX) / (range * 2) + 0.5) * w;
  const toY = (wz) => ((wz - centerZ) / (range * 2) + 0.5) * h;
  const scale = w / (range * 2);

  const R = WORLD_RADIUS + 20;

  // 1. Background biome zones across the 10x BIGGER (4,100 x 4,100) World Platform!
  // Big Forest (Base NW/Central-West)
  ctx.fillStyle = '#2d5c2c';
  ctx.fillRect(0, 0, w, h);

  // 🌋 Volcanic Caldera (Far-NW: x < -210, z < -190)
  ctx.fillStyle = '#382a2c';
  ctx.fillRect(toX(-R), toY(-R), (R - 210) * scale, (R - 190) * scale);
  // Glowing Volcanic Lava Crater
  ctx.fillStyle = '#ff571a';
  ctx.beginPath();
  ctx.arc(toX(-420), toY(-400), Math.max(4, 34 * scale), 0, Math.PI * 2);
  ctx.fill();

  // 🌴 Tropical Rainforest Jungle (Far-West: x < -220, -190..150)
  ctx.fillStyle = '#146632';
  ctx.fillRect(toX(-R), toY(-190), (R - 220) * scale, 340 * scale);

  // 🍄 Glowing Mushroom Highlands (Far-North: -210..10, z < -220)
  ctx.fillStyle = '#5c4273';
  ctx.fillRect(toX(-210), toY(-R), 220 * scale, (R - 220) * scale);

  // ❄️ Snow Places (NE: x >= 10, -250..-22)
  ctx.fillStyle = '#dcebf7';
  ctx.fillRect(toX(10), toY(-250), 220 * scale, 228 * scale);

  // 🔮 Crystal Cavern Peaks (Far-NE: x >= 10, z < -250)
  ctx.fillStyle = '#b49ce8';
  ctx.fillRect(toX(10), toY(-R), 220 * scale, (R - 250) * scale);

  // 🦒 Golden Savanna (Far-SW: x < -210, z >= 150)
  ctx.fillStyle = '#c49642';
  ctx.fillRect(toX(-R), toY(150), (R - 210) * scale, (R - 150) * scale);

  // 🏜️ Golden Desert (South-Central: -210..coast, 38..280)
  ctx.fillStyle = '#dfae60';
  ctx.fillRect(toX(-210), toY(38), 420 * scale, 242 * scale);

  // 🌸 Cherry Blossom Valley (Far-South: -210..coast, z >= 280)
  ctx.fillStyle = '#99cc7a';
  ctx.fillRect(toX(-210), toY(280), 420 * scale, (R - 280) * scale);
  ctx.fillStyle = 'rgba(255, 166, 201, 0.55)';
  ctx.fillRect(toX(-210), toY(280), 420 * scale, (R - 280) * scale);
  // Koi Pond in Cherry Blossom Valley
  ctx.fillStyle = '#2ea8d4';
  ctx.beginPath();
  ctx.arc(toX(-50), toY(465), Math.max(4, 18 * scale), 0, Math.PI * 2);
  ctx.fill();

  // Neighborhood Meadow (center)
  ctx.fillStyle = '#5a9c46';
  ctx.fillRect(toX(-62), toY(-26), 124 * scale, 70 * scale);

  // Desert Oasis
  ctx.fillStyle = '#26a0c4';
  ctx.beginPath();
  ctx.arc(toX(-92), toY(118), Math.max(3.5, 13 * scale), 0, Math.PI * 2);
  ctx.fill();

  // Sandy Coastline & 5 Colossal Ocean Biomes (East: x = 155..WORLD_RADIUS!)
  ctx.fillStyle = '#e7cf93';
  ctx.beginPath();
  ctx.moveTo(w, 0);
  for (let z = -R; z <= R; z += 40) {
    ctx.lineTo(toX(getCoastlineX(z) - 16), toY(z));
  }
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(w, 0);
  for (let z = -R; z <= R; z += 36) {
    ctx.lineTo(toX(getCoastlineX(z) + 1), toY(z));
  }
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.clip();

  // 1) Vibrant Coral Reef
  ctx.fillStyle = '#1fa8c4';
  ctx.fillRect(0, toY(-210), w, 305 * scale);
  // 2) Giant Kelp Forest
  ctx.fillStyle = '#167a63';
  ctx.fillRect(0, toY(95), w, 245 * scale);
  // 3) Frozen Arctic Sea
  ctx.fillStyle = '#7ac5e0';
  ctx.fillRect(0, toY(-R), w, (R - 210) * scale);
  // 4) Shipwreck Lagoon
  ctx.fillStyle = '#208088';
  ctx.fillRect(0, toY(340), w, (R - 340) * scale);
  // 5) Bioluminescent Abyss Trench
  ctx.fillStyle = '#0c2345';
  ctx.beginPath();
  ctx.moveTo(w, toY(-210));
  for (let z = -210; z <= 340; z += 24) {
    ctx.lineTo(toX(getCoastlineX(z) + 200), toY(z));
  }
  ctx.lineTo(w, toY(340));
  ctx.closePath();
  ctx.fill();

  // Visual ocean landmarks (Icebergs, Shipwreck, Abyss Vents)
  ctx.fillStyle = '#eef8ff';
  for (const [ix, iz] of [[240, -280], [380, -340], [520, -290], [290, -460], [460, -510]]) {
    ctx.beginPath();
    ctx.arc(toX(ix), toY(iz), Math.max(3, 14 * scale), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#7a4b26';
  ctx.fillRect(toX(298), toY(428), Math.max(5, 22 * scale), Math.max(7, 30 * scale));
  ctx.fillStyle = '#4ef7ff';
  for (const [ax, az] of [[420, -80], [490, 30], [440, 160], [540, 240], [470, -140]]) {
    ctx.beginPath();
    ctx.arc(toX(ax), toY(az), Math.max(2.5, 8 * scale), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Ocean Pier
  ctx.fillStyle = '#9c6e44';
  const pierX = getCoastlineX(26) - 4;
  ctx.fillRect(toX(pierX), toY(23.5), 28 * scale, Math.max(2.5, 5 * scale));

  // 2. Expanded Town Streets + Connected Main-World Pet Adoption Center!
  ctx.fillStyle = '#474c54';
  ctx.fillRect(toX(-112), toY(21.4), 232 * scale, Math.max(2.5, 9.4 * scale));
  ctx.fillRect(toX(-93), toY(-38.4), 186 * scale, Math.max(2.2, 8.8 * scale));
  ctx.fillRect(toX(-48.4), toY(-50), Math.max(2.2, 8.8 * scale), 108 * scale);
  ctx.fillRect(toX(-100.3), toY(-38), Math.max(2.2, 8.6 * scale), 96 * scale);
  ctx.fillRect(toX(39.6), toY(-46), Math.max(2.2, 8.8 * scale), 96 * scale);
  ctx.fillRect(toX(91.7), toY(-50), Math.max(2.2, 8.6 * scale), 108 * scale);

  // Connected Main-World Pet Adoption Center (blue building at -102..-70, 42..68)
  ctx.fillStyle = '#2e8bc0';
  ctx.fillRect(toX(-102), toY(42), 32 * scale, 26 * scale);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(toX(-102), toY(42), 32 * scale, 26 * scale);

  // 16 Realistic Neighbor Houses
  ctx.fillStyle = '#d4b48c';
  for (const c of state.world.cottages) {
    ctx.fillRect(toX(c.x - c.w / 2), toY(c.z - c.d / 2), Math.max(2.2, c.w * scale), Math.max(2.2, c.d * scale));
  }

  // 3. The Owner's Entire House (with internal room walls visible!)
  ctx.fillStyle = '#f4ead8';
  ctx.strokeStyle = '#73452c';
  ctx.lineWidth = Math.max(1.2, 0.8 * scale);
  ctx.fillRect(toX(-14), toY(-10), 28 * scale, 18 * scale);
  ctx.strokeRect(toX(-14), toY(-10), 28 * scale, 18 * scale);
  // Internal room cross lines
  ctx.beginPath();
  ctx.moveTo(toX(-14), toY(-1));
  ctx.lineTo(toX(14), toY(-1));
  ctx.moveTo(toX(0), toY(-10));
  ctx.lineTo(toX(0), toY(8));
  ctx.stroke();

  // 4. Expanded High-Security 3D City Zoo Compound + 4 Other Habitats + Inner Enclosure + 6 Live Spotlights!
  ctx.fillStyle = 'rgba(130,136,134,0.88)';
  ctx.fillRect(
    toX(ZOO_BOUNDS.minX),
    toY(ZOO_BOUNDS.minZ),
    (ZOO_BOUNDS.maxX - ZOO_BOUNDS.minX) * scale,
    (ZOO_BOUNDS.maxZ - ZOO_BOUNDS.minZ) * scale
  );
  ctx.strokeStyle = '#2c6e49';
  ctx.lineWidth = 2;
  ctx.strokeRect(
    toX(ZOO_BOUNDS.minX),
    toY(ZOO_BOUNDS.minZ),
    (ZOO_BOUNDS.maxX - ZOO_BOUNDS.minX) * scale,
    (ZOO_BOUNDS.maxZ - ZOO_BOUNDS.minZ) * scale
  );
  // 4 Hostile Neighboring Zoo Habitats (Lion Savanna, Cougar Canyon, Python Jungle, Dragon Ice)
  if (state.zoo.habitats) {
    for (const hab of state.zoo.habitats) {
      ctx.fillStyle = hab.mapColor;
      ctx.fillRect(
        toX(hab.minX),
        toY(hab.minZ),
        (hab.maxX - hab.minX) * scale,
        (hab.maxZ - hab.minZ) * scale
      );
      ctx.strokeStyle = 'rgba(40,40,40,0.55)';
      ctx.lineWidth = 1;
      ctx.strokeRect(
        toX(hab.minX),
        toY(hab.minZ),
        (hab.maxX - hab.minX) * scale,
        (hab.maxZ - hab.minZ) * scale
      );
    }
  }
  // Territorial Zoo Habitat Animals (orange danger dots)
  if (state.zoo.zooAnimals) {
    ctx.fillStyle = '#ff6b2b';
    for (const za of state.zoo.zooAnimals) {
      ctx.beginPath();
      ctx.arc(toX(za.pos.x), toY(za.pos.z), mode === 'mini' ? 2.6 : 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // Inner Holding Enclosure
  ctx.fillStyle = '#5e9145';
  ctx.fillRect(
    toX(ZOO_BOUNDS.enclosureMinX),
    toY(ZOO_BOUNDS.enclosureMinZ),
    (ZOO_BOUNDS.enclosureMaxX - ZOO_BOUNDS.enclosureMinX) * scale,
    (ZOO_BOUNDS.enclosureMaxZ - ZOO_BOUNDS.enclosureMinZ) * scale
  );
  // Live sweeping Spotlight beams
  for (const sp of state.zoo.spotlights) {
    ctx.fillStyle = 'rgba(255, 232, 95, 0.55)';
    ctx.beginPath();
    ctx.arc(toX(sp.target.x), toY(sp.target.z), Math.max(3, sp.radius * scale), 0, Math.PI * 2);
    ctx.fill();
  }

  // 5. Wild Freedom Sanctuary Arch
  const sp = state.world.sanctuaryPos;
  ctx.fillStyle = state.sanctuaryUnlocked ? '#4ef2b0' : '#a8b5b0';
  ctx.beginPath();
  ctx.arc(toX(sp.x), toY(sp.z), mode === 'mini' ? 5 : 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Player's Cozy 3D Nest Marker
  if (state.nestPos) {
    ctx.fillStyle = '#ff9be0';
    ctx.beginPath();
    ctx.arc(toX(state.nestPos.x), toY(state.nestPos.z), mode === 'mini' ? 4.8 : 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#4a1b39';
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }

  // 6. 3D Prey Dots
  ctx.fillStyle = '#a8ff78';
  for (const p of state.zoo.preyList) {
    if (!p.alive) continue;
    ctx.beginPath();
    ctx.arc(toX(p.pos.x), toY(p.pos.z), mode === 'mini' ? 2.2 : 2.8, 0, Math.PI * 2);
    ctx.fill();
  }

  // 7. Escape Tokens
  for (const t of state.world.tokens) {
    if (t.collected) continue;
    ctx.fillStyle = t.underwater ? '#5cf2ff' : '#ffd845';
    ctx.beginPath();
    ctx.arc(toX(t.x), toY(t.z), mode === 'mini' ? 4.2 : 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#1b1b1b';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  // 8. Owners (Red), Zookeepers (Teal), and Brown-Uniform Hunters (Brown!)
  for (const npc of state.npcs) {
    if (npc.server !== 'wildlands') continue;
    ctx.fillStyle = npc.role === 'zookeeper' ? '#2df2d0' : npc.role === 'hunter' ? '#9c5a24' : '#ff4d4d';
    ctx.beginPath();
    ctx.arc(toX(npc.pos.x), toY(npc.pos.z), mode === 'mini' ? 3.8 : 4.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#111';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // 9. Biome Labels across the 10x BIGGER World (in full World Map mode)
  if (mode === 'world') {
    ctx.font = '700 12px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    const labels = [
      { text: '🏠 HOUSE', x: 0, z: -12, col: '#fff5e0' },
      { text: '🌲 BIG FOREST', x: -125, z: -95, col: '#eefbe8' },
      { text: '✨ SANCTUARY', x: -118, z: -160, col: '#7affcb' },
      { text: '❄️ SNOW PLACES', x: 75, z: -135, col: '#eef8ff' },
      { text: '🏜️ GOLDEN DESERT', x: -105, z: 185, col: '#ffe9b8' },
      { text: '🦁 MAX-SEC ZOO', x: 22, z: 138, col: '#ffe878' },
      { text: '🌋 VOLCANIC CALDERA', x: -420, z: -435, col: '#ffb38a' },
      { text: '🌴 TROPICAL JUNGLE', x: -430, z: -20, col: '#a8ffbf' },
      { text: '🍄 MUSHROOM HIGHLANDS', x: -100, z: -430, col: '#f5ccff' },
      { text: '🔮 CRYSTAL PEAKS', x: 85, z: -445, col: '#d8c4ff' },
      { text: '🦒 GOLDEN SAVANNA', x: -425, z: 390, col: '#ffebb0' },
      { text: '🌸 CHERRY BLOSSOM', x: -50, z: 495, col: '#ffd1e8' },
      { text: '🧊 ARCTIC SEA', x: 410, z: -420, col: '#e8fbff' },
      { text: '🪸 CORAL REEF', x: 260, z: -55, col: '#b8fffa' },
      { text: '🌿 KELP FOREST', x: 265, z: 215, col: '#a8ffcf' },
      { text: '🏴‍☠️ SHIPWRECK LAGOON', x: 400, z: 495, col: '#ffe399' },
      { text: '🌌 ABYSS TRENCH', x: 500, z: 65, col: '#70f7ff' },
    ];
    for (const lb of labels) {
      ctx.fillStyle = 'rgba(10,16,22,0.68)';
      const m = ctx.measureText(lb.text);
      const lx = toX(lb.x);
      const ly = toY(lb.z);
      ctx.fillRect(lx - m.width / 2 - 5, ly - 10, m.width + 10, 15);
      ctx.fillStyle = lb.col;
      ctx.fillText(lb.text, lx, ly + 1);
    }
  }

  // 10. Player Directional Arrow
  const px = toX(state.playerPos.x);
  const py = toY(state.playerPos.z);
  ctx.save();
  ctx.translate(px, py);
  ctx.rotate(-state.playerYaw + Math.PI);
  ctx.fillStyle = state.isBurrowed ? '#d98a4a' : state.isUnderwater ? '#4df2ff' : state.isCrouching ? '#c084fc' : '#ffffff';
  ctx.strokeStyle = '#111820';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, -8);
  ctx.lineTo(6, 6);
  ctx.lineTo(0, 3);
  ctx.lineTo(-6, 6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

/**
 * Detailed architectural floorplan map of the Whole Entire House + Backyard + Front Street.
 */
function drawHouseFloorplan(ctx, w, h, state) {
  const minX = -26;
  const maxX = 26;
  const minZ = -24;
  const maxZ = 32;
  const toX = (wx) => ((wx - minX) / (maxX - minX)) * w;
  const toY = (wz) => ((wz - minZ) / (maxZ - minZ)) * h;
  const sx = w / (maxX - minX);
  const sy = h / (maxZ - minZ);

  // Yard grass
  ctx.fillStyle = '#5c9c47';
  ctx.fillRect(0, 0, w, h);

  // Little Street at bottom
  ctx.fillStyle = '#40454d';
  ctx.fillRect(0, toY(21.4), w, 9.2 * sy);
  ctx.strokeStyle = '#f2ca46';
  ctx.lineWidth = 2;
  ctx.setLineDash([10, 10]);
  ctx.beginPath();
  ctx.moveTo(0, toY(26));
  ctx.lineTo(w, toY(26));
  ctx.stroke();
  ctx.setLineDash([]);

  // Backyard fence outline
  ctx.strokeStyle = '#7c5330';
  ctx.lineWidth = 4;
  ctx.strokeRect(toX(-24), toY(-22), 48 * sx, 36 * sy);

  // Porches
  ctx.fillStyle = '#ad7e52';
  ctx.fillRect(toX(-4), toY(8), 8 * sx, 3.6 * sy);
  ctx.fillRect(toX(3), toY(-13.4), 8 * sx, 3.4 * sy);

  // House Interior Wood Floor
  ctx.fillStyle = '#dcb98e';
  ctx.fillRect(toX(-14), toY(-10), 28 * sx, 18 * sy);

  // Room tint fills
  ctx.fillStyle = 'rgba(180,82,61,0.18)';
  ctx.fillRect(toX(-14), toY(-1), 14 * sx, 9 * sy); // Living Room
  ctx.fillStyle = 'rgba(215,230,238,0.35)';
  ctx.fillRect(toX(0), toY(-1), 14 * sx, 9 * sy); // Kitchen
  ctx.fillStyle = 'rgba(92,124,158,0.22)';
  ctx.fillRect(toX(-14), toY(-10), 14 * sx, 9 * sy); // Bedroom
  ctx.fillStyle = 'rgba(82,158,88,0.22)';
  ctx.fillRect(toX(0), toY(-10), 14 * sx, 9 * sy); // Sunroom

  // Furniture footprints
  ctx.fillStyle = '#3f657d';
  ctx.fillRect(toX(-11.8), toY(1), 2 * sx, 4.8 * sy); // Sofa
  ctx.fillStyle = '#7c5332';
  ctx.fillRect(toX(-8.3), toY(2), 1.8 * sx, 2.8 * sy); // Coffee table
  ctx.fillStyle = '#d98a4a';
  ctx.beginPath();
  ctx.arc(toX(-5.8), toY(6.2), 1.15 * sx, 0, Math.PI * 2); // Pet bed
  ctx.fill();
  ctx.fillStyle = '#5c7c9e';
  ctx.fillRect(toX(-12.6), toY(-7.7), 4.8 * sx, 3.8 * sy); // Bed
  ctx.fillStyle = '#8f623d';
  ctx.fillRect(toX(5), toY(2.7), 3.6 * sx, 2.2 * sy); // Kitchen Table

  // Exterior & Interior Walls with Door Gaps!
  ctx.strokeStyle = '#36261a';
  ctx.lineWidth = 5;
  const wallSegs = [
    [-14, 8, -2.2, 8], [2.2, 8, 14, 8], // Front door gap
    [-14, -10, 4.5, -10], [9.5, -10, 14, -10], // Back door gap
    [-14, -10, -14, 1.5], [-14, 4.5, -14, 8], // Side pet flap gap
    [14, -10, 14, 8],
    [-14, -1, -7.5, -1], [-3.5, -1, 4.5, -1], [8.5, -1, 14, -1],
    [0, -10, 0, -5.5], [0, -2, 0, 2.2], [0, 5.5, 0, 8],
  ];
  for (const [x1, z1, x2, z2] of wallSegs) {
    ctx.beginPath();
    ctx.moveTo(toX(x1), toY(z1));
    ctx.lineTo(toX(x2), toY(z2));
    ctx.stroke();
  }

  // Clear Room & Exit Labels
  ctx.font = '700 13px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  const roomLabels = [
    ['LIVING ROOM', -7, 3.2, '#2d1c10'],
    ['🛏️ PET BED', -5.8, 6.6, '#5c2d0c'],
    ['KITCHEN', 7, 3.6, '#1f2d38'],
    ['BEDROOM', -7, -5.4, '#1c2a3a'],
    ['SUNROOM', 7, -5.4, '#1b3b1e'],
    ['🚪 FRONT DOOR', 0, 9.8, '#ffffff'],
    ['🚪 BACK PATIO', 7, -11.8, '#ffffff'],
    ['🐾 PET FLAP', -16.8, 3.0, '#ffffff'],
    ['🛣️ LITTLE STREET', 0, 26.5, '#ffe066'],
  ];
  for (const [text, rx, rz, col] of roomLabels) {
    ctx.fillStyle = col;
    ctx.fillText(text, toX(rx), toY(rz));
  }

  // NPCs inside/around house
  for (const npc of state.npcs) {
    if (npc.pos.x < minX || npc.pos.x > maxX || npc.pos.z < minZ || npc.pos.z > maxZ) continue;
    ctx.fillStyle = npc.role === 'zookeeper' ? '#2df2d0' : '#ff4d4d';
    ctx.beginPath();
    ctx.arc(toX(npc.pos.x), toY(npc.pos.z), 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#111';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  // Player marker if in house/yard range
  if (
    state.playerPos.x >= minX &&
    state.playerPos.x <= maxX &&
    state.playerPos.z >= minZ &&
    state.playerPos.z <= maxZ
  ) {
    ctx.save();
    ctx.translate(toX(state.playerPos.x), toY(state.playerPos.z));
    ctx.rotate(-state.playerYaw + Math.PI);
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#111';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.lineTo(7, 7);
    ctx.lineTo(0, 4);
    ctx.lineTo(-7, 7);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
}

/**
 * Dedicated Map for the separate Big City Server (far from any forest!)
 * Shows skyscrapers, downtown avenues, central fountain, 3D Pet Shelter, Adopters, Hunters & City Tokens.
 */
function drawCityServerMap(ctx, w, h, state, mode) {
  const range = mode === 'mini' ? 75 : CITY_RADIUS + 5;
  const cx = mode === 'mini' ? state.playerPos.x : 0;
  const cz = mode === 'mini' ? state.playerPos.z : 0;
  const toX = (wx) => ((wx - cx) / (range * 2) + 0.5) * w;
  const toY = (wz) => ((wz - cz) / (range * 2) + 0.5) * h;
  const scale = w / (range * 2);

  // Asphalt city base
  ctx.fillStyle = '#383d45';
  ctx.fillRect(0, 0, w, h);

  // Dashed yellow downtown avenues
  ctx.strokeStyle = '#f2ca46';
  ctx.lineWidth = Math.max(1, scale * 0.6);
  ctx.setLineDash([5, 5]);
  for (const rz of [22, -32, 74]) {
    ctx.beginPath();
    ctx.moveTo(toX(-125), toY(rz));
    ctx.lineTo(toX(125), toY(rz));
    ctx.stroke();
  }
  for (const rx of [-52, 52]) {
    ctx.beginPath();
    ctx.moveTo(toX(rx), toY(-125));
    ctx.lineTo(toX(rx), toY(125));
    ctx.stroke();
  }
  ctx.setLineDash([]);

  // Skyscrapers
  ctx.fillStyle = '#68788a';
  ctx.strokeStyle = '#252c36';
  ctx.lineWidth = 1.5;
  for (const b of state.cityServer.buildings) {
    ctx.fillRect(toX(b.x - b.w / 2), toY(b.z - b.d / 2), b.w * scale, b.d * scale);
    ctx.strokeRect(toX(b.x - b.w / 2), toY(b.z - b.d / 2), b.w * scale, b.d * scale);
  }

  // Central City Plaza & Water Fountain
  ctx.fillStyle = '#aeb4ba';
  ctx.beginPath();
  ctx.arc(toX(0), toY(48), 16 * scale, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#26b2d9';
  ctx.beginPath();
  ctx.arc(toX(0), toY(48), 6.8 * scale, 0, Math.PI * 2);
  ctx.fill();

  // 3D Pet Shelter Footprint + Kennel
  ctx.fillStyle = '#f0ebe3';
  ctx.strokeStyle = '#3686b8';
  ctx.lineWidth = 2.2;
  ctx.fillRect(
    toX(SHELTER_BOUNDS.minX),
    toY(SHELTER_BOUNDS.minZ),
    (SHELTER_BOUNDS.maxX - SHELTER_BOUNDS.minX) * scale,
    (SHELTER_BOUNDS.maxZ - SHELTER_BOUNDS.minZ) * scale
  );
  ctx.strokeRect(
    toX(SHELTER_BOUNDS.minX),
    toY(SHELTER_BOUNDS.minZ),
    (SHELTER_BOUNDS.maxX - SHELTER_BOUNDS.minX) * scale,
    (SHELTER_BOUNDS.maxZ - SHELTER_BOUNDS.minZ) * scale
  );

  // City Tokens
  for (const t of state.cityServer.cityTokens) {
    if (t.collected) continue;
    ctx.fillStyle = '#ffd845';
    ctx.beginPath();
    ctx.arc(toX(t.x), toY(t.z), mode === 'mini' ? 4.2 : 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#111';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  // City Prey
  ctx.fillStyle = '#a8ff78';
  for (const p of state.cityServer.cityPrey) {
    if (!p.alive) continue;
    ctx.beginPath();
    ctx.arc(toX(p.pos.x), toY(p.pos.z), 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Adopters (Pink)
  for (const ad of state.cityServer.adopters) {
    ctx.fillStyle = '#ff6eb4';
    ctx.beginPath();
    ctx.arc(toX(ad.pos.x), toY(ad.pos.z), mode === 'mini' ? 4 : 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#111';
    ctx.stroke();
  }

  // City Hunters (Brown) & City Zookeepers (Teal)
  for (const npc of state.npcs) {
    if (npc.server !== 'city') continue;
    ctx.fillStyle = npc.role === 'zookeeper' ? '#2df2d0' : '#9c5a24';
    ctx.beginPath();
    ctx.arc(toX(npc.pos.x), toY(npc.pos.z), mode === 'mini' ? 4 : 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#111';
    ctx.stroke();
  }

  if (mode === 'world') {
    ctx.font = '700 13px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    const labels = [
      ['🏥 PET SHELTER', 0, -1, '#1d4d6e'],
      ['⛲ CENTRAL PLAZA FOUNTAIN', 0, 56, '#dff8ff'],
      ['🏙️ WEST SKYSCRAPERS', -82, 18, '#ffffff'],
      ['🏙️ EAST SKYSCRAPERS', 82, 18, '#ffffff'],
      ['🚕 DOWNTOWN AVENUE', 0, 24, '#ffe878'],
    ];
    for (const [text, lx, lz, col] of labels) {
      ctx.fillStyle = 'rgba(10,16,22,0.58)';
      const m = ctx.measureText(text);
      ctx.fillRect(toX(lx) - m.width / 2 - 5, toY(lz) - 11, m.width + 10, 16);
      ctx.fillStyle = col;
      ctx.fillText(text, toX(lx), toY(lz) + 1);
    }
  }

  // Player arrow
  ctx.save();
  ctx.translate(toX(state.playerPos.x), toY(state.playerPos.z));
  ctx.rotate(-state.playerYaw + Math.PI);
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#111';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, -8);
  ctx.lineTo(6, 6);
  ctx.lineTo(0, 3);
  ctx.lineTo(-6, 6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}
