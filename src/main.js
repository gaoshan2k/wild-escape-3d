import { ANIMALS } from './animals.js';
import { WildEscapeGame } from './game.js';
import { sound } from './audio.js';

const $ = (id) => document.getElementById(id);

const canvas = $('game-canvas');
const miniMapCanvas = $('minimap-canvas');
const fullMapCanvas = $('fullmap-canvas');

const selectOverlay = $('select-overlay');
const hudOverlay = $('hud-overlay');
const winOverlay = $('win-overlay');
const loseOverlay = $('lose-overlay');
const mapModal = $('map-modal');
const packModal = $('pack-modal');
const blackoutOverlay = $('blackout-overlay');

let toastTimer = null;
let speechTimer = null;

function showToast(msg, type = 'info') {
  const el = $('toast-banner');
  el.textContent = msg;
  el.className = `toast-banner visible ${type}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('visible'), 4600);
}

function showSpeech(text) {
  const el = $('speech-banner');
  el.textContent = text;
  el.classList.add('visible');
  clearTimeout(speechTimer);
  speechTimer = setTimeout(() => el.classList.remove('visible'), 3400);
}

function updateDetailPanel(spec) {
  $('sel-icon').textContent = spec.icon;
  $('sel-name').textContent = spec.name;
  $('sel-tag').textContent = spec.tag;
  $('sel-summary').textContent = spec.summary;
  $('sel-attack-name').textContent = spec.attackName;
  $('sel-attack-desc').textContent = spec.attackDesc;
  $('sel-special-name').textContent = spec.specialName;
  $('sel-special-desc').textContent = spec.specialDesc;

  const traits = [];
  if (spec.diesOnLand) {
    traits.push('<span class="pill danger">🌊 Ocean Spawn · Dies on Land</span>');
  } else if (spec.spawnsInOcean) {
    traits.push('<span class="pill aqua">🌊 Spawns in Ocean (Land Safe)</span>');
  } else if (spec.canDiveUnderwater) {
    traits.push('<span class="pill aqua">🌊 Can Dive Underwater (Land Safe)</span>');
  } else {
    traits.push('<span class="pill muted">🚫 No Underwater Diving</span>');
  }
  if (spec.canBurrow) traits.push('<span class="pill earth">🕳️ Can Burrow Underground</span>');
  else traits.push('<span class="pill muted">🚫 No Burrowing</span>');
  if (spec.canPounce) traits.push('<span class="pill gold">🐾 Can Pounce (Q)</span>');
  else traits.push('<span class="pill muted">🚫 No Pounce (Water Creature)</span>');
  if (spec.canFly) traits.push('<span class="pill sky">🪽 Can Fly</span>');
  if (spec.canFreezeTime) traits.push('<span class="pill aqua">⏱️ Only Animal That Freezes Time (T)</span>');
  const szLabel = spec.sizeClass === 'big' ? '🦣 Big (4 Lab Workers)' : spec.sizeClass === 'small' ? '🐭 Small (1 Lab Worker)' : '🦊 Medium (2 Lab Workers)';
  traits.push(`<span class="pill muted">🧪 ${szLabel}</span>`);
  $('sel-traits').innerHTML = traits.join('');
}

const game = new WildEscapeGame(canvas, {
  miniMapCanvas,
  fullMapCanvas,
  onAnimalChanged: (spec) => {
    updateDetailPanel(spec);
    document.querySelectorAll('.animal-card').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.id === spec.id);
    });
    $('hud-animal-icon').textContent = spec.icon;
    $('hud-animal-name').textContent = spec.name;
    $('btn-attack-label').textContent = spec.attackName;
    $('btn-special-label').textContent = spec.specialName;

    // Show/hide Flight, Pounce, Hamster-only Freeze Time, Burrow & Cosmic Hamster Super-Power Bar dynamically
    $('btn-freeze-time').classList.toggle('hidden', !!spec.isCosmicHamster || !spec.canFreezeTime);
    $('btn-pounce').classList.toggle('locked', !spec.canPounce);
    $('btn-burrow').classList.toggle('locked', !spec.canBurrow);
    $('fly-controls').classList.toggle('hidden', !spec.canFly);
    $('hamster-power-bar').classList.toggle('hidden', !spec.isCosmicHamster);
  },
  onModeChanged: (mode) => {
    selectOverlay.classList.toggle('hidden', mode !== 'select');
    hudOverlay.classList.toggle('hidden', mode !== 'playing');
    winOverlay.classList.toggle('hidden', mode !== 'won');
    loseOverlay.classList.toggle('hidden', mode !== 'lost');
    if (mode !== 'playing') {
      mapModal.classList.add('hidden');
      packModal.classList.add('hidden');
    }
  },
  onToast: showToast,
  onSpeech: showSpeech,
  onBlackout: (active, title, subtitle, slowFade = false) => {
    $('blackout-title').textContent = title;
    $('blackout-sub').textContent = subtitle;
    blackoutOverlay.classList.toggle('slow-fade', !!slowFade);
    if (active) {
      // Restart the slow fade-to-black animation cleanly from 0 opacity!
      blackoutOverlay.classList.add('hidden');
      void blackoutOverlay.offsetWidth;
      blackoutOverlay.classList.remove('hidden');
    } else {
      blackoutOverlay.classList.add('hidden');
    }
  },
  onMapToggle: (open, mode) => {
    mapModal.classList.toggle('hidden', !open);
    $('tab-world-map').classList.toggle('active', mode === 'world');
    $('tab-house-map').classList.toggle('active', mode === 'house');
  },
  onPackToggle: (open) => {
    packModal.classList.toggle('hidden', !open);
  },
  onPackRefresh: (p) => {
    $('pack-modal-title').textContent = p.started ? `🐺 Pack: ${p.name}` : '🐺 Animal Pack & World Conquest';
    $('pack-start-section').classList.toggle('hidden', p.started);
    $('pack-active-section').classList.toggle('hidden', !p.started);
    if (!p.started) return;

    $('pack-member-count').textContent = `${p.members.length}`;
    $('pack-conquest-count').textContent = `${p.conquered.length}/${p.zones.length}`;

    const nearbyBtn = $('btn-invite-nearby');
    nearbyBtn.textContent = p.nearbyWild
      ? `➕ Invite Nearby ${p.nearbyWild.icon} ${p.nearbyWild.name}`
      : '➕ Invite Nearby Wild NPC';

    const mList = $('pack-member-list');
    mList.innerHTML = p.members.length
      ? p.members
          .map((m) => {
            const extra = m.inLab ? ' · 🧬 IN LAB' : m.labTagged ? ' · 🏷️ TAGGED' : '';
            return `<span class="pack-member-chip${m.inLab ? ' in-lab' : ''}">${m.icon} ${m.name}${extra}</span>`;
          })
          .join('')
      : '<span class="pack-desc" style="margin:0">No pack members yet — invite animals below!</span>';

    const zList = $('conquest-zone-list');
    zList.innerHTML = p.zones
      .map((z) => {
        const done = p.conquered.includes(z.id);
        return `<div class="zone-chip${done ? ' conquered' : ''}">${done ? '✅' : '⬜'} ${z.icon} ${z.name}</div>`;
      })
      .join('');
  },
  onHudUpdate: (s) => {
    $('hud-hearts').textContent = '❤️'.repeat(s.hearts) + '🖤'.repeat(Math.max(0, s.maxHearts - s.hearts));
    $('hud-tokens').textContent = `${s.tokensCollected}/${s.tokensNeeded}`;
    $('hud-prey').textContent = `${s.preyCaught}`;
    $('hud-babies').textContent = `${s.babyCount || 0}`;
    $('hud-pack').textContent = `${s.packCount || 0}`;
    $('hud-conquest').textContent = `${s.conquestCount || 0}/${s.conquestTotal || 13}`;
    $('btn-pack-label').textContent = s.packStarted ? `Pack (${s.packCount})` : 'Start Pack';
    $('hud-biome').textContent = s.biomeLabel;
    $('hud-dayphase').textContent = s.dayPhase;

    $('btn-server-switch').textContent =
      s.activeServer === 'city' ? '🌲 Wildlands Server' : '🏙️ Big City Server';

    const drowning = s.drownTimer > 0.08;
    const beached = (s.beachedTimer || 0) > 0.08;
    $('drown-banner').classList.toggle('hidden', !drowning && !beached);
    if (beached) {
      const rem = Math.max(0, 3.5 - s.beachedTimer);
      $('drown-text').textContent = `🐟 OUT OF WATER! Dying on land in ${rem.toFixed(1)}s! Return to the Ocean!`;
      $('drown-fill').style.width = `${Math.min(100, (s.beachedTimer / 3.5) * 100)}%`;
    } else if (drowning) {
      const rem = Math.max(0, 5.0 - s.drownTimer);
      $('drown-text').textContent = `🌊 DROWNING IN ${rem.toFixed(1)}s! Get back to dry land!`;
      $('drown-fill').style.width = `${Math.min(100, (s.drownTimer / 5.0) * 100)}%`;
    }

    const drowsyEl = $('drowsy-vignette');
    if (drowsyEl) {
      drowsyEl.style.opacity = String(Math.max(0, Math.min(0.95, s.drowsyLevel || 0)));
    }

    const ragdolled = !!s.isRagdoll;
    const sedating = (s.tranqOnsetTimer || 0) > 0;
    const wakingUp = !ragdolled && !sedating && (s.tranqWakeupTimer || 0) > 0;
    $('ragdoll-banner').classList.toggle('hidden', !ragdolled && !sedating && !wakingUp);
    if (ragdolled) {
      const rem = Math.max(0, s.ragdollTimer || 0);
      $('ragdoll-text').textContent = `💫 RAGDOLL — You can't move for ${rem.toFixed(1)}s!`;
      $('ragdoll-fill').style.width = `${Math.min(100, (rem / 5.0) * 100)}%`;
    } else if (sedating) {
      const pct = s.tranqSpeedPct ?? 50;
      $('ragdoll-text').textContent = `💉 TRANQUILIZER KICKING IN — Getting slower & slower (${pct}% speed)...`;
      $('ragdoll-fill').style.width = `${Math.min(100, Math.max(5, pct))}%`;
    } else if (wakingUp) {
      const pct = s.tranqSpeedPct ?? 50;
      $('ragdoll-text').textContent = `😵 WAKING UP — Slow at first, getting faster (${pct}% speed)...`;
      $('ragdoll-fill').style.width = `${Math.min(100, Math.max(5, pct))}%`;
    }

    const stopped = s.timeStopTimer > 0;
    $('timestop-banner').classList.toggle('hidden', !stopped);
    if (stopped) {
      $('timestop-banner').textContent = `⏱️ TIME FROZEN (${s.timeStopTimer.toFixed(1)}s)!!`;
    }

    const momGrabbed = !!s.momGrabbed;
    $('mom-grab-banner').classList.toggle('hidden', !momGrabbed);

    const labGrabbed = !!s.labGrabActive;
    $('lab-grab-banner').classList.toggle('hidden', !labGrabbed);
    if (labGrabbed) {
      const cnt = s.labGrabCount || 1;
      $('lab-grab-text').textContent = `🧪 GRABBED BY ${cnt} WHITE-UNIFORM LAB WORKER${cnt > 1 ? 'S' : ''}! Mash JUMP / ATTACK / STRUGGLE to break out!`;
      $('lab-struggle-fill').style.width = `${Math.min(100, Math.round(s.labStruggle || 0))}%`;
      $('lab-stab-timer').textContent = `💉 ${Math.max(0, s.labGrabTimer || 0).toFixed(1)}s`;
    }

    const labStudying = !!s.labStudyActive;
    const labStudyEl = $('lab-study-banner');
    if (labStudyEl) {
      labStudyEl.classList.toggle('hidden', !labStudying);
      if (labStudying) {
        const teamTxt = s.labPackCount > 0 ? ` · 🐺 ${s.labPackCount} Teammate${s.labPackCount > 1 ? 's' : ''} in Lab` : '';
        $('lab-study-text').textContent = `${s.labStudyStageText || '🔬 Lab Study in Progress...'}${teamTxt}`;
        $('lab-study-countdown').textContent = `🚪 Free in ${Math.max(0, s.labStudyRemaining || 0).toFixed(1)}s`;
        $('lab-study-fill').style.width = `${Math.min(100, s.labStudyPct || 0)}%`;
      }
    }

    const comboEl = $('combo-badge');
    if (comboEl) {
      const hasCombo = (s.comboCount || 0) >= 2;
      comboEl.classList.toggle('hidden', !hasCombo);
      if (hasCombo) {
        comboEl.textContent = `🔥 x${s.comboCount} WILD COMBO!`;
      }
    }
    const chalEl = $('challenge-pill');
    if (chalEl && s.activeChallengeText) {
      chalEl.textContent = s.activeChallengeText;
    }

    if (!s.hasNest) {
      $('btn-nest-icon').textContent = '🪺';
      $('btn-nest-label').textContent = 'Build Nest';
    } else if (s.nearNest) {
      $('btn-nest-icon').textContent = '🐣';
      $('btn-nest-label').textContent = `Have Baby (${s.babyCount}/5)`;
    } else {
      $('btn-nest-icon').textContent = '🪺';
      $('btn-nest-label').textContent = 'Move Nest';
    }

    // Touching water automatically reveals the Up & Down buttons (NO "Dive Underwater" sign!)
    const inWaterControls = !!(s.spec.canDiveUnderwater && (s.nearWater || s.isUnderwater));
    const showUpDownPad = (s.spec.canFly && s.flyPadOpen) || inWaterControls;
    $('touch-jump-icon').textContent = labGrabbed ? '💥' : s.isSleepingInBed ? '🛏️' : s.momBathMode ? '🛁' : s.spec.canFly ? '🪽' : '⬆️';
    $('touch-jump-label').textContent =
      labGrabbed ? 'Struggle!' :
      s.isSleepingInBed ? 'Get Out!' :
      s.momBathMode ? 'Hop Out!' :
      momGrabbed ? 'Jump Out!' :
      s.spec.canFly ? (s.flyPadOpen ? 'Flying' : 'Fly') : 'Jump';
    $('btn-touch-jump').classList.toggle('active-toggle', !!(s.spec.canFly && s.flyPadOpen));
    $('touch-fly-ud').classList.toggle('hidden', !showUpDownPad);
    $('touch-fly-ud').classList.toggle('underwater-mode', inWaterControls);
    $('btn-touch-hide').classList.toggle('active-toggle', !!s.isCrouching);
    $('touch-hide-label').textContent = s.isCrouching ? 'Hiding!' : 'Hide';

    const statusEl = $('hud-status-pill');
    const labPackSuffix = s.labPackCount > 0 ? ` · 🧬 ${s.labPackCount} Teammate${s.labPackCount > 1 ? 's' : ''} in Lab` : '';
    const tagSuffix = (s.playerLabTagged ? ' · 🏷️ LAB TAGGED' : '') + labPackSuffix;
    if (labGrabbed) {
      statusEl.textContent = `🧪 GRABBED BY ${s.labGrabCount || 1} LAB WORKER${(s.labGrabCount || 1) > 1 ? 'S' : ''} — STRUGGLE NOW!`;
      statusEl.className = 'status-pill danger';
    } else if (labStudying) {
      statusEl.textContent = `🧬 LAB STUDY (${s.labStudyStageText || 'Taking Shots...'}) · Free in ${Math.max(0, s.labStudyRemaining || 0).toFixed(0)}s`;
      statusEl.className = 'status-pill aqua';
    } else if (s.policeCaptureStage) {
      statusEl.textContent =
        s.policeCaptureStage === 'driving'
          ? '🚓 RIDING IN POLICE VAN CAGE → CITY ANIMAL POUND!'
          : s.policeCaptureStage === 'escorting'
          ? '🚓 POLICE ESCORTING YOU INTO ANIMAL POUND CELL!'
          : '🚓 POLICE CAUGHT YOU — Carrying you to the Police Van!';
      statusEl.className = 'status-pill danger';
    } else if (s.momBathMode) {
      statusEl.textContent =
        s.momBathMode === 'washing'
          ? '🛁 BATH TIME! Mom turned on the bath & is washing you! (Jump to hop out)'
          : '🛁 BATH TIME! Mom is carrying you to the Bathtub! (Jump to hop out)';
      statusEl.className = 'status-pill aqua';
    } else if (s.isSleepingInBed) {
      statusEl.textContent = '😴 SLEEPING IN YOUR BED — Press JUMP (Space / Jump) to get out!';
      statusEl.className = 'status-pill stealth';
    } else if (momGrabbed) {
      statusEl.textContent = '👩 GRABBED BY MOM — Press JUMP (Space) to Break Out!';
      statusEl.className = 'status-pill danger';
    } else if (s.isRagdoll) {
      statusEl.textContent = `💫 RAGDOLL (Can't move for ${Math.max(0, s.ragdollTimer || 0).toFixed(1)}s)`;
      statusEl.className = 'status-pill danger';
    } else if (sedating) {
      statusEl.textContent = `💉 TRANQUILIZED — Getting slower & slower (${s.tranqSpeedPct ?? 50}% speed)`;
      statusEl.className = 'status-pill danger';
    } else if (wakingUp) {
      statusEl.textContent = `😵 WAKING UP — Slow & groggy, speeding back up (${s.tranqSpeedPct ?? 50}% speed)`;
      statusEl.className = 'status-pill stealth';
    } else if (stopped) {
      statusEl.textContent = `⏱️ TIME FROZEN (${s.timeStopTimer.toFixed(1)}s)`;
      statusEl.className = 'status-pill aqua';
    } else if (s.isBurrowed) {
      statusEl.textContent = `🕳️ UNDERGROUND (Clear X-Ray View)${tagSuffix}`;
      statusEl.className = 'status-pill earth';
    } else if (s.isUnderwater) {
      statusEl.textContent = `🌊 UNDERWATER (Press Up/Down to swim depth or jump out!)${tagSuffix}`;
      statusEl.className = 'status-pill aqua';
    } else if (s.isCrouching) {
      statusEl.textContent = `🤫 CROUCHING (Hidden from humans · Prey still sees you!)${tagSuffix}`;
      statusEl.className = 'status-pill stealth';
    } else if (s.isFlying) {
      statusEl.textContent = `🪽 FLYING HIGH${tagSuffix}`;
      statusEl.className = 'status-pill sky';
    } else if (s.sanctuaryUnlocked) {
      statusEl.textContent = `✨ FREEDOM SANCTUARY OPEN (Wildlands NW)${tagSuffix}`;
      statusEl.className = 'status-pill gold';
    } else {
      statusEl.textContent = `🐾 ESCAPING${tagSuffix}`;
      statusEl.className = 'status-pill';
    }

    $('btn-attack-cd').textContent = s.attackCd > 0 ? `${s.attackCd.toFixed(1)}s` : 'F';
    $('btn-pounce-cd').textContent = s.pounceCharging ? `${s.pounceChargePct}%` : s.pounceCd > 0 ? `${s.pounceCd.toFixed(1)}s` : 'Q';
    $('btn-pounce-label').textContent = s.pounceCharging ? `⚡ ${s.pounceChargePct}%` : 'Hold Pounce';
    $('btn-pounce').classList.toggle('active-toggle', !!s.pounceCharging);
    $('btn-special-cd').textContent = s.specialCd > 0 ? `${s.specialCd.toFixed(1)}s` : 'E';
    $('btn-freeze-time-cd').textContent = s.timeFreezeCd > 0 ? `${s.timeFreezeCd.toFixed(1)}s` : 'T';
    $('btn-freeze-time').classList.toggle('active-toggle', stopped);
    $('btn-crouch-label').textContent = s.isCrouching ? 'Stand Up' : 'Crouch';
    $('btn-crouch').classList.toggle('active-toggle', !!s.isCrouching);
    $('btn-burrow-label').textContent = s.isBurrowed ? 'Surface Up' : 'Burrow';
    $('btn-burrow').classList.toggle('active-toggle', s.isBurrowed);
  },
});

// Populate all 138 3D Animal Selection Cards + Pack Recruitment Grid + Live Search Filter!
const grid = $('animal-grid');
const recruitGrid = $('pack-recruit-grid');
const cardEntries = [];
for (const a of ANIMALS) {
  const btn = document.createElement('button');
  btn.className = `animal-card${a.id === game.selectedAnimalId ? ' active' : ''}${a.isModAnimal ? ' mod-card' : ''}`;
  btn.dataset.id = a.id;
  btn.innerHTML = `
    <span class="card-icon">${a.icon}</span>
    <span class="card-name">${a.name}</span>
    <span class="card-tag">${a.tag}</span>
  `;
  btn.addEventListener('click', () => game.setAnimal(a.id));
  grid.appendChild(btn);
  cardEntries.push({ btn, text: `${a.name} ${a.tag} ${a.summary} ${a.diesOnLand ? 'ocean water' : ''}`.toLowerCase() });

  const rBtn = document.createElement('button');
  rBtn.className = 'pack-recruit-btn';
  rBtn.innerHTML = `<span>${a.icon}</span><span>${a.name}</span>`;
  rBtn.addEventListener('click', () => game.inviteSpeciesToPack(a.id));
  recruitGrid.appendChild(rBtn);
}

const searchInput = $('animal-search');
const countPill = $('animal-count-pill');
if (countPill) countPill.textContent = `${ANIMALS.length} Animals`;
if (searchInput) {
  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    let visible = 0;
    for (const entry of cardEntries) {
      const match = !q || entry.text.includes(q);
      entry.btn.style.display = match ? '' : 'none';
      if (match) visible++;
    }
    if (countPill) countPill.textContent = `${visible}/${ANIMALS.length}`;
  });
}

// Instant Multi-Touch Tap Helper: fires immediately on touch/pen pointerdown (never cancelled while holding joystick!)
// while still supporting mouse clicks & keyboard Enter/Space without ever double-firing!
function bindTap(el, handler) {
  if (!el) return;
  let lastTouchTs = 0;
  el.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    el.classList.add('pressed');
    if (e.pointerType !== 'mouse') {
      e.preventDefault();
      lastTouchTs = performance.now();
      handler(e);
    }
  });
  const clearPressed = () => el.classList.remove('pressed');
  el.addEventListener('pointerup', clearPressed);
  el.addEventListener('pointercancel', clearPressed);
  el.addEventListener('pointerleave', clearPressed);
  el.addEventListener('click', (e) => {
    e.stopPropagation();
    if (performance.now() - lastTouchTs < 450) return;
    handler(e);
  });
}

// Wire buttons (instant responsive touch + mouse!)
$('btn-play').addEventListener('click', () => game.startGame());
$('btn-switch-animal').addEventListener('click', () => game.returnToSelect());
bindTap($('btn-attack'), () => game.labGrabActive ? game.struggleLabGrab() : game.triggerAttack());
bindTap($('btn-lab-struggle'), () => game.struggleLabGrab());
bindTap($('btn-special'), () => game.triggerSpecial());
bindTap($('btn-freeze-time'), () => game.triggerTimeStop());
bindTap($('btn-mom-jump'), () => game.triggerJump());
$('btn-mom-restart').addEventListener('click', () => game.startGame());
bindTap($('btn-crouch'), () => game.toggleCrouch());
bindTap($('btn-burrow'), () => game.toggleBurrow());
bindTap($('btn-nest'), () => game.buildOrHatchNest());
bindTap($('btn-pack'), () => game.togglePackModal(true));
$('btn-close-pack').addEventListener('click', () => game.togglePackModal(false));
$('btn-start-pack').addEventListener('click', () => game.startPack($('pack-name-input').value));
$('btn-invite-nearby').addEventListener('click', () => game.inviteNearbyToPack());
$('btn-conquer-zone').addEventListener('click', () => game.conquerCurrentZone());
bindTap($('btn-map'), () => game.toggleMap(true, 'world'));
bindTap($('minimap-wrap'), () => game.toggleMap(true, 'world'));
$('btn-close-map').addEventListener('click', () => game.toggleMap(false));
$('tab-world-map').addEventListener('click', () => game.toggleMap(true, 'world'));
$('tab-house-map').addEventListener('click', () => game.toggleMap(true, 'house'));

// Separate Big City Server <-> Wildlands Server Switcher!
$('btn-server-switch').addEventListener('click', () => {
  const next = game.activeServer === 'city' ? 'wildlands' : 'city';
  game.switchServer(next);
});

// Cosmic Hamster Super-Power Buttons!
bindTap($('btn-ham-time'), () => game.triggerTimeStop());
bindTap($('btn-ham-fire'), () => game.triggerHamsterFire());
bindTap($('btn-ham-water'), () => game.triggerHamsterWater());
bindTap($('btn-ham-freeze'), () => game.triggerHamsterFreeze());

$('btn-time-toggle').addEventListener('click', () => {
  game.toggleTimeOfDay();
  showToast('🌗 Switched Day / Night phase!', 'info');
});

let touchControlsVisible = true;
$('btn-touch-toggle').addEventListener('click', () => {
  touchControlsVisible = !touchControlsVisible;
  $('touch-joystick-wrap').classList.toggle('hidden', !touchControlsVisible);
  $('touch-right-pad').classList.toggle('hidden', !touchControlsVisible);
  showToast(touchControlsVisible ? '📱 Touchscreen controls enabled!' : '⌨️ Touchscreen joystick hidden.', 'info');
});

$('btn-mute').addEventListener('click', () => {
  const muted = sound.toggleMute();
  $('btn-mute').textContent = muted ? '🔇' : '🔊';
});

// Multi-Touch Hold Helper (tracks pointerId + captures pointer + window release guard so Up/Down & Pounce never drop or stick!)
const bindHold = (el, onDown, onUp) => {
  if (!el) return;
  let activePid = null;
  el.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    activePid = e.pointerId;
    try { el.setPointerCapture(e.pointerId); } catch (_) {}
    el.classList.add('pressed');
    onDown();
  });
  const release = (e) => {
    if (activePid === null) return;
    if (e && e.pointerId !== undefined && e.pointerId !== activePid) return;
    activePid = null;
    el.classList.remove('pressed');
    onUp();
  };
  el.addEventListener('pointerup', release);
  el.addEventListener('pointercancel', release);
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);
  window.addEventListener('blur', () => release());
};
bindHold($('btn-pounce'), () => game.startPounceCharge(), () => game.releasePounceCharge());
bindHold($('btn-fly-up'), () => { game.holdFlyUp = true; game.flyUpStep(); }, () => { game.holdFlyUp = false; });
bindHold($('btn-fly-down'), () => { game.holdFlyDown = true; game.flyDownStep(); }, () => { game.holdFlyDown = false; });
bindHold($('btn-touch-fly-up'), () => { game.holdFlyUp = true; game.flyUpStep(); }, () => { game.holdFlyUp = false; });
bindHold($('btn-touch-fly-down'), () => { game.holdFlyDown = true; game.flyDownStep(); }, () => { game.holdFlyDown = false; });

bindTap($('btn-touch-hide'), () => {
  game.toggleCrouch();
});

bindTap($('btn-touch-jump'), () => {
  if (game.labGrabActive) {
    game.struggleLabGrab();
  } else if (game.spec.canFly && !game.momGrabbed && !game.isSleepingInBed && !game.momBathMode) {
    game.toggleFlyControls();
  } else {
    game.triggerJump();
  }
});

// Full Screen toggle synced across ALL 3 Full Screen buttons (Top HUD, Animal Select screen & Touch Pad next to Jump!)
function syncFullscreenButton() {
  const isFs = !!(document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement);
  const touchBtn = $('btn-touch-fullscreen');
  if (touchBtn) {
    touchBtn.classList.toggle('active-toggle', isFs);
    $('touch-fullscreen-label').textContent = isFs ? 'Exit' : 'Full';
    $('touch-fullscreen-icon').textContent = isFs ? '🗗' : '⛶';
  }
  for (const id of ['btn-top-fullscreen', 'btn-select-fullscreen']) {
    const b = $(id);
    if (!b) continue;
    b.classList.toggle('active-toggle', isFs);
    b.textContent = isFs ? '🗗 Exit Full' : '⛶ Full Screen';
  }
}

async function toggleFullScreen(e) {
  if (e) {
    e.preventDefault();
    e.stopPropagation();
  }
  const isFs = !!(document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement);
  try {
    if (isFs) {
      if (document.exitFullscreen) await document.exitFullscreen();
      else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      else if (document.mozCancelFullScreen) document.mozCancelFullScreen();
    } else {
      const rootEl = document.documentElement;
      if (rootEl.requestFullscreen) await rootEl.requestFullscreen({ navigationUI: 'hide' }).catch(() => rootEl.requestFullscreen());
      else if (rootEl.webkitRequestFullscreen) rootEl.webkitRequestFullscreen();
      else if (rootEl.mozRequestFullScreen) rootEl.mozRequestFullScreen();
      else showToast('⛶ Full Screen is not supported by this browser.', 'info');
    }
  } catch (_) {
    showToast('⛶ Full Screen could not be entered on this device/browser.', 'info');
  }
  syncFullscreenButton();
  window.dispatchEvent(new Event('resize'));
}

for (const id of ['btn-touch-fullscreen', 'btn-top-fullscreen', 'btn-select-fullscreen']) {
  const el = $(id);
  if (!el) continue;
  el.addEventListener('pointerdown', (e) => e.stopPropagation());
  el.addEventListener('click', toggleFullScreen);
}
document.addEventListener('fullscreenchange', () => {
  syncFullscreenButton();
  window.dispatchEvent(new Event('resize'));
});
document.addEventListener('webkitfullscreenchange', () => {
  syncFullscreenButton();
  window.dispatchEvent(new Event('resize'));
});

// Rock-Solid Multi-Touch Virtual Joystick (dynamic radius, deadzone, touch/stylus/mouse, NEVER sticks or leaks to camera!)
const joyWrap = $('touch-joystick-wrap');
const joyBase = $('touch-joystick-base');
const joyKnob = $('touch-joystick-knob');
let joyPointerId = null;

function updateJoystickFromClient(clientX, clientY) {
  const rect = joyBase.getBoundingClientRect();
  const maxJoyRadius = Math.max(24, (rect.width - (joyKnob.offsetWidth || 44)) * 0.56);
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  let dx = clientX - cx;
  let dy = clientY - cy;
  const dist = Math.hypot(dx, dy);
  if (dist > maxJoyRadius) {
    dx = (dx / dist) * maxJoyRadius;
    dy = (dy / dist) * maxJoyRadius;
  }
  joyKnob.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
  const nx = dx / maxJoyRadius;
  const ny = dy / maxJoyRadius;
  const mag = Math.hypot(nx, ny);
  if (mag < 0.08) {
    game.joyX = 0;
    game.joyY = 0;
  } else {
    game.joyX = nx;
    game.joyY = ny;
  }
}

function resetJoystick() {
  joyPointerId = null;
  joyBase.classList.remove('active');
  joyKnob.style.transform = 'translate3d(0px, 0px, 0)';
  game.joyX = 0;
  game.joyY = 0;
}

joyWrap.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  e.stopPropagation();
  if (joyPointerId !== null) return;
  joyPointerId = e.pointerId;
  joyBase.classList.add('active');
  try { joyWrap.setPointerCapture(e.pointerId); } catch (_) {}
  updateJoystickFromClient(e.clientX, e.clientY);
});
window.addEventListener('pointermove', (e) => {
  if (joyPointerId === null || e.pointerId !== joyPointerId) return;
  e.preventDefault();
  updateJoystickFromClient(e.clientX, e.clientY);
}, { passive: false });
window.addEventListener('pointerup', (e) => {
  if (joyPointerId === null || e.pointerId !== joyPointerId) return;
  resetJoystick();
});
window.addEventListener('pointercancel', (e) => {
  if (joyPointerId === null || e.pointerId !== joyPointerId) return;
  resetJoystick();
});
window.addEventListener('blur', resetJoystick);

// Win / Lose modal buttons
$('btn-freeroam').addEventListener('click', () => game.continueFreeRoam());
$('btn-win-restart').addEventListener('click', () => game.returnToSelect());
$('btn-lose-retry').addEventListener('click', () => game.startGame());
$('btn-lose-switch').addEventListener('click', () => game.returnToSelect());

updateDetailPanel(game.spec);
