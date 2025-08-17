import 'bootstrap/dist/css/bootstrap.min.css';
// client/src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // Opsional: CSS global bawaan CRA (jika ada)
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);