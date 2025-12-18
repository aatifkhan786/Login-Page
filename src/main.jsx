// src/main.jsx (Corrected and Simplified)

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx'; // <--- Hum App.jsx ko import karenge
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* BrowserRouter ko App component ke andar le jaana behtar hai, 
       ya yahan rakhte hain agar App.jsx mein sirf Routes hon */}
    <App /> 
  </React.StrictMode>,
);