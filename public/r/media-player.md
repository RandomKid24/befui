# Media player (`media-player`)

> Video or audio player with themed controls: play, seek, time, mute and fullscreen.

Group: Display. See it work: https://befui.vercel.app/#/components/media-player

## When to use it

- Group content. Others for this job: `code-block`, `terminal`, `markdown`, `kbd`, `brand-icons`.

## Add it

```bash
npx github:RandomKid24/befui add media-player
```

```tsx
import { MediaPlayer } from '@/components/ui/media-player';
```

The file lands in `src/components/ui/media-player.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### MediaPlayer
Video or audio player with its own controls in the theme: play and pause, a seek bar, time, mute and (for video) fullscreen. Space plays and pauses when the player is focused. Set `type="audio"` for a slim bar with no picture.

- `src` (required): `string`
- `type`: `'video' | 'audio'`, default `'video'`
- `poster`: `string`
- `title`: `string`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { MediaPlayer } from '@/components/ui/media-player';

/** A few seconds of a soft tone, generated in the browser so the demo needs no file. Use your own mp3 or mp4 URL. */
function tone(seconds = 12, rate = 8000) {
  const n = seconds * rate, buf = new DataView(new ArrayBuffer(44 + n * 2));
  const w = (o: number, s: string) => [...s].forEach((c, i) => buf.setUint8(o + i, c.charCodeAt(0)));
  w(0, 'RIFF'); buf.setUint32(4, 36 + n * 2, true); w(8, 'WAVEfmt '); buf.setUint32(16, 16, true); buf.setUint16(20, 1, true); buf.setUint16(22, 1, true);
  buf.setUint32(24, rate, true); buf.setUint32(28, rate * 2, true); buf.setUint16(32, 2, true); buf.setUint16(34, 16, true); w(36, 'data'); buf.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) buf.setInt16(44 + i * 2, Math.sin((2 * Math.PI * (330 + 110 * Math.floor(i / rate / 3)) * i) / rate) * 3000, true);
  return URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
}

export default function MediaPlayerDemo() {
  const src = React.useMemo(() => tone(), []);
  return <MediaPlayer className="w-96 max-w-full" type="audio" title="Morning chime" src={src} />;
}
```

## Without React

- HTML and htmx: `<bef-media-player>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/media-player.json

Source: https://befui.vercel.app/r/media-player.json (`files[0].content`).
