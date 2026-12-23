// Synthesized Web Audio feedback — zero external assets required
class SoundManager {
  private ctx: AudioContext | null = null;
  private enabled = true;

  public setEnabled(val: boolean): void {
    this.enabled = val;
  }

  private ensureContext(): AudioContext | null {
    if (!this.enabled) return null;
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private tone(freq: number, duration: number, type: OscillatorType = 'sine', volume = 0.08, delay = 0): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public click(): void {
    this.tone(540, 0.07, 'triangle', 0.06);
  }

  public coin(): void {
    this.tone(784, 0.09, 'sine', 0.08, 0);
    this.tone(1046, 0.14, 'sine', 0.08, 0.055);
  }

  public bad(): void {
    this.tone(220, 0.14, 'sawtooth', 0.05, 0);
    this.tone(165, 0.18, 'sawtooth', 0.045, 0.07);
  }

  public scan(): void {
    this.tone(620, 0.07, 'sine', 0.06, 0);
    this.tone(860, 0.07, 'sine', 0.06, 0.06);
    this.tone(1180, 0.12, 'sine', 0.07, 0.12);
  }

  public win(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => this.tone(n, 0.22, 'triangle', 0.085, i * 0.085));
  }

  public step(): void {
    this.tone(420, 0.045, 'triangle', 0.045);
  }
}

export const sound = new SoundManager();
