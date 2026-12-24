import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import './site/fonts.css';
import App from './App';

// a new version was published while this tab was open and its files are gone: load the page again, but not over and over
addEventListener('vite:preloadError', () => {
  if (Date.now() - Number(sessionStorage.getItem('reloaded') ?? 0) < 10_000) return;
  sessionStorage.setItem('reloaded', String(Date.now()));
  location.reload();
});

const root = document.getElementById('root')!;
const app = <StrictMode><App /></StrictMode>;
// a built page arrives with its HTML in place; the dev server sends an empty one. 404.html serves any address, so its HTML may not fit and is drawn again
if (root.hasChildNodes() && !root.hasAttribute('data-404')) hydrateRoot(root, app);
else createRoot(root).render(app);
