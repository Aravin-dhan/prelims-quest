/**
 * Procedural Web Audio API Sound Engine
 * Zero dependencies, respects user preferences, unlocks on first gesture
 */

type SoundType = 'tap' | 'select' | 'eliminate' | 'flag' | 'correct' | 'wrong' | 'complete';

interface SoundEngineConfig {
  enabled: boolean;
  volume: number;
  hapticsEnabled: boolean;
}

class SoundEngine {
  private ctx: AudioContext | null = null;
  private config: SoundEngineConfig = {
    enabled: true,
    volume: 0.5,
    hapticsEnabled: true,
  };
  private unlocked = false;

  constructor() {
    if (typeof window !== 'undefined') {
      this.loadConfig();
    }
  }

  private loadConfig() {
    try {
      const stored = localStorage.getItem('prelimsquest-settings');
      if (stored) {
        const settings = JSON.parse(stored);
        this.config.enabled = settings.soundEnabled ?? true;
        this.config.volume = settings.soundVolume ?? 0.5;
        this.config.hapticsEnabled = settings.hapticsEnabled ?? true;
      }
    } catch {
      // Ignore parse errors
    }
  }

  updateConfig(config: Partial<SoundEngineConfig>) {
    this.config = { ...this.config, ...config };
  }

  private ensureContext() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  private unlock() {
    if (this.unlocked) return;
    const ctx = this.ensureContext();
    // Create a silent buffer to unlock audio
    const buffer = ctx.createBuffer(1, 1, 22050);
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);
    source.start(0);
    this.unlocked = true;
  }

  private playTone(
    frequency: number | number[],
    duration: number,
    type: OscillatorType = 'sine',
    gainValue: number = 0.3,
    envelope: 'percussive' | 'smooth' = 'percussive',
    delay: number = 0
  ) {
    if (!this.config.enabled) return;
    
    const ctx = this.ensureContext();
    const now = ctx.currentTime + delay;
    const frequencies = Array.isArray(frequency) ? frequency : [frequency];

    frequencies.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = type;
      osc.frequency.value = freq;
      
      const vol = this.config.volume * gainValue;
      const noteDelay = now + i * 0.08;

      if (envelope === 'percussive') {
        gain.gain.setValueAtTime(0, noteDelay);
        gain.gain.linearRampToValueAtTime(vol, noteDelay + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, noteDelay + duration);
      } else {
        gain.gain.setValueAtTime(0, noteDelay);
        gain.gain.linearRampToValueAtTime(vol, noteDelay + 0.02);
        gain.gain.linearRampToValueAtTime(0, noteDelay + duration);
      }

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(noteDelay);
      osc.stop(noteDelay + duration + 0.05);
    });
  }

  private playNoise(duration: number, gainValue: number = 0.1, filterFreq: number = 2000) {
    if (!this.config.enabled) return;
    
    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    const bufferSize = ctx.sampleRate * duration;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = filterFreq;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(this.config.volume * gainValue, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start(now);
  }

  playTap() {
    this.unlock();
    // Subtle mechanical switch tick - 6ms click
    this.playTone(800, 0.006, 'square', 0.15, 'percussive');
  }

  playSelect() {
    this.unlock();
    // Warm woodblock/marimba pop
    this.playTone([523.25, 659.25], 0.12, 'sine', 0.25, 'percussive');
  }

  playEliminate() {
    this.unlock();
    // Crisp muted scratch tick
    this.playNoise(0.04, 0.08, 3000);
    this.playTone(1200, 0.03, 'square', 0.06, 'percussive');
  }

  playFlag() {
    this.unlock();
    // Clean bookmark click
    this.playTone(698.46, 0.08, 'triangle', 0.2, 'percussive');
  }

  playCorrect() {
    this.unlock();
    // Bright ascending harmonic chime: C5 -> E5 -> G5
    this.playTone([523.25, 659.25, 783.99], 0.35, 'sine', 0.3, 'smooth', 0);
  }

  playWrong() {
    this.unlock();
    // Gentle low muted double-thud
    this.playTone([196, 164.81], 0.25, 'sine', 0.25, 'percussive', 0);
  }

  playComplete() {
    this.unlock();
    // Celebratory 4-note arpeggio chord
    this.playTone([523.25, 659.25, 783.99, 1046.5], 0.5, 'sine', 0.25, 'smooth', 0);
  }

  play(type: SoundType) {
    switch (type) {
      case 'tap': this.playTap(); break;
      case 'select': this.playSelect(); break;
      case 'eliminate': this.playEliminate(); break;
      case 'flag': this.playFlag(); break;
      case 'correct': this.playCorrect(); break;
      case 'wrong': this.playWrong(); break;
      case 'complete': this.playComplete(); break;
    }
  }

  triggerHaptic(type: 'light' | 'medium' | 'heavy' | 'selection' | 'success' | 'warning' | 'error') {
    if (!this.config.hapticsEnabled) return;
    if (!navigator.vibrate) return;

    const patterns: Record<string, number | number[]> = {
      light: 10,
      medium: 20,
      heavy: 40,
      selection: [5, 5, 5],
      success: [10, 30, 10, 30, 10],
      warning: [20, 50, 20],
      error: [50, 50, 50, 50, 50],
    };

    navigator.vibrate(patterns[type] || patterns.light);
  }
}

// Singleton instance
export const soundEngine = new SoundEngine();

// React hook for easy usage
export function useSound() {
  return {
    play: soundEngine.play.bind(soundEngine),
    triggerHaptic: soundEngine.triggerHaptic.bind(soundEngine),
    updateConfig: soundEngine.updateConfig.bind(soundEngine),
  };
}