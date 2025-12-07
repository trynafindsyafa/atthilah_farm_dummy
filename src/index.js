import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // Opsional, jika Anda menggunakan CSS
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App /> {/* Pastikan hanya komponen App yang dirender */}
  </React.StrictMode>
);