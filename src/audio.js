/**
 * MUT Console Sound Engine
 * Procedural Web Audio API sound synthesis.
 * Original sound architecture without proprietary assets.
 */

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.isMuted = false;
    this.isUnlocked = false;
  }

  /**
   * Initializes or resumes the AudioContext upon user gesture.
   */
  unlock() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) {
        console.warn('Web Audio API not supported in this browser.');
        return false;
      }
      this.ctx = new AudioContextClass();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.65, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    this.isUnlocked = true;
    return true;
  }

  /**
   * Toggles mute state.
   */
  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.masterGain && this.ctx) {
      const targetGain = this.isMuted ? 0 : 0.65;
      this.masterGain.gain.setTargetAtTime(targetGain, this.ctx.currentTime, 0.05);
    }
    return this.isMuted;
  }

  /**
   * Original Console Startup Sound:
   * Multi-layered procedural soundscape:
   * 1. Low sub-bass power surge
   * 2. Ascending ethereal energy swell
   * 3. Luminous crystalline chord (A - C# - E - G#) synced to the logo reveal
   * 4. Soft harmonic decay
   */
  playStartupSound() {
    if (!this.unlock() || this.isMuted) return;

    const t = this.ctx.currentTime;
    const master = this.masterGain;

    // --- Layer 1: Deep Sub-Bass Power Bed (Weight) ---
    const subOsc = this.ctx.createOscillator();
    const subGain = this.ctx.createGain();
    const subFilter = this.ctx.createBiquadFilter();

    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(58, t);
    subOsc.frequency.exponentialRampToValueAtTime(38, t + 3.2);

    subFilter.type = 'lowpass';
    subFilter.frequency.setValueAtTime(110, t);

    subGain.gain.setValueAtTime(0.001, t);
    subGain.gain.linearRampToValueAtTime(0.35, t + 0.5);
    subGain.gain.exponentialRampToValueAtTime(0.001, t + 3.4);

    subOsc.connect(subFilter);
    subFilter.connect(subGain);
    subGain.connect(master);

    subOsc.start(t);
    subOsc.stop(t + 3.5);

    // --- Layer 2: Ethereal Energy Swell (Powering Up) ---
    const swellOsc = this.ctx.createOscillator();
    const swellGain = this.ctx.createGain();
    const swellFilter = this.ctx.createBiquadFilter();

    swellOsc.type = 'triangle';
    swellOsc.frequency.setValueAtTime(130, t);
    swellOsc.frequency.exponentialRampToValueAtTime(320, t + 1.2);

    swellFilter.type = 'bandpass';
    swellFilter.frequency.setValueAtTime(260, t);
    swellFilter.frequency.linearRampToValueAtTime(580, t + 1.2);
    swellFilter.Q.setValueAtTime(3.5, t);

    swellGain.gain.setValueAtTime(0.001, t);
    swellGain.gain.linearRampToValueAtTime(0.2, t + 0.8);
    swellGain.gain.exponentialRampToValueAtTime(0.001, t + 1.6);

    swellOsc.connect(swellFilter);
    swellFilter.connect(swellGain);
    swellGain.connect(master);

    swellOsc.start(t);
    swellOsc.stop(t + 1.7);

    // --- Layer 3: Crystalline Ambient Chord (Logo Bloom) ---
    // Synced with logo bloom at approx t + 0.9s
    const chordTime = t + 0.85;
    // Notes: A4 (440Hz), C#5 (554.37Hz), E5 (659.25Hz), G#5 (830.61Hz)
    const chordFreqs = [440, 554.37, 659.25, 830.61];

    chordFreqs.forEach((freq, index) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const panner = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;

      osc.type = index % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, chordTime);
      // Slight pitch drift for warm analog depth
      osc.frequency.linearRampToValueAtTime(freq * 1.002, chordTime + 2.8);

      const maxGain = 0.12 / (index * 0.4 + 1);
      gain.gain.setValueAtTime(0.0001, chordTime);
      gain.gain.linearRampToValueAtTime(maxGain, chordTime + 0.25);
      gain.gain.exponentialRampToValueAtTime(0.0001, chordTime + 2.8);

      if (panner) {
        // Spatial spread
        const panValue = (index - 1.5) * 0.4;
        panner.pan.setValueAtTime(panValue, chordTime);
        osc.connect(gain);
        gain.connect(panner);
        panner.connect(master);
      } else {
        osc.connect(gain);
        gain.connect(master);
      }

      osc.start(chordTime);
      osc.stop(chordTime + 2.9);
    });

    // --- Layer 4: Shimmer Sparkle (Top Light Sweep) ---
    const shimmerOsc = this.ctx.createOscillator();
    const shimmerGain = this.ctx.createGain();

    shimmerOsc.type = 'sine';
    shimmerOsc.frequency.setValueAtTime(1320, chordTime + 0.1);
    shimmerOsc.frequency.exponentialRampToValueAtTime(1760, chordTime + 0.6);

    shimmerGain.gain.setValueAtTime(0.0001, chordTime + 0.1);
    shimmerGain.gain.linearRampToValueAtTime(0.04, chordTime + 0.3);
    shimmerGain.gain.exponentialRampToValueAtTime(0.0001, chordTime + 1.4);

    shimmerOsc.connect(shimmerGain);
    shimmerGain.connect(master);

    shimmerOsc.start(chordTime + 0.1);
    shimmerOsc.stop(chordTime + 1.5);
  }

  /**
   * UI subtle digital tick sound for hovering / selecting.
   */
  playTick() {
    if (!this.ctx || this.isMuted) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(950, t);
    osc.frequency.exponentialRampToValueAtTime(650, t + 0.02);

    gain.gain.setValueAtTime(0.05, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.025);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    osc.stop(t + 0.03);
  }

  /**
   * UI confirmation chime for button activation / replay.
   */
  playConfirm() {
    if (!this.ctx || this.isMuted) return;
    const t = this.ctx.currentTime;

    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const startTime = t + idx * 0.06;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.001, startTime);
      gain.gain.linearRampToValueAtTime(0.08, startTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.4);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(startTime);
      osc.stop(startTime + 0.45);
    });
  }
}

export const soundEngine = new SoundEngine();
