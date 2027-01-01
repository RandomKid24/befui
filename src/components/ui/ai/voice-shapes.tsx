'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export type VoiceShapeState = 'idle' | 'listening' | 'speaking' | 'thinking' | 'progress';

export interface VoiceShapeProps {
  state?: VoiceShapeState;
  /** How loud the voice is, 0 to 1. Used while listening and speaking. */
  level?: number;
  /** How much of the job is done, 0 to 1. Used in progress. */
  done?: number;
  /** What a screen reader says. Defaults to the state. */
  label?: string;
  className?: string;
}

/** What is drawn right now. Each value eases towards its target, so a shape bends from one state to the next. */
type Pose = { height: number; loops: number; guided: number; done: number };
type Draw = (c: CanvasRenderingContext2D, w: number, h: number, t: number, pose: Pose) => void;
type Rgba = [number, number, number, number];

const TAU = Math.PI * 2;
const MAIN: Rgba = [255, 158, 92, 1];
const PALE: Rgba = [255, 219, 179, 1];
const SPEED: Pose = { height: 14, loops: 5, guided: 5, done: 2 };
const LABELS: Record<VoiceShapeState, string> = { idle: 'Idle', listening: 'Listening', speaking: 'Speaking', thinking: 'Thinking', progress: 'Working' };

const clamp = (v: number) => Math.min(1, Math.max(0, v || 0));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgba = (c: Rgba) => `rgba(${c[0]},${c[1]},${c[2]},${c[3]})`;
const blend = (a: Rgba, b: Rgba, k: number) => rgba([mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k), mix(a[3], b[3], k)]);
const envelope = (u: number) => Math.max(0, Math.sin(Math.PI * u)) ** 2.4;

/** A closed thread. The voice ripples round it, thinking curls it into a rosette, and a job closes the circle. */
const drawRing: Draw = (c, w, h, t, { height, loops, guided, done }) => {
  const size = Math.min(w, h), radius = size * 0.28;
  const trace = (end: number) => {
    const path = new Path2D();
    const steps = Math.max(1, Math.ceil(360 * end));
    for (let i = 0; i <= steps; i++) {
      const u = (i / steps) * end, a = u * TAU - Math.PI / 2;
      const gap = Math.abs(u - done), away = Math.min(gap, 1 - gap) / 0.09;
      const curl = loops * mix(1, Math.exp(-away * away), guided) * size * 0.085;
      // whole numbers of waves, so the end always meets the start
      const wave = 0.55 * Math.sin(4 * a - 5.2 * t) + 0.3 * Math.sin(7 * a + 3.7 * t) + 0.15 * Math.sin(11 * a - 8.1 * t);
      const r = radius + height * size * 0.17 * wave, turn = 9 * a + 3.4 * t;
      path.lineTo(w / 2 + r * Math.cos(a) + curl * Math.cos(turn), h / 2 + r * Math.sin(a) + curl * Math.sin(turn));
    }
    return path;
  };
  const colour = c.createLinearGradient(0, h / 2 - size * 0.4, 0, h / 2 + size * 0.4);
  colour.addColorStop(0, rgba(PALE));
  colour.addColorStop(1, rgba(MAIN));
  const stroke = (path: Path2D, style: string | CanvasGradient, alpha: number, glow: boolean) => {
    c.save();
    c.globalAlpha = alpha;
    c.strokeStyle = style;
    c.lineWidth = 2.2;
    if (glow) { c.shadowColor = rgba(MAIN); c.shadowBlur = 14 * c.getTransform().a; }
    c.stroke(path);
    c.restore();
  };
  const whole = trace(1);
  if (guided < 0.99) stroke(whole, colour, 1 - guided, true);
  if (guided > 0.01) {
    stroke(whole, '#fff', 0.16 * guided, false);
    if (done > 0.002) stroke(trace(done), colour, guided, true);
  }
};

/** Three strands. The voice pulls them apart, thinking braids them, and a job leaves a finished braid behind it. */
const drawBraid: Draw = (c, w, h, t, { height, loops, guided, done }) => {
  const scale = h / 64, pieces = 110, x = (u: number) => w * mix(0.06, 0.94, u);
  const ahead: Rgba = [58, 58, 60, 1], back: Rgba = [150, 84, 42, 1];
  // 1 where the job has been, 0 where it still has to go
  const woven = (u: number) => 1 / (1 + Math.exp((u - mix(-0.1, 1.1, done)) * 60));
  const turn = (u: number, strand: number) => TAU * 3.5 * u - 3.4 * t + (strand * TAU) / 3;
  const y = (u: number, strand: number) => {
    const wave = 0.6 * Math.sin(17 * u - 5.2 * t + strand * 1.1) + 0.4 * Math.sin(29 * u + 3.7 * t - strand * 1.7);
    const tight = mix(envelope(u), woven(u) * Math.min(1, 12 * u, 12 * (1 - u)), guided);
    return h / 2 + envelope(u) * height * (h / 2 - 6) * wave + 15 * scale * loops * tight * Math.sin(turn(u, strand));
  };
  for (let i = 0; i < pieces; i++) {
    const from = i / pieces, to = (i + 1) / pieces, mid = (from + to) / 2;
    const strands = [0, 1, 2].map((strand) => ({ strand, depth: Math.cos(turn(mid, strand)) })).sort((a, b) => a.depth - b.depth);
    for (const { strand, depth } of strands) {
      const near = mix(0.5 + strand * 0.25, (depth + 1) / 2, loops);
      const lit: Rgba = near < 0.5 ? [mix(back[0], MAIN[0], near * 2), mix(back[1], MAIN[1], near * 2), mix(back[2], MAIN[2], near * 2), 1] : [255, mix(MAIN[1], PALE[1], near * 2 - 1), mix(MAIN[2], PALE[2], near * 2 - 1), 1];
      c.strokeStyle = blend(lit, ahead, guided * (1 - woven(mid)));
      c.lineWidth = mix(1.4, 2.6, near);
      c.beginPath();
      c.moveTo(x(from), y(from, strand));
      c.lineTo(x(mid), y(mid, strand));
      c.lineTo(x(to), y(to, strand));
      c.stroke();
    }
  }
  // the glow goes behind, then both ends fade out, except in progress where the ends are the start and the finish
  c.save();
  c.globalCompositeOperation = 'destination-over';
  c.globalAlpha = 0.5;
  c.strokeStyle = blend(MAIN, [255, 158, 92, 0.3], guided);
  c.shadowColor = rgba(MAIN);
  c.shadowBlur = 14 * c.getTransform().a;
  c.lineWidth = 1;
  const reach = mix(1, done, guided);
  for (let strand = 0; strand < 3; strand++) {
    c.beginPath();
    for (let i = 0; i <= 120; i++) c.lineTo(x((i / 120) * reach), y((i / 120) * reach, strand));
    c.stroke();
  }
  c.globalCompositeOperation = 'destination-in';
  c.globalAlpha = 1;
  c.shadowColor = 'transparent';
  const fade = c.createLinearGradient(x(0), 0, x(1), 0);
  [guided, 1, 1, guided].forEach((a, i) => fade.addColorStop([0, 0.25, 0.75, 1][i]!, `rgba(0,0,0,${a})`));
  c.fillStyle = fade;
  c.fillRect(0, 0, w, h);
  c.restore();
};

/** A field of dots. The voice lights it from the middle out, thinking sends waves across, and a job fills it column by column. */
const drawDots: Draw = (c, w, h, t, { height, loops, guided, done }) => {
  const rows = 5, pitch = h / (rows + 1), columns = Math.max(2, Math.floor((w * 0.9) / pitch));
  const left = (w - (columns - 1) * pitch) / 2, rest: Rgba = [255, 255, 255, 0.16];
  for (let i = 0; i < columns; i++) {
    const u = i / (columns - 1);
    const wave = Math.abs(0.55 * Math.sin(19 * u - 5.2 * t) + 0.3 * Math.sin(31 * u + 3.7 * t) + 0.15 * Math.sin(47 * u - 8.1 * t));
    const reach = height * Math.sin(Math.PI * u) * (0.35 + wave) * 3.4;
    for (let row = 0; row < rows; row++) {
      const off = Math.abs(row - (rows - 1) / 2);
      const voice = clamp(reach - off + 0.35) * (1 - loops);
      const thinking = (0.5 + 0.5 * Math.sin(TAU * 2 * u - 3.4 * t + 0.9 * Math.sin(row * 1.3 + t))) ** 3 * Math.sin(Math.PI * u);
      const head = Math.exp(-(((u - done) / 0.05) ** 2)) * (0.5 + 0.5 * Math.sin(3.4 * t + row * 1.3));
      const filled = clamp((done * (columns + 1) - i) * 0.8) * 0.62 + head * 0.38 * Math.min(1, done * 20);
      const e = clamp(voice + loops * mix(thinking, filled, guided));
      const cx = left + i * pitch, cy = pitch * (row + 1), r = pitch * mix(0.1, 0.27, e);
      const dot = (size: number, style: string) => { c.fillStyle = style; c.beginPath(); c.arc(cx, cy, size, 0, TAU); c.fill(); };
      if (e > 0.02) dot(r * 2.1, rgba([255, 158, 92, 0.16 * e]));
      dot(r, e < 0.5 ? blend(rest, MAIN, e * 2) : blend(MAIN, PALE, e * 2 - 1));
    }
  }
};

function VoiceCanvas({ draw, state = 'idle', level = 0, done = 0, label, className }: VoiceShapeProps & { draw: Draw }) {
  const ref = React.useRef<HTMLCanvasElement>(null);
  const goal = React.useRef<Pose>({ height: 0, loops: 0, guided: 0, done: 0 });
  const working = state === 'progress', curled = working || state === 'thinking';

  React.useEffect(() => {
    goal.current = {
      height: curled ? 0 : 0.06 + 0.94 * (state === 'idle' ? 0 : clamp(level)),
      loops: curled ? 1 : 0,
      guided: working ? 1 : 0,
      done: working ? clamp(done) : 0,
    };
  }, [state, level, done, curled, working]);

  React.useEffect(() => {
    const canvas = ref.current, c = canvas?.getContext('2d');
    if (!canvas || !c) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pose: Pose = { height: 0, loops: 0, guided: 0, done: 0 };
    let t = 0, last = 0, request = 0;
    const frame = (ms: number) => {
      request = requestAnimationFrame(frame);
      const dt = Math.min(Math.max(0, ms - last) / 1000, 0.1);
      last = ms;
      t = still.matches ? 0 : t + dt;
      for (const key of ['height', 'loops', 'guided', 'done'] as const) pose[key] += (goal.current[key] - pose[key]) * (1 - Math.exp(-dt * SPEED[key]));
      const w = canvas.clientWidth, h = canvas.clientHeight, dpr = window.devicePixelRatio || 1;
      if (!w || !h) return;
      const wide = Math.round(w * dpr), high = Math.round(h * dpr);
      if (canvas.width !== wide || canvas.height !== high) { canvas.width = wide; canvas.height = high; }
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.clearRect(0, 0, w, h);
      c.lineCap = c.lineJoin = 'round';
      draw(c, w, h, t, pose);
    };
    // nothing is drawn while it is scrolled out of view
    const seen = new IntersectionObserver((entries) => {
      cancelAnimationFrame(request);
      if (entries[entries.length - 1]?.isIntersecting) request = requestAnimationFrame(frame);
    });
    seen.observe(canvas);
    return () => { seen.disconnect(); cancelAnimationFrame(request); };
  }, [draw]);

  const role = working ? { role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': Math.round(clamp(done) * 100) } : { role: 'img' };
  return (
    <div {...role} aria-label={label ?? LABELS[state]} className={cn('overflow-hidden bg-black', className)}>
      <canvas ref={ref} aria-hidden="true" className="block size-full" />
    </div>
  );
}

/** A voice assistant as one closed thread, at avatar size. The voice ripples round it, thinking curls it into a rosette, and `done` closes the circle. */
export function VoiceRing({ className, ...props }: VoiceShapeProps) {
  return <VoiceCanvas draw={drawRing} className={cn('size-32 rounded-full', className)} {...props} />;
}

/** A voice assistant as three strands. The voice pulls them apart, thinking braids them, and `done` leaves a finished braid behind it. */
export function VoiceBraid({ className, ...props }: VoiceShapeProps) {
  return <VoiceCanvas draw={drawBraid} className={cn('h-16 w-full max-w-[480px] rounded-2xl', className)} {...props} />;
}

/** A voice assistant as a field of dots. The voice lights it from the middle out, thinking sends waves across, and `done` fills it column by column. */
export function VoiceDots({ className, ...props }: VoiceShapeProps) {
  return <VoiceCanvas draw={drawDots} className={cn('h-16 w-full max-w-[480px] rounded-2xl', className)} {...props} />;
}
