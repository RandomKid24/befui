import * as React from 'react';
import { BefMark } from '@/components/ui/icons';
import { Input } from '@/components/ui/input';
import { QrCode } from '@/components/ui/qr-code';

export default function QrCodeDemo() {
  const [link, setLink] = React.useState('https://befui.vercel.app/#/components/qr-code');
  return (
    <div className="grid w-full max-w-sm gap-4">
      <div className="flex flex-wrap items-end gap-6">
        <QrCode value={link || ' '} label="Scan to open the link" />
        <QrCode value="WIFI:T:WPA;S:Studio guest;P:open-the-door;;" size={112} label="Scan to join the guest Wi-Fi"><BefMark className="size-full" /></QrCode>
      </div>
      <label className="grid gap-1.5 text-sm font-medium">
        Link
        <Input value={link} onChange={(e) => setLink(e.target.value)} />
      </label>
    </div>
  );
}
