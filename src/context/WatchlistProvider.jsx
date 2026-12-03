import { useState, useEffect } from 'react';
import WatchlistContext from './WatchlistContext';

const STORAGE_KEY = 'aniverse-watchlist';

function getStoredWatchlist() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) {
      return [];
    }

    const parsed = JSON.parse(stored);

    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Error reading watchlist:', error);
    return [];
  }
}

function WatchlistProvider({ children }) {
  const [watchlist, setWatchlist] = useState(
    getStoredWatchlist
  );

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(watchlist)
      );
    } catch (error) {
      console.error('Error saving watchlist:', error);
    }
  }, [watchlist]);

  function addToWatchlist(anime) {
    setWatchlist((previous) => {
      const exists = previous.some(
        (item) => item.id === anime.id
      );

      if (exists) {
        return previous;
      }

      return [...previous, anime];
    });
  }

  function removeFromWatchlist(id) {
    setWatchlist((previous) =>
      previous.filter((item) => item.id !== id)
    );
  }

  function isInWatchlist(id) {
    return watchlist.some((item) => item.id === id);
  }

  const value = {
    watchlist,
    addToWatchlist,
    removeFromWatchlist,
    isInWatchlist,
  };

  return (
    <WatchlistContext.Provider value={value}>
      {children}
    </WatchlistContext.Provider>
  );
}

export default WatchlistProvider;