import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// vite.config.js — Configuração do Vite (ferramenta que roda e compila o projeto).
// O plugin oficial do React permite usar JSX e atualiza a página ao salvar.
export default defineConfig({
  plugins: [react()],
});
