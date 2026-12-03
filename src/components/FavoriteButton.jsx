import useFavorites from '../hooks/useFavorites';
import './FavoriteButton.css';

function FavoriteButton({ anime }) {
  const {
    isFavorite,
    addToFavorites,
    removeFromFavorites,
  } = useFavorites();

  const favorited = isFavorite(anime.id);

  function handleToggle() {
    if (favorited) {
      removeFromFavorites(anime.id);
    } else {
      addToFavorites(anime);
    }
  }

  return (
    <button
      type='button'
      className={`favorite-button ${favorited ? 'active' : ''}`}
      onClick={handleToggle}
      aria-label={`Favorite ${anime.title}`}
      aria-pressed={favorited}
      title={favorited ? 'Remove from favorites' : 'Add to favorites'}
    >
      <svg
        xmlns='http://www.w3.org/2000/svg'
        viewBox='0 0 24 24'
        fill={favorited ? 'currentColor' : 'none'}
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
        aria-hidden='true'
      >
        <path d='M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z' />
      </svg>
    </button>
  );
}

export default FavoriteButton;
