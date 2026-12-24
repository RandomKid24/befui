import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import './site/fonts.css';
import App from './App';

const root = document.getElementById('root')!;
const app = <StrictMode><App /></StrictMode>;
// a built page arrives with its HTML in place; the dev server sends an empty one. 404.html serves any address, so its HTML may not fit and is drawn again
if (root.hasChildNodes() && !root.hasAttribute('data-404')) hydrateRoot(root, app);
else createRoot(root).render(app);
