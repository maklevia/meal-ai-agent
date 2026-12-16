import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { bootstrap } from 'src/app/bootstrap';
import { AppProdivers } from 'src/app/providers';

bootstrap();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProdivers />
  </StrictMode>,
);
