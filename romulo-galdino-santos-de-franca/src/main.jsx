// ponto de entrada, é o arquivo que o index.html chama

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// bootstrap primeiro, depois o css do projeto (pra conseguir sobrescrever)
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';

import App from './App.jsx';

// renderiza o App dentro da div #root
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
