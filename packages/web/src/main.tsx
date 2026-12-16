import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { bootstrap } from 'src/app/bootstrap';
import { AppProviders } from 'src/app/providers';
import 'src/styles/globals.css';

bootstrap();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProviders />
  </StrictMode>,
);
