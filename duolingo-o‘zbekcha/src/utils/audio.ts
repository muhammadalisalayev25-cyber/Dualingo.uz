import { CourseId } from '../types/duo';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.08,
  delay = 0
) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, ctx.currentTime + delay);

  gain.gain.setValueAtTime(0.0001, ctx.currentTime + delay);
  gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + delay + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + delay + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime + delay);
  osc.stop(ctx.currentTime + delay + duration + 0.02);
}

export function playTileSound(enabled: boolean) {
  if (!enabled) return;
  playTone(520, 0.06, 'triangle', 0.05);
}

export function playCorrectSound(enabled: boolean) {
  if (!enabled) return;
  playTone(523.25, 0.14, 'triangle', 0.09, 0);
  playTone(659.25, 0.18, 'triangle', 0.1, 0.08);
  playTone(783.99, 0.24, 'triangle', 0.1, 0.16);
}

export function playWrongSound(enabled: boolean) {
  if (!enabled) return;
  playTone(220, 0.16, 'sawtooth', 0.05, 0);
  playTone(175, 0.22, 'sawtooth', 0.05, 0.12);
}

export function playLessonCompleteSound(enabled: boolean) {
  if (!enabled) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, idx) => {
    playTone(n, 0.24, 'triangle', 0.09, idx * 0.09);
  });
}

export function playChestSound(enabled: boolean) {
  if (!enabled) return;
  playTone(659.25, 0.16, 'sine', 0.08, 0);
  playTone(880, 0.18, 'sine', 0.08, 0.07);
  playTone(1174.66, 0.3, 'sine', 0.09, 0.14);
}

export function speakText(text: string, lang: CourseId, slow = false) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();

    if (lang === 'uz') {
      const uzVoice =
        voices.find((v) => v.lang.toLowerCase().startsWith('uz')) ||
        voices.find((v) => v.lang.toLowerCase().startsWith('tr'));
      if (uzVoice) {
        utterance.voice = uzVoice;
        utterance.lang = uzVoice.lang;
      } else {
        utterance.lang = 'uz-UZ';
      }
    } else {
      const enVoice =
        voices.find((v) => v.lang.toLowerCase() === 'en-us') ||
        voices.find((v) => v.lang.toLowerCase().startsWith('en'));
      if (enVoice) {
        utterance.voice = enVoice;
        utterance.lang = enVoice.lang;
      } else {
        utterance.lang = 'en-US';
      }
    }

    utterance.rate = slow ? 0.68 : 0.96;
    utterance.pitch = 1.02;
    window.speechSynthesis.speak(utterance);
  } catch {
    // Gracefully skip if browser blocks speech synthesis
  }
}
