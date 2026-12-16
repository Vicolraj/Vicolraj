import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/quicksand';
import '@fontsource-variable/bitcount-grid-double/full.css';
import './index.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
