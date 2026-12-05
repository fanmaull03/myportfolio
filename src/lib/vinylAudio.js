// HTML5 Audio controller for the portfolio vinyl LP track (/audio/vinyl-track.mp3)
const TRACK_SRC = '/audio/vinyl-track.mp3';
const TARGET_VOLUME = 0.45;

class VinylAudioEngine {
  constructor() {
    this.audio = null;
    this.playing = false;
    this.fadeTimer = null;
    this.listeners = new Set();
  }

  ensureAudio() {
    if (this.audio || typeof window === 'undefined') return this.audio;
    const audio = new Audio(TRACK_SRC);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0;

    audio.addEventListener('play', () => {
      this.playing = true;
      this.notify();
    });
    audio.addEventListener('pause', () => {
      this.playing = false;
      this.notify();
    });
    audio.addEventListener('ended', () => {
      this.playing = false;
      this.notify();
    });

    this.audio = audio;
    return audio;
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  notify() {
    this.listeners.forEach((fn) => fn(this.playing));
  }

  isPlaying() {
    return this.playing;
  }

  clearFade() {
    if (this.fadeTimer) {
      clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
  }

  fadeTo(target, durationMs, onDone) {
    const audio = this.ensureAudio();
    if (!audio) return;
    this.clearFade();

    const steps = 20;
    const interval = Math.max(15, Math.round(durationMs / steps));
    const startVol = audio.volume;
    const delta = (target - startVol) / steps;
    let count = 0;

    this.fadeTimer = setInterval(() => {
      count += 1;
      const next = count >= steps ? target : Math.min(1, Math.max(0, startVol + delta * count));
      audio.volume = next;
      if (count >= steps) {
        this.clearFade();
        onDone?.();
      }
    }, interval);
  }

  async start() {
    const audio = this.ensureAudio();
    if (!audio) return;
    this.clearFade();
    try {
      await audio.play();
      this.playing = true;
      this.notify();
      this.fadeTo(TARGET_VOLUME, 650);
    } catch {
      this.playing = false;
      this.notify();
    }
  }

  stop() {
    const audio = this.audio;
    if (!audio) return;
    this.fadeTo(0, 320, () => {
      audio.pause();
      this.playing = false;
      this.notify();
    });
  }

  toggle() {
    if (this.playing) {
      this.stop();
    } else {
      this.start();
    }
  }
}

export const vinylAudio = new VinylAudioEngine();
