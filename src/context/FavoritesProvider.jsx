import { useState, useEffect } from 'react';
import FavoritesContext from './FavoritesContext';

const STORAGE_KEY = 'aniverse-favorites';

function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      const parsed = stored ? JSON.parse(stored) : [];

      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.error('Error loading favorites:', error);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(favorites)
      );
    } catch (error) {
      console.error('Error saving favorites:', error);
    }
  }, [favorites]);

  function addToFavorites(anime) {
    setFavorites((prev) => {
      if (prev.some((item) => item.id === anime.id)) {
        return prev;
      }

      return [...prev, anime];
    });
  }

  function removeFromFavorites(id) {
    setFavorites((prev) =>
      prev.filter((item) => item.id !== id)
    );
  }

  function isFavorite(id) {
    return favorites.some((item) => item.id === id);
  }

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export default FavoritesProvider;
