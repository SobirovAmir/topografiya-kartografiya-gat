import React from 'react';
import ReactDOM from "react-dom/client"; // Use 'react-dom/client'
import { BrowserRouter } from "react-router-dom";
import App from './App';
import './index.css'; 

import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';

import '@fontsource/manrope/600.css';
import '@fontsource/manrope/700.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true}}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
