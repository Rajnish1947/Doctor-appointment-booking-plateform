import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import { BrowserRouter } from 'react-router-dom';
import AppcontextProvider from './context/AppContext.jsx'
const rootElement = document.getElementById('root');

createRoot(rootElement).render(
  <StrictMode>
    {/* Wrap App component with BrowserRouter for routing */}
    <BrowserRouter>
    <AppcontextProvider>
    <App />
    </AppcontextProvider>
    
    </BrowserRouter>
  </StrictMode>
);

