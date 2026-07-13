import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter as Router } from 'react-router-dom';
import './scss/styleSheet.scss'
import './index.css';
import App from './App';
import { ContactProvider } from './Utils/ApiService/ContactProvider';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Router>
      <ContactProvider>
        <App />
      </ContactProvider>   
    </Router>
  </StrictMode>,
);