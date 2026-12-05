import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import { App } from './App';
import { notify } from './core/toast';
import './styles/index.css';

// Офлайн-режим: сервис-воркер кэширует приложение после первого открытия.
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  registerSW({
    immediate: true,
    onOfflineReady() {
      notify({ kind: 'info', title: 'Готово к работе офлайн', body: 'MagyarVerse сохранён на устройстве и откроется без интернета.' });
    },
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
