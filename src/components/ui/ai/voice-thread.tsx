'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export type VoiceThreadState = 'idle' | 'listening' | 'speaking' | 'thinking' | 'progress';

type Stage = { thinking: boolean; level: number; done: number | null };

// The numbers, colours, easing speeds and drawing order below are the design. Keep them as they are.
function macyLine(canvas: HTMLCanvasElement) {
  const c = canvas.getContext('2d')!, thread = (a: number) => `rgba(255,158,92,${a})`, pale = 'rgb(255,219,179)'
  const still = matchMedia('(prefers-reduced-motion: reduce)')
  const stage: Stage = { thinking: true, level: 0, done: null }   // change these three from outside
  let height = 0, loops = 0, done = 0, guided = 0, last = 0, request = 0

  function line(W: number, H: number, t: number) {
    const p = new Path2D(), middle = H / 2, scale = H / 64
    for (let i = 0; i <= 320; i++) {
      const u = i / 320, envelope = Math.max(0, Math.sin(Math.PI * u)) ** 2.4
      const away = (u - done) / 0.09, here = Math.exp(-away * away) * Math.min(1, 12 * u, 12 * (1 - u))
      const wave = Math.sin(u * 19 - t * 5.2) * 0.55 + Math.sin(u * 31 + t * 3.7) * 0.3 + Math.sin(u * 47 - t * 8.1) * 0.15
      const turn = u * 2 * Math.PI * 7 - t * 3.4, curl = (envelope * (1 - guided) + here * guided) * loops
      p.lineTo(0.06 * W + u * W * 0.88 - 19 * scale * curl * Math.sin(turn),
               middle + envelope * height * (middle - 5) * wave * 1.25 - 15 * scale * curl * Math.cos(turn))
    }
    return p
  }
  function gradient(to: number, stops: string[]) {
    const g = c.createLinearGradient(0, 0, to, 0)
    stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s))
    return g
  }
  function stroke(path: Path2D, style: string | CanvasGradient, width: number, alpha: number) { c.globalAlpha = alpha; c.strokeStyle = style; c.lineWidth = width; c.stroke(path) }

  function frame(ms: number) {
    request = requestAnimationFrame(frame)
    const now = ms / 1000, dt = Math.min(now - last, 0.1), ease = (v: number, to: number, speed: number) => v + (to - v) * (1 - Math.exp(-dt * speed))
    last = now
    const goal = stage.thinking ? stage.done : null
    height = ease(height, stage.thinking ? 0 : 0.06 + stage.level * 0.94, 14)
    loops = ease(loops, stage.thinking ? 1 : 0, 5)
    guided = ease(guided, goal == null ? 0 : 1, 5)
    done = ease(done, goal ?? 0, 2)

    const W = canvas.clientWidth, H = canvas.clientHeight, dpr = devicePixelRatio || 1
    if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) { canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr) }
    c.setTransform(dpr, 0, 0, dpr, 0, 0)
    c.clearRect(0, 0, W, H)
    c.lineCap = c.lineJoin = 'round'
    const path = line(W, H, still.matches ? 0 : now)

    c.filter = `blur(${7 * dpr}px)`
    stroke(path, thread(0.55), 4, 1 - 0.6 * guided)
    c.filter = 'none'
    if (guided < 0.99) stroke(path, gradient(W, [thread(0), thread(1), pale, thread(1), thread(0)]), 2.2, 1 - guided)
    if (guided > 0.01) {   // bright where she has been, dim where she still has to go
      stroke(path, 'rgba(255,255,255,.16)', 2.2, guided)
      c.save(); c.beginPath(); c.rect(0, 0, W * (0.06 + 0.88 * done) + 28 * H / 64, H); c.clip()
      stroke(path, gradient(W * Math.max(done, 0.1), [thread(1), pale]), 2.2, guided)
      c.restore()
    }
  }
  request = requestAnimationFrame(frame)
  return { stage, stop: () => cancelAnimationFrame(request) }
}

const LABELS: Record<VoiceThreadState, string> = { idle: 'Idle', listening: 'Listening', speaking: 'Speaking', thinking: 'Thinking', progress: 'Working' };
const clamp = (v: number) => Math.min(1, Math.max(0, v || 0));

/**
 * A voice assistant drawn as one glowing line. It follows `level` (0 to 1) while listening or speaking, curls into loops while
 * thinking, and gathers the loops at `done` (0 to 1) while it works through a job. It brings its own dark background, because the glow needs one.
 */
export function VoiceThread({ state = 'idle', level = 0, done = 0, label, className }: { state?: VoiceThreadState; level?: number; done?: number; label?: string; className?: string }) {
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const stage = React.useRef<Stage | null>(null);

  React.useEffect(() => {
    if (!canvas.current?.getContext('2d')) return;
    const line = macyLine(canvas.current);
    stage.current = line.stage;
    return () => { line.stop(); stage.current = null; };
  }, []);

  React.useEffect(() => {
    if (!stage.current) return;
    stage.current.thinking = state === 'thinking' || state === 'progress';
    stage.current.level = state === 'listening' || state === 'speaking' ? clamp(level) : 0;
    stage.current.done = state === 'progress' ? clamp(done) : null;
  }, [state, level, done]);

  const progress = state === 'progress' ? { role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': Math.round(clamp(done) * 100) } : { role: 'img' };
  return (
    <div {...progress} aria-label={label ?? LABELS[state]} className={cn('w-full max-w-[480px] rounded-2xl bg-black', className)}>
      <canvas ref={canvas} aria-hidden="true" className="block h-16 w-full" />
    </div>
  );
}
