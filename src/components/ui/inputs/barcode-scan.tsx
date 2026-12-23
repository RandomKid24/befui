'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { AlertCircleIcon, CameraIcon, CheckCircleIcon, ScanIcon, XIcon } from '@/components/ui/icons';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

/**
 * Hears a hand scanner anywhere on the page. A scanner types like a keyboard, only much faster, and ends with Enter: that is how it is told apart from a person.
 * `gap` is the longest pause between two keys in milliseconds. Raise it for a slow Bluetooth scanner.
 */
export function useBarcodeScanner(onScan: (code: string) => void, { gap = 40, least = 4, enabled = true }: { gap?: number; /** Shortest code. */ least?: number; enabled?: boolean } = {}) {
  const call = React.useRef(onScan);
  React.useEffect(() => { call.current = onScan; });
  React.useEffect(() => {
    if (!enabled) return;
    let keys = '', last = 0;
    const on = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.timeStamp - last > gap) keys = '';
      last = e.timeStamp;
      if (e.key.length === 1) keys += e.key;
      else if ((e.key === 'Enter' || e.key === 'Tab') && keys.length >= least) { e.preventDefault(); e.stopPropagation(); const code = keys; keys = ''; call.current(code); }
    };
    window.addEventListener('keydown', on, true); // before the field that has the focus, so its Enter does not send a form
    return () => window.removeEventListener('keydown', on, true);
  }, [enabled, gap, least]);
}

interface Detector { detect: (from: HTMLVideoElement) => Promise<{ rawValue: string }[]> }
const detector = () => (globalThis as { BarcodeDetector?: new () => Detector }).BarcodeDetector;

/** Shows the camera and calls `onCode` for each code it reads. Wait `again` milliseconds before the same code counts twice. */
function Camera({ onCode, onFail, again = 1500 }: { onCode: (code: string) => void; onFail: (why: string) => void; again?: number }) {
  const video = React.useRef<HTMLVideoElement>(null), call = React.useRef({ onCode, onFail });
  React.useEffect(() => { call.current = { onCode, onFail }; });
  React.useEffect(() => {
    let live = true, stream: MediaStream | undefined, timer: ReturnType<typeof setTimeout>, before = '', at = 0;
    void (async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        if (!live || !video.current) return stream.getTracks().forEach((t) => t.stop());
        video.current.srcObject = stream;
        await video.current.play();
        const reader = new (detector()!)();
        const look = async () => {
          if (!live || !video.current) return;
          const code = (await reader.detect(video.current).catch(() => []))[0]?.rawValue;
          if (live && code && (code !== before || Date.now() - at > again)) { before = code; at = Date.now(); call.current.onCode(code); }
          timer = setTimeout(look, 120);
        };
        void look();
      } catch (e) {
        if (live) call.current.onFail((e as Error).name === 'NotAllowedError' ? 'The browser may not use the camera. Allow it in the address bar.' : 'No camera was found.');
      }
    })();
    return () => { live = false; clearTimeout(timer); stream?.getTracks().forEach((t) => t.stop()); };
  }, [again]);
  return (
    <div className="relative mt-3 overflow-hidden rounded-lg bg-black">
      <video ref={video} muted playsInline aria-label="Camera" className="aspect-video w-full object-cover" />
      <span aria-hidden className="absolute inset-x-[12%] inset-y-[28%] rounded-lg border-2 border-white/80" />
    </div>
  );
}

/**
 * One field for every way to enter a code: a hand scanner, the phone's camera, or typing it. `find` says what a code is; without a match the person sees that at once.
 * The camera button only shows where the browser can read codes itself (Chrome and Edge on Android and Mac).
 */
export function BarcodeScan({ find, onScan, label = 'Scan or type a code', anywhere = true, className }: {
  /** Looks a code up. Return nothing when there is no such code. */
  find?: (code: string) => { name: string; more?: string } | undefined;
  onScan: (code: string) => void;
  label?: string;
  /** Also hear the scanner when another field, or nothing, has the focus. */
  anywhere?: boolean;
  className?: string;
}) {
  const [text, setText] = React.useState('');
  const [last, setLast] = React.useState<{ code: string; name?: string; more?: string; times: number }>();
  const [camera, setCamera] = React.useState(false);
  const [fail, setFail] = React.useState('');
  const canSee = React.useSyncExternalStore(() => () => {}, () => !!detector() && !!navigator.mediaDevices, () => false);
  const id = React.useId();

  const take = (raw: string) => {
    const code = raw.trim();
    if (!code) return;
    const item = find ? find(code) : { name: code };
    setText('');
    setLast((l) => ({ code, ...item, times: l?.code === code ? l.times + 1 : 1 }));
    if (item) onScan(code); else navigator.vibrate?.(120);
  };
  useBarcodeScanner(take, { enabled: anywhere });

  return (
    <div className={cn('w-full', className)}>
      <label htmlFor={id} className="mb-1.5 block text-xs font-medium text-muted-foreground">{label}</label>
      <div className="flex gap-2">
        <div className="min-w-0 flex-1"><Input id={id} value={text} leftIcon={<ScanIcon />} autoComplete="off" spellCheck={false} enterKeyHint="done" className="font-mono" onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); take(text); } }} /></div>
        {canSee && <Button variant="outline" aria-pressed={camera} onClick={() => { setFail(''); setCamera(!camera); }}>{camera ? <XIcon /> : <CameraIcon />}{camera ? 'Close' : 'Camera'}</Button>}
      </div>
      {camera && !fail && <Camera onCode={take} onFail={setFail} />}
      <p role="status" className="mt-2.5 flex min-h-5 items-center gap-2 text-sm">
        {fail ? <><AlertCircleIcon className="size-4 shrink-0 text-destructive" />{fail}</> : last && (last.name
          ? <><CheckCircleIcon className="size-4 shrink-0 text-success" /><span className="min-w-0 truncate"><b className="font-medium">{last.name}</b>{last.more && <span className="text-muted-foreground">, {last.more}</span>}</span>{last.times > 1 && <span className="text-muted-foreground tabular-nums">× {last.times}</span>}</>
          : <><AlertCircleIcon className="size-4 shrink-0 text-destructive" /><span>Nothing has the code <span className="font-mono">{last.code}</span></span></>)}
      </p>
    </div>
  );
}
