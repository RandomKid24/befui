# File uploader (`file-uploader`)

> Multi-file drop area with a progress bar per file, cancel, retry and a concurrency limit. You supply the upload function.

Group: Inputs. See it work: https://befui.vercel.app/#/components/file-uploader

## When to use it

- Bring data in, manage files (progress for each file). Others for this job: `dropzone` (simple drop area), `image-upload`, `avatar-upload`, `file-manager`, `kv-editor` (environment variables, headers).

## Add it

```bash
npx github:RandomKid24/befui add file-uploader
```

```tsx
import { FileUploader } from '@/components/ui/file-uploader';
```

The file lands in `src/components/ui/file-uploader.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md), [progress](https://befui.vercel.app/r/progress.md).

## Props

### FileUploader
Drop several files and watch each one upload. You supply `upload(file, onProgress, signal)`: call `onProgress(0..100)` as bytes go (XHR's upload.onprogress works) and resolve when done, or throw to show an error. Each row can be cancelled, retried and removed.

- `upload` (required): `(file: File, onProgress: (percent: number) => void, signal: AbortSignal) => Promise<unknown>`
- `accept`: `string`
- `maxSizeMB`: `number`, default `25`
- `maxFiles`: `number`, default `10`
- `concurrency`: `number`, default `3`. How many uploads run at the same time
- `onComplete`: `(files: File[]) => void`. Called with the files that finished, after each one completes
- `hint`: `string`, default `'Drop files here or click to browse'`
- `className`: `string`

## Example

```tsx
import { FileUploader } from '@/components/ui/file-uploader';

/** Fake upload: ticks to 100% over a couple of seconds. Files named "fail" error out so you can try Retry. */
const fakeUpload = (file: File, onProgress: (p: number) => void, signal: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    let p = 0;
    const id = setInterval(() => {
      p += 8 + Math.random() * 12;
      if (file.name.toLowerCase().includes('fail') && p > 55) { clearInterval(id); return reject(new Error('Server rejected the file.')); }
      onProgress(Math.min(p, 100));
      if (p >= 100) { clearInterval(id); resolve(); }
    }, 250);
    signal.addEventListener('abort', () => { clearInterval(id); reject(new DOMException('Aborted', 'AbortError')); });
  });

export default function FileUploaderDemo() {
  return <FileUploader className="w-full max-w-md" upload={fakeUpload} />;
}
```

## Without React

- HTML and htmx: `<bef-file-uploader>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/file-uploader.json

Source: https://befui.vercel.app/r/file-uploader.json (`files[0].content`).
