// =============================================================
// main.jsx — Ponto de entrada da aplicação React
// É o primeiro arquivo JavaScript executado (chamado pelo index.html).
// =============================================================

// StrictMode: modo do React que ajuda a encontrar problemas durante o desenvolvimento
import { StrictMode } from 'react';

// createRoot: função que conecta o React a um elemento do HTML
import { createRoot } from 'react-dom/client';

// Importa o CSS do Bootstrap 5.3.8, deixando suas classes disponíveis em todo o projeto.
// Ele vem antes dos nossos estilos para que os ajustes próprios possam complementá-lo.
import 'bootstrap/dist/css/bootstrap.min.css';

// Importa os estilos globais do projeto (cores da identidade visual)
import './index.css';

// Importa o componente principal, que organiza toda a página
import App from './App.jsx';

// Procura a div com id "root" no index.html e renderiza o componente App dentro dela
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
