import { WORLD_RADIUS, getCoastlineX, ADOPTION_BOUNDS, HOUSE_BOUNDS, POUND_BOUNDS, LAB_BOUNDS, OCEAN_ISLANDS } from './world.js';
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

  // Expanded Realistic Main-World Pet Adoption Center (56 x 48 campus + grassy agility play yard)
  const adW = ADOPTION_BOUNDS.maxX - ADOPTION_BOUNDS.minX;
  const adD = ADOPTION_BOUNDS.maxZ - ADOPTION_BOUNDS.minZ;
  ctx.fillStyle = '#257bb0';
  ctx.fillRect(toX(ADOPTION_BOUNDS.minX), toY(ADOPTION_BOUNDS.minZ), adW * scale, adD * scale);
  // Grassy South Agility Play Yard (x: -94..-62, z: 72..88)
  ctx.fillStyle = '#53a653';
  ctx.fillRect(toX(-94), toY(72), 32 * scale, 16 * scale);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.4;
  ctx.strokeRect(toX(ADOPTION_BOUNDS.minX), toY(ADOPTION_BOUNDS.minZ), adW * scale, adD * scale);

  // 5 Realistic Walkable 3D Ocean Islands!
  for (const isl of OCEAN_ISLANDS) {
    const ix = toX(isl.x);
    const iy = toY(isl.z);
    const ir = Math.max(4, isl.radius * scale);
    ctx.fillStyle = isl.kind === 'glacier' ? '#c8ecff' : '#ebd294';
    ctx.beginPath();
    ctx.arc(ix, iy, ir, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle =
      isl.kind === 'glacier' ? '#f2faff' :
      isl.kind === 'volcano' ? '#4a3a3c' :
      isl.kind === 'lighthouse' ? '#568f4c' : '#3d8f40';
    ctx.beginPath();
    ctx.arc(ix, iy, ir * 0.72, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // Big Realistic City Animal Pound (x: -168..-112, z: -108..-62)
  ctx.fillStyle = '#52657a';
  ctx.fillRect(
    toX(POUND_BOUNDS.minX),
    toY(POUND_BOUNDS.minZ),
    (POUND_BOUNDS.maxX - POUND_BOUNDS.minX) * scale,
    (POUND_BOUNDS.maxZ - POUND_BOUNDS.minZ) * scale
  );
  ctx.strokeStyle = '#ffd966';
  ctx.lineWidth = 1.4;
  ctx.strokeRect(
    toX(POUND_BOUNDS.minX),
    toY(POUND_BOUNDS.minZ),
    (POUND_BOUNDS.maxX - POUND_BOUNDS.minX) * scale,
    (POUND_BOUNDS.maxZ - POUND_BOUNDS.minZ) * scale
  );

  // Big Realistic White-and-Blue Bio-Research Lab (x: -42..28, z: -134..-70)
  ctx.fillStyle = '#f4f9ff';
  ctx.fillRect(
    toX(LAB_BOUNDS.minX),
    toY(LAB_BOUNDS.minZ),
    (LAB_BOUNDS.maxX - LAB_BOUNDS.minX) * scale,
    (LAB_BOUNDS.maxZ - LAB_BOUNDS.minZ) * scale
  );
  ctx.strokeStyle = '#1b88ff';
  ctx.lineWidth = 2.0;
  ctx.strokeRect(
    toX(LAB_BOUNDS.minX),
    toY(LAB_BOUNDS.minZ),
    (LAB_BOUNDS.maxX - LAB_BOUNDS.minX) * scale,
    (LAB_BOUNDS.maxZ - LAB_BOUNDS.minZ) * scale
  );
  ctx.fillStyle = '#0d56b3';
  ctx.font = 'bold 9px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('🧬 LAB', toX(-7), toY(-102) + 3);

  // 16 Realistic Neighbor Houses
  ctx.fillStyle = '#d4b48c';
  for (const c of state.world.cottages) {
    ctx.fillRect(toX(c.x - c.w / 2), toY(c.z - c.d / 2), Math.max(2.2, c.w * scale), Math.max(2.2, c.d * scale));
  }

  // 3. The Big Realistic 5-Room Owner's House (40 x 26)
  ctx.fillStyle = '#f4ead8';
  ctx.strokeStyle = '#73452c';
  ctx.lineWidth = Math.max(1.2, 0.8 * scale);
  ctx.fillRect(
    toX(HOUSE_BOUNDS.minX),
    toY(HOUSE_BOUNDS.minZ),
    (HOUSE_BOUNDS.maxX - HOUSE_BOUNDS.minX) * scale,
    (HOUSE_BOUNDS.maxZ - HOUSE_BOUNDS.minZ) * scale
  );
  ctx.strokeRect(
    toX(HOUSE_BOUNDS.minX),
    toY(HOUSE_BOUNDS.minZ),
    (HOUSE_BOUNDS.maxX - HOUSE_BOUNDS.minX) * scale,
    (HOUSE_BOUNDS.maxZ - HOUSE_BOUNDS.minZ) * scale
  );
  // Internal 5-room divider lines
  ctx.beginPath();
  ctx.moveTo(toX(HOUSE_BOUNDS.minX), toY(-2));
  ctx.lineTo(toX(HOUSE_BOUNDS.maxX), toY(-2));
  ctx.moveTo(toX(0), toY(-2));
  ctx.lineTo(toX(0), toY(HOUSE_BOUNDS.maxZ));
  ctx.moveTo(toX(-2), toY(HOUSE_BOUNDS.minZ));
  ctx.lineTo(toX(-2), toY(-2));
  ctx.moveTo(toX(10), toY(HOUSE_BOUNDS.minZ));
  ctx.lineTo(toX(10), toY(-2));
  ctx.stroke();

  // 4. REALISTIC VISITABLE 3D CITY ZOO PARK + 6 Glass Habitats + 16 Visitors + 2 Outside Spotlights!
  ctx.fillStyle = 'rgba(162,156,144,0.92)';
  ctx.fillRect(
    toX(ZOO_BOUNDS.minX),
    toY(ZOO_BOUNDS.minZ),
    Math.max(8, (ZOO_BOUNDS.maxX - ZOO_BOUNDS.minX) * scale),
    Math.max(10, (ZOO_BOUNDS.maxZ - ZOO_BOUNDS.minZ) * scale)
  );
  ctx.strokeStyle = '#1e5c3e';
  ctx.lineWidth = 2;
  ctx.strokeRect(
    toX(ZOO_BOUNDS.minX),
    toY(ZOO_BOUNDS.minZ),
    Math.max(8, (ZOO_BOUNDS.maxX - ZOO_BOUNDS.minX) * scale),
    Math.max(10, (ZOO_BOUNDS.maxZ - ZOO_BOUNDS.minZ) * scale)
  );
  // 6 Naturalistic Glass-Walled Zoo Habitats
  if (state.zoo.habitats) {
    for (const hab of state.zoo.habitats) {
      ctx.fillStyle = hab.mapColor;
      ctx.fillRect(
        toX(hab.minX),
        toY(hab.minZ),
        Math.max(2, (hab.maxX - hab.minX) * scale),
        Math.max(2, (hab.maxZ - hab.minZ) * scale)
      );
      ctx.strokeStyle = 'rgba(30,50,60,0.6)';
      ctx.lineWidth = 1;
      ctx.strokeRect(
        toX(hab.minX),
        toY(hab.minZ),
        Math.max(2, (hab.maxX - hab.minX) * scale),
        Math.max(2, (hab.maxZ - hab.minZ) * scale)
      );
    }
  }
  // 16 Zoo Visitors strolling the cobblestone park walkways (light sky-blue dots)
  if (state.zoo.zooVisitors && mode === 'mini') {
    ctx.fillStyle = '#9be8ff';
    for (const v of state.zoo.zooVisitors) {
      ctx.beginPath();
      ctx.arc(toX(v.pos.x), toY(v.pos.z), 2.0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // Territorial Zoo Habitat Animals (orange danger dots)
  if (state.zoo.zooAnimals) {
    ctx.fillStyle = '#ff6b2b';
    for (const za of state.zoo.zooAnimals) {
      ctx.beginPath();
      ctx.arc(toX(za.pos.x), toY(za.pos.z), mode === 'mini' ? 2.5 : 2.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // Inner Holding Enclosure
  ctx.fillStyle = '#5e9145';
  ctx.fillRect(
    toX(ZOO_BOUNDS.enclosureMinX),
    toY(ZOO_BOUNDS.enclosureMinZ),
    Math.max(2, (ZOO_BOUNDS.enclosureMaxX - ZOO_BOUNDS.enclosureMinX) * scale),
    Math.max(2, (ZOO_BOUNDS.enclosureMaxZ - ZOO_BOUNDS.enclosureMinZ) * scale)
  );
  // 7th Zoo Habitat: All-Water Marine Aquarium Tank (56..84, 76..118) + Underwater Ocean Tunnel (84..176, 92..102)!
  ctx.fillStyle = '#18b4db';
  ctx.strokeStyle = '#9cf7ff';
  ctx.lineWidth = 1.4;
  ctx.fillRect(toX(56), toY(76), Math.max(3, 28 * scale), Math.max(3, 42 * scale));
  ctx.strokeRect(toX(56), toY(76), Math.max(3, 28 * scale), Math.max(3, 42 * scale));
  // Underwater Water Tunnel connecting Aquarium Tank straight East to the Ocean!
  ctx.fillStyle = 'rgba(46, 224, 255, 0.78)';
  ctx.fillRect(toX(84), toY(92), Math.max(4, 92 * scale), Math.max(2.5, 10 * scale));
  // 2 Live Outside Spotlight beams (next to the zoo perimeter!)
  for (const sp of state.zoo.spotlights) {
    ctx.fillStyle = 'rgba(255, 232, 95, 0.62)';
    ctx.beginPath();
    ctx.arc(toX(sp.target.x), toY(sp.target.z), Math.max(3.2, sp.radius * scale), 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 200, 40, 0.85)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // Topographic Elevation Contour Lines & Ocean Bathymetry Depth Rings (realistic cartographic map!)
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.lineWidth = 1;
  if (mode === 'world') {
    const gridStep = 400;
    for (let gx = -1600; gx <= 1600; gx += gridStep) {
      ctx.beginPath();
      ctx.moveTo(toX(gx), 0);
      ctx.lineTo(toX(gx), h);
      ctx.stroke();
    }
    for (let gz = -1600; gz <= 1600; gz += gridStep) {
      ctx.beginPath();
      ctx.moveTo(0, toY(gz));
      ctx.lineTo(w, toY(gz));
      ctx.stroke();
    }
  }
  ctx.strokeStyle = 'rgba(255, 230, 195, 0.24)';
  for (const [cx, cz, baseR] of [[-420, -400, 42], [115, -360, 48], [-115, 195, 44]]) {
    for (let r = 1; r <= 3; r++) {
      ctx.beginPath();
      ctx.arc(toX(cx), toY(cz), Math.max(5, baseR * r * scale), 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  ctx.strokeStyle = 'rgba(180, 245, 255, 0.22)';
  for (const off of [28, 78, 155]) {
    ctx.beginPath();
    let started = false;
    for (let z = -WORLD_RADIUS; z <= WORLD_RADIUS; z += 90) {
      const rx = toX(getCoastlineX(z) + off);
      const ry = toY(z);
      if (!started) { ctx.moveTo(rx, ry); started = true; }
      else ctx.lineTo(rx, ry);
    }
    ctx.stroke();
  }
  ctx.restore();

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
    ctx.arc(toX(p.pos.x), toY(p.pos.z), mode === 'mini' ? 2.2 : 2.6, 0, Math.PI * 2);
    ctx.fill();
  }

  // 7. Escape Tokens
  for (const t of state.world.tokens) {
    if (t.collected) continue;
    ctx.fillStyle = t.underwater ? '#5cf2ff' : '#ffd845';
    ctx.beginPath();
    ctx.arc(toX(t.x), toY(t.z), mode === 'mini' ? 4.2 : 5.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#1b1b1b';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  // 8. Owners (Red), Zookeepers (Teal), Brown-Uniform Hunters (Brown), and Ocean Fishers (Yellow Boats!)
  for (const npc of state.npcs) {
    if (npc.server !== 'wildlands') continue;
    ctx.fillStyle =
      npc.role === 'fisher' ? '#ffd230' :
      npc.role === 'zookeeper' ? '#2df2d0' :
      npc.role === 'hunter' ? '#9c5a24' :
      '#ff4d4d';
    ctx.beginPath();
    ctx.arc(toX(npc.pos.x), toY(npc.pos.z), npc.role === 'fisher' ? (mode === 'mini' ? 5 : 6) : (mode === 'mini' ? 3.8 : 4.5), 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#111';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // 9. Realistic Cartographic Labels + Compass Rose & Scale Bar (Full Map mode)
  if (mode === 'world') {
    ctx.font = '700 11.5px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    const labels = [
      { text: '🏠 HOUSE & TOWN', x: 0, z: -20, col: '#fff5e0' },
      { text: '🏥 PET ADOPTION', x: -100, z: 74, col: '#9ce6ff' },
      { text: '🏢 ANIMAL POUND', x: -140, z: -85, col: '#ffd978' },
      { text: '🦁 CITY ZOO PARK', x: 25, z: 195, col: '#ffe878' },
      { text: '🌴 PALM ISLAND', x: 310, z: -35, col: '#a8ffbf' },
      { text: '🗼 LIGHTHOUSE ISLE', x: 365, z: 165, col: '#ffe8a8' },
      { text: '🏴‍☠️ PIRATE ISLAND', x: 515, z: 55, col: '#ffd875' },
      { text: '🌋 VOLCANO ATOLL', x: 540, z: 295, col: '#ffb38a' },
      { text: '🧊 GLACIER ISLE', x: 395, z: -305, col: '#dff7ff' },
      { text: '🌲 BIG FOREST', x: -175, z: -120, col: '#eefbe8' },
      { text: '❄️ SNOW PLACES', x: 95, z: -165, col: '#eef8ff' },
      { text: '🏜️ GOLDEN DESERT', x: -125, z: 220, col: '#ffe9b8' },
      { text: '🌋 VOLCANIC CALDERA', x: -1050, z: -1050, col: '#ffb38a' },
      { text: '🌴 TROPICAL JUNGLE', x: -1150, z: -30, col: '#a8ffbf' },
      { text: '🍄 MUSHROOM HIGHLANDS', x: -105, z: -1150, col: '#f5ccff' },
      { text: '🔮 CRYSTAL PEAKS', x: 115, z: -1150, col: '#d8c4ff' },
      { text: '🦒 GOLDEN SAVANNA', x: -1050, z: 1050, col: '#ffebb0' },
      { text: '🌸 CHERRY BLOSSOM', x: -40, z: 1150, col: '#ffd1e8' },
      { text: '🧊 ARCTIC SEA', x: 1150, z: -1100, col: '#e8fbff' },
      { text: '🪸 CORAL REEF', x: 560, z: -85, col: '#b8fffa' },
      { text: '🌿 KELP FOREST', x: 560, z: 230, col: '#a8ffcf' },
      { text: '🏴‍☠️ SHIPWRECK LAGOON', x: 1100, z: 1150, col: '#ffe399' },
      { text: '🌌 ABYSS TRENCH', x: 1350, z: 90, col: '#70f7ff' },
    ];
    for (const lb of labels) {
      ctx.fillStyle = 'rgba(10,16,22,0.72)';
      const m = ctx.measureText(lb.text);
      const lx = toX(lb.x);
      const ly = toY(lb.z);
      ctx.fillRect(lx - m.width / 2 - 5, ly - 10, m.width + 10, 15);
      ctx.fillStyle = lb.col;
      ctx.fillText(lb.text, lx, ly + 1);
    }

    drawCartographicOverlay(ctx, w, h, '4.1 km × 4.1 km');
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

function drawCartographicOverlay(ctx, w, h, scaleLabel) {
  const cx = w - 42;
  const cy = 42;
  ctx.save();
  ctx.fillStyle = 'rgba(10, 18, 26, 0.78)';
  ctx.beginPath();
  ctx.arc(cx, cy, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ctx.fillStyle = '#ff5a5f';
  ctx.beginPath();
  ctx.moveTo(cx, cy - 17);
  ctx.lineTo(cx + 5, cy);
  ctx.lineTo(cx - 5, cy);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#dfe8f0';
  ctx.beginPath();
  ctx.moveTo(cx, cy + 17);
  ctx.lineTo(cx + 5, cy);
  ctx.lineTo(cx - 5, cy);
  ctx.closePath();
  ctx.fill();
  ctx.font = '800 10px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.fillText('N', cx, cy - 18);
  ctx.fillStyle = 'rgba(220,235,245,0.75)';
  ctx.fillText('S', cx, cy + 25);
  ctx.fillText('E', cx + 19, cy + 3);
  ctx.fillText('W', cx - 19, cy + 3);

  ctx.fillStyle = 'rgba(10, 18, 26, 0.78)';
  ctx.fillRect(14, h - 34, 134, 22);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(22, h - 18);
  ctx.lineTo(62, h - 18);
  ctx.moveTo(22, h - 22);
  ctx.lineTo(22, h - 16);
  ctx.moveTo(62, h - 22);
  ctx.lineTo(62, h - 16);
  ctx.stroke();
  ctx.fillStyle = '#e8f4fa';
  ctx.font = '700 10.5px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(scaleLabel, 68, h - 19);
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
  const range = mode === 'mini' ? 115 : 465;
  const cx = mode === 'mini' ? state.playerPos.x : 0;
  const cz = mode === 'mini' ? state.playerPos.z : 0;
  const toX = (wx) => ((wx - cx) / (range * 2) + 0.5) * w;
  const toY = (wz) => ((wz - cz) / (range * 2) + 0.5) * h;
  const scale = w / (range * 2);

  // Photorealistic urban satellite asphalt base + block grid
  const bg = ctx.createRadialGradient(w * 0.5, h * 0.5, 10, w * 0.5, h * 0.5, w * 0.72);
  bg.addColorStop(0, '#363d47');
  bg.addColorStop(1, '#222830');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // 11-Avenue Metropolis Road Grid (-440..+440)
  const aveZ = [-380, -310, -240, -170, -100, -32, 22, 88, 158, 228, 298, 368];
  const aveX = [-380, -310, -240, -170, -100, -48, 48, 100, 170, 240, 310, 380];
  ctx.strokeStyle = 'rgba(22,26,32,0.85)';
  ctx.lineWidth = Math.max(2, 12 * scale);
  for (const rz of aveZ) {
    ctx.beginPath();
    ctx.moveTo(toX(-450), toY(rz));
    ctx.lineTo(toX(450), toY(rz));
    ctx.stroke();
  }
  for (const rx of aveX) {
    ctx.beginPath();
    ctx.moveTo(toX(rx), toY(-450));
    ctx.lineTo(toX(rx), toY(450));
    ctx.stroke();
  }

  // Yellow boulevard center stripes
  ctx.strokeStyle = 'rgba(242, 202, 70, 0.72)';
  ctx.lineWidth = Math.max(0.7, scale * 0.55);
  ctx.setLineDash([4, 4]);
  for (const rz of aveZ) {
    ctx.beginPath();
    ctx.moveTo(toX(-440), toY(rz));
    ctx.lineTo(toX(440), toY(rz));
    ctx.stroke();
  }
  for (const rx of aveX) {
    ctx.beginPath();
    ctx.moveTo(toX(rx), toY(-440));
    ctx.lineTo(toX(rx), toY(440));
    ctx.stroke();
  }
  ctx.setLineDash([]);

  // 4 Green City Park Squares
  for (const [px, pz] of [[-205, 123], [205, 123], [-135, -135], [135, -135]]) {
    ctx.fillStyle = '#3d8242';
    ctx.strokeStyle = '#75b86e';
    ctx.lineWidth = 1;
    ctx.fillRect(toX(px - 22), toY(pz - 22), 44 * scale, 44 * scale);
    ctx.strokeRect(toX(px - 22), toY(pz - 22), 44 * scale, 44 * scale);
  }

  // 110+ Shaded Skyscrapers with rooftop highlight & drop shadow
  for (const b of state.cityServer.buildings) {
    const bx = toX(b.x - b.w / 2);
    const by = toY(b.z - b.d / 2);
    const bw = Math.max(1.5, b.w * scale);
    const bd = Math.max(1.5, b.d * scale);
    ctx.fillStyle = 'rgba(6, 10, 16, 0.45)';
    ctx.fillRect(bx + 1.5, by + 1.5, bw, bd);
    ctx.fillStyle = '#6f859c';
    ctx.fillRect(bx, by, bw, bd);
    ctx.strokeStyle = '#a8c6df';
    ctx.lineWidth = 0.7;
    ctx.strokeRect(bx, by, bw, bd);
  }

  // Central City Plaza & Water Fountain
  ctx.fillStyle = '#b4bbc2';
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
  ctx.lineWidth = 2.0;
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
    ctx.font = '700 12px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    const labels = [
      ['🏥 PET SHELTER', 0, -2, '#9ee5ff'],
      ['⛲ CENTRAL PLAZA', 0, 56, '#dff8ff'],
      ['🏙️ MIDTOWN WEST', -210, -10, '#ffffff'],
      ['🏙️ FINANCIAL EAST', 210, -10, '#ffffff'],
      ['🌳 CITY PARK', -205, 123, '#a9f5a4'],
      ['🌳 EAST PARK', 205, 123, '#a9f5a4'],
      ['🏙️ NORTH SKYLINE', 0, -270, '#ffe878'],
      ['🏙️ SOUTH METRO', 0, 265, '#ffe878'],
    ];
    for (const [text, lx, lz, col] of labels) {
      ctx.fillStyle = 'rgba(10,16,22,0.68)';
      const m = ctx.measureText(text);
      ctx.fillRect(toX(lx) - m.width / 2 - 5, toY(lz) - 10, m.width + 10, 15);
      ctx.fillStyle = col;
      ctx.fillText(text, toX(lx), toY(lz) + 1);
    }
    drawCartographicOverlay(ctx, w, h, '1.6 km × 1.6 km · Big City');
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
