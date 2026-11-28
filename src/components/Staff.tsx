// Lightweight SVG treble-clef staff renderer (no external dependency).
// Renders a 5-line staff with a treble clef and given notes.

// Map a MIDI note to a vertical staff position (in "staff steps" from the
// bottom line). Treble clef bottom line (E4 / Mi4 = MIDI 60... wait E4=64).
// Standard: bottom line = E4 (MIDI 64) = position 0. Each diatonic step up
// (line to space or space to line) = +1 position. Each position = half a
// staff space. We render positions as y offsets.
//
// position(MIDI) = (midi - 64) mapped through the diatonic scale: we count
// semitones but the staff uses diatonic steps. We approximate by mapping each
// pitch class to a diatonic degree and adding 7 per octave.

const PC_TO_DEGREE: Record<number, number> = {
  0: 0, // Do
  1: 0, // Do#
  2: 1, // Re
  3: 1, // Re#
  4: 2, // Mi
  5: 3, // Fa
  6: 3, // Fa#
  7: 4, // Sol
  8: 4, // Sol#
  9: 5, // La
  10: 5, // La#
  11: 6, // Si
};

function midiToStaffPosition(midi: number): number {
  const pc = midi % 12;
  const octave = Math.floor(midi / 12) - 5; // octave 4 => MIDI 60..71 => octave -1? adjust
  // E4 = MIDI 64. We want E4 to be position 0 (bottom line).
  // Degree of E (pc 4) = 2; octave of 64 = floor(64/12)-1 = 4.
  // position = degree + 7*(octave-4) - 2  => for E4: 2 + 0 - 2 = 0. Good.
  const degree = PC_TO_DEGREE[pc];
  const oct = Math.floor(midi / 12) - 1; // MIDI 60 => octave 4
  return degree + 7 * (oct - 4) - 2;
}

// staff position -> y coordinate. position 0 = bottom line. Higher = up (smaller y).
// Lines are at positions 0,2,4,6,8. Distance between adjacent lines = 2 positions
// = 2*STEP (one "space"). So 1 position = STEP px.
const STEP = 11; // px per position (half-space)
const TOP_Y = 30; // y of top line (position 8)

function posToY2(pos: number): number {
  return TOP_Y + (8 - pos) * STEP;
}

// Ledger line positions needed for a note at `pos` (outside the staff).
// Lines are even positions; spaces are odd. Below staff (pos < 0) we draw lines
// at -2, -4, ... down to the line just at/below the note. Above staff (pos > 8)
// we draw lines at 10, 12, ... up to the line just at/above the note.
function ledgerPositions(pos: number): number[] {
  const result: number[] = [];
  if (pos < 0) {
    const start = pos % 2 === 0 ? pos : pos - 1;
    for (let p = start; p <= -2; p += 2) result.push(p);
  } else if (pos > 8) {
    const start = pos % 2 === 0 ? pos : pos + 1;
    for (let p = start; p >= 10; p -= 2) result.push(p);
  }
  return result.sort((a, b) => a - b);
}

export interface StaffNote {
  midi: number;
  // optional label shown above
  label?: string;
  // whether it's the "hole" (rendered as a question mark placeholder)
  isHole?: boolean;
  // whether it's highlighted as correct/wrong after answering
  state?: 'idle' | 'correct' | 'wrong' | 'placed';
}

interface Props {
  notes: StaffNote[];
  width?: number;
  height?: number;
  className?: string;
}

export function Staff({ notes, width = 360, height = 150, className }: Props) {
  const lineYs = [0, 2, 4, 6, 8].map(posToY2);
  const leftX = 20;
  const rightX = width - 16;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={className} style={{ width: '100%', maxWidth: width, height }}>
      {/* Staff lines */}
      {lineYs.map((y, i) => (
        <line key={i} x1={leftX} y1={y} x2={rightX} y2={y} stroke="#cbd5e1" strokeWidth="1.2" />
      ))}
      {/* Left + right barlines */}
      <line x1={leftX} y1={lineYs[0]} x2={leftX} y2={lineYs[4]} stroke="#cbd5e1" strokeWidth="1.5" />
      <line x1={rightX} y1={lineYs[0]} x2={rightX} y2={lineYs[4]} stroke="#cbd5e1" strokeWidth="1.5" />

      {/* Treble clef (simplified G glyph using text) */}
      <text
        x={leftX + 6}
        y={lineYs[2] + 18}
        fontSize="58"
        fill="#fbbf24"
        fontFamily="serif"
        style={{ fontStyle: 'italic' }}
      >
        𝄞
      </text>

      {/* Notes */}
      {notes.map((n, i) => {
        const pos = midiToStaffPosition(n.midi);
        const y = posToY2(pos);
        const x = leftX + 70 + i * 44;
        const color =
          n.state === 'correct' ? '#34d399' :
          n.state === 'wrong' ? '#fb7185' :
          n.state === 'placed' ? '#38bdf8' :
          '#f8fafc';
        const ledgerLines = ledgerPositions(pos);

        return (
          <g key={i}>
            {ledgerLines.map((p) => (
              <line
                key={p}
                x1={x - 11}
                y1={posToY2(p)}
                x2={x + 11}
                y2={posToY2(p)}
                stroke="#cbd5e1"
                strokeWidth="1.2"
              />
            ))}
            {n.isHole ? (
              <g>
                <circle cx={x} cy={y} r={10} fill="#1e293b" stroke="#fbbf24" strokeWidth="2" />
                <text x={x} y={y + 5} textAnchor="middle" fontSize="14" fill="#fbbf24" fontWeight="bold">?</text>
              </g>
            ) : (
              <g>
                <ellipse
                  cx={x}
                  cy={y}
                  rx={8}
                  ry={6}
                  transform={`rotate(-20 ${x} ${y})`}
                  fill={color}
                  stroke={color}
                />
                {/* Stem */}
                <line
                  x1={x + 7}
                  y1={y - 1}
                  x2={x + 7}
                  y2={y - 34}
                  stroke={color}
                  strokeWidth="1.6"
                />
              </g>
            )}
            {n.label && (
              <text x={x} y={y + 26} textAnchor="middle" fontSize="11" fill="#94a3b8">
                {n.label}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// Helper to convert a single MIDI note for use with the Staff.
export function noteToStaffNote(midi: number, extra?: Partial<StaffNote>): StaffNote {
  return { midi, ...extra };
}
