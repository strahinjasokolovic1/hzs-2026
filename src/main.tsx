import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
// Fontovi se sluze sa sajta (bez Google Fonts zahteva). Srpska slova (č, ć, š, ž, đ) su u latin-ext.
import '@fontsource/vt323/latin.css';
import '@fontsource/vt323/latin-ext.css';
import '@fontsource/roboto/latin-400.css';
import '@fontsource/roboto/latin-ext-400.css';
import './index.scss';
import { fixViewportHeight } from '@/utils/fixViewportHeight';

fixViewportHeight();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
