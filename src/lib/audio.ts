let audioCtx: AudioContext | null = null;
let masterOut: GainNode | null = null;

// Master chain: everything routes through masterGain -> limiter -> destination.
// The limiter (DynamicsCompressor) lets us push the volume up noticeably while
// catching any momentary peaks so nothing clips or distorts.
const MASTER_GAIN = 2.2;

function getMasterOut(ctx: AudioContext): GainNode {
  if (!masterOut) {
    const gain = ctx.createGain();
    gain.gain.value = MASTER_GAIN;

    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -6; // engage only near the top of the range
    limiter.knee.value = 4;
    limiter.ratio.value = 12; // hard limiting
    limiter.attack.value = 0.003;
    limiter.release.value = 0.25;

    gain.connect(limiter).connect(ctx.destination);
    masterOut = gain;
  }
  return masterOut;
}

export function getAudioContext(): AudioContext {
  if (!audioCtx) {
    const Ctor = window.AudioContext || (window as any).webkitAudioContext;
    audioCtx = new Ctor();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume();
  }
  return audioCtx;
}

function connectOut(node: AudioNode): void {
  const ctx = getAudioContext();
  node.connect(getMasterOut(ctx));
}

// Equal-tempered frequency for a MIDI note number.
export function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export function midiToName(midi: number): string {
  const name = NOTE_NAMES[midi % 12];
  const octave = Math.floor(midi / 12) - 1;
  return `${name}${octave}`;
}

export function noteNameOnly(midi: number): string {
  return NOTE_NAMES[midi % 12];
}

// Play a single note (MIDI) with a soft envelope. Returns the audio context so
// callers can schedule further notes.
export function playNote(
  midi: number,
  opts: { duration?: number; delay?: number; type?: OscillatorType; gain?: number } = {}
): { osc: OscillatorNode; stopAt: number } {
  const ctx = getAudioContext();
  const dur = opts.duration ?? 0.8;
  const delay = opts.delay ?? 0;
  const type = opts.type ?? 'sine';
  const peak = opts.gain ?? 0.28;
  const start = ctx.currentTime + delay;
  const end = start + dur;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = midiToFreq(midi);

  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(peak, start + 0.02);
  gain.gain.linearRampToValueAtTime(peak * 0.6, start + dur * 0.5);
  gain.gain.exponentialRampToValueAtTime(0.0001, end);

  connectOut(gain);
  osc.connect(gain);
  osc.start(start);
  osc.stop(end + 0.05);
  return { osc, stopAt: end };
}

// Play a sequence of MIDI notes with spacing.
export function playSequence(
  notes: number[],
  opts: { noteDuration?: number; gap?: number; type?: OscillatorType } = {}
): number {
  const dur = opts.noteDuration ?? 0.5;
  const gap = opts.gap ?? 0.12;
  const type = opts.type ?? 'sine';
  notes.forEach((n, i) => playNote(n, { duration: dur, delay: i * (dur + gap), type }));
  return notes.length * (dur + gap);
}

// Play a skeleton with a hole (null entries get a silent gap).
export function playSkeleton(
  skeleton: (number | null)[],
  opts: { noteDuration?: number; gap?: number; type?: OscillatorType } = {}
): number {
  const dur = opts.noteDuration ?? 0.5;
  const gap = opts.gap ?? 0.12;
  const type = opts.type ?? 'sine';
  skeleton.forEach((n, i) => {
    if (n !== null) playNote(n, { duration: dur, delay: i * (dur + gap), type });
  });
  return skeleton.length * (dur + gap);
}

// Play a simple metronome click.
export function playClick(delay = 0, accent = false): void {
  const ctx = getAudioContext();
  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'square';
  osc.frequency.value = accent ? 880 : 660;
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(accent ? 0.22 : 0.12, start + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.08);
  connectOut(gain);
  osc.connect(gain);
  osc.start(start);
  osc.stop(start + 0.1);
}

export function playCorrectSound(): void {
  playSequence([72, 76, 79], { noteDuration: 0.18, gap: 0.05, type: 'triangle' });
}

export function playWrongSound(): void {
  const ctx = getAudioContext();
  const start = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(220, start);
  osc.frequency.exponentialRampToValueAtTime(110, start + 0.3);
  gain.gain.setValueAtTime(0.18, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.35);
  connectOut(gain);
  osc.connect(gain);
  osc.start(start);
  osc.stop(start + 0.4);
}
