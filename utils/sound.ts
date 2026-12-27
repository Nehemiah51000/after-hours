/**
 * The only place that touches the Web Audio API. Every sound is synthesised,
 * so swapping in recorded files later only changes this module.
 */
import { TIMING } from '@/lib/motion';

export type SoundName =
  | 'roll'
  | 'hop'
  | 'flip'
  | 'reward'
  | 'spend'
  | 'heatUp'
  | 'heatDown'
  | 'tick'
  | 'timeUp'
  | 'hold'
  | 'win'
  | 'heartbeat';

interface Note {
  wave: OscillatorType | 'noise';
  /** Start and optional end pitch in Hz. */
  from: number;
  to?: number;
  /** Delay and duration in seconds. */
  at?: number;
  length: number;
  volume: number;
  /** Grows louder instead of fading away. */
  swell?: boolean;
}

const tones = (wave: OscillatorType, pitches: number[], gap: number): Note[] =>
  pitches.map((from, i) => ({
    wave,
    from,
    at: i * gap,
    length: gap * 2,
    volume: 0.2,
  }));

const SOUNDS: Record<SoundName, Note[]> = {
  roll: Array.from({ length: 8 }, (_, i) => ({
    wave: 'noise',
    from: 1800 + (i % 3) * 500,
    at: i * 0.1,
    length: 0.05,
    volume: 0.5,
  })),
  hop: [{ wave: 'sine', from: 520, to: 360, length: 0.09, volume: 0.25 }],
  flip: [
    { wave: 'noise', from: 700, to: 3200, at: 0.35, length: 0.3, volume: 0.35 },
  ],
  reward: tones('sine', [660, 880, 1320], 0.09),
  spend: tones('triangle', [440, 294], 0.1),
  heatUp: [{ wave: 'sawtooth', from: 110, to: 330, length: 0.5, volume: 0.1 }],
  heatDown: [{ wave: 'sine', from: 330, to: 165, length: 0.4, volume: 0.2 }],
  tick: [{ wave: 'square', from: 1000, length: 0.04, volume: 0.08 }],
  timeUp: tones('triangle', [880, 880, 1175], 0.15),
  hold: [
    {
      wave: 'sine',
      from: 180,
      to: 520,
      length: TIMING.hold / 1000,
      volume: 0.18,
      swell: true,
    },
  ],
  win: tones('triangle', [523, 659, 784, 1047], 0.16),
  heartbeat: [
    { wave: 'triangle', from: 110, to: 60, length: 0.16, volume: 0.45 },
    { wave: 'triangle', from: 95, to: 55, at: 0.24, length: 0.18, volume: 0.3 },
  ],
};

let context: AudioContext | null = null;
let muted = false;

/** Browsers only allow audio after a tap, so call this from a user gesture. */
export function unlockAudio(): void {
  if (typeof AudioContext === 'undefined') return;
  context ??= new AudioContext();
  if (context.state !== 'running') void context.resume();
}

export function setMuted(value: boolean): void {
  muted = value;
}

function noiseSource(audio: AudioContext, seconds: number) {
  const buffer = audio.createBuffer(
    1,
    Math.ceil(audio.sampleRate * seconds),
    audio.sampleRate,
  );
  buffer.getChannelData(0).forEach((_, i, data) => {
    data[i] = Math.random() * 2 - 1;
  });
  const source = audio.createBufferSource();
  source.buffer = buffer;
  return source;
}

function schedule(audio: AudioContext, output: AudioNode, note: Note): void {
  const { wave, from, to = from, at = 0, length, volume, swell } = note;
  const start = audio.currentTime + at;
  const end = start + length;

  const gain = audio.createGain();
  gain.gain.setValueAtTime(0.001, start);
  gain.gain.linearRampToValueAtTime(volume, swell ? end : start + 0.01);
  if (!swell) gain.gain.exponentialRampToValueAtTime(0.001, end);
  gain.connect(output);

  let source: AudioScheduledSourceNode;
  let pitch: AudioParam;

  if (wave === 'noise') {
    // Filtered noise gives the dry click of dice and the swish of a card.
    const filter = audio.createBiquadFilter();
    filter.type = 'bandpass';
    filter.connect(gain);
    source = noiseSource(audio, length);
    source.connect(filter);
    pitch = filter.frequency;
  } else {
    const oscillator = audio.createOscillator();
    oscillator.type = wave;
    oscillator.connect(gain);
    source = oscillator;
    pitch = oscillator.frequency;
  }

  pitch.setValueAtTime(from, start);
  pitch.exponentialRampToValueAtTime(to, end);
  source.start(start);
  source.stop(end);
}

/** Plays a sound and returns a function that cuts it off. */
export function playSound(name: SoundName): () => void {
  if (muted || context?.state !== 'running') return () => {};

  const output = context.createGain();
  output.connect(context.destination);
  for (const note of SOUNDS[name]) schedule(context, output, note);

  return () => output.disconnect();
}
