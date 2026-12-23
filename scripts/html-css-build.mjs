// Cuts the rules each component uses out of the built dist/html/befui.css and writes src/html/css/<slug>.css (the CSS tab on the site).
import fs from 'node:fs';
import { buildComponentCss } from './html-css.mjs';
import { uiSources } from './source.mjs';

fs.rmSync('src/html/css', { recursive: true, force: true });
console.log(`css: ${buildComponentCss('dist/html/befui.css', uiSources(), 'src/html')} components`);
