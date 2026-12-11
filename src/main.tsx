import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import { App } from './App';

const container = document.getElementById('root')!;
const hasPrerenderedContent =
  container.firstElementChild !== null &&
  !container.innerHTML.includes('<!--APP_HTML-->');

const appNode = (
  <StrictMode>
    <App />
  </StrictMode>
);

if (hasPrerenderedContent) {
  hydrateRoot(container, appNode);
} else {
  createRoot(container).render(appNode);
}
