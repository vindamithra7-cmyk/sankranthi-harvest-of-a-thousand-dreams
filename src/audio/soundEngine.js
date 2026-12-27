// Procedural Web Audio API sound & music engine for Chintalapalle
// Zero external audio assets needed — works offline and on GitHub Pages!

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.muted = false;
    this.musicVol = 0.35;
    this.sfxVol = 0.6;
    this.musicInterval = null;
    this.birdInterval = null;
    this.started = false;
    this.step = 0;
  }

  ensure() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 1;
    this.master.connect(this.ctx.destination);

    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.value = this.musicVol;
    this.musicGain.connect(this.master);

    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.value = this.sfxVol;
    this.sfxGain.connect(this.master);
    return this.ctx;
  }

  startMusic() {
    const ctx = this.ensure();
    if (!ctx || this.started) return;
    this.started = true;

    // Gentle pentatonic/Mayamalavagowla-inspired Andhra flute notes (Hz)
    const melody = [
      293.66, 329.63, 392.0, 440.0, 392.0, 329.63, 293.66, 261.63,
      293.66, 392.0, 440.0, 523.25, 440.0, 392.0, 329.63, 0,
    ];
    this.musicInterval = setInterval(() => {
      if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
      const freq = melody[this.step % melody.length];
      this.step += 1;
      if (freq > 0) {
        this.playFluteNote(freq, 0.55);
      }
      // Subtle soft dappu pulse every 4 beats
      if (this.step % 4 === 1) {
        this.playSoftDrum(92, 0.14);
      }
    }, 620);

    // Occasional distant birdsong
    this.birdInterval = setInterval(() => {
      if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
      if (Math.random() < 0.45) {
        this.playBirdChirp();
      }
    }, 4200);
  }

  stopMusic() {
    if (this.musicInterval) clearInterval(this.musicInterval);
    if (this.birdInterval) clearInterval(this.birdInterval);
    this.musicInterval = null;
    this.birdInterval = null;
    this.started = false;
  }

  setSettings({ muted, musicVol, sfxVol }) {
    if (typeof muted === 'boolean') this.muted = muted;
    if (typeof musicVol === 'number') this.musicVol = musicVol;
    if (typeof sfxVol === 'number') this.sfxVol = sfxVol;
    if (this.master) this.master.gain.value = this.muted ? 0 : 1;
    if (this.musicGain) this.musicGain.gain.value = this.musicVol;
    if (this.sfxGain) this.sfxGain.gain.value = this.sfxVol;
  }

  playFluteNote(freq, duration = 0.5) {
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.004, now + duration * 0.5);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(this.musicGain);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  playSoftDrum(freq = 100, vol = 0.16) {
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq * 1.5, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.55, now + 0.18);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
    osc.connect(gain);
    gain.connect(this.musicGain);
    osc.start(now);
    osc.stop(now + 0.24);
  }

  playBirdChirp() {
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1900, now);
    osc.frequency.exponentialRampToValueAtTime(2650, now + 0.08);
    osc.frequency.exponentialRampToValueAtTime(1750, now + 0.16);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.03, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    osc.connect(gain);
    gain.connect(this.musicGain);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  playTone(freq, duration = 0.16, type = 'triangle', volume = 0.2, slideTo = null) {
    const ctx = this.ensure();
    if (!ctx || this.muted) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  playPlough() {
    this.playTone(135, 0.15, 'triangle', 0.24, 72);
    setTimeout(() => this.playTone(110, 0.1, 'sine', 0.15, 65), 60);
  }

  playPlant() {
    this.playTone(340, 0.1, 'sine', 0.16, 480);
  }

  playWater() {
    this.playTone(520, 0.12, 'sine', 0.12, 340);
    setTimeout(() => this.playTone(620, 0.1, 'sine', 0.1, 410), 55);
  }

  playHarvest() {
    this.playTone(523.25, 0.12, 'triangle', 0.2);
    setTimeout(() => this.playTone(659.25, 0.12, 'triangle', 0.2), 75);
    setTimeout(() => this.playTone(783.99, 0.2, 'triangle', 0.22), 150);
  }

  playCoin() {
    this.playTone(987.77, 0.09, 'sine', 0.18);
    setTimeout(() => this.playTone(1318.51, 0.22, 'sine', 0.2), 70);
  }

  playClick() {
    this.playTone(520, 0.055, 'sine', 0.1);
  }

  playDappu() {
    this.playTone(160, 0.16, 'triangle', 0.34, 62);
  }

  playBell() {
    this.playTone(1180, 0.32, 'sine', 0.2, 1140);
  }

  playFestivalFanfare() {
    const notes = [392, 493.88, 587.33, 783.99, 987.77];
    notes.forEach((n, i) => {
      setTimeout(() => this.playTone(n, 0.32, 'triangle', 0.22), i * 110);
    });
  }

  playError() {
    this.playTone(210, 0.14, 'sawtooth', 0.1, 150);
  }
}

export const soundEngine = new SoundEngine();
