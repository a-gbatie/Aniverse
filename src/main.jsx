import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import WatchlistProvider from './context/WatchlistProvider';
import FavoritesProvider from './context/FavoritesProvider';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <WatchlistProvider>
        <FavoritesProvider>
          <App />
        </FavoritesProvider>
      </WatchlistProvider>
    </BrowserRouter>
  </StrictMode>
);