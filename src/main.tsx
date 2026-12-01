import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/global.css';
import './components/shared.css';
import './pages/pages.css';
import './styles/motion.css';
import './styles/cardVariants.css';
import { App } from './App';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
