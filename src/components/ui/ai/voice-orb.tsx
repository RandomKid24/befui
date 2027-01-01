'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export type VoiceOrbState = 'idle' | 'listening' | 'speaking' | 'thinking' | 'progress';

/** Four colours each, as hex. They run into each other like ink in water. */
export const voiceOrbPalettes = {
  aurora: ['#5b4bff', '#18c8ff', '#ff5fc4', '#ffd27a'],
  sunset: ['#ff3d77', '#ff8a3d', '#ffd24d', '#a23dff'],
  lagoon: ['#0a5cff', '#12c2f2', '#5ff5c0', '#7b6bff'],
  meadow: ['#00a86b', '#9be22d', '#ffd633', '#17c3d9'],
} satisfies Record<string, VoiceOrbColors>;

export type VoiceOrbColors = [string, string, string, string];
export type VoiceOrbPalette = keyof typeof voiceOrbPalettes;

const VERTEX = 'attribute vec2 p; varying vec2 v; void main() { v = p; gl_Position = vec4(p, 0.0, 1.0); }';
const FRAGMENT = `
precision highp float;
varying vec2 v;
uniform float flow, spin, height, loops, guided, done, pixel;
uniform vec3 a, b, c, d;

vec3 ink(vec2 q) {
  for (int i = 1; i < 5; i++) {
    float k = float(i);
    q.x += 0.62 / k * sin(k * 1.7 * q.y + flow * 0.9 + k * 1.3);
    q.y += 0.62 / k * cos(k * 1.5 * q.x + flow * 0.7 + k * 2.1);
  }
  vec3 col = mix(a, b, smoothstep(-0.7, 0.8, sin(q.x * 1.6 + q.y * 0.5)));
  col = mix(col, c, smoothstep(0.0, 0.95, sin(q.y * 1.9 - q.x * 0.6 + 1.0)));
  return mix(col, d, smoothstep(0.45, 1.0, sin(q.x * 1.3 - q.y * 1.5 + 2.6)) * 0.9);
}

void main() {
  float angle = atan(v.y, v.x), far = length(v);
  float ripple = 0.5 * sin(3.0 * angle + flow * 2.1) + 0.3 * sin(5.0 * angle - flow * 2.9) + 0.2 * sin(2.0 * angle + flow * 1.3);
  float radius = 0.68 + height * (0.05 + 0.085 * ripple) + loops * (1.0 - guided) * 0.012 * sin(flow * 2.0);
  vec2 p = v / radius;
  float r = length(p), inside = 1.0 - smoothstep(1.0 - pixel / radius, 1.0 + pixel / radius, r);
  float z = sqrt(max(0.0, 1.0 - r * r));

  // look through the glass: the middle is magnified, and thinking stirs it into a whirl
  vec2 q = p * (1.35 - 0.6 * z);
  float stir = spin + loops * (1.0 - guided) * 3.2 * (1.0 - min(r, 1.0));
  q = mat2(cos(stir), -sin(stir), sin(stir), cos(stir)) * q;
  vec3 col = ink(q);

  // a job fills it like a glass
  float surface = mix(-1.12, 1.12, done) + 0.045 * sin(p.x * 5.0 + flow * 2.4) + 0.025 * sin(p.x * 9.0 - flow * 3.1);
  float liquid = mix(1.0, 1.0 - smoothstep(-0.012, 0.012, p.y - surface), guided);
  float line = guided * exp(-pow((p.y - surface) / 0.035, 2.0)) * step(0.005, done) * step(done, 0.995);

  // light from the upper left, a bright rim, and depth at the bottom
  float light = dot(vec3(p, z), normalize(vec3(-0.45, 0.65, 0.6)));
  float rim = pow(1.0 - z, 3.0);
  col *= 0.86 + 0.26 * light;
  col = mix(col, vec3(1.0), 0.4 * rim * smoothstep(-0.2, 0.9, light + 0.3));
  col += 0.3 * line;
  float gloss = exp(-dot((p - vec2(-0.34, 0.5)) * vec2(1.5, 2.6), (p - vec2(-0.34, 0.5)) * vec2(1.5, 2.6)) * 5.0) * 0.55;
  vec3 glass = mix(a, b, 0.5 + 0.5 * p.x);
  float body = mix(0.10 + 0.45 * rim, 1.0, liquid);
  col = mix(glass, col, liquid);
  // the highlight lies on top of the glass, so it stays white where the glass is empty
  float solid = gloss + body * (1.0 - gloss);
  col = (col * body * (1.0 - gloss) + gloss) / solid;
  body = solid;

  // coloured light falls on the page around it
  float reach = max(0.0, far - radius);
  float halo = exp(-reach * (13.0 - 4.5 * height)) * (0.34 + 0.3 * height) * (1.0 - smoothstep(0.82, 1.0, far)) * mix(1.0, 0.35 + 0.65 * done, guided);
  vec3 around = mix(mix(a, c, 0.5 + 0.5 * sin(angle + flow * 0.6)), b, 0.5 + 0.5 * cos(angle * 2.0 - flow * 0.4));
  float alpha = mix(halo, body, inside);
  gl_FragColor = vec4(clamp(mix(around, col, inside), 0.0, 1.0) * alpha, alpha);
}`;

type Pose = { height: number; loops: number; guided: number; done: number };
const SPEED: Pose = { height: 11, loops: 4, guided: 5, done: 3 };
const LABELS: Record<VoiceOrbState, string> = { idle: 'Idle', listening: 'Listening', speaking: 'Speaking', thinking: 'Thinking', progress: 'Working' };
const clamp = (v: number) => Math.min(1, Math.max(0, v || 0));
const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

/** Compiles the shader and returns a function that draws one picture, or null where WebGL is missing. */
function createPainter(canvas: HTMLCanvasElement, fragment: string) {
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: false });
  const program = gl?.createProgram();
  if (!gl || !program) return null;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  const at = Object.fromEntries(['flow', 'spin', 'height', 'loops', 'guided', 'done', 'pixel', 'aspect', 'a', 'b', 'c', 'd'].map((name) => [name, gl.getUniformLocation(program, name)]));
  return (values: Pose & { flow: number; spin: number }, colors: number[][]) => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const wide = Math.round(canvas.clientWidth * dpr), high = Math.round(canvas.clientHeight * dpr);
    if (!wide || !high) return;
    if (canvas.width !== wide || canvas.height !== high) { canvas.width = wide; canvas.height = high; }
    gl.viewport(0, 0, wide, high);
    for (const [name, value] of Object.entries(values)) gl.uniform1f(at[name]!, value);
    gl.uniform1f(at.pixel!, 2 / high);
    gl.uniform1f(at.aspect!, wide / high);
    ['a', 'b', 'c', 'd'].forEach((name, i) => gl.uniform3fv(at[name]!, colors[i]!));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}

export interface VoiceShaderProps {
  state?: VoiceOrbState;
  /** How loud the voice is, 0 to 1. Used while listening and speaking. */
  level?: number;
  /** How much of the job is done, 0 to 1. Used in progress. */
  done?: number;
  /** A named colour set, or your own four hex colours like `#5b4bff`. */
  palette?: VoiceOrbPalette | VoiceOrbColors;
  /** What a screen reader says. Defaults to the state. */
  label?: string;
  className?: string;
}

/** What Voice orb and Voice ribbon are drawn on. It eases every value, pauses out of view and stands still for people who ask for less motion. `fallback` is shown where WebGL is missing. */
export function VoiceShader({ fragment, fallback, state = 'idle', level = 0, done = 0, palette = 'aurora', label, className }: VoiceShaderProps & {
  /** A GLSL fragment shader. */
  fragment: string;
  /** Draws the still version from the four colours. */
  fallback: (colors: VoiceOrbColors) => React.ReactNode;
}) {
  const ref = React.useRef<HTMLCanvasElement>(null);
  const [plain, setPlain] = React.useState(false);
  const working = state === 'progress', busy = working || state === 'thinking';
  const colors = typeof palette === 'string' ? voiceOrbPalettes[palette] : palette;
  const goal: Pose = { height: busy || state === 'idle' ? 0 : 0.12 + 0.88 * clamp(level), loops: busy ? 1 : 0, guided: working ? 1 : 0, done: working ? clamp(done) : 0 };
  const latest = React.useRef({ goal, colors });
  React.useEffect(() => { latest.current = { goal, colors }; });

  React.useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const draw = createPainter(canvas, fragment);
    if (!draw) { setPlain(true); return; }
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pose: Pose = { height: 0, loops: 0, guided: 0, done: 0 };
    const shown = latest.current.colors.map(rgb);
    let flow = 5, spin = 0, last = 0, request = 0;
    const frame = (ms: number) => {
      request = requestAnimationFrame(frame);
      const dt = Math.min(Math.max(0, ms - last) / 1000, 0.1);
      last = ms;
      const { goal: to, colors: now } = latest.current;
      for (const key of ['height', 'loops', 'guided', 'done'] as const) pose[key] += (to[key] - pose[key]) * (1 - Math.exp(-dt * SPEED[key]));
      now.map(rgb).forEach((c, i) => c.forEach((v, j) => { shown[i]![j]! += (v - shown[i]![j]!) * (1 - Math.exp(-dt * 4)); }));
      if (!still.matches) {
        flow += dt * (0.55 + 1.5 * pose.height + 0.7 * pose.loops);
        spin += dt * (0.12 + 1.5 * pose.loops * (1 - pose.guided));
      }
      draw({ ...pose, flow, spin }, shown);
    };
    // nothing is drawn while it is scrolled out of view
    const seen = new IntersectionObserver((entries) => {
      cancelAnimationFrame(request);
      if (entries[entries.length - 1]?.isIntersecting) request = requestAnimationFrame(frame);
    });
    seen.observe(canvas);
    const lost = () => setPlain(true);
    canvas.addEventListener('webglcontextlost', lost);
    return () => { seen.disconnect(); cancelAnimationFrame(request); canvas.removeEventListener('webglcontextlost', lost); };
  }, [fragment]);

  const role = working ? { role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': Math.round(clamp(done) * 100) } : { role: 'img' };
  return (
    <div {...role} aria-label={label ?? LABELS[state]} className={cn('relative', className)}>
      <canvas ref={ref} aria-hidden="true" className={cn('block size-full', plain && 'hidden')} />
      {plain && fallback(colors)}
    </div>
  );
}

/**
 * A voice assistant as a ball of coloured liquid in glass. It swells and ripples with `level` (0 to 1), stirs into a whirl while thinking,
 * and fills up like a glass with `done` (0 to 1). See-through around the edge, so it sits on any background. Pick a `palette` or pass four hex colours.
 */
export function VoiceOrb({ className, ...props }: VoiceShaderProps) {
  return (
    <VoiceShader
      {...props}
      fragment={FRAGMENT}
      className={cn('aspect-square w-56', className)}
      fallback={(colors) => <span aria-hidden="true" className="absolute inset-[16%] rounded-full" style={{ background: `conic-gradient(from 40deg, ${[...colors, colors[0]].join(', ')})` }} />}
    />
  );
}
