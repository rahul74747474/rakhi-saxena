/**
 * Operation: Rakhi Rescue - Persistent Audio Engine
 * Lightweight, zero-dependency procedural Web Audio API synthesizer + MP3 fallback.
 * Background music plays continuously across all scenes from first user interaction.
 */

class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private bgmGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private isMuted: boolean = false;
  private isPlayingBgm: boolean = false;
  private bgmIntervalId: number | null = null;
  private currentStep: number = 0;
  private audioElement: HTMLAudioElement | null = null;
  private useMp3: boolean = false;

  constructor() {
    if (typeof window !== "undefined") {
      try {
        this.isMuted = localStorage.getItem("rakhi-muted") === "true";
      } catch {
        this.isMuted = false;
      }
    }
  }

  private initContext() {
    if (typeof window === "undefined") return;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        try {
          this.ctx = new AudioCtx();
          this.masterGain = this.ctx.createGain();
          this.masterGain.gain.value = this.isMuted ? 0 : 1;
          this.masterGain.connect(this.ctx.destination);

          this.bgmGain = this.ctx.createGain();
          this.bgmGain.gain.value = 0.32; // Elevated background music level

          this.sfxGain = this.ctx.createGain();
          this.sfxGain.gain.value = 0.35;

          this.bgmGain.connect(this.masterGain);
          this.sfxGain.connect(this.masterGain);
        } catch {
          // AudioContext blocked or unsupported
        }
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
  }

  /**
   * Unlock and start continuous background music on user interaction
   */
  public unlock() {
    this.initContext();
    if (!this.isPlayingBgm) {
      this.startBgm();
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("rakhi-muted", String(muted));
      } catch {}
    }

    this.initContext();
    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(muted ? 0 : 1, now + 0.12);
    }
    if (this.audioElement) {
      this.audioElement.muted = muted;
    }
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  /**
   * Starts background music once; continues uninterrupted across scene transitions.
   */
  public startBgm() {
    if (typeof window === "undefined") return;
    this.initContext();
    if (this.isPlayingBgm) return;
    this.isPlayingBgm = true;

    // Optional short fade-in for smooth start
    if (this.bgmGain && this.ctx && !this.isMuted) {
      const now = this.ctx.currentTime;
      this.bgmGain.gain.cancelScheduledValues(now);
      this.bgmGain.gain.setValueAtTime(0, now);
      this.bgmGain.gain.linearRampToValueAtTime(0.32, now + 0.6);
    }

    // Check if MP3 file exists at /audio/rakhi-theme.mp3
    if (!this.audioElement && typeof Audio !== "undefined") {
      const audio = new Audio();
      audio.src = "/audio/rakhi-theme.mp3";
      audio.loop = true;
      audio.volume = 0.32;
      audio.muted = this.isMuted;

      audio.addEventListener("canplaythrough", () => {
        this.useMp3 = true;
        if (this.isPlayingBgm) {
          audio.play().catch(() => {});
        }
      });

      audio.addEventListener("error", () => {
        this.useMp3 = false;
        // Fall back to built-in procedural synthesizer
        this.startProceduralBgm();
      });

      this.audioElement = audio;
      audio.play().catch(() => {
        // Fall back to procedural synth if play fails or file not found
        this.useMp3 = false;
        this.startProceduralBgm();
      });
    } else if (this.useMp3 && this.audioElement) {
      this.audioElement.play().catch(() => {});
    } else {
      this.startProceduralBgm();
    }
  }

  private startProceduralBgm() {
    if (typeof window === "undefined" || this.bgmIntervalId !== null) return;

    // Cozy, playful, pentatonic melody loop (C Major pentatonic: C4, D4, E4, G4, A4, C5, D5, E5)
    // Continuous playback: steps advance continuously without resetting between scenes
    const bassNotes = [130.81, 130.81, 174.61, 174.61, 220.00, 220.00, 196.00, 196.00];
    const melodyNotes = [
      523.25, 659.25, 587.33, 523.25,
      392.00, 440.00, 523.25, 0,
      659.25, 783.99, 659.25, 587.33,
      523.25, 392.00, 440.00, 523.25,
      783.99, 659.25, 587.33, 523.25,
      440.00, 523.25, 659.25, 587.33,
      523.25, 440.00, 392.00, 329.63,
      392.00, 440.00, 523.25, 0,
    ];

    const stepDurationMs = 280;

    this.bgmIntervalId = window.setInterval(() => {
      if (!this.ctx || !this.bgmGain || this.ctx.state !== "running") return;

      const now = this.ctx.currentTime;
      const melodyFreq = melodyNotes[this.currentStep % melodyNotes.length];
      const bassIndex = Math.floor((this.currentStep % 32) / 4);
      const bassFreq = bassNotes[bassIndex % bassNotes.length];

      // Bass note on every 4th step
      if (this.currentStep % 4 === 0 && bassFreq > 0) {
        this.playTone(bassFreq, 0.45, "triangle", 0.15, this.bgmGain);
      }

      // Soft marimba / chime melody note
      if (melodyFreq > 0) {
        this.playMarimba(melodyFreq, 0.22, this.bgmGain);
      }

      this.currentStep++;
    }, stepDurationMs);
  }

  private playTone(freq: number, duration: number, type: OscillatorType, gainVal: number, destination: GainNode) {
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const now = this.ctx.currentTime;

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(gainVal, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(destination);

      osc.start(now);
      osc.stop(now + duration + 0.05);
    } catch {
      // Audio nodes safely cleanup
    }
  }

  private playMarimba(freq: number, duration: number, destination: GainNode) {
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const now = this.ctx.currentTime;

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(destination);

      osc.start(now);
      osc.stop(now + duration + 0.05);
    } catch {
      // Ignore audio glitches
    }
  }

  // --- Sound Effects ---

  public playCorrect() {
    this.initContext();
    if (!this.ctx || !this.sfxGain) return;
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        this.playTone(freq, 0.25, "sine", 0.2, this.sfxGain!);
      }, idx * 60);
    });
  }

  public playWrong() {
    this.initContext();
    if (!this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(120, now + 0.28);

      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(now);
      osc.stop(now + 0.3);
    } catch {}
  }

  public playChocolateLoss() {
    this.initContext();
    if (!this.ctx || !this.sfxGain) return;
    this.playTone(330, 0.15, "triangle", 0.2, this.sfxGain);
  }

  public playHint() {
    this.initContext();
    if (!this.ctx || !this.sfxGain) return;
    const notes = [440, 554.37, 659.25, 880];
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        this.playTone(freq, 0.2, "sine", 0.15, this.sfxGain!);
      }, idx * 50);
    });
  }

  public playAchievement() {
    this.initContext();
    if (!this.ctx || !this.sfxGain) return;
    const notes = [392, 523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        this.playTone(freq, idx === notes.length - 1 ? 0.6 : 0.2, "triangle", 0.25, this.sfxGain!);
      }, idx * 80);
    });
  }

  public playRunaway() {
    this.initContext();
    if (!this.ctx || !this.sfxGain) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(600, now);
      osc.frequency.exponentialRampToValueAtTime(900, now + 0.1);

      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(now);
      osc.stop(now + 0.12);
    } catch {}
  }

  public playVictory() {
    this.initContext();
    if (!this.ctx || !this.sfxGain) return;
    const chords = [
      [523.25, 659.25, 783.99],
      [587.33, 698.46, 880.00],
      [659.25, 783.99, 987.77],
      [1046.5, 1318.5, 1567.98],
    ];
    chords.forEach((chord, step) => {
      setTimeout(() => {
        chord.forEach((freq) => {
          this.playTone(freq, step === 3 ? 0.9 : 0.35, "triangle", 0.2, this.sfxGain!);
        });
      }, step * 200);
    });
  }
}

export const sound = new SoundEngine();
