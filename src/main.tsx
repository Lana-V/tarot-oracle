// Guard against window.fetch setter issue in sandboxed iframes
try {
  if (typeof window !== 'undefined') {
    let _fetch = window.fetch;
    const desc = Object.getOwnPropertyDescriptor(window, 'fetch');
    if (!desc || !desc.set) {
      Object.defineProperty(window, 'fetch', {
        get() {
          return _fetch;
        },
        set(val) {
          _fetch = val;
        },
        configurable: true,
        enumerable: true,
      });
    }
  }
} catch {
  // Silent fallback
}

import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
