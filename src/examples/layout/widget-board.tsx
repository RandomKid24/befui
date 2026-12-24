import * as React from 'react';
import { Button } from '@/components/ui/button';
import { WidgetBoard, type BoardWidget, type WidgetPlace } from '@/components/ui/widget-board';

const card = 'flex h-full flex-col rounded-[1.25rem] border bg-card p-4';
const Figure = ({ name, value, more }: { name: string; value: string; more: string }) => <div className={card}><p className="text-sm text-muted-foreground">{name}</p><p className="mt-auto text-2xl font-semibold tabular-nums">{value}</p><p className="text-xs text-muted-foreground">{more}</p></div>;
const Bars = ({ name, data }: { name: string; data: number[] }) => <div className={card}><p className="text-sm font-medium">{name}</p><div className="mt-3 flex min-h-16 flex-1 items-end gap-2">{data.map((v, i) => <span key={i} className={i === data.indexOf(Math.max(...data)) ? 'flex-1 rounded-md bg-primary' : 'flex-1 rounded-md bg-secondary'} style={{ height: `${v}%` }} />)}</div></div>;
const List = ({ name, rows }: { name: string; rows: string[][] }) => <div className={card}><p className="text-sm font-medium">{name}</p><ul className="mt-2 divide-y text-[13px]">{rows.map(([a, b]) => <li key={a} className="flex justify-between py-2"><span>{a}</span><span className="tabular-nums text-muted-foreground">{b}</span></li>)}</ul></div>;

// `w` is out of 12, `h` counts rows of 4.5rem
const widgets: BoardWidget[] = [
  { id: 'open', title: 'Open tickets', w: 4, h: 2, minW: 3, body: <Figure name="Open tickets" value="38" more="6 are older than a day" /> },
  { id: 'reply', title: 'First reply', w: 4, h: 2, minW: 3, body: <Figure name="First reply" value="14 min" more="2 min faster than last week" /> },
  { id: 'happy', title: 'Happy customers', about: 'Share of good ratings', w: 4, h: 2, minW: 3, body: <Figure name="Happy customers" value="94%" more="212 ratings" /> },
  { id: 'week', title: 'Tickets by day', w: 7, h: 4, minH: 3, body: <Bars name="Tickets by day" data={[52, 88, 71, 64, 49, 22, 18]} /> },
  { id: 'team', title: 'Who is on it', w: 5, h: 4, minW: 4, minH: 3, body: <List name="Who is on it" rows={[['Asha', '12'], ['Joel', '9'], ['Zoya', '8'], ['Nobody yet', '9']]} /> },
  { id: 'hours', title: 'Busy hours', about: 'When tickets come in', w: 5, h: 3, body: <Bars name="Busy hours" data={[20, 45, 90, 70, 55, 80, 40, 15]} /> },
  { id: 'topics', title: 'What it is about', about: 'Tickets by subject', w: 4, h: 4, minH: 3, body: <List name="What it is about" rows={[['Delivery', '16'], ['Refunds', '11'], ['Sign in', '7'], ['Other', '4']]} /> },
];

export default function WidgetBoardDemo() {
  const [layout, setLayout] = React.useState<WidgetPlace[]>(widgets.slice(0, 5).map(({ id, w, h }) => ({ id, w, h })));
  const [editing, setEditing] = React.useState(true);
  return (
    <div className="w-full">
      <div className="mb-4 flex h-9 items-center justify-between"><p className="text-lg font-semibold tracking-tight">Support</p>{!editing && <Button size="sm" variant="outline" onClick={() => setEditing(true)}>Edit board</Button>}</div>
      <WidgetBoard widgets={widgets} value={layout} onChange={setLayout} editing={editing} onEditingChange={setEditing} />
    </div>
  );
}
