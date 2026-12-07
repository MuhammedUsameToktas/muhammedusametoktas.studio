/**
 * MUT CONSOLE OS - Sound Architecture
 * 100% Original procedural sound engine synthesized via Web Audio API.
 * Zero external audio files. Zero copyright risk.
 */

class AudioManager {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.isMuted = localStorage.getItem('mut_sound_muted') === 'true';
    this.volume = parseFloat(localStorage.getItem('mut_sound_vol')) || 0.7;
    this.isUnlocked = false;
    this.pendingStartup = false;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      const currentGain = this.isMuted ? 0 : this.volume;
      this.masterGain.gain.setValueAtTime(currentGain, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      this.ctx.addEventListener('statechange', () => {
        if (this.ctx && this.ctx.state === 'running' && this.pendingStartup && !this.isMuted) {
          this.pendingStartup = false;
          this._synthesizeStartup();
        }
      });
    }
    return true;
  }

  unlock() {
    if (!this.ensureContext()) return false;

    if (this.ctx.state === 'suspended') {
      this.ctx
        .resume()
        .then(() => {
          if (this.ctx && this.ctx.state === 'running' && this.pendingStartup && !this.isMuted) {
            this.pendingStartup = false;
            this._synthesizeStartup();
          }
        })
        .catch(() => {});
    } else if (this.ctx.state === 'running' && this.pendingStartup && !this.isMuted) {
      this.pendingStartup = false;
      this._synthesizeStartup();
    }

    this.isUnlocked = true;
    return true;
  }

  cancelPendingStartup() {
    this.pendingStartup = false;
  }

  isAutoplayBlocked() {
    return !this.ctx || this.ctx.state !== 'running';
  }

  setVolume(newVol) {
    this.volume = Math.max(0, Math.min(1, newVol));
    localStorage.setItem('mut_sound_vol', String(this.volume));
    if (this.masterGain && this.ctx && !this.isMuted) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    localStorage.setItem('mut_sound_muted', String(this.isMuted));
    if (this.masterGain && this.ctx) {
      const target = this.isMuted ? 0 : this.volume;
      this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.05);
    }
    return this.isMuted;
  }

  /**
   * Console Startup Activation Soundscape:
   * Sets pendingStartup BEFORE resuming context so there is zero race condition.
   */
  playStartup() {
    if (this.isMuted) return false;
    if (!this.ensureContext()) return false;

    if (this.ctx.state === 'running') {
      this.pendingStartup = false;
      this._synthesizeStartup();
      return true;
    }

    // Arm BEFORE calling resume() so async resume or statechange triggers immediately
    this.pendingStartup = true;
    this.unlock();
    return false;
  }

  _synthesizeStartup() {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const t = this.ctx.currentTime + 0.02;
    const m = this.masterGain;

    // 1. Warm foundational bass + octave (clearly audible on laptop speakers & headphones)
    [92.5, 185.0].forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filt = this.ctx.createBiquadFilter();

      osc.type = i === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.992, t + 2.3);

      filt.type = 'lowpass';
      filt.frequency.setValueAtTime(420, t);

      const peak = i === 0 ? 0.34 : 0.16;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(peak, t + 0.28);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 2.4);

      osc.connect(filt);
      filt.connect(gain);
      gain.connect(m);
      osc.start(t);
      osc.stop(t + 2.5);
    });

    // 2. Smooth upward air-shimmer sweep
    const swell = this.ctx.createOscillator();
    const sGain = this.ctx.createGain();
    const sFilt = this.ctx.createBiquadFilter();

    swell.type = 'triangle';
    swell.frequency.setValueAtTime(220, t);
    swell.frequency.exponentialRampToValueAtTime(554.37, t + 0.72);

    sFilt.type = 'bandpass';
    sFilt.frequency.setValueAtTime(620, t);
    sFilt.Q.setValueAtTime(1.8, t);

    sGain.gain.setValueAtTime(0.0001, t);
    sGain.gain.linearRampToValueAtTime(0.24, t + 0.32);
    sGain.gain.exponentialRampToValueAtTime(0.0001, t + 1.15);

    swell.connect(sFilt);
    sFilt.connect(sGain);
    sGain.connect(m);
    swell.start(t);
    swell.stop(t + 1.25);

    // 3. Crystalline PlayStation-inspired Studio Chord Bloom (F#4, A#4, C#5, F5, A#5)
    const chordTime = t + 0.22;
    const freqs = [369.99, 466.16, 554.37, 698.46, 932.33];

    freqs.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      const pan = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;

      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      const noteStart = chordTime + idx * 0.065;
      osc.frequency.setValueAtTime(freq, noteStart);
      osc.frequency.linearRampToValueAtTime(freq * 1.001, noteStart + 2.1);

      const maxG = 0.24 / (idx * 0.25 + 1);
      g.gain.setValueAtTime(0.0001, noteStart);
      g.gain.linearRampToValueAtTime(maxG, noteStart + 0.09);
      g.gain.exponentialRampToValueAtTime(0.0001, noteStart + 2.25);

      if (pan) {
        pan.pan.setValueAtTime((idx - 2) * 0.32, noteStart);
        osc.connect(g);
        g.connect(pan);
        pan.connect(m);
      } else {
        osc.connect(g);
        g.connect(m);
      }

      osc.start(noteStart);
      osc.stop(noteStart + 2.35);
    });
  }

  /**
   * Navigation tick when moving between tiles or menu tabs.
   */
  playNavTick() {
    if (!this.ctx || this.isMuted) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, t);
    osc.frequency.exponentialRampToValueAtTime(540, t + 0.025);

    g.gain.setValueAtTime(0.035, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);

    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.035);
  }

  /**
   * Deeper select tone when hovering a game tile or changing main views.
   */
  playSelect() {
    if (!this.ctx || this.isMuted) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(440, t);
    osc.frequency.exponentialRampToValueAtTime(660, t + 0.06);

    g.gain.setValueAtTime(0.06, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);

    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.11);
  }

  /**
   * Cinematic transition sound when opening a project hub or entering dashboard.
   */
  playOpenHub() {
    if (!this.ctx || this.isMuted) return;
    const t = this.ctx.currentTime;

    // Rising sweep
    const osc = this.ctx.createOscillator();
    const filt = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(220, t);
    osc.frequency.exponentialRampToValueAtTime(880, t + 0.18);

    filt.type = 'lowpass';
    filt.frequency.setValueAtTime(600, t);
    filt.frequency.exponentialRampToValueAtTime(2400, t + 0.18);

    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.12, t + 0.06);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);

    osc.connect(filt);
    filt.connect(g);
    g.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.38);
  }

  /**
   * Soft descending tone when returning back or closing modal.
   */
  playBack() {
    if (!this.ctx || this.isMuted) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(620, t);
    osc.frequency.exponentialRampToValueAtTime(310, t + 0.1);

    g.gain.setValueAtTime(0.05, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);

    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.15);
  }

  /**
   * Trophy unlocked fanfare chime.
   */
  playTrophyUnlock() {
    if (!this.ctx || this.isMuted) return;
    const t = this.ctx.currentTime;
    // Ascending arpeggio (C5, E5, G5, C6)
    const notes = [523.25, 659.25, 783.99, 1046.5];

    notes.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      const noteTime = t + i * 0.07;

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, noteTime);

      g.gain.setValueAtTime(0.001, noteTime);
      g.gain.linearRampToValueAtTime(0.1, noteTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, noteTime + (i === 3 ? 0.6 : 0.25));

      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(noteTime);
      osc.stop(noteTime + 0.65);
    });
  }

  /**
   * Control Centre slide chime.
   */
  playControlCenter() {
    if (!this.ctx || this.isMuted) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, t);
    osc.frequency.exponentialRampToValueAtTime(580, t + 0.08);

    g.gain.setValueAtTime(0.06, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);

    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.2);
  }
}

export const audioManager = new AudioManager();
