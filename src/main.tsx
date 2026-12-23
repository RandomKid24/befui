import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import './site/fonts.css';
import App from './App';

const root = document.getElementById('root')!;
const app = <StrictMode><App /></StrictMode>;
// a built page arrives with its HTML in place; the dev server sends an empty one
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
