/* ==========================================================================
   T-157 Lightweight Web Audio SFX (each <= 0.65s, zero external audio assets)
   - Respects progress.settings.sound
   ========================================================================== */

export type SfxKind = 'pass' | 'coin' | 'chest' | 'rare' | 'click';

let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedCtx) {
    try {
      sharedCtx = new AudioCtx();
    } catch {
      return null;
    }
  }
  if (sharedCtx.state === 'suspended') {
    void sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

function playTone(
  ctx: AudioContext,
  freq: number,
  startOffsetSec: number,
  durationSec: number,
  volume: number,
  type: OscillatorType = 'sine',
) {
  const now = ctx.currentTime + startOffsetSec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + durationSec + 0.02);
}

/**
 * 효과음 재생 (각 0.8초 이내, 설정에서 끄면 즉시 무음)
 */
export function playSfx(kind: SfxKind, enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    if (kind === 'click') {
      // Short tactile puzzle snap / pet pat (~0.08s)
      playTone(ctx, 640, 0, 0.05, 0.06, 'triangle');
      playTone(ctx, 880, 0.03, 0.05, 0.05, 'sine');
      return;
    }

    if (kind === 'coin') {
      // Crisp 2-note coin ping (~0.24s)
      playTone(ctx, 987.77, 0, 0.09, 0.08, 'triangle'); // B5
      playTone(ctx, 1318.51, 0.07, 0.17, 0.09, 'triangle'); // E6
      return;
    }

    if (kind === 'pass') {
      // Bright ascending chime (~0.36s)
      playTone(ctx, 523.25, 0, 0.14, 0.08, 'sine'); // C5
      playTone(ctx, 659.25, 0.09, 0.14, 0.08, 'sine'); // E5
      playTone(ctx, 783.99, 0.18, 0.18, 0.09, 'sine'); // G5
      return;
    }

    if (kind === 'chest') {
      // Warm treasure open arpeggio (~0.52s)
      playTone(ctx, 523.25, 0, 0.14, 0.08, 'triangle');
      playTone(ctx, 659.25, 0.1, 0.14, 0.08, 'triangle');
      playTone(ctx, 783.99, 0.2, 0.14, 0.09, 'triangle');
      playTone(ctx, 1046.5, 0.3, 0.22, 0.1, 'triangle');
      return;
    }

    // 'rare': sparkling chord (~0.62s)
    playTone(ctx, 587.33, 0, 0.16, 0.07, 'sine'); // D5
    playTone(ctx, 739.99, 0.08, 0.18, 0.07, 'sine'); // F#5
    playTone(ctx, 880.0, 0.16, 0.2, 0.08, 'triangle'); // A5
    playTone(ctx, 1174.66, 0.24, 0.36, 0.1, 'triangle'); // D6
  } catch {
    // Ignore autoplay restrictions safely
  }
}
