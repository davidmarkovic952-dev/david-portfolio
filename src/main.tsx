import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Portfolio from './Portfolio';
import './styles.css';

document.body.classList.add('gated');
createRoot(document.getElementById('root')!).render(<StrictMode><Portfolio /></StrictMode>);
