/**
 * MUT Studio Console — Sound & Background Music Architecture
 * - Procedural Web Audio API UI feedback & startup soundscape
 * - Looping background ambiance music (`./portfolio/audio/bg-ambiance.mp3`)
 *   that starts smoothly after the opening intro, with Settings volume/toggle
 *   controls and a window-level Mute button synced across the UI.
 */

class AudioManager {
  constructor() {
    this.ctx = null;
    this.masterGain = null;

    // Persistent audio settings
    this.isMuted = localStorage.getItem('mut_sound_muted') === 'true';
    const savedVol = parseFloat(localStorage.getItem('mut_sound_vol'));
    this.volume = Number.isFinite(savedVol) ? Math.max(0, Math.min(1, savedVol)) : 0.7;

    this.musicEnabled = localStorage.getItem('mut_music_enabled') !== 'false';
    const savedMusicVol = parseFloat(localStorage.getItem('mut_music_vol'));
    this.musicVolume = Number.isFinite(savedMusicVol) ? Math.max(0, Math.min(1, savedMusicVol)) : 0.35;

    this.isUnlocked = false;
    this.pendingStartup = false;

    // Looping Background Music Element
    this.bgAudio = null;
    this.bgMusicRequested = false;
    this.bgFadeInterval = null;
    this.listeners = new Set();
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  _notify() {
    const state = {
      isMuted: this.isMuted,
      volume: this.volume,
      musicEnabled: this.musicEnabled,
      musicVolume: this.musicVolume,
      isMusicPlaying: Boolean(this.bgAudio && !this.bgAudio.paused && !this.isMuted && this.musicEnabled)
    };
    this.listeners.forEach((fn) => {
      try {
        fn(state);
      } catch {
        // Ignore subscriber error
      }
    });
  }

  _ensureBgAudio() {
    if (!this.bgAudio) {
      const audio = new Audio('./portfolio/audio/bg-ambiance.mp3');
      audio.loop = true;
      audio.preload = 'auto';
      audio.volume = 0;
      audio.addEventListener('play', () => this._notify());
      audio.addEventListener('pause', () => this._notify());
      this.bgAudio = audio;
    }
    return this.bgAudio;
  }

  _targetBgVolume() {
    if (this.isMuted || !this.musicEnabled) return 0;
    return Math.max(0, Math.min(1, this.musicVolume * this.volume));
  }

  _fadeBgTo(targetVol, durationMs = 700) {
    if (!this.bgAudio) return;
    clearInterval(this.bgFadeInterval);

    const startVol = this.bgAudio.volume;
    const steps = Math.max(1, Math.round(durationMs / 40));
    let step = 0;

    this.bgFadeInterval = setInterval(() => {
      step += 1;
      const t = Math.min(1, step / steps);
      const nextVol = startVol + (targetVol - startVol) * t;
      this.bgAudio.volume = Math.max(0, Math.min(1, nextVol));
      if (t >= 1) {
        clearInterval(this.bgFadeInterval);
        this.bgFadeInterval = null;
        if (targetVol === 0 && (this.isMuted || !this.musicEnabled)) {
          this.bgAudio.pause();
        }
      }
    }, 40);
  }

  /**
   * Starts looping background ambiance music (called right after intro finishes).
   * If browser blocks autoplay before user interaction, stays armed and begins
   * smoothly on the very first click/keypress/touch.
   */
  startBackgroundMusic() {
    this.bgMusicRequested = true;
    if (this.isMuted || !this.musicEnabled) {
      this._notify();
      return false;
    }

    const audio = this._ensureBgAudio();
    const target = this._targetBgVolume();

    if (!audio.paused) {
      this._fadeBgTo(target, 400);
      this._notify();
      return true;
    }

    audio.volume = 0;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          this._fadeBgTo(this._targetBgVolume(), 950);
          this._notify();
        })
        .catch(() => {
          // Autoplay blocked until first interaction — stays armed via bgMusicRequested
          this._notify();
        });
    } else {
      this._fadeBgTo(target, 950);
      this._notify();
    }
    return true;
  }

  pauseBackgroundMusicForIntro() {
    clearInterval(this.bgFadeInterval);
    if (this.bgAudio && !this.bgAudio.paused) {
      this.bgAudio.pause();
      this.bgAudio.currentTime = 0;
      this.bgAudio.volume = 0;
    }
    this.bgMusicRequested = false;
    this._notify();
  }

  setMusicVolume(newVol) {
    this.musicVolume = Math.max(0, Math.min(1, newVol));
    localStorage.setItem('mut_music_vol', String(this.musicVolume));
    if (this.bgAudio) {
      clearInterval(this.bgFadeInterval);
      this.bgAudio.volume = this._targetBgVolume();
      if (this.bgMusicRequested && !this.isMuted && this.musicEnabled && this.bgAudio.paused && this.musicVolume > 0) {
        this.startBackgroundMusic();
      }
    }
    this._notify();
  }

  toggleMusic() {
    this.musicEnabled = !this.musicEnabled;
    localStorage.setItem('mut_music_enabled', String(this.musicEnabled));
    if (!this.musicEnabled) {
      this._fadeBgTo(0, 260);
    } else if (!this.isMuted && this.bgMusicRequested) {
      this.startBackgroundMusic();
    }
    this._notify();
    return this.musicEnabled;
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

    // If intro already finished and background music was waiting for gesture, start looping now!
    if (this.bgMusicRequested && !this.isMuted && this.musicEnabled) {
      const audio = this._ensureBgAudio();
      if (audio.paused) {
        this.startBackgroundMusic();
      }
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
    if (this.bgAudio && !this.isMuted && this.musicEnabled) {
      clearInterval(this.bgFadeInterval);
      this.bgAudio.volume = this._targetBgVolume();
    }
    this._notify();
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    localStorage.setItem('mut_sound_muted', String(this.isMuted));

    if (this.masterGain && this.ctx) {
      const target = this.isMuted ? 0 : this.volume;
      this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.05);
    }

    if (this.isMuted) {
      this._fadeBgTo(0, 220);
    } else if (this.bgMusicRequested && this.musicEnabled) {
      this.startBackgroundMusic();
    }

    this._notify();
    return this.isMuted;
  }

  /**
   * Console Startup Activation Soundscape
   */
  playStartup() {
    if (this.isMuted) return false;
    if (!this.ensureContext()) return false;

    if (this.ctx.state === 'running') {
      this.pendingStartup = false;
      this._synthesizeStartup();
      return true;
    }

    this.pendingStartup = true;
    this.unlock();
    return false;
  }

  _synthesizeStartup() {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const t = this.ctx.currentTime + 0.02;
    const m = this.masterGain;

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

  playOpenHub() {
    if (!this.ctx || this.isMuted) return;
    const t = this.ctx.currentTime;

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
}

export const audioManager = new AudioManager();
