'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

type Level = 'L' | 'M' | 'Q' | 'H';

// From the QR standard, by version 1 to 20: error-correction bytes per block, and number of blocks.
const EC: Record<Level, number[]> = {
  L: [7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28],
  M: [10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26],
  Q: [13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30],
  H: [17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28],
};
const BLOCKS: Record<Level, number[]> = {
  L: [1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8],
  M: [1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16],
  Q: [1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20],
  H: [1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25],
};
const FORMAT: Record<Level, number> = { L: 1, M: 0, Q: 3, H: 2 };

/** Bits left for data and error correction once the fixed patterns are drawn. */
const rawBits = (v: number) => {
  let n = (16 * v + 128) * v + 64;
  if (v >= 2) {
    const a = Math.floor(v / 7) + 2;
    n -= (25 * a - 10) * a - 55;
    if (v >= 7) n -= 36;
  }
  return n;
};
const capacity = (v: number, l: Level) => Math.floor(rawBits(v) / 8) - EC[l][v - 1]! * BLOCKS[l][v - 1]!;

const mul = (a: number, b: number) => {
  let r = 0;
  for (let i = 7; i >= 0; i--) { r = (r << 1) ^ ((r >>> 7) * 0x11d); r ^= ((b >>> i) & 1) * a; }
  return r;
};
const generator = (n: number) => {
  const g = Array<number>(n).fill(0);
  g[n - 1] = 1;
  let root = 1;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) { g[j] = mul(g[j]!, root); if (j + 1 < n) g[j]! ^= g[j + 1]!; }
    root = mul(root, 2);
  }
  return g;
};
const remainder = (data: number[], g: number[]) => {
  const r = Array<number>(g.length).fill(0);
  for (const b of data) { const f = b ^ r.shift()!; r.push(0); g.forEach((c, i) => (r[i]! ^= mul(c, f))); }
  return r;
};

const MASKS: ((x: number, y: number) => boolean)[] = [
  (x, y) => (x + y) % 2 === 0, (_, y) => y % 2 === 0, (x) => x % 3 === 0, (x, y) => (x + y) % 3 === 0,
  (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0,
  (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0, (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0,
];

/** The modules of a QR code as rows of booleans (true is dark), or `null` when the text does not fit (about 660 bytes at level M). */
export function qrMatrix(text: string, level: Level = 'M'): boolean[][] | null {
  const bytes = [...new TextEncoder().encode(text)];
  let v = 1;
  const need = () => Math.ceil((4 + (v < 10 ? 8 : 16) + bytes.length * 8) / 8);
  while (v <= 20 && need() > capacity(v, level)) v++;
  if (v > 20) return null; // ponytail: versions 1 to 20; extend EC and BLOCKS to 40 for longer texts

  // data bits: byte mode, length, the bytes, then padding
  const bits: number[] = [];
  const put = (val: number, len: number) => { for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
  put(4, 4); put(bytes.length, v < 10 ? 8 : 16); bytes.forEach((b) => put(b, 8));
  const cap = capacity(v, level) * 8;
  put(0, Math.min(4, cap - bits.length)); put(0, (8 - (bits.length % 8)) % 8);
  for (let pad = 0xec; bits.length < cap; pad ^= 0xec ^ 0x11) put(pad, 8);
  const data = Array.from({ length: cap / 8 }, (_, i) => bits.slice(i * 8, i * 8 + 8).reduce((a, b) => (a << 1) | b, 0));

  // split into blocks, add error correction, and weave the blocks together
  const count = BLOCKS[level][v - 1]!, ec = EC[level][v - 1]!, total = Math.floor(rawBits(v) / 8);
  const short = count - (total % count), len = Math.floor(total / count) - ec;
  const g = generator(ec);
  const parts: { d: number[]; e: number[] }[] = [];
  for (let i = 0, k = 0; i < count; i++) { const d = data.slice(k, (k += len + (i < short ? 0 : 1))); parts.push({ d, e: remainder(d, g) }); }
  const words: number[] = [];
  for (let i = 0; i <= len; i++) for (const p of parts) if (i < p.d.length) words.push(p.d[i]!);
  for (let i = 0; i < ec; i++) for (const p of parts) words.push(p.e[i]!);

  const n = v * 4 + 17;
  const m = Array.from({ length: n }, () => Array<boolean>(n).fill(false));
  const fixed = Array.from({ length: n }, () => Array<boolean>(n).fill(false));
  const set = (x: number, y: number, dark: boolean) => { if (x >= 0 && y >= 0 && x < n && y < n) { m[y]![x] = dark; fixed[y]![x] = true; } };

  for (let i = 0; i < n; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  for (const [cx, cy] of [[3, 3], [n - 4, 3], [3, n - 4]] as const) for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const d = Math.max(Math.abs(dx), Math.abs(dy)); set(cx + dx, cy + dy, d !== 2 && d !== 4); }
  if (v >= 2) {
    const a = Math.floor(v / 7) + 2, gap = Math.ceil((n - 13) / (a * 2 - 2)) * 2;
    const pos = [6, ...Array.from({ length: a - 1 }, (_, i) => n - 7 - (a - 2 - i) * gap)];
    pos.forEach((x, i) => pos.forEach((y, j) => { if ((i === 0 && j === 0) || (i === 0 && j === a - 1) || (i === a - 1 && j === 0)) return; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(x + dx, y + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1); }));
  }
  const drawFormat = (mask: number) => {
    const f = (FORMAT[level] << 3) | mask;
    let r = f;
    for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
    const b = ((f << 10) | r) ^ 0x5412;
    const bit = (i: number) => ((b >>> i) & 1) === 1;
    for (let i = 0; i <= 5; i++) set(8, i, bit(i));
    set(8, 7, bit(6)); set(8, 8, bit(7)); set(7, 8, bit(8));
    for (let i = 9; i < 15; i++) set(14 - i, 8, bit(i));
    for (let i = 0; i < 8; i++) set(n - 1 - i, 8, bit(i));
    for (let i = 8; i < 15; i++) set(8, n - 15 + i, bit(i));
    set(8, n - 8, true);
  };
  drawFormat(0);
  if (v >= 7) {
    let r = v;
    for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1f25);
    const b = (v << 12) | r;
    for (let i = 0; i < 18; i++) { const d = ((b >>> i) & 1) === 1, x = n - 11 + (i % 3), y = Math.floor(i / 3); set(x, y, d); set(y, x, d); }
  }

  // the data runs in two-wide columns, up and down, from the bottom right
  let k = 0;
  for (let right = n - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < n; vert++) for (let j = 0; j < 2; j++) {
      const x = right - j, y = ((right + 1) & 2) === 0 ? n - 1 - vert : vert;
      if (!fixed[y]![x] && k < words.length * 8) { m[y]![x] = ((words[k >>> 3]! >>> (7 - (k & 7))) & 1) === 1; k++; }
    }
  }
  const flip = (mask: number) => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!fixed[y]![x] && MASKS[mask]!(x, y)) m[y]![x] = !m[y]![x]; };
  let best = 0, low = Infinity;
  for (let i = 0; i < 8; i++) { flip(i); drawFormat(i); const p = penalty(m); if (p < low) { low = p; best = i; } flip(i); }
  flip(best); drawFormat(best);
  return m;
}

/** How hard a pattern is to scan: long runs, solid blocks, shapes that look like a corner, and too much of one shade. */
function penalty(m: boolean[][]) {
  const n = m.length;
  let p = 0, dark = 0;
  for (const get of [(i: number, j: number) => m[i]![j]!, (i: number, j: number) => m[j]![i]!]) for (let i = 0; i < n; i++) {
    let run = 1;
    for (let j = 1; j <= n; j++) { if (j < n && get(i, j) === get(i, j - 1)) run++; else { if (run >= 5) p += run - 2; run = 1; } }
    const line = Array.from({ length: n }, (_, j) => (get(i, j) ? '1' : '0')).join('');
    for (const shape of ['10111010000', '00001011101']) for (let at = line.indexOf(shape); at >= 0; at = line.indexOf(shape, at + 1)) p += 40;
  }
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    if (m[y]![x]) dark++;
    if (y + 1 < n && x + 1 < n && m[y]![x] === m[y]![x + 1] && m[y]![x] === m[y + 1]![x] && m[y]![x] === m[y + 1]![x + 1]) p += 3;
  }
  return p + Math.floor(Math.abs((dark * 20) / (n * n) - 10)) * 10;
}

/**
 * A QR code drawn as one SVG path, made in the browser with no service and no library. It stays dark on white in both themes, because many scanners cannot read it reversed.
 * Give it a small mark as children and it steps up to the strongest error correction, so the covered middle does not matter.
 */
export function QrCode({ value, level = 'M', size = 160, label, children, className }: {
  /** What it opens or contains: a link, a ticket number, Wi-Fi details. */
  value: string;
  /** Error correction: how much can be dirty or covered and still scan. L 7%, M 15%, Q 25%, H 30%. */
  level?: Level;
  size?: number;
  /** What scanning it does, for screen readers, such as "Scan to open ticket BEF-2041". */
  label: string;
  children?: React.ReactNode;
  className?: string;
}) {
  const m = React.useMemo(() => qrMatrix(value, children ? 'H' : level), [value, level, children]);
  if (!m) return <p role="alert" className={cn('text-sm text-destructive', className)}>This text is too long for a QR code. Use a short link instead.</p>;
  const n = m.length + 8; // the standard asks for four empty modules on every side
  return (
    <span className={cn('relative inline-block overflow-hidden rounded-lg border bg-white', className)} style={{ width: size, height: size }}>
      <svg role="img" aria-label={label} viewBox={`0 0 ${n} ${n}`} shapeRendering="crispEdges" className="block size-full">
        <path fill="#0f172a" d={m.flatMap((row, y) => row.map((d, x) => (d ? `M${x + 4} ${y + 4}h1v1h-1z` : ''))).join('')} />
      </svg>
      {children && <span aria-hidden className="absolute left-1/2 top-1/2 grid size-[20%] -translate-x-1/2 -translate-y-1/2 place-items-center overflow-hidden rounded bg-white p-[2%] text-[#0f172a]">{children}</span>}
    </span>
  );
}
