import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/bricolage-grotesque';
import './index.css';
import App from './App';
import Message from './components/Message';
import { isFirebaseConfigured } from './firebase/config';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {isFirebaseConfigured ? (
      <App />
    ) : (
      <Message title="La tienda no está disponible">
        Falta la configuración de Firebase en las variables de entorno.
      </Message>
    )}
  </StrictMode>,
);
