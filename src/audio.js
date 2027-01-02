/**
 * Procedural Web Audio SFX synthesizer (no external audio assets required).
 */
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensureContext() {
    if (this.muted) return null;
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  tone(freqStart, freqEnd, duration, type = 'sine', gainPeak = 0.14) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playAttack() {
    this.tone(360, 110, 0.22, 'sawtooth', 0.13);
    this.tone(540, 220, 0.14, 'triangle', 0.1);
  }

  playSpecial() {
    this.tone(280, 740, 0.28, 'triangle', 0.14);
    setTimeout(() => this.tone(480, 960, 0.22, 'sine', 0.1), 80);
  }

  playBurrow(down = true) {
    if (down) {
      this.tone(180, 62, 0.34, 'triangle', 0.18);
    } else {
      this.tone(80, 260, 0.26, 'triangle', 0.16);
    }
  }

  playSplash() {
    this.tone(310, 130, 0.3, 'sine', 0.16);
    this.tone(520, 190, 0.24, 'triangle', 0.09);
  }

  playDartShoot() {
    this.tone(920, 280, 0.12, 'sawtooth', 0.1);
  }

  playTranquilized() {
    this.tone(440, 95, 0.65, 'sine', 0.18);
    setTimeout(() => this.tone(220, 65, 0.55, 'triangle', 0.14), 160);
  }

  playAlarm() {
    this.tone(720, 520, 0.22, 'square', 0.12);
    setTimeout(() => this.tone(760, 540, 0.24, 'square', 0.12), 240);
  }

  playToken() {
    this.tone(523, 659, 0.18, 'triangle', 0.14);
    setTimeout(() => this.tone(659, 880, 0.24, 'triangle', 0.14), 110);
    setTimeout(() => this.tone(880, 1046, 0.32, 'sine', 0.15), 220);
  }

  playPreyCatch() {
    this.tone(420, 680, 0.15, 'triangle', 0.12);
  }

  playHurt() {
    this.tone(260, 105, 0.28, 'sawtooth', 0.15);
  }

  playStep(surface = 'grass') {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (surface === 'water') {
      this.tone(240 + Math.random() * 90, 110, 0.11, 'sine', 0.045);
      return;
    }
    if (surface === 'snow') {
      // Crisp crunchy snow pawstep
      this.tone(560 + Math.random() * 140, 290, 0.075, 'triangle', 0.032);
      return;
    }
    if (surface === 'wood') {
      // Soft indoor hardwood floor pad
      this.tone(190 + Math.random() * 45, 92, 0.06, 'sine', 0.035);
      return;
    }
    // Soft natural grass / soil pawstep
    this.tone(145 + Math.random() * 40, 75, 0.065, 'triangle', 0.028);
  }

  playNatureChirp(isNight = false) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (isNight) {
      // Gentle evening cricket trill
      const f = 2750 + Math.random() * 350;
      this.tone(f, f * 1.03, 0.08, 'sine', 0.016);
      setTimeout(() => this.tone(f, f * 1.02, 0.08, 'sine', 0.014), 110);
    } else {
      // Realistic distant songbird two-note chirp
      const f = 1850 + Math.random() * 750;
      this.tone(f, f * 1.24, 0.1, 'sine', 0.022);
      setTimeout(() => this.tone(f * 1.15, f * 0.94, 0.12, 'sine', 0.018), 130);
    }
  }

  playVictory() {
    [523, 659, 784, 1046].forEach((f, i) => {
      setTimeout(() => this.tone(f, f * 1.02, 0.36, 'triangle', 0.15), i * 130);
    });
  }

  playBounce() {
    this.tone(160, 560, 0.28, 'sine', 0.18);
    setTimeout(() => this.tone(320, 740, 0.18, 'triangle', 0.12), 55);
  }

  playKick() {
    this.tone(185, 68, 0.14, 'sine', 0.16);
    this.tone(310, 120, 0.09, 'triangle', 0.09);
  }

  playCombo(streak = 2) {
    const base = 440 * Math.pow(1.06, Math.min(12, streak));
    this.tone(base, base * 1.25, 0.14, 'triangle', 0.13);
    setTimeout(() => this.tone(base * 1.25, base * 1.5, 0.18, 'sine', 0.12), 75);
  }

  playCarHorn() {
    this.tone(415, 412, 0.13, 'sawtooth', 0.075);
    this.tone(523, 520, 0.13, 'sawtooth', 0.065);
    setTimeout(() => {
      this.tone(415, 410, 0.16, 'sawtooth', 0.075);
      this.tone(523, 518, 0.16, 'sawtooth', 0.065);
    }, 175);
  }

  playDartStab() {
    this.tone(980, 190, 0.18, 'sawtooth', 0.17);
    setTimeout(() => this.tone(360, 95, 0.42, 'sine', 0.16), 95);
  }

  playLabTag() {
    this.tone(1320, 1320, 0.09, 'square', 0.09);
    setTimeout(() => this.tone(1760, 1760, 0.12, 'square', 0.09), 115);
  }

  playVentBreak() {
    this.tone(290, 75, 0.24, 'sawtooth', 0.17);
    this.tone(620, 180, 0.19, 'square', 0.1);
    setTimeout(() => this.tone(440, 140, 0.16, 'triangle', 0.11), 80);
  }

  playLabInject() {
    this.tone(1120, 420, 0.14, 'sine', 0.13);
    setTimeout(() => this.tone(640, 960, 0.18, 'triangle', 0.12), 110);
  }

  playLabRelease() {
    this.tone(440, 554, 0.16, 'triangle', 0.13);
    setTimeout(() => this.tone(554, 659, 0.18, 'triangle', 0.13), 130);
    setTimeout(() => this.tone(659, 880, 0.3, 'sine', 0.14), 260);
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }
}

export const sound = new SoundEngine();
