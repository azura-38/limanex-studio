import '../styles/globals.css';
import type { ReactNode } from 'react';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

export function mountPage(node: ReactNode): void {
  const rootEl = document.getElementById('root');
  if (!rootEl) {
    throw new Error('Root mount element #root not found');
  }
  createRoot(rootEl).render(<StrictMode>{node}</StrictMode>);
}
