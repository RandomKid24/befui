'use client';

import { cn } from '@/lib/utils';
import { VoiceShader, type VoiceShaderProps } from '@/components/ui/voice-orb';

const FRAGMENT = `
precision highp float;
varying vec2 v;
uniform float flow, height, loops, guided, done, pixel, aspect;
uniform vec3 a, b, c, d;

// One band of silk. It turns over along its length, so you see its front, then its edge, then its back.
vec4 band(float n, vec3 front, vec3 frontEnd, vec3 back, vec3 backEnd) {
  float u = v.x * 0.5 + 0.5, think = loops * (1.0 - guided);
  float ends = pow(max(0.0, sin(3.14159 * u)), 0.8);
  float rolled = mix(1.0, 1.0 - smoothstep(-0.05, 0.05, u - mix(-0.06, 1.06, done)), guided);

  float sway = sin(v.x * 2.6 - flow * 1.1 + n * 1.9) * 0.6 + sin(v.x * 4.7 + flow * 0.8 + n * 2.7) * 0.4;
  float middle = sway * ends * mix(0.10 + 0.34 * height, 0.07, loops) * mix(1.0, rolled, guided);
  float turn = v.x * mix(1.5 + 0.35 * n, 6.5, think) - flow * mix(0.7, 1.7, think) + n * 2.094 + 0.5 * sin(v.x * 2.0 + flow * 0.5);
  float open = cos(turn);
  float wide = mix(0.17 + 0.26 * height, 0.30, loops) * mix(ends, sqrt(smoothstep(0.0, 0.2, min(u, 1.0 - u))), guided) * rolled;
  float half_ = max(abs(open) * wide, 0.012);

  float off = v.y - middle, s = clamp(off / half_, -1.0, 1.0) * (open < 0.0 ? -1.0 : 1.0);
  float cover = 1.0 - smoothstep(half_ - pixel, half_ + pixel, abs(off));

  float side = smoothstep(-0.12, 0.12, open);
  float along = 0.5 + 0.5 * sin(v.x * 2.2 + n * 1.4 - flow * 0.35 + s * 0.9);
  vec3 col = mix(mix(back, backEnd, along), mix(front, frontEnd, along), side);

  // silk: soft folds along the band, one bright sheen, and shade where it turns away
  float fold = sin(s * 3.2 + turn * 1.3 + sin(v.x * 5.0 + flow * 0.6) * 0.8);
  float sheen = pow(0.5 + 0.5 * sin(s * 2.1 + turn * 2.0 + n), 7.0);
  col *= 0.90 + 0.13 * fold;
  col = mix(col, vec3(1.0), sheen * 0.48);
  col *= mix(0.72, 1.0, smoothstep(0.0, 0.45, abs(open)));
  col = mix(vec3(0.55), col, mix(1.0, rolled, guided));

  float fade = mix(smoothstep(0.0, 0.12, u) * smoothstep(1.0, 0.88, u), smoothstep(0.0, 0.01, u) * smoothstep(1.0, 0.99, u), guided);
  float alpha = cover * fade * mix(0.35, 0.93, rolled);
  return vec4(clamp(col, 0.0, 1.0) * alpha, alpha);
}

vec4 over(vec4 top, vec4 under) { return top + under * (1.0 - top.a); }

void main() {
  vec4 col = band(2.0, d, a, b, c);
  col = over(band(1.0, b, c, a, d), col);
  col = over(band(0.0, a, b, c, d), col);
  gl_FragColor = col;
}`;

/**
 * A voice assistant as a wide band of coloured silk. It billows with `level` (0 to 1), winds into a tight twist while thinking, and rolls out
 * from start to finish with `done` (0 to 1). See-through around the silk, so it sits on any background. Takes the same palettes as Voice orb.
 */
export function VoiceRibbon({ className, ...props }: VoiceShaderProps) {
  return (
    <VoiceShader
      {...props}
      fragment={FRAGMENT}
      className={cn('h-44 w-full max-w-xl', className)}
      fallback={(colors) => <span aria-hidden="true" className="absolute inset-x-0 top-[40%] h-1/5 rounded-full" style={{ background: `linear-gradient(90deg, ${colors.join(', ')})` }} />}
    />
  );
}
