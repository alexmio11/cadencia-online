import type { ModuleKey } from './difficulty';

// Latin/Spanish note nomenclature: Do, Re, Mi, Fa, Sol, La, Si.
// Index by pitch class (0 = Do, 1 = Do#/Reb, ... 11 = Si).
const NOTE_NAMES_LATIN = ['Do', 'Do#', 'Re', 'Re#', 'Mi', 'Fa', 'Fa#', 'Sol', 'Sol#', 'La', 'La#', 'Si'];

// Diatonic note names (no accidentals) for sight-reading.
const DIATONIC_LATIN = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'];

function midiName(m: number): string {
  return NOTE_NAMES_LATIN[m % 12];
}

// Pitch class (0-11) -> diatonic Latin name. Returns null for accidentals.
function diatonicNameFromPc(pc: number): string | null {
  const map: Record<number, string> = { 0: 'Do', 2: 'Re', 4: 'Mi', 5: 'Fa', 7: 'Sol', 9: 'La', 11: 'Si' };
  return map[pc] ?? null;
}

// ============================================================
// Anti-repetition: per-module memory of the last generated item.
// Each generator receives a "signature" describing what it produced so the
// next call can avoid repeating the exact same exercise twice in a row.
// ============================================================

const lastSignature: Record<string, string> = {};

// Try up to `maxAttempts` times to produce an item whose signature differs
// from the previously recorded one for `key`.
function generateAvoidingRepeat<T>(key: string, make: () => { sig: string; value: T }, maxAttempts = 6): T {
  const prev = lastSignature[key];
  for (let i = 0; i < maxAttempts; i++) {
    const { sig, value } = make();
    if (sig !== prev) {
      lastSignature[key] = sig;
      return value;
    }
  }
  // Fallback: accept whatever we got.
  const { sig, value } = make();
  lastSignature[key] = sig;
  return value;
}

// ============================================================
// Lectura de Partitura (Sight-Reading)
// ============================================================

export interface LecturaExercise {
  // MIDI notes to display on the staff (one at a time for identification).
  note: number;
  noteName: string;
  // Treble clef lines/spaces reference. We render via SVG.
  question: string;
  // Answer options (Latin note names).
  options: string[];
  answerIndex: number;
}

// Treble clef: lines (bottom to top) are Mi4, Sol4, Si4, Re5, Fa5.
// Spaces are Fa4, La4, Do5, Mi5. We pick diatonic notes around C4-G5.
const TREBLE_DIATONIC_MIDIS: number[] = [
  60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 77, 79, // Do4 .. Sol5
];

export function makeLecturaExercise(difficulty: number): LecturaExercise {
  return generateAvoidingRepeat('lectura', () => {
    const ex = makeLecturaRaw(difficulty);
    return { sig: `l${ex.note}`, value: ex };
  });
}

function makeLecturaRaw(difficulty: number): LecturaExercise {
  const tier = difficulty < 2.5 ? 0 : difficulty < 5 ? 1 : difficulty < 7.5 ? 2 : 3;

  if (tier === 0) {
    // First few line/space notes only: Do, Re, Mi, Fa, Sol.
    const pool = [60, 62, 64, 65, 67];
    const note = pool[Math.floor(Math.random() * pool.length)];
    const options = ['Do', 'Re', 'Mi', 'Fa', 'Sol'];
    return {
      note,
      noteName: diatonicNameFromPc(note % 12)!,
      question: '¿Qué nota es esta?',
      options,
      answerIndex: options.indexOf(diatonicNameFromPc(note % 12)!),
    };
  }

  if (tier === 1) {
    // Full diatonic within an octave, 7 options.
    const note = TREBLE_DIATONIC_MIDIS[Math.floor(Math.random() * TREBLE_DIATONIC_MIDIS.length)];
    const options = [...DIATONIC_LATIN];
    return {
      note,
      noteName: diatonicNameFromPc(note % 12)!,
      question: '¿Qué nota es esta?',
      options,
      answerIndex: options.indexOf(diatonicNameFromPc(note % 12)!),
    };
  }

  if (tier === 2) {
    // Include sharps/flats as separate options.
    const pool = [60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74];
    const note = pool[Math.floor(Math.random() * pool.length)];
    const options = ['Do', 'Do#', 'Re', 'Re#', 'Mi', 'Fa', 'Fa#', 'Sol', 'Sol#', 'La', 'La#', 'Si'];
    return {
      note,
      noteName: midiName(note),
      question: '¿Qué nota es esta? (incluye alteraciones)',
      options,
      answerIndex: options.indexOf(midiName(note)),
    };
  }

  // tier 3: ledger lines (above/below the staff).
  const pool = [55, 57, 59, 76, 77, 79, 81, 83]; // Sol3, La3, Si3, Mi5, Fa5, Sol5, La5, Si5
  const note = pool[Math.floor(Math.random() * pool.length)];
  const options = ['Do', 'Do#', 'Re', 'Re#', 'Mi', 'Fa', 'Fa#', 'Sol', 'Sol#', 'La', 'La#', 'Si'];
  return {
    note,
    noteName: midiName(note),
    question: '¿Qué nota es esta? (líneas adicionales)',
    options,
    answerIndex: options.indexOf(midiName(note)),
  };
}

// ============================================================
// Entrenamiento Auditivo (Ear Training)
// ============================================================

export interface AuditivoExercise {
  notes: number[];
  question: string;
  options: string[];
  answerIndex: number;
  simultaneous: boolean;
  // 'note' | 'direction' | 'interval' | 'chord'
  kind: 'note' | 'direction' | 'interval' | 'chord';
}

const INTERVAL_DEFS: { steps: number; name: string }[] = [
  { steps: 1, name: '2ª menor' },
  { steps: 2, name: '2ª mayor' },
  { steps: 3, name: '3ª menor' },
  { steps: 4, name: '3ª mayor' },
  { steps: 5, name: '4ª justa' },
  { steps: 7, name: '5ª justa' },
  { steps: 9, name: '6ª mayor' },
  { steps: 12, name: '8ª' },
];

export function makeAuditivoExercise(difficulty: number): AuditivoExercise {
  return generateAvoidingRepeat('auditivo', () => {
    const ex = makeAuditivoRaw(difficulty);
    // Signature by kind + answer so the same "question+answer" doesn't repeat.
    return { sig: `a${ex.kind}:${ex.answerIndex}:${ex.notes.join('-')}`, value: ex };
  });
}

function makeAuditivoRaw(difficulty: number): AuditivoExercise {
  const tier = difficulty < 2.5 ? 0 : difficulty < 5 ? 1 : difficulty < 7.5 ? 2 : 3;
  const root = 60;

  if (tier === 0) {
    // Identify a single diatonic note by ear from a small set.
    const pool = [60, 62, 64];
    const note = pool[Math.floor(Math.random() * pool.length)];
    const options = ['Do', 'Re', 'Mi'];
    return {
      notes: [note],
      question: '¿Qué nota escuchaste?',
      options,
      answerIndex: options.indexOf(diatonicNameFromPc(note % 12)!),
      simultaneous: false,
      kind: 'note',
    };
  }

  if (tier === 1) {
    // Direction: up or down.
    const up = Math.random() < 0.5;
    const a = root + (up ? 0 : 7);
    const b = root + (up ? 7 : 0);
    return {
      notes: [a, b],
      question: '¿La melodía subió o bajó?',
      options: ['Subió', 'Bajó'],
      answerIndex: up ? 0 : 1,
      simultaneous: false,
      kind: 'direction',
    };
  }

  if (tier === 2) {
    // Melodic interval identification.
    const pool = INTERVAL_DEFS.slice(0, 6);
    const pick = pool[Math.floor(Math.random() * pool.length)];
    const options = pool.map((d) => d.name);
    return {
      notes: [root, root + pick.steps],
      question: '¿Qué intervalo melódico escuchaste?',
      options,
      answerIndex: options.indexOf(pick.name),
      simultaneous: false,
      kind: 'interval',
    };
  }

  // tier 3: chord quality.
  const kinds: { name: string; steps: number[] }[] = [
    { name: 'Mayor', steps: [0, 4, 7] },
    { name: 'Menor', steps: [0, 3, 7] },
    { name: 'Disminuido', steps: [0, 3, 6] },
    { name: 'Aumentado', steps: [0, 4, 8] },
  ];
  const pick = kinds[Math.floor(Math.random() * kinds.length)];
  const options = kinds.map((k) => k.name);
  return {
    notes: pick.steps.map((s) => root + s),
    question: '¿Qué tipo de acorde es?',
    options,
    answerIndex: options.indexOf(pick.name),
    simultaneous: true,
    kind: 'chord',
  };
}

// ============================================================
// Armar la Partitura (Melody Builder)
// ============================================================

export interface ArmarExercise {
  // A short target melody (MIDI) the user must complete: one note is missing.
  // `skeleton` shows given notes and a null hole.
  skeleton: (number | null)[];
  // The correct missing note.
  answerNote: number;
  // The index in skeleton that is the hole.
  holeIndex: number;
  // Latin note name options to choose from.
  options: string[];
  answerIndex: number;
  question: string;
  // The full melody for playback (given + answer).
  fullMelody: number[];
}

export function makeArmarExercise(difficulty: number): ArmarExercise {
  return generateAvoidingRepeat('armar', () => {
    const ex = makeArmarRaw(difficulty);
    return { sig: `r${ex.holeIndex}:${ex.answerNote}:${ex.fullMelody.join('-')}`, value: ex };
  });
}

function makeArmarRaw(difficulty: number): ArmarExercise {
  const tier = difficulty < 2.5 ? 0 : difficulty < 5 ? 1 : difficulty < 7.5 ? 2 : 3;
  const root = 60;

  // Build a short diatonic motif and remove one note.
  const motifs: number[][] = [
    [0, 2, 4, 2],            // Do Mi Sol Mi
    [0, 2, 4, 5, 4, 2, 0],   // Do Mi Sol La Sol Mi Do
    [0, 4, 7, 4, 2, 0],      // arpegio + resolución
    [0, 2, 4, 5, 7, 5, 4, 2, 0], // más largo
  ];
  const motifOffsets = motifs[Math.min(tier, motifs.length - 1)];
  const melody = motifOffsets.map((o) => root + o);
  // Choose a hole index (not the last note at easy tier).
  const holeIdx = tier === 0
    ? Math.floor(Math.random() * (melody.length - 1))
    : 1 + Math.floor(Math.random() * (melody.length - 2));
  const answerNote = melody[holeIdx];

  const skeleton = melody.map((n, i) => (i === holeIdx ? null : n));

  // Build options: at low tier, 4 diatonic names; higher tiers, more.
  const allDiatonic = [...DIATONIC_LATIN];
  const answerName = diatonicNameFromPc(answerNote % 12)!;
  let options: string[];
  if (tier <= 1) {
    // 4 options including the answer.
    const distract = allDiatonic.filter((n) => n !== answerName).slice(0, 3);
    options = shuffle([answerName, ...distract]);
  } else {
    options = shuffle(allDiatonic);
  }

  return {
    skeleton,
    answerNote,
    holeIndex: holeIdx,
    options,
    answerIndex: options.indexOf(answerName),
    question: 'Arrastra o selecciona la nota que completa la melodía',
    fullMelody: melody,
  };
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export type AnyExercise =
  | { kind: 'lectura'; data: LecturaExercise }
  | { kind: 'auditivo'; data: AuditivoExercise }
  | { kind: 'armar'; data: ArmarExercise };

export function makeExercise(module: ModuleKey, difficulty: number): AnyExercise {
  if (module === 'lectura') return { kind: 'lectura', data: makeLecturaExercise(difficulty) };
  if (module === 'auditivo') return { kind: 'auditivo', data: makeAuditivoExercise(difficulty) };
  return { kind: 'armar', data: makeArmarExercise(difficulty) };
}
