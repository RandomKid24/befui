import * as React from 'react';
import { Menubar, MenubarCheckboxItem, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarShortcut, MenubarTrigger } from '@/components/ui/menubar';

export default function MenubarDemo() {
  const [grid, setGrid] = React.useState(true);
  const [autosave, setAutosave] = React.useState(false);
  return (
    <div className="w-full overflow-hidden rounded-xl border bg-card">
      <Menubar className="rounded-none border-0 border-b">
        <MenubarMenu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>New file <MenubarShortcut>⌘N</MenubarShortcut></MenubarItem>
            <MenubarItem>Open <MenubarShortcut>⌘O</MenubarShortcut></MenubarItem>
            <MenubarSeparator />
            <MenubarCheckboxItem checked={autosave} onCheckedChange={setAutosave}>Autosave</MenubarCheckboxItem>
            <MenubarSeparator />
            <MenubarItem destructive>Delete project</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>Edit</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>Undo <MenubarShortcut>⌘Z</MenubarShortcut></MenubarItem>
            <MenubarItem>Redo <MenubarShortcut>⇧⌘Z</MenubarShortcut></MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>View</MenubarTrigger>
          <MenubarContent>
            <MenubarCheckboxItem checked={grid} onCheckedChange={setGrid}>Show grid</MenubarCheckboxItem>
            <MenubarItem>Zoom in <MenubarShortcut>⌘+</MenubarShortcut></MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <div className={`min-h-72 px-8 py-7 text-sm leading-relaxed ${grid ? 'bg-[linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] bg-[size:24px_24px]' : ''}`}>
        <div className="max-w-lg rounded-lg border bg-background p-6 shadow-sm"><h3 className="text-xl font-semibold tracking-tight">Office move</h3><p className="mt-2 text-muted-foreground">We move on 4 January. Pack your desk by Friday, label every box with your name and the new floor, and take your laptop home.</p></div>
      </div>
    </div>
  );
}
