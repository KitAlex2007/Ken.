class SoundFX {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  tone(freq, type = 'sine', duration = 0.16, gainVal = 0.12, delay = 0) {
    if (this.muted) return;
    this.ensureContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  playCarMove() {
    this.tone(110, 'sawtooth', 0.35, 0.08, 0);
    this.tone(145, 'sawtooth', 0.35, 0.08, 0.18);
  }

  playAlert() {
    this.tone(660, 'triangle', 0.12, 0.1, 0);
    this.tone(880, 'triangle', 0.14, 0.1, 0.12);
  }

  playDoorOpen() {
    this.tone(240, 'triangle', 0.16, 0.12, 0);
    this.tone(360, 'sine', 0.2, 0.1, 0.09);
  }

  playPopper() {
    this.tone(520, 'square', 0.08, 0.12, 0);
    this.tone(980, 'sine', 0.18, 0.12, 0.05);
  }

  playBlow() {
    this.tone(320, 'sine', 0.25, 0.09, 0);
    this.tone(190, 'sine', 0.3, 0.07, 0.08);
  }

  playMeow() {
    this.tone(580, 'triangle', 0.14, 0.12, 0);
    this.tone(740, 'sine', 0.22, 0.12, 0.1);
  }
}

window.sfx = new SoundFX();
