// Adds 'use client' to every component and block that needs it and lacks it. Safe to re-run.
import { readFileSync, writeFileSync } from 'node:fs';
import { screenFiles, uiFiles } from './source.mjs';
import { hasDirective, needsClient } from './use-client.mjs';

let changed = 0;
for (const path of [...uiFiles().values(), ...screenFiles().values()]) {
  const src = readFileSync(path, 'utf8');
  if (needsClient(src) && !hasDirective(src)) {
    writeFileSync(path, `'use client';\n\n${src}`);
    changed++;
  }
}
console.log(`use client: added to ${changed} file${changed === 1 ? '' : 's'}`);
