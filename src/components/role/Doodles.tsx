// Hand-drawn line doodles of everyday home things, scattered behind the content.
// Purely decorative: hidden from screen readers.

type P = { className?: string; style?: React.CSSProperties };
const base = { fill: "none", stroke: "currentColor", strokeWidth: 2.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export function Teacup(p: P) {
  return (
    <svg viewBox="0 0 90 90" {...p} aria-hidden="true">
      <g {...base}>
        <path d="M18 40 C 18 62, 30 72, 42 72 C 54 72, 64 62, 63 40 Z" />
        <path d="M63 46 C 74 44, 76 58, 61 60" />
        <path d="M12 77 C 30 82, 56 82, 72 76" />
        <path d="M32 30 C 28 24, 36 20, 32 13" />
        <path d="M44 30 C 40 23, 48 19, 44 11" />
      </g>
    </svg>
  );
}

export function Envelope(p: P) {
  return (
    <svg viewBox="0 0 100 80" {...p} aria-hidden="true">
      <g {...base}>
        <path d="M10 18 L 88 15 L 90 66 L 12 68 Z" />
        <path d="M11 19 C 30 36, 40 44, 50 45 C 60 44, 72 34, 88 16" />
        <path d="M13 66 L 40 41 M 88 65 L 61 40" />
      </g>
    </svg>
  );
}

export function Pencil(p: P) {
  return (
    <svg viewBox="0 0 110 40" {...p} aria-hidden="true">
      <g {...base}>
        <path d="M8 22 L 22 12 L 96 10 L 98 30 L 23 31 Z" />
        <path d="M22 12 L 23 31 M 84 10 L 85 30" />
        <path d="M8 22 L 14 21" />
      </g>
    </svg>
  );
}

export function Calendar(p: P) {
  return (
    <svg viewBox="0 0 90 90" {...p} aria-hidden="true">
      <g {...base}>
        <path d="M14 20 L 76 18 L 78 78 L 15 79 Z" />
        <path d="M14 34 L 77 32" />
        <path d="M30 12 L 30 26 M 60 11 L 60 25" />
        <path d="M28 48 L 34 48 M 44 48 L 50 48 M 60 47 L 66 47 M 28 62 L 34 62 M 44 61 L 50 61" />
        <path d="M58 58 C 62 66, 70 62, 68 54" />
      </g>
    </svg>
  );
}

export function Plant(p: P) {
  return (
    <svg viewBox="0 0 80 100" {...p} aria-hidden="true">
      <g {...base}>
        <path d="M20 62 L 60 62 L 54 92 L 26 92 Z" />
        <path d="M40 62 C 40 46, 41 34, 40 20" />
        <path d="M40 44 C 28 44, 18 36, 16 24 C 30 24, 38 32, 40 44" />
        <path d="M40 36 C 50 34, 60 26, 62 14 C 50 14, 42 22, 40 36" />
      </g>
    </svg>
  );
}

export function House(p: P) {
  return (
    <svg viewBox="0 0 100 90" {...p} aria-hidden="true">
      <g {...base}>
        <path d="M12 44 L 50 12 L 88 42" />
        <path d="M22 36 L 22 80 L 78 80 L 78 35" />
        <path d="M42 80 L 42 58 L 58 58 L 58 80" />
        <path d="M66 26 L 66 14 L 74 14 L 74 32" />
      </g>
    </svg>
  );
}

export function SpeechQuestion(p: P) {
  return (
    <svg viewBox="0 0 100 90" {...p} aria-hidden="true">
      <g {...base}>
        <path d="M14 18 C 40 10, 70 10, 88 18 C 92 34, 92 46, 86 58 C 66 64, 48 64, 36 62 L 20 78 L 24 60 C 14 54, 10 36, 14 18 Z" />
        <path d="M42 30 C 44 22, 58 22, 58 31 C 58 38, 50 38, 50 45" />
        <path d="M50 52 L 50 53" />
      </g>
    </svg>
  );
}

export function Sparkle(p: P) {
  return (
    <svg viewBox="0 0 40 40" {...p} aria-hidden="true">
      <g {...base}>
        <path d="M20 4 C 21 14, 26 19, 36 20 C 26 21, 21 26, 20 36 C 19 26, 14 21, 4 20 C 14 19, 19 14, 20 4 Z" />
      </g>
    </svg>
  );
}

export function Heart(p: P) {
  return (
    <svg viewBox="0 0 60 56" {...p} aria-hidden="true">
      <g {...base}>
        <path d="M30 50 C 12 38, 4 28, 6 18 C 8 8, 22 6, 30 18 C 38 6, 52 8, 54 18 C 56 28, 48 38, 30 50 Z" />
      </g>
    </svg>
  );
}

export function Face({ kind, ...p }: P & { kind: "unsure" | "better" | "ready" }) {
  const mouth =
    kind === "unsure" ? "M28 58 C 36 54, 44 58, 52 55" : kind === "better" ? "M28 54 C 34 60, 46 60, 52 54" : "M24 50 C 32 66, 48 66, 56 50 Z";
  return (
    <svg viewBox="0 0 80 80" {...p} aria-hidden="true">
      <g {...base} strokeWidth={3}>
        <path d="M40 8 C 60 8, 73 22, 72 41 C 71 60, 58 72, 40 72 C 21 72, 8 60, 8 40 C 8 21, 21 8, 40 8 Z" />
        <path d="M29 32 L 29 35 M 51 32 L 51 35" />
        <path d={mouth} />
        {kind === "unsure" && <path d="M22 24 C 26 21, 31 21, 34 23" />}
      </g>
    </svg>
  );
}
