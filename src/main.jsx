 import React from 'react';

import ReactDOM from 'react-dom/client';

import App from './App';

import './app.css';

import { BrowserRouter } from 'react-router-dom';

import { AuthProvider } from './context/AuthContext';

import { AlertProvider } from './context/AlertContext';


ReactDOM.createRoot(document.getElementById('root')).render(

  <React.StrictMode>

    <BrowserRouter>

      <AuthProvider>

        <AlertProvider>

          <App />

        </AlertProvider>

      </AuthProvider>

    </BrowserRouter>

  </React.StrictMode>

);
