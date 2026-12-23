const AMBIENT_CHORDS = [
  // Lush studio ambient progression: Am9 -> Fmaj9 -> Cmaj7 -> G6
  [110.0, 220.0, 261.63, 329.63, 493.88],
  [87.31, 174.61, 220.0, 261.63, 392.0],
  [130.81, 196.0, 246.94, 329.63, 392.0],
  [98.0, 196.0, 246.94, 293.66, 329.63],
];

class GlassSoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.ambientMaster = null;
    this.ambientFilter = null;
    this.ambientDelay = null;
    this.ambientLfo = null;
    this.ambientTimer = null;
    this.dropletTimer = null;
    this.chordStep = 0;
  }

  ensure() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  isAmbientPlaying() {
    return Boolean(this.enabled && this.ambientTimer);
  }

  setEnabled(val) {
    this.enabled = Boolean(val);
    if (this.enabled) {
      this.ensure();
      this.startAmbient();
      this.chime(620, 0.16);
    } else {
      this.stopAmbient();
    }
  }

  startAmbient() {
    const ctx = this.ensure();
    if (!ctx || this.ambientTimer) return;

    const now = ctx.currentTime;

    // Master envelope for ambient pad so start/stop never pops
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.linearRampToValueAtTime(0.11, now + 1.6);

    // Warm sweeping lowpass filter
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(720, now);
    filter.Q.setValueAtTime(0.85, now);

    // Subtle slow breathing LFO on cutoff frequency
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.075, now);
    lfoGain.gain.setValueAtTime(280, now);
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start(now);

    // Atmospheric echo/reverb feedback loop
    const delay = ctx.createDelay(1.0);
    delay.delayTime.setValueAtTime(0.38, now);
    const feedback = ctx.createGain();
    feedback.gain.setValueAtTime(0.32, now);
    const echoFilter = ctx.createBiquadFilter();
    echoFilter.type = 'lowpass';
    echoFilter.frequency.setValueAtTime(1450, now);

    delay.connect(echoFilter);
    echoFilter.connect(feedback);
    feedback.connect(delay);

    filter.connect(master);
    filter.connect(delay);
    delay.connect(master);
    master.connect(ctx.destination);

    this.ambientMaster = master;
    this.ambientFilter = filter;
    this.ambientDelay = delay;
    this.ambientLfo = lfo;

    const playChord = () => {
      if (!this.enabled || !this.ctx || !this.ambientFilter) return;
      const chord = AMBIENT_CHORDS[this.chordStep % AMBIENT_CHORDS.length];
      this.chordStep += 1;
      const t = this.ctx.currentTime;

      chord.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const voiceGain = this.ctx.createGain();
        osc.type = idx === 0 ? 'sine' : idx % 2 === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, t);
        osc.detune.setValueAtTime((idx % 2 === 0 ? 1 : -1) * (3 + idx * 1.2), t);

        const peak = idx === 0 ? 0.24 : idx < 3 ? 0.13 : 0.065;
        voiceGain.gain.setValueAtTime(0.0001, t);
        voiceGain.gain.linearRampToValueAtTime(peak, t + 2.1);
        voiceGain.gain.exponentialRampToValueAtTime(0.0001, t + 6.4);

        osc.connect(voiceGain);
        voiceGain.connect(this.ambientFilter);
        osc.start(t);
        osc.stop(t + 6.6);
      });
    };

    const playGlassDroplet = () => {
      if (!this.enabled || !this.ctx || !this.ambientDelay) return;
      const chord = AMBIENT_CHORDS[(this.chordStep - 1 + AMBIENT_CHORDS.length) % AMBIENT_CHORDS.length];
      const note = chord[Math.floor(Math.random() * (chord.length - 1)) + 1] * 2;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(note, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.032, t + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.8);
      osc.connect(gain);
      gain.connect(this.ambientDelay);
      osc.start(t);
      osc.stop(t + 1.9);
    };

    playChord();
    this.ambientTimer = window.setInterval(playChord, 5400);
    this.dropletTimer = window.setInterval(playGlassDroplet, 2700);
  }

  stopAmbient() {
    if (this.ambientTimer) {
      window.clearInterval(this.ambientTimer);
      this.ambientTimer = null;
    }
    if (this.dropletTimer) {
      window.clearInterval(this.dropletTimer);
      this.dropletTimer = null;
    }
    if (this.ctx && this.ambientMaster) {
      const now = this.ctx.currentTime;
      try {
        this.ambientMaster.gain.cancelScheduledValues(now);
        this.ambientMaster.gain.setValueAtTime(this.ambientMaster.gain.value || 0.05, now);
        this.ambientMaster.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
      } catch {
        // Ignore teardown timing edge cases
      }
    }
    const oldLfo = this.ambientLfo;
    const oldMaster = this.ambientMaster;
    setTimeout(() => {
      try {
        oldLfo?.stop();
        oldMaster?.disconnect();
      } catch {
        // Already disconnected
      }
    }, 460);
    this.ambientLfo = null;
    this.ambientMaster = null;
    this.ambientFilter = null;
    this.ambientDelay = null;
  }

  tap(pitch = 560) {
    if (!this.enabled) return;
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(pitch * 1.4, now + 0.055);
    gain.gain.setValueAtTime(0.045, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  }

  hover() {
    if (!this.enabled) return;
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(920, now);
    osc.frequency.exponentialRampToValueAtTime(1080, now + 0.035);
    gain.gain.setValueAtTime(0.014, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  chime(freq = 523.25, dur = 0.25) {
    if (!this.enabled) return;
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime;
    [freq, freq * 1.5].forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + i * 0.04);
      gain.gain.setValueAtTime(0.04, now + i * 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.04 + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.04);
      osc.stop(now + i * 0.04 + dur + 0.02);
    });
  }
}

export const soundFX = new GlassSoundEngine();
