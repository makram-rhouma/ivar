import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/index.css';

// Loaded fine: allow one future auto-reload for a stale build again.
setTimeout(() => sessionStorage.removeItem('stale-reload'), 10000);

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
