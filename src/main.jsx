import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './style.css';

// React uygulamasını HTML sayfasındaki root alanına yerleştir.
createRoot(document.getElementById('root')).render(<App />);
