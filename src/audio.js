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

  playVictory() {
    [523, 659, 784, 1046].forEach((f, i) => {
      setTimeout(() => this.tone(f, f * 1.02, 0.36, 'triangle', 0.15), i * 130);
    });
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }
}

export const sound = new SoundEngine();
