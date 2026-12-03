import useWatchlist from '../hooks/useWatchlist';
import './WatchlistButton.css';

function WatchlistButton({ anime }) {
  const {
    addToWatchlist,
    removeFromWatchlist,
    isInWatchlist,
  } = useWatchlist();

  const isSaved = isInWatchlist(anime.id);

  function handleClick() {
    if (isSaved) {
      removeFromWatchlist(anime.id);
    } else {
      addToWatchlist(anime);
    }
  }

  return (
    <button
      type='button'
      className={`watchlist-button ${isSaved ? 'is-saved' : ''}`}
      onClick={handleClick}
      aria-pressed={isSaved}
    >
      {isSaved ? '✓ In Watchlist' : '+ Add to Watchlist'}
    </button>
  );
}

export default WatchlistButton;